#!/usr/bin/env python3
"""
Connects the alerts account on X to the tracker. Run once, on your own computer:

    python3 tools/x_connect.py

Before running it, in the X developer console create an app with:
  - permissions: Read and write
  - type: Web App / Automated App (confidential client)
  - callback URL: http://127.0.0.1:8765/callback
and sign in to x.com as the ALERTS account, not your personal one.

It asks for the OAuth 2.0 Client ID and Client Secret, opens X for approval,
and saves everything as GitHub secrets. Nothing is printed or written to disk.
"""

import base64
import getpass
import hashlib
import http.server
import json
import os
import secrets
import shutil
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

REPO = "Okikijoshua/express-prep"
CALLBACK = "http://127.0.0.1:8765/callback"
GH = shutil.which("gh") or os.path.expanduser("~/.local/bin/gh")
GH_ENV = dict(os.environ)
if os.path.isdir(os.path.expanduser("~/.gh")):
    GH_ENV.setdefault("GH_CONFIG_DIR", os.path.expanduser("~/.gh"))


INTRO = ("Automated alerts for CELPIP test seats in Lagos, Abuja, Port Harcourt and Asaba. "
         "I post when seats open or new dates are released. Unofficial: always book on the "
         "official CELPIP website.")


def request(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers={"User-Agent": "express-prep-alerts", **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def wait_for_code(state):
    result = {}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            url = urllib.parse.urlparse(self.path)
            q = urllib.parse.parse_qs(url.query)
            if url.path == "/callback" and q.get("state") == [state]:
                result["code"] = q.get("code", [None])[0]
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(b"Done. You can close this tab and go back to the terminal.")

        def log_message(self, *args):
            pass

    with http.server.HTTPServer(("127.0.0.1", 8765), Handler) as server:
        while "code" not in result:
            server.handle_request()
    return result["code"]


def main():
    subprocess.run([GH, "auth", "status"], env=GH_ENV, check=True, capture_output=True)
    client_id = input("OAuth 2.0 Client ID: ").strip()
    client_secret = getpass.getpass("OAuth 2.0 Client Secret (hidden): ").strip()
    verifier, state = secrets.token_urlsafe(64), secrets.token_urlsafe(24)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    url = "https://x.com/i/oauth2/authorize?" + urllib.parse.urlencode({
        "response_type": "code", "client_id": client_id, "redirect_uri": CALLBACK,
        "scope": "tweet.read tweet.write users.read offline.access", "state": state,
        "code_challenge": challenge, "code_challenge_method": "S256"}, quote_via=urllib.parse.quote)
    print("\nOpen this in the browser that is signed in as the ALERTS account:\n\n" + url + "\n")
    webbrowser.open(url)
    code = wait_for_code(state)
    if not code:
        sys.exit("X did not approve the connection. Nothing was saved.")
    basic = base64.b64encode(f"{client_id}:{client_secret}".encode()).decode()
    token = request("https://api.x.com/2/oauth2/token", urllib.parse.urlencode({
        "grant_type": "authorization_code", "code": code, "redirect_uri": CALLBACK,
        "code_verifier": verifier}).encode(),
        {"Authorization": f"Basic {basic}", "Content-Type": "application/x-www-form-urlencoded"})
    try:
        me = request("https://api.x.com/2/users/me", headers={"Authorization": f"Bearer {token['access_token']}"})
        who = "@" + me["data"]["username"]
    except Exception:
        who = "an account X would not name (check you approved it from the right one)"
    if input(f"Alerts will be posted publicly from {who}.\nAn intro post goes out now as a test:\n\n  {INTRO}\n\nType yes to post it and turn this on: ").strip().lower() != "yes":
        sys.exit("Stopped. Nothing was saved.")
    try:
        request("https://api.x.com/2/tweets", json.dumps({"text": INTRO}).encode(),
                {"Authorization": f"Bearer {token['access_token']}", "Content-Type": "application/json"})
    except urllib.error.HTTPError as e:
        sys.exit(f"X refused the test post ({e.code}): {e.read().decode(errors='replace')[:300]}\n"
                 "Nothing was saved. Check the app has Read and write permission and the account has credits.")
    # The ID goes last: the tracker stays off until it exists.
    for name, value in [("X_CLIENT_SECRET", client_secret), ("X_REFRESH_TOKEN", token["refresh_token"]),
                        ("X_CLIENT_ID", client_id)]:
        subprocess.run([GH, "secret", "set", name, "--repo", REPO], input=value.encode(), env=GH_ENV, check=True)
    print(f"Connected. The tracker will post from {who} the next time seats open.")


if __name__ == "__main__":
    main()
