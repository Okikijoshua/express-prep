# Express Prep: CELPIP + French study app, with CELPIP seat alerts for Nigeria

- **Home page:** https://expressprep.pages.dev
- **Study app:** https://expressprep.pages.dev/app/

Both are hosted free on Cloudflare Pages, which publishes the `app/` folder automatically on every push. The old link https://okikijoshua.github.io/express-prep/ still works as a backup.

Phones that installed the app before it moved to `/app/` still work: opening the home-screen icon goes straight to the app.

There are two parts. Both are free.

1. **Seat tracker.** Every 3 hours a GitHub job checks celpip.ca for CELPIP-General sessions in **Lagos, Abuja, Port Harcourt and Asaba**.
   - **Public channel per city.** Anyone can subscribe. It sends 🎯 when a full session gets seats, and 📅 when new dates are released. Nothing else.
   - **Public daily study channel (`express-prep-study-89e2j`).** Anyone can subscribe for Duolingo-style daily nudges: a varied evening study reminder around **7 pm** and a late-night "save your streak" nudge around **10 pm** (Lagos time, WAT), opening straight to Today.
   - **Private channel** (yours, set as the `NTFY_TOPIC` secret). It sends the same alerts for your city (Lagos by default), plus "tracker is on" on the first run, a morning "daily check", and the daily 7 pm + 10 pm study nudges.
2. **Study app (Express Prep).** You install it from a web link onto any phone. No app store is needed. Each phone keeps its own progress.
   - **Until your CELPIP date:** about 70% English and 30% French each day, around 45 minutes. Days alternate between:
     - Listening + Writing
     - Reading + Listening + Speaking + vocabulary
     French cards and a short quiz come every day.
   - **Day before / test day:** a light-day reminder, then a "no studying" card.
   - **After the CELPIP date:** 100% French, around 48 minutes: the unit lesson, flashcards, a quiz, listen-and-repeat speaking, and short writing.
   - **Daily reminders screen:** tap the bell on **Today** (or go to **Progress → Daily study reminders**) to subscribe to the 7 pm / 10 pm ntfy study channel, download a repeating `.ics` calendar alarm at any custom time, or turn on in-app streak-at-risk banners and browser alerts.
   - **Test dates screen:** choose your city, see open sessions with Book buttons, and subscribe to or share that city's alerts.

The first time someone opens the app, the **Today** screen asks for their CELPIP date. Each person sets their own.

---

## Public alert channels (share these)

| City | ntfy channel |
|---|---|
| Lagos | `celpip-seats-lagos-89e2j` |
| Abuja | `celpip-seats-abuja-89e2j` |
| Port Harcourt | `celpip-seats-portharcourt-89e2j` |
| Asaba | `celpip-seats-asaba-89e2j` |
| **Daily study reminders (7 pm + 10 pm WAT)** | `express-prep-study-89e2j` |

