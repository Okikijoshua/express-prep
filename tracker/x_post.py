#!/usr/bin/env python3
"""
Sends the posts queued by check_celpip.py to X (Twitter).

X logins last about two hours and renew with a refresh token that works only
once, so every run must store the new one before posting. It is stored in
tracker/x_token.enc, encrypted (AES-256) with the app's client secret, which
lives only in GitHub's secrets. The first token comes from tools/x_connect.py.

Posts contain no links on purpose: X charges far more for a post with a link.

Environment: X_CLIENT_ID, X_CLIENT_SECRET, X_REFRESH_TOKEN, NTFY_TOPIC (for
private failure alerts). DRY_RUN=1 prints the posts instead.
"""

import base64
import datetime as dt
import hashlib
import json
import os
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
QUEUE_FILE = os.path.join(HERE, "x_queue.json")
TOKEN_FILE = os.path.join(HERE, "x_token.enc")
API = "https://api.x.com/2"
LIMIT = 280


# ---------- writing the post ----------

def weight(text):
    """Length as X counts it: emoji and most symbols count as two."""
    light = ((0, 4351), (8192, 8205), (8208, 8223), (8242, 8247))
    return sum(1 if any(a <= ord(c) <= b for a, b in light) else 2 for c in text)


def short_day(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d:%a} {d.day} {d:%b}"


def compose(city, sessions, new_dates, now):
    from check_celpip import place
    n = len(sessions)
    fresh_dates = {s["date"] for s in sessions} & set(new_dates)
    if fresh_dates:
        head = f"📅 New CELPIP dates in {city}: {n} session{'s' * (n != 1)} with seats"
    else:
        head = f"🎯 CELPIP seats open in {city}: {n} session{'s' * (n != 1)}"
    clock = now.strftime("%I:%M %p").lstrip("0")
    foot = f"Seen {now.day} {now:%b}, {clock}. Seats go fast: book on the official CELPIP website. #CELPIP"
    lines = [f"- {short_day(s['date'])}, {s['time'].lstrip('0')}, {place(s)}" for s in sessions]
    for shown in range(min(4, n), -1, -1):
        body = lines[:shown] + ([f"+ {n - shown} more"] if shown < n else [])
        text = "\n".join([head, "", *body, "", foot])
        if weight(text) <= LIMIT:
            return text
    return head


# ---------- talking to X ----------

def openssl(args, data):
    return subprocess.run(
        ["openssl", "enc", "-aes-256-cbc", "-pbkdf2", "-iter", "200000", "-a", "-A",
         "-pass", "env:X_CLIENT_SECRET", *args],
        input=data, capture_output=True, check=True).stdout


def seed_id():
    return hashlib.sha256(os.environ["X_REFRESH_TOKEN"].encode()).hexdigest()[:16]


def load_token():
    """The stored token, unless x_connect.py has been run again since."""
    try:
        with open(TOKEN_FILE, "rb") as f:
            saved = json.loads(openssl(["-d"], f.read().strip()))
        if saved["seed"] == seed_id():
            return saved["token"]
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError):
        pass
    return os.environ["X_REFRESH_TOKEN"]


def store_token(token):
    with open(TOKEN_FILE, "wb") as f:
        f.write(openssl(["-salt"], json.dumps({"seed": seed_id(), "token": token}).encode()) + b"\n")
    git = lambda *a: subprocess.run(["git", *a], cwd=os.path.dirname(HERE), check=True)
    git("add", "tracker/x_token.enc")
    git("commit", "-q", "-m", "tracker: renew X login")
    git("pull", "-q", "--rebase")
    git("push", "-q")


def call(url, data, headers):
    req = urllib.request.Request(url, data=data, method="POST",
                                 headers={"User-Agent": "express-prep-alerts", **headers})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"X answered {e.code}: {e.read().decode(errors='replace')[:200]}") from None


def renew(refresh_token):
    basic = base64.b64encode(f"{os.environ['X_CLIENT_ID']}:{os.environ['X_CLIENT_SECRET']}".encode()).decode()
    got = call(f"{API}/oauth2/token",
               urllib.parse.urlencode({"grant_type": "refresh_token", "refresh_token": refresh_token}).encode(),
               {"Authorization": f"Basic {basic}", "Content-Type": "application/x-www-form-urlencoded"})
    return got["access_token"], got["refresh_token"]


def main():
    with open(QUEUE_FILE) as f:
        queue = json.load(f)
    if os.environ.get("DRY_RUN"):
        for text in queue:
            print(f"[X dry run, {weight(text)}/280]\n{text}\n")
        return
    if not all(os.environ.get(k) for k in ("X_CLIENT_ID", "X_CLIENT_SECRET", "X_REFRESH_TOKEN")):
        print("X is not connected yet; nothing posted.")
        return
    sent = 0
    try:
        access, refresh = renew(load_token())
        store_token(refresh)
        for text in queue:
            call(f"{API}/tweets", json.dumps({"text": text}).encode(),
                 {"Authorization": f"Bearer {access}", "Content-Type": "application/json"})
            sent += 1
        print(f"posted {sent} to X")
    except Exception as e:  # ntfy alerts have already gone out; X must not break the tracker
        print("X posting failed:", e, file=sys.stderr)
        from check_celpip import notify
        notify(os.environ.get("NTFY_TOPIC", "").strip(), "X posting failed",
               f"{sent} of {len(queue)} posts sent. {e}\nIf this repeats, check credits in the X "
               "developer console or run tools/x_connect.py again.", tags="warning")


if __name__ == "__main__":
    main()
