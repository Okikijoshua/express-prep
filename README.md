# Express Prep: CELPIP + French study app, with CELPIP Lagos date alerts

There are two parts. Both are free.

1. **Test-date tracker.** Every 3 hours a GitHub job checks celpip.ca for CELPIP-General sessions in Lagos: Dragnet in Victoria Island, and LASU in Ojo. It sends a push notification to **both phones** when:
   - a session that was full now has seats (🎯 urgent), or
   - new test dates are released (📅).
   You also get a "daily check" message each morning, so you know it's still running, and a 📚 study reminder at about 7 pm.
2. **Study app (Express Prep).** You install it from a web link onto the Samsung and the iPhone 15. No app store is needed. Each phone keeps its own progress. The app gives you a daily test:
   - French flashcards with spaced repetition. The phone reads each word aloud.
   - A 10-question French quiz.
   - A CELPIP Reading set and a CELPIP Listening set. In Listening, the phone reads the conversation aloud.
   - A CELPIP Writing task (with a timer and word count) or a Speaking task (with prep and speaking timers, and a recording you can play back). These two alternate by day.
   - A "Test dates" screen showing the latest open Lagos sessions, with Book buttons.

---

## One-time setup

### Step 1: Install ntfy on both phones (for notifications)
1. Install **ntfy** from the Google Play Store (Samsung) and from the App Store (iPhone).
2. In ntfy on **both** phones, tap **+** and subscribe to your secret topic name. Leave the server as the default, `ntfy.sh`. Anyone who knows the topic name can read the alerts, so keep it private.
3. On Samsung, allow notifications for ntfy. For alerts to arrive on time, also go to **Settings → Apps → ntfy → Battery** and choose **Unrestricted**.

### Step 2: GitHub repository settings
- **Settings → Secrets and variables → Actions → Secrets:** add `NTFY_TOPIC` with your topic name.
- Optional, under **Variables:** add `APP_URL`, set to your app link, so the evening reminder opens the app when tapped.
- **Settings → Pages → Source:** choose **GitHub Actions**.
- **Settings → Actions → General → Workflow permissions:** choose **Read and write permissions**.
- On the **Actions** tab, run **CELPIP Lagos tracker**, then **Publish study app**. Both phones should get **"CELPIP tracker is on ✅"**.

### Step 3: Install the app on both phones
The app link is `https://<your-github-username>.github.io/express-prep/`.
- **iPhone 15:** Open the link in **Safari** (not Chrome). Tap **Share → Add to Home Screen → Add**.
- **Samsung:** Open the link in **Chrome** or **Samsung Internet**. Tap **⋮ → Add to Home screen / Install app**.

Open it from the home-screen icon. It works offline after the first open.

---

## Things to know
- **Book fast.** When the 🎯 alert arrives, tap it to go straight to registration. Lagos seats sell out quickly.
- **If the tracker gets blocked:** celpip.ca is protected by Cloudflare, which sometimes shows bots a "checking your browser" page. The tracker doesn't try to get around this. If 6 checks in a row fail, you'll get a "can't reach the site" alert. If that keeps happening, run the tracker from your own computer, which usually isn't blocked. On a Mac, open Terminal, type `crontab -e`, and add this line, changing the topic:
  ```
  17 */3 * * * NTFY_TOPIC=your-topic /usr/bin/python3 "$HOME/Documents/Claude Code/express-prep/tracker/check_celpip.py"
  ```
- **Only one centre:** to watch only Ojo or only Lagos Island, add a repository variable `CELPIP_CITY` set to `Ojo` or `Lagos`, and add `CELPIP_CITY: ${{ vars.CELPIP_CITY }}` under `env:` in `.github/workflows/celpip-tracker.yml`.
- **Listening and French audio** use your phone's built-in voices. On iPhone, turn off silent mode. For better French voices, go to **Settings → Accessibility → Spoken Content → Voices → French** and download "Amélie (Canada)" or an "Enhanced" voice.
- **Progress** is stored on each phone. Use **Progress → Download backup** now and then.
- **Writing feedback:** copy your answer and paste it into Claude with "Score this CELPIP task on the CLB scale and correct my mistakes."
- Also do the free official practice tests on celpip.ca. They are the closest thing to the real exam.

## Files
- `tracker/check_celpip.py`: the date checker (Python standard library only)
- `.github/workflows/celpip-tracker.yml`: runs the checker every 3 hours
- `.github/workflows/pages.yml`: publishes `app/` as the website
- `app/`: the study app (`index.html`, `app.js`, and the content in `data/celpip.js` and `data/french.js`)
- `tools/make_icons.py`: regenerates the app icons