To subscribe: install **ntfy** ([Android](https://play.google.com/store/apps/details?id=io.heckel.ntfy) · [iPhone](https://apps.apple.com/app/ntfy/id1625396347)), tap **+**, and enter the channel name. Leave the server as `ntfy.sh`. The **Test dates** screen in the app has Copy, Open in ntfy and Share buttons for each city.

**Note:** on the free ntfy.sh service, anyone who knows a channel name can also *post* to it. A prank message is possible, though unlikely. The **Book** buttons in the app always come from celpip.ca, so check there before paying. To stop that, reserve the names with an ntfy.sh paid plan or run your own ntfy server.

---

## Posting to X (Twitter)

The tracker can also post every opening to an X account: one post per city per check, listing up to 4 sessions. It stays off until the account is connected.

1. Create the alerts account on X. In its settings turn on the **Automated** label, linked to your personal account, and say in the bio that it is a bot and who runs it.
2. Signed in as that account, open the X developer console, add credits, and create an app: permissions **Read and write**, type **Web App, Automated App or Bot**, callback URL `http://127.0.0.1:8765/callback`.
3. Run `python3 tools/x_connect.py` and paste in the Client ID and Client Secret. It shows an intro post, and once you type yes it publishes it as a test and turns posting on. Pin that post.

- Posts have no links on purpose: X charges about 13 times more for a post with a link. Put the app link in the bio.
- To stop posting, delete the `X_CLIENT_ID` secret on GitHub.
- The login renews itself and is kept encrypted in `tracker/x_token.enc`; the key is only in GitHub's secrets.

---

## Setting up a phone
1. Install **ntfy** and subscribe to the channel you want: your private one, or a public city channel.
   - On Samsung, also go to **Settings → Apps → ntfy → Battery → Unrestricted**, so alerts aren't delayed.
2. Open **https://expressprep.pages.dev/app/**.
   - **iPhone:** use **Safari**, then tap **Share → Add to Home Screen**.
   - **Android:** use **Chrome**, then tap **⋮ → Install app** (or **Add to Home screen**).
3. Open the app from the home screen, then enter your CELPIP date on **Today**.

---

## Maintenance (already set up on GitHub)
- **Secret** `NTFY_TOPIC`: your private channel.
- **Variable** `APP_URL`: the link the study reminders open (`https://expressprep.pages.dev/app/#today`).
- **Optional variable** `STUDY_TOPIC`: overrides the public daily study reminder channel (default `express-prep-study-89e2j`).
- **Optional variable** `PRIVATE_CITY`: which city your private channel follows (`lagos`, `abuja`, `port-harcourt` or `asaba`). Add `PRIVATE_CITY: ${{ vars.PRIVATE_CITY }}` under `env:` in `.github/workflows/celpip-tracker.yml` to use it.
- **Add a city:** add a line to `tracker/cities.json`, using the country and region names exactly as they appear in the filter on celpip.ca, plus a new channel name. All cities are checked in one run with a pause between each, so celpip.ca only gets a few requests every 3 hours, however many people subscribe.
- **If the tracker gets blocked:** celpip.ca is protected by Cloudflare. The tracker doesn't try to get around it. If every city fails for 6 runs in a row (about 18 hours), your private channel gets a "can't reach the site" alert. You can also run the checker from your own Mac:
  ```
  17 */3 * * * NTFY_TOPIC=your-topic /usr/bin/python3 "$HOME/Documents/Claude Code/express-prep/tracker/check_celpip.py"
  ```
- **Test without sending anything:** `DRY_RUN=1 python3 tracker/check_celpip.py` prints the notifications instead of sending them. This still updates `tracker/state.json`, so run it on a copy.

## Study tips
- **Listening and French audio** use the phone's built-in voices. On iPhone, turn off silent mode. For better French, go to **Settings → Accessibility → Spoken Content → Voices → French** and download "Amélie (Canada)" or an "Enhanced" voice.
- **Progress** is stored on each phone. Use **Progress → Download backup** now and then.
- **Feedback on your writing:** paste your answer into Claude with "Score this CELPIP task on the CLB scale and correct my mistakes", or "Correct my French and explain each mistake simply".
- Also do the free official practice tests on celpip.ca. They are the closest thing to the real exam.

## Files
- `tracker/check_celpip.py`: the seat checker (Python standard library only)
- `tracker/x_post.py`: sends the queued posts to X
- `tools/x_connect.py`: connects the X account (run once)
- `tracker/cities.json`: the cities and their public channel names
- `.github/workflows/celpip-tracker.yml`: runs the checker every 3 hours
- `.github/workflows/pages.yml`: publishes `app/` to the backup GitHub Pages link (Cloudflare Pages publishes the main link by itself)
- `app/app/`: the study app (`index.html`, `app.js`, and the content in `data/celpip.js` and `data/french.js`)
- `site/`: the home page (React, Tailwind, GSAP, Lenis). Edit it in `site/src`, then run `npm install` (first time only) and `npm run build` inside `site/`. The build copies the page into `app/` (`index.html`, `assets/`, `sw.js`); commit those files too, because Cloudflare doesn't run a build.
  - Hero background: "Background Paths" by Kokonut UI (MIT), as listed on 21st.dev.
  - Headline animation: SplitText from React Bits.
- `tools/make_icons.py`: redraws the app icons (needs Pillow and the Playfair Display font file; usage is at the top of the script)
