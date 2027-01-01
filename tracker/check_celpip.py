#!/usr/bin/env python3
"""
CELPIP seat tracker for Nigerian cities (Lagos, Abuja, Port Harcourt, Asaba).

Reads the public "Find a Test Date" list on celpip.ca (the same data the
website shows, no login needed) for CELPIP-General in each city listed in
tracker/cities.json, compares it with the last run, and sends push
notifications through ntfy.sh:

* PUBLIC channel per city (topic in cities.json, anyone may subscribe):
    - 🎯 a session has open seats that did not have them before
    - 📅 new test dates are released
* PUBLIC study reminder channel (STUDY_TOPIC, default express-prep-study-89e2j):
    - 🔥 Duolingo-style daily evening study reminder (~7 pm Lagos time)
    - 🌙 late-night streak-saver nudge (~10 pm Lagos time)
* PRIVATE channel (NTFY_TOPIC secret) for one city (PRIVATE_CITY, default lagos):
    - the same seat / new-date alerts
    - "tracker is on" on the first run, a morning "daily check",
      the daily evening & late-night study nudges, and a warning if the site keeps blocking checks

* X (Twitter), only when X_CLIENT_ID is set: one post per city per run, queued in
  tracker/x_queue.json for tracker/x_post.py to send.

It also writes app/status.json so the study app can show every city.
Only the Python standard library is used.

Environment variables:
  NTFY_TOPIC    private topic (keep secret); without it, private messages are printed
  STUDY_TOPIC   optional public study reminder topic, default "express-prep-study-89e2j"
  NTFY_SERVER   optional, default https://ntfy.sh
  PRIVATE_CITY  optional city key for private alerts, default "lagos"
  APP_URL       optional link opened by study reminders, default https://expressprep.pages.dev/app/#today
  DRY_RUN=1     print every notification instead of sending (for testing)
"""

import datetime as dt
import html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ENDPOINT = "https://www.celpip.ca/wp-content/themes/celpip/api/ajax-get-test-dates.php"
FIND_PAGE = "https://www.celpip.ca/take-celpip/find-a-test-date/"
DEFAULT_APP_URL = "https://expressprep.pages.dev/app/#today"
DEFAULT_STUDY_TOPIC = "express-prep-study-89e2j"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CITIES_FILE = os.path.join(ROOT, "tracker", "cities.json")
STATE_FILE = os.path.join(ROOT, "tracker", "state.json")
X_QUEUE_FILE = os.path.join(ROOT, "tracker", "x_queue.json")
STATUS_FILE = os.path.join(ROOT, "app", "status.json")
LAGOS_TZ = dt.timezone(dt.timedelta(hours=1))
MONTHS = {m: i for i, m in enumerate(
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], 1)}
# celpip.ca sometimes returns only part of a city's list. A list much shorter than
# the last one is ignored, unless it stays short for several checks in a row.
PARTIAL_RATIO = 0.8
PARTIAL_MIN_MISSING = 8
PARTIAL_LIMIT = 3
X_REPEAT_HOURS = 24  # don't post the same session on X again within this time
X_DAILY_CAP = 12     # safety limit on paid posts per day
PAUSE_BETWEEN_CITIES = 8  # seconds; keeps the checks gentle on celpip.ca

