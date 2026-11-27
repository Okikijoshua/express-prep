#!/usr/bin/env python3
"""
CELPIP Lagos slot tracker.

Reads the public "Find a Test Date" list on celpip.ca (the same data the
website shows, no login needed) for CELPIP-General in Lagos region
(Lagos Island / Victoria Island and Ojo), compares it with the last run,
and sends a phone push notification through ntfy.sh when:
  * a session has open seats that did not have them before, or
  * new test dates are released (later than anything seen before).

It also writes app/status.json so the study app can show the latest list,
and sends one "still watching" summary a day so you know it is alive.

Only the Python standard library is used.
Settings come from environment variables (see README):
  NTFY_TOPIC   required to send notifications (keep it secret)
  NTFY_SERVER  optional, default https://ntfy.sh
  CELPIP_CITY  optional: "" (both, default), "Lagos" or "Ojo"
"""

import datetime as dt
import html
import json
import os
import re
import sys
import urllib.parse
import urllib.request

ENDPOINT = "https://www.celpip.ca/wp-content/themes/celpip/api/ajax-get-test-dates.php"
FIND_PAGE = "https://www.celpip.ca/take-celpip/find-a-test-date/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE_FILE = os.path.join(ROOT, "tracker", "state.json")
STATUS_FILE = os.path.join(ROOT, "app", "status.json")
LAGOS_TZ = dt.timezone(dt.timedelta(hours=1))
MONTHS = {m: i for i, m in enumerate(
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], 1)}


def fetch_sessions(city=""):
    form = [
        ("online", ""), ("testCountry", "Nigeria"), ("testRegion", "Lagos"),
        ("testCity", city), ("testType[]", "CELPIP-G"), ("testDate[]", "all"),
        ("show", "500"), ("pageNum", "1"),
    ]
    req = urllib.request.Request(
        ENDPOINT,
        data=urllib.parse.urlencode(form).encode(),
        headers={
            "User-Agent": "Mozilla/5.0 (personal CELPIP date reminder; checks a few times a day)",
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
        _weekday, mon, day = parts[0], parts[1], parts[2]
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


def short_place(s):
    return "Ojo (LASU)" if "Ojo" in s["address"] or "LASU" in s["centre"] else "VI / Lagos Island"


def describe(s):
    d = dt.date.fromisoformat(s["date"])
    return f"{d.strftime('%a %d %b %Y')} {s['time']} – {short_place(s)} – {s['price']}"


def notify(title, message, priority="default", tags="calendar", click=None):
    topic = os.environ.get("NTFY_TOPIC", "").strip()
    if not topic:
        print(f"[no NTFY_TOPIC set] {title}\n{message}\n")
        return
    server = os.environ.get("NTFY_SERVER", "https://ntfy.sh").rstrip("/")
    headers = {"Title": title.encode("utf-8"), "Priority": priority, "Tags": tags}
    if click:
        headers["Click"] = click
    req = urllib.request.Request(f"{server}/{topic}", data=message.encode("utf-8"),
                                 headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=30) as r:
        print("notified:", r.status, title)


def load_state():
    try:
        with open(STATE_FILE) as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
        f.write("\n")


def main():
    city = os.environ.get("CELPIP_CITY", "").strip()
    try:
        sessions = fetch_sessions(city)
    except Exception as e:  # network / site change
        print("fetch failed:", e, file=sys.stderr)
        state = load_state()
        state["fail_count"] = state.get("fail_count", 0) + 1
        if state["fail_count"] == 6:  # roughly 3 hours of failures in a row
            notify("CELPIP tracker can't reach the site",
                   f"The last {state['fail_count']} checks failed ({e}). Check the site manually.",
                   tags="warning")
        save_json(STATE_FILE, state)
        return

    now = dt.datetime.now(LAGOS_TZ)
    state = load_state()
    first_run = "seen" not in state
    seen = set(state.get("seen", []))
    was_open = set(state.get("open", []))
    latest_before = state.get("latest_date", "")

    open_now = [s for s in sessions if s["available"]]
    newly_open = [s for s in open_now if s["id"] not in was_open]
    new_dates = sorted({s["date"] for s in sessions if s["id"] not in seen and s["date"] > latest_before})

    if first_run:
        lines = [describe(s) for s in open_now] or ["No open seats right now."]
        notify("CELPIP tracker is on ✅",
               f"Watching Lagos (VI + Ojo). {len(sessions)} sessions listed, {len(open_now)} open:\n"
               + "\n".join(lines[:8]), tags="white_check_mark", click=FIND_PAGE)
    else:
        if newly_open:
            lines = [describe(s) for s in newly_open[:8]]
            notify(f"🎯 CELPIP seat open in Lagos ({len(newly_open)})",
                   "Book fast:\n" + "\n".join(lines),
                   priority="urgent", tags="rotating_light",
                   click=newly_open[0]["register_url"] or FIND_PAGE)
        if new_dates:
            first, last = new_dates[0], new_dates[-1]
            span = first if first == last else f"{first} to {last}"
            notify("📅 New CELPIP dates released (Lagos)",
                   f"New sessions listed for {span}. "
                   f"{sum(1 for s in sessions if s['date'] in new_dates and s['available'])} of them have seats.",
                   priority="high", tags="calendar", click=FIND_PAGE)

    # one daily "still alive" summary at/after 08:00 Lagos time
    today = now.date().isoformat()
    if not first_run and state.get("last_summary") != today and now.hour >= 8:
        nxt = open_now[0] if open_now else None
        msg = (f"{len(open_now)} open session(s). Earliest: {describe(nxt)}" if nxt
               else "Still no open seats. Latest listed date: "
               + (sessions[-1]["date"] if sessions else "none"))
        notify("CELPIP daily check", msg, priority="low", tags="eyes", click=FIND_PAGE)
        state["last_summary"] = today

    # one evening study reminder (19:00+ Lagos time)
    if not first_run and state.get("last_study_ping") != today and now.hour >= 19:
        notify("📚 Daily test time",
               "Open the study app: today's CELPIP set + French cards & quiz (about 30–40 min).",
               tags="books", click=os.environ.get("APP_URL") or None)
        state["last_study_ping"] = today

    state.update({
        "seen": sorted(i for i in seen | {s["id"] for s in sessions} if i[:10] >= today),
        "open": sorted(s["id"] for s in open_now),
        "latest_date": max([latest_before] + [s["date"] for s in sessions]),
        "fail_count": 0,
    })
    if first_run:
        state["last_summary"] = today
    save_json(STATE_FILE, state)
    save_json(STATUS_FILE, {
        "checked_at": now.isoformat(timespec="minutes"),
        "open_count": len(open_now),
        "sessions": sessions,
    })
    print(f"{now:%Y-%m-%d %H:%M} sessions={len(sessions)} open={len(open_now)} "
          f"newly_open={len(newly_open)} new_dates={len(new_dates)}")


if __name__ == "__main__":
    main()