# Duolingo-style rotating study reminders: evening (~7 pm WAT) + late-night streak saver (~10 pm WAT).
EVENING_REMINDERS = [
    ("🔥 Time for today's Express Prep", "45 minutes today beats 3 hours of panic before test day. Your tasks are waiting.", "fire"),
    ("🇨🇦 Canada won't wait — let's study!", "Keep your streak alive. Knock out today's CELPIP practice and French cards.", "maple_leaf,books"),
    ("📚 Your daily study plan is ready", "Small daily reps build CLB 9 and NCLC 7. Open Today and tick off your first task.", "books"),
    ("🗣️ Bonjour! Your French cards miss you", "A few minutes of French every day adds up to 50 extra CRS points. Jump in now!", "speaking_head"),
    ("⏱️ Ready for today's 45-minute streak?", "One focused session keeps your Express Entry plan moving forward. Let's go!", "stopwatch"),
    ("🎧 Today's listening & cards are live", "Stay sharp for test day. Open the app and knock out your daily plan.", "headphones"),
    ("✨ Keep the momentum going", "You showed up before — show up today too. Today's Express Prep plan is waiting.", "sparkles"),
    ("🎯 CLB 9 is built one day at a time", "Consistency beats cramming every single time. Tap to start today's session.", "dart"),
    ("📝 Quick check-in: have you studied yet?", "Your CELPIP practice and French quiz are lined up and ready on Today.", "pencil"),
    ("🔥 Don't let today slip by", "Spend 45 minutes now and go to bed with your streak safe.", "fire,books"),
    ("🇫🇷 C'est l'heure d'étudier !", "Review your due French flashcards and crush today's English practice.", "books"),
    ("🚀 Another day closer to Canada", "Every completed session moves your score up. Open Express Prep and begin.", "rocket"),
    ("💪 Your future self will thank you", "Even on a busy day, starting the first task is the hardest part. Tap to begin.", "muscle"),
    ("📖 Daily study reminder", "Open Today for your tailored English & French tasks — about 45 minutes total.", "book"),
]

STREAK_NUDGES = [
    ("🔥 Don't break your streak tonight!", "Still time before midnight! Even 3 quick tasks keep your study streak alive.", "fire,alarm_clock"),
    ("👀 Psst… did you finish today's tasks?", "Your French flashcards are still waiting. Spend 10 minutes before bed to save your streak!", "eyes,fire"),
    ("🌙 Last call for today's streak", "Midnight is coming fast. Knock out your French cards and quiz before you sleep.", "crescent_moon,fire"),
    ("⚡ Save your streak in 10 minutes", "Busy day? Do your French flashcards + quick quiz right now so today still counts.", "zap,fire"),
    ("⏰ Less than 2 hours left today!", "Protect the streak you worked for — open Express Prep and finish up before midnight.", "alarm_clock,fire"),
    ("🔥 Your streak is on the line", "Don't start back at 0 tomorrow. Tap now to finish a few quick tasks!", "fire"),
    ("🦉 Gentle nudge before bed", "You haven't missed yet! Finish 3 tasks before midnight to keep your streak glowing.", "owl,fire"),
    ("✨ End today with a win", "A quick 10-minute review tonight keeps your habit — and your streak — unbroken.", "sparkles,fire"),
    ("📚 Still awake? Quick French review!", "Flip through today's flashcards before sleep. It takes minutes and locks in your streak.", "books,crescent_moon"),
    ("🏁 Final lap before midnight", "Wrap up today's Express Prep tasks now and wake up with your streak intact.", "checkered_flag,fire"),
]


def fetch_sessions(country, region):
    form = [
        ("online", ""), ("testCountry", country), ("testRegion", region),
        ("testCity", ""), ("testType[]", "CELPIP-G"), ("testDate[]", "all"),
        ("show", "500"), ("pageNum", "1"),
    ]
    req = urllib.request.Request(
        ENDPOINT,
        data=urllib.parse.urlencode(form).encode(),
        headers={
            "User-Agent": "Mozilla/5.0 (CELPIP seat reminder; checks every 3 hours)",
            "Content-Type": "application/x-www-form-urlencoded",
            "Referer": FIND_PAGE,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        payload = json.loads(r.read().decode("utf-8"))
    return parse_table(payload.get("table", ""))


def strip_tags(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def infer_date(mon, day, site_code, today):
    # siteCode looks like NG6184.G.010727.1 -> MMDDYY
    if site_code:
        m = re.search(r"\.(\d{2})(\d{2})(\d{2})\.\d+$", site_code)
        if m:
            return dt.date(2000 + int(m.group(3)), int(m.group(1)), int(m.group(2)))
    month = MONTHS[mon[:3]]
    year = today.year + (1 if month < today.month - 1 else 0)
    return dt.date(year, month, int(day))


def parse_table(table_html):
    today = dt.datetime.now(LAGOS_TZ).date()
    rows = table_html.split('class="row table-body-row"')[1:]
    sessions = []
    for row in rows:
        date_m = re.search(r'class="date">(.*?)</div>', row, re.S)
        time_m = re.search(r'class="text-body time">(.*?)</div>', row, re.S)
        title_m = re.search(r'class="title">(.*?)</h6>', row, re.S)
        addr_m = re.search(r'class="address">(.*?)</div>', row, re.S)
        price_m = re.search(r'class="price">(.*?)</div>', row, re.S)
        if not (date_m and time_m and title_m):
            continue
        parts = strip_tags(date_m.group(1)).replace(",", "").split()
        mon, day = parts[1], parts[2]
        link_m = re.search(r'href="(https://celpip-registration[^"]+)"', row)
        link = html.unescape(link_m.group(1)) if link_m else ""
        site = urllib.parse.parse_qs(urllib.parse.urlparse(link.replace("#", "")).query).get("siteCode", [""])[0]
        when = infer_date(mon, day, site, today)
        time_s = strip_tags(time_m.group(1))
        centre = strip_tags(title_m.group(1))
        # sold-out sessions have a grey, disabled button whose text is "Sold Out"
        sold_out = "isDisabled" in row or ">Sold Out<" in row
        sessions.append({
            "id": f"{when.isoformat()}|{time_s}|{centre}",
            "date": when.isoformat(),
            "weekday": when.strftime("%a"),
            "time": time_s,
            "centre": centre,
            "address": strip_tags(addr_m.group(1)) if addr_m else "",
            "price": strip_tags(price_m.group(1)) if price_m else "",
            "available": not sold_out,
            "register_url": link,
        })
    sessions.sort(key=lambda s: (s["date"], s["time"], s["centre"]))
    return sessions


def place(s):
    # short, readable place name: "Ojo", "Victoria Island", or the last part of the address
    addr = s["address"]
    if "Victoria Island" in addr:
        return "Victoria Island"
    tail = addr.split(",")[-1].strip()
    return tail or s["centre"]


def describe(s):
    d = dt.date.fromisoformat(s["date"])
    return f"{d.strftime('%a %d %b %Y')} {s['time']} – {place(s)} ({s['centre']}) – {s['price']}"


def notify(topic, title, message, priority="default", tags="calendar", click=None):
    if not topic or os.environ.get("DRY_RUN"):
        print(f"[{'dry run' if topic else 'no topic'} → {topic or '-'}] {title}\n{message}\n")
        return
    server = os.environ.get("NTFY_SERVER", "https://ntfy.sh").rstrip("/")
    headers = {"Title": title.encode("utf-8"), "Priority": priority, "Tags": tags}
    if click:
        headers["Click"] = click
    req = urllib.request.Request(f"{server}/{topic}", data=message.encode("utf-8"),
                                 headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print("notified:", r.status, topic[:14] + "…", title)
    except Exception as e:  # one failed notification must not stop the others
        print("notify failed:", e, file=sys.stderr)


def is_partial(sessions, previous, today):
    expected = sum(1 for s in previous if s["date"] >= today)
    return len(sessions) < expected * PARTIAL_RATIO and expected - len(sessions) >= PARTIAL_MIN_MISSING


def open_to_remember(sessions, was_open, today):
    """Open sessions, plus earlier open ones missing from this list.

    A session that vanishes from the list was not shown as sold out, so its
    return must not count as a newly opened seat."""
    listed = {s["id"] for s in sessions}
    missing = {x for x in was_open if x not in listed and x[:10] >= today}
    return sorted({s["id"] for s in sessions if s["available"]} | missing)


def queue_x_post(state, queue, city_name, newly_open, new_dates, now):
    """Adds at most one X post for this city, and remembers what it covered."""
    from x_post import compose
    cutoff = (now - dt.timedelta(hours=X_REPEAT_HOURS)).isoformat()
    posted = {k: v for k, v in state.get("x_posted", {}).items() if v > cutoff}
    state["x_posted"] = posted
    fresh = [s for s in newly_open if s["id"] not in posted]
    day = state.get("x_day", {})
    today = now.date().isoformat()
    count = day.get("count", 0) if day.get("date") == today else 0
    if not fresh or count >= X_DAILY_CAP:
        return
    queue.append(compose(city_name, fresh, new_dates, now))
    posted.update({s["id"]: now.isoformat() for s in fresh})
    state["x_day"] = {"date": today, "count": count + 1}


def load_json(path, default):
    try:
        with open(path) as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return default


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
        f.write("\n")


def migrate(state):
    # first version stored Lagos-only fields at the top level
    if "seen" in state and "cities" not in state:
        state["cities"] = {"lagos": {k: state.pop(k) for k in ("seen", "open", "latest_date") if k in state}}
    state.setdefault("cities", {})
    return state


def pick_study_message(kind, day):
    bank = STREAK_NUDGES if kind == "streak" else EVENING_REMINDERS
    return bank[day.toordinal() % len(bank)]


def send_study_reminders(now, state, study_topic, private_topic, app_url):
    """Send Duolingo-style evening (~7 pm WAT) and late-night streak (~10 pm WAT) nudges."""
    today = now.date().isoformat()
    recipients = list(dict.fromkeys(filter(None, [study_topic, private_topic])))
    if not recipients:
        recipients = [""]  # still print in dry-run / no-topic mode

    if now.hour >= 22:
        if state.get("last_streak_ping") != today:
            title, body, tags = pick_study_message("streak", now.date())
            for topic in recipients:
                notify(topic, title, body, priority="high", tags=tags, click=app_url)
            state["last_streak_ping"] = today
            state["last_study_ping"] = today  # don't double-send evening if a late run catches up
    elif now.hour >= 19:
        if state.get("last_study_ping") != today:
            title, body, tags = pick_study_message("evening", now.date())
            for topic in recipients:
                notify(topic, title, body, priority="default", tags=tags, click=app_url)
            state["last_study_ping"] = today


def main():
    cities = load_json(CITIES_FILE, [])
    private_topic = os.environ.get("NTFY_TOPIC", "").strip()
    study_topic = os.environ.get("STUDY_TOPIC", DEFAULT_STUDY_TOPIC).strip() or DEFAULT_STUDY_TOPIC
    app_url = os.environ.get("APP_URL", "").strip() or DEFAULT_APP_URL
    private_city = os.environ.get("PRIVATE_CITY", "lagos").strip() or "lagos"
    now = dt.datetime.now(LAGOS_TZ)
    today = now.date().isoformat()
    state = migrate(load_json(STATE_FILE, {}))
    status = load_json(STATUS_FILE, {})
    old_status_cities = status.get("cities", {}) if isinstance(status.get("cities"), dict) else {}
    out_cities = {}
    failures = []
    x_queue = []
    # brand-new install only (the Lagos-only version already sent its welcome and set last_summary)
    private_first_run = "private_started" not in state and "last_summary" not in state

    for i, city in enumerate(cities):
        key = city["key"]
        if i:
            time.sleep(PAUSE_BETWEEN_CITIES)
        try:
            sessions = fetch_sessions(city["country"], city["region"])
        except Exception as e:  # network / site change / Cloudflare challenge
            print(f"{key}: fetch failed: {e}", file=sys.stderr)
            failures.append(key)
            if key in old_status_cities:
                out_cities[key] = old_status_cities[key]  # keep the last good list in the app
            continue

        cs = state["cities"].get(key)
        first_seen = cs is None
        cs = cs or {}
        previous = old_status_cities.get(key, {}).get("sessions", [])
        if is_partial(sessions, previous, today) and cs.get("partial", 0) < PARTIAL_LIMIT:
            print(f"{key}: ignoring incomplete list ({len(sessions)} sessions, had {len(previous)})", file=sys.stderr)
            cs["partial"] = cs.get("partial", 0) + 1
            state["cities"][key] = cs
            out_cities[key] = old_status_cities[key]
            continue
        seen, was_open = set(cs.get("seen", [])), set(cs.get("open", []))
        latest_before = cs.get("latest_date", "")
        open_now = [s for s in sessions if s["available"]]
        newly_open = [s for s in open_now if s["id"] not in was_open]
        new_dates = sorted({s["date"] for s in sessions if s["id"] not in seen and s["date"] > latest_before})

        topics = [city.get("public_topic")]
        if key == private_city and private_topic:
            topics.append(private_topic)

        if not first_seen:  # never alert on the very first look at a city
            for topic in filter(None, topics):
                if newly_open:
                    notify(topic, f"🎯 CELPIP seat open in {city['name']} ({len(newly_open)})",
                           "Book fast:\n" + "\n".join(describe(s) for s in newly_open[:8]),
                           priority="urgent", tags="rotating_light",
                           click=newly_open[0]["register_url"] or FIND_PAGE)
                if new_dates:
                    span = new_dates[0] if len(new_dates) == 1 else f"{new_dates[0]} to {new_dates[-1]}"
                    with_seats = sum(1 for s in sessions if s["date"] in new_dates and s["available"])
                    notify(topic, f"📅 New CELPIP dates in {city['name']}",
                           f"New sessions listed for {span}. {with_seats} of them have seats.",
                           priority="high", tags="calendar", click=FIND_PAGE)

            if os.environ.get("X_CLIENT_ID"):
                queue_x_post(state, x_queue, city["name"], newly_open, new_dates, now)

        state["cities"][key] = {
            "seen": sorted(x for x in seen | {s["id"] for s in sessions} if x[:10] >= today),
            "open": open_to_remember(sessions, was_open, today),
            "latest_date": max([latest_before] + [s["date"] for s in sessions]),
        }
        out_cities[key] = {
            "name": city["name"],
            "public_topic": city.get("public_topic", ""),
            "checked_at": now.isoformat(timespec="minutes"),
            "open_count": len(open_now),
            "sessions": sessions,
        }
        print(f"{now:%Y-%m-%d %H:%M} {key}: sessions={len(sessions)} open={len(open_now)} "
              f"newly_open={len(newly_open)} new_dates={len(new_dates)}{' (first look)' if first_seen else ''}")

    # ---- private-only messages ----
    mine = out_cities.get(private_city)
    my_name = next((c["name"] for c in cities if c["key"] == private_city), private_city)
    if mine and private_first_run:
        open_now = [s for s in mine["sessions"] if s["available"]]
        lines = [describe(s) for s in open_now] or ["No open seats right now."]
        notify(private_topic, "CELPIP tracker is on ✅",
               f"Watching {my_name}. {len(mine['sessions'])} sessions listed, {len(open_now)} open:\n"
               + "\n".join(lines[:8]), tags="white_check_mark", click=FIND_PAGE)
        state["private_started"] = today
        state["last_summary"] = today
    elif "private_started" not in state and state.get("last_summary"):
        state["private_started"] = state["last_summary"]  # upgraded from the Lagos-only version

    if mine and state.get("last_summary") != today and now.hour >= 8:
        open_now = [s for s in mine["sessions"] if s["available"]]
        msg = (f"{len(open_now)} open session(s) in {my_name}. Earliest: {describe(open_now[0])}" if open_now
               else f"Still no open seats in {my_name}. Latest listed date: "
               + (mine["sessions"][-1]["date"] if mine["sessions"] else "none"))
        notify(private_topic, "CELPIP daily check", msg, priority="low", tags="eyes", click=FIND_PAGE)
        state["last_summary"] = today

    # ---- daily Duolingo-style study reminders (public study channel + private) ----
    send_study_reminders(now, state, study_topic, private_topic, app_url)

    if failures and len(failures) == len(cities):
        state["fail_count"] = state.get("fail_count", 0) + 1
        if state["fail_count"] == 6:  # about 18 hours of complete failures
            notify(private_topic, "CELPIP tracker can't reach the site",
                   f"The last {state['fail_count']} checks all failed. Check celpip.ca manually.", tags="warning")
    else:
        state["fail_count"] = 0

    save_json(STATE_FILE, state)
    if x_queue:
        save_json(X_QUEUE_FILE, x_queue)
    if out_cities:
        save_json(STATUS_FILE, {
            "checked_at": now.isoformat(timespec="minutes"),
            "study_topic": study_topic,
            "cities": out_cities,
        })


if __name__ == "__main__":
    main()
