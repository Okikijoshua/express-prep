/* Express Prep – daily CELPIP + French practice. Everything is stored on this phone (localStorage). */
(() => {
"use strict";
const C = window.CELPIP, F = window.FRENCH;
const KEY = "express-prep-v1";
const STUDY_TOPIC = "express-prep-study-89e2j";
const APP_STUDY_URL = "https://expressprep.pages.dev/app/#today";
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

/* ---------- icons (line icons, 24×24) ---------- */
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  maple: '<path d="M12 2.5 10.2 6.6 7 5.6l.9 4.3-4.4.8 2.7 3.1-1.5 1.9 4.6.4L9 20.5l3-1.4 3 1.4-.3-4.4 4.6-.4-1.5-1.9 2.7-3.1-4.4-.8.9-4.3-3.2 1z"/><path d="M12 19.1V22"/>',
  lang: '<path d="M4 5h9M8.5 3v2M6 5c.6 3.4 2.6 6 6 7.6M11 5c-.8 3.8-3.2 6.8-7 8.4"/><path d="m13 21 4-9 4 9M14.4 18h5.2"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  book: '<path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h5a2 2 0 0 1 2 2v15a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 5.5A2.5 2.5 0 0 0 19 3h-5a2 2 0 0 0-2 2v15a2.5 2.5 0 0 1 2.5-2.5h7z"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/>',
  type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
  target: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
  cap: '<path d="M22 9.5 12 5 2 9.5 12 14z"/><path d="M6 11.5V16c3.5 2.7 8.5 2.7 12 0v-4.5M22 9.5v5"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11V10a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-6.8 0-3.2-2.1-5.7-3.6-7.2-.3 2-1.4 3.2-2.6 3.7.4-3.3-.9-6.7-3.8-9.2.2 3.9-4 6.6-4 11.2C5 19.3 8 22 12 22z"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3.2 2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  lock: '<rect x="4.5" y="11" width="15" height="10.5" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9.5 18h5"/>',
  bag: '<rect x="3" y="7" width="18" height="13.5" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  share: '<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.01"/>',
  download: '<path d="M12 3v13M7 11l5 5 5-5M5 21h14"/>',
  upload: '<path d="M12 21V8M7 13l5-5 5 5M5 3h14"/>',
};
const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const tile = (n, tone) => `<div class="tile tone-${tone}">${ic(n)}</div>`;
function ring(done, total, size = 92, label = "", sub = "") {
  const r = size / 2 - 7, c = 2 * Math.PI * r, pct = total ? Math.min(1, done / total) : 0;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px">
    <circle class="track" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="7"/>
    <circle class="val" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}"/></svg>
    <div class="lbl"><div><b>${label}</b><span>${sub}</span></div></div></div>`;
}
const SKILL = { reading: ["book", "reading", "Reading"], listening: ["headphones", "listening", "Listening"], writing: ["pen", "writing", "Writing"],
  speaking: ["mic", "speaking", "Speaking"], vocab: ["type", "vocab", "Vocabulary"], "french-quiz": ["target", "french", "French quiz"],
  "french-cards": ["layers", "french", "Flashcards"], "french-lesson": ["cap", "lesson", "French lessons"], "french-speaking": ["repeat", "shadow", "French speaking"],
  "french-writing": ["pen", "lesson", "French writing"] };

/* ---------- storage ---------- */
let S;
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
  S.start ||= todayISO();
  S.days ||= {};      // { "2026-11-27": { taskId: {score,total} } }
  S.history ||= [];   // [{date, skill, id, score, total}]
  S.srs ||= {};       // { "fr|en": {box, due, seen} }
  S.drafts ||= {};
  S.settings ||= { celpipDate: "", frenchDate: "" };
  S.settings.reminder ||= { enabled: false, time: "19:00", dismissedOn: "", browserNotifiedOn: "" };
  S.settings.reminder.time ||= "19:00";
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
load();

const dayIndex = () => Math.max(0, daysBetween(S.start, todayISO()));
function markDone(taskId, skill, id, score, total) {
  const t = todayISO();
  (S.days[t] ||= {})[taskId] = { score, total };
  S.history.push({ date: t, skill, id, score, total });
  save();
}
const doneToday = id => !!(S.days[todayISO()] || {})[id];

/* ---------- speech ---------- */
let voices = [];
const loadVoices = () => { voices = speechSynthesis ? speechSynthesis.getVoices() : []; };
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function voiceFor(lang, alt) {
  const pref = lang === "fr" ? ["fr-CA", "fr-FR", "fr"] : ["en-CA", "en-US", "en-GB", "en"];
  for (const p of pref) {
    const list = voices.filter(v => v.lang.replace("_", "-").startsWith(p));
    if (list.length) return list[alt ? Math.min(1, list.length - 1) : 0];
  }
  return null;
}
function speak(text, lang = "fr", { rate = 0.9, alt = false } = {}) {
  return new Promise(res => {
    if (!("speechSynthesis" in window)) return res();
    const u = new SpeechSynthesisUtterance(text);
    const v = voiceFor(lang, alt);
    if (v) u.voice = v;
    u.lang = v ? v.lang : (lang === "fr" ? "fr-CA" : "en-CA");
    u.rate = rate; u.pitch = alt ? 0.8 : 1.05;
    u.onend = u.onerror = () => res();
    speechSynthesis.speak(u);
  });
}
window.sayFr = t => { speechSynthesis && speechSynthesis.cancel(); speak(t, "fr"); };

/* ---------- French SRS ---------- */
const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
const allWords = F.units.flatMap(u => u.words.map(([fr, en]) => ({ fr, en, unit: u.id, key: fr + "|" + en })));
const introduced = () => allWords.filter(w => S.srs[w.key]);
const currentUnit = () => { const intro = introduced(); return intro.length ? Math.max(...intro.map(w => w.unit)) : 1; };
function dueCards() { const t = todayISO(); return allWords.filter(w => S.srs[w.key] && S.srs[w.key].due <= t); }
function newCardsToday() {
  const t = todayISO();
  const introducedToday = allWords.filter(w => S.srs[w.key] && S.srs[w.key].seen === t).length;
  const perDay = S.settings.newPerDayOverride || (phase() === "french" ? 10 : 5);
  const left = Math.max(0, perDay - introducedToday);
  return allWords.filter(w => !S.srs[w.key]).slice(0, left);
}
function grade(w, ok) {
  const c = S.srs[w.key] ||= { box: 0, due: todayISO(), seen: todayISO() };
  c.box = ok ? Math.min(c.box + 1, INTERVALS.length - 1) : 0;
  c.due = addDays(todayISO(), ok ? INTERVALS[c.box] : 0);
  save();
}

/* ---------- today plan ---------- */
// Two phases: until the CELPIP date it's ~70% English / 30% French by time;
// the day after the CELPIP date it switches to French only.
const phase = () => { const d = S.settings.celpipDate; return d && todayISO() > d ? "french" : "english"; };
const quizLength = () => phase() === "french" ? 10 : 6;
function todayPlan() {
  const d = dayIndex();
  const due = dueCards().length, nw = newCardsToday().length;
  const unit = F.units[currentUnit() - 1];
  const fr = phase() === "french";
  const cards = { id: "fr-cards", lang: "fr", min: fr ? 12 : 8, icon: "layers", tone: "french", t: "French flashcards", s: `${due} to review · ${nw} new`, href: "#french/cards" };
  const quiz = { id: "fr-quiz", lang: "fr", min: fr ? 8 : 5, icon: "target", tone: "french", t: "French quiz", s: `${quizLength()} questions · listening + meaning`, href: "#french/quiz" };
  if (fr) return [
    { id: "fr-lesson", lang: "fr", min: 10, icon: "cap", tone: "lesson", t: `Lesson · Unit ${unit.id}`, s: unit.title, href: `#french/unit/${unit.id}` },
    cards, quiz,
    { id: "fr-shadow", lang: "fr", min: 8, icon: "repeat", tone: "shadow", t: "Speak: listen & repeat", s: "Say each sentence aloud 3 times", href: "#french/shadow" },
    { id: "fr-write", lang: "fr", min: 10, icon: "pen", tone: "lesson", t: "Write in French", s: "5 sentences using this unit's words", href: "#french/write" },
  ];
  const r = C.reading[(d / 2 | 0) % C.reading.length];
  const l = C.listening[d % C.listening.length];
  const w = C.writing[(d / 2 | 0) % C.writing.length];
  const sp = C.speaking[(d / 2 | 0) % C.speaking.length];
  const listening = { id: "listening", lang: "en", min: 8, icon: "headphones", tone: "listening", t: "CELPIP Listening", s: `${l.part} · ${l.title}`, href: `#celpip/listening/${l.id}` };
  const english = d % 2 === 0
    ? [listening, { id: "writing", lang: "en", min: 27, icon: "pen", tone: "writing", t: "CELPIP Writing", s: w.type, href: `#celpip/writing/${w.id}` }]
    : [{ id: "reading", lang: "en", min: 12, icon: "book", tone: "reading", t: "CELPIP Reading", s: `${r.part} · ${r.title}`, href: `#celpip/reading/${r.id}` },
       listening,
       { id: "speaking", lang: "en", min: 8, icon: "mic", tone: "speaking", t: "CELPIP Speaking", s: `Task ${sp.task}: ${sp.name}`, href: `#celpip/speaking/${sp.task}` },
       { id: "vocab", lang: "en", min: 4, icon: "type", tone: "vocab", t: "English vocabulary", s: "8 quick words for writing & speaking", href: "#celpip/vocab" }];
  return [...english, cards, quiz];
}
function streak() {
  let n = 0, d = todayISO();
  if (Object.keys(S.days[d] || {}).length < 3) d = addDays(d, -1);
  while (Object.keys(S.days[d] || {}).length >= 3) { n++; d = addDays(d, -1); }
  return n;
}
function countdown(iso) { if (!iso) return ""; const n = daysBetween(todayISO(), iso); return n > 0 ? `${n} days` : n === 0 ? "Today!" : "done"; }
const fmtDate = iso => new Date(iso + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

/* ---------- daily study reminders (Duolingo-style) ---------- */
function parseTimeMinutes(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || "");
  if (!m) return 19 * 60;
  return Math.min(23, +m[1]) * 60 + Math.min(59, +m[2]);
}
function fmtTime12(hhmm) {
  const mins = parseTimeMinutes(hhmm);
  const h = Math.floor(mins / 60), m = mins % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}
const doneCountToday = () => Object.keys(S.days[todayISO()] || {}).length;
const streakGoal = plan => Math.min(3, plan.length);

function buildDailyICS(hhmm) {
  const mins = parseTimeMinutes(hhmm);
  const hh = String(Math.floor(mins / 60)).padStart(2, "0");
  const mm = String(mins % 60).padStart(2, "0");
  const endMins = Math.min(23 * 60 + 59, mins + 45);
  const eh = String(Math.floor(endMins / 60)).padStart(2, "0");
  const em = String(endMins % 60).padStart(2, "0");
  const now = new Date();
  const ymd = todayISO().replace(/-/g, "");
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const url = location.protocol.startsWith("http") ? location.origin + location.pathname + "#today" : APP_STUDY_URL;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Express Prep//Daily Study Reminder//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:express-prep-daily-study@expressprep.pages.dev",
    `DTSTAMP:${stamp}`,
    `DTSTART:${ymd}T${hh}${mm}00`,
    `DTEND:${ymd}T${eh}${em}00`,
    "RRULE:FREQ=DAILY",
    "SUMMARY:🔥 Express Prep — Daily Study",
    `DESCRIPTION:Time for today's CELPIP & French practice. Keep your streak alive! Open: ${url}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Time for today's Express Prep study session! Protect your streak.",
    "TRIGGER:PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
}

function downloadDailyICS(hhmm) {
  const url = URL.createObjectURL(new Blob([buildDailyICS(hhmm)], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "express-prep-daily-reminder.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

async function sendBrowserNotification(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") return false;
  const opts = { body, icon: "icons/icon-192.png?v=2", badge: "icons/icon-192.png?v=2", tag: "express-prep-daily", data: { url: "./#today" } };
  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.showNotification) { await reg.showNotification(title, opts); return true; }
    }
    const n = new Notification(title, opts);
    n.onclick = () => { window.focus(); location.hash = "#today"; n.close(); };
    return true;
  } catch {
    return false;
  }
}

function maybeFireBrowserReminder() {
  const rem = S.settings.reminder;
  const t = todayISO();
  if (!rem || !rem.enabled || rem.browserNotifiedOn === t) return;
  if (S.settings.celpipDate && t === S.settings.celpipDate) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const plan = todayPlan();
  if (!plan.some(p => !doneToday(p.id))) return;
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  if (nowMins < parseTimeMinutes(rem.time)) return;
  const st = streak();
  const needed = Math.max(0, streakGoal(plan) - doneCountToday());
  const title = st > 0 && needed > 0 ? `🔥 Protect your ${st}-day streak!` : "🔥 Time for today's Express Prep";
  const body = st > 0 && needed > 0
    ? `Complete ${needed} more task${needed === 1 ? "" : "s"} before midnight to keep your streak alive.`
    : "Your daily CELPIP & French tasks are waiting on Today.";
  rem.browserNotifiedOn = t;
  save();
  sendBrowserNotification(title, body);
}

function studyReminderBanner(plan) {
  const t = todayISO();
  if (S.settings.celpipDate && t === S.settings.celpipDate) return "";
  const nextTask = plan.find(p => !doneToday(p.id));
  if (!nextTask) return "";
  const rem = S.settings.reminder;
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const remMins = parseTimeMinutes(rem.time);
  const st = streak();
  const needed = Math.max(0, streakGoal(plan) - doneCountToday());
  const hrsLeft = Math.max(1, Math.ceil((24 * 60 - nowMins) / 60));

  // Late-night streak-at-risk nudge (Duolingo-style, from 9:30 PM onward)
  if (nowMins >= 21 * 60 + 30 && st > 0 && needed > 0) {
    return `<div class="card nudge urgent"><div class="callout">${tile("flame", "maple")}<div class="grow">
      <div class="nudge-eyebrow"><span class="pulse-dot"></span>Streak at risk</div>
      <h2>Save your ${st}-day streak!</h2>
      <div class="muted">Less than ${hrsLeft}h left before midnight. Finish ${needed} more task${needed === 1 ? "" : "s"} so today counts.</div>
      <div class="btns" style="margin-top:12px"><a class="btn sm" href="${nextTask.href}">Save my streak</a><a class="btn ghost sm" href="#reminders">${ic("bell")} Reminders</a></div>
    </div></div></div>`;
  }

  // Evening study reminder once the user's chosen time has passed
  if (rem.enabled && nowMins >= remMins) {
    const leftTasks = plan.filter(p => !doneToday(p.id)).length;
    const leftMin = plan.filter(p => !doneToday(p.id)).reduce((a, p) => a + p.min, 0);
    const title = st > 0 && needed > 0 ? `Keep your ${st}-day streak alive` : "Time for today's study session";
    const copy = st > 0 && needed > 0
      ? `Complete ${needed} more task${needed === 1 ? "" : "s"} tonight to lock in day ${st + 1}.`
      : `${leftTasks} task${leftTasks === 1 ? "" : "s"} left (~${leftMin} min). Start a new streak today!`;
    return `<div class="card nudge warn"><div class="callout">${tile("bell", "gold")}<div class="grow">
      <div class="nudge-eyebrow"><span class="pulse-dot"></span>Daily reminder · ${fmtTime12(rem.time)}</div>
      <h2>${title}</h2>
      <div class="muted">${copy}</div>
      <div class="btns" style="margin-top:12px"><a class="btn gold sm" href="${nextTask.href}">Start next task</a><a class="btn ghost sm" href="#reminders">Settings</a></div>
    </div></div></div>`;
  }

  // Gentle one-time-per-day setup prompt if reminders aren't turned on yet
  if (!rem.enabled && rem.dismissedOn !== t) {
    setTimeout(() => {
      const btn = $("#dismiss-rem");
      if (btn) btn.onclick = () => { S.settings.reminder.dismissedOn = todayISO(); save(); route(); };
    });
    return `<div class="card"><div class="callout">${tile("bell", "gold")}<div class="grow">
      <h2>Daily study reminders</h2>
      <div class="muted">Get Duolingo-style nudges at 7 PM and a 10 PM streak saver — even when the app is closed.</div>
      <div class="btns" style="margin-top:12px"><a class="btn gold sm" href="#reminders">${ic("bell")} Turn on</a><button class="btn ghost sm" id="dismiss-rem">Later</button></div>
    </div></div></div>`;
  }
  return "";
}

/* ---------- views ---------- */
const V = {};
let cleanup = null;
function setHeader(title, back, right = "") {
  $("#title").textContent = title;
  $("#back").classList.toggle("hidden", !back);
  $("#hdr").classList.toggle("sub", !!back);
  $("#hdr-right").innerHTML = right;
}

function phaseCard() {
  const s = S.settings, t = todayISO();
  if (!s.celpipDate) {
    setTimeout(() => { const el = $("#setcd"); if (el) el.onchange = e => { S.settings.celpipDate = e.target.value; save(); route(); }; });
    return `<div class="card"><div class="callout">${tile("calendar", "maple")}<div class="grow"><h2>When is your CELPIP test?</h2>
      <div class="muted">Until then, each day is about 70% English and 30% French. The day after your test, the app switches to French only.</div></div></div>
      <div class="btns"><input type="date" id="setcd" style="flex:1"></div></div>`;
  }
  if (t === s.celpipDate) return `<div class="card" style="text-align:center;padding:28px 20px"><div class="tile tone-gold" style="margin:0 auto 12px;width:60px;height:60px;border-radius:20px">${ic("trophy")}</div><h2>CELPIP test day</h2><div class="muted">No studying today. Bring your ID, arrive 30 minutes early, and take a deep breath before Speaking. You've got this.</div></div>`;
  if (t === addDays(s.celpipDate, -1)) return `<div class="card"><div class="callout">${tile("bag", "gold")}<div class="grow"><h2>Test tomorrow</h2><div class="muted">Keep today light: one listening set and some French cards. Check your ID, the test centre address and your travel time, then sleep early.</div></div></div></div>`;
  if (phase() === "french") return `<div class="card"><div class="callout">${tile("spark", "french")}<div class="grow"><h2>French focus</h2><div class="muted">Your CELPIP was on ${fmtDate(s.celpipDate)}, so every day is now 100% French. Goal: NCLC 7 in TEF or TCF Canada.</div></div></div></div>`;
  const n = daysBetween(t, s.celpipDate);
  return `<div class="card countdown"><div class="flag">${ic("maple")}</div><div class="grow"><div class="eyebrow">CELPIP</div><div class="what">${new Date(s.celpipDate + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</div></div>
    <div class="num">${n}<small>days</small></div></div>
    ${s.frenchDate ? `<div class="card countdown"><div class="flag" style="color:var(--t-french);background:color-mix(in srgb,var(--t-french) 12%,transparent)">${ic("lang")}</div><div class="grow"><div class="eyebrow">French exam</div><div class="what">${new Date(s.frenchDate + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</div></div><div class="num">${Math.max(0, daysBetween(t, s.frenchDate))}<small>days</small></div></div>` : ""}`;
}

V.today = () => {
  setHeader("Today", false, `<a class="hdr-btn" href="#reminders" aria-label="Daily study reminders">${ic("bell")}${!S.settings.reminder.enabled ? '<span class="dot"></span>' : ""}</a>`);
  const plan = todayPlan();
  const done = plan.filter(p => doneToday(p.id)).length;
  const total = plan.reduce((a, p) => a + p.min, 0);
  const en = plan.filter(p => p.lang === "en").reduce((a, p) => a + p.min, 0);
  const enPct = Math.round(en / total * 100);
  const h = new Date().getHours();
  const greet = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const left = plan.filter(p => !doneToday(p.id)).reduce((a, p) => a + p.min, 0);
  const st = streak();
  const score = (p) => { const r = S.days[todayISO()][p.id]; return `${r.score}/${r.total}`; };
  setTimeout(maybeFireBrowserReminder);
  return `
  <section class="hero">
    <div class="hero-top">
      <div class="grow">
        <div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</div>
        <h2>${greet}</h2>
        <div class="sub">${done === plan.length ? (st > 0 ? `Streak safe! ${st} day${st === 1 ? "" : "s"} in a row.` : "Everything done today. Superb work.") : `Day ${dayIndex() + 1} of your plan · ${left} min to go`}</div>
      </div>
      ${ring(done, plan.length, 92, `${done}/${plan.length}`, "done")}
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><b>${ic("flame")}${st}</b><span>day streak</span></div>
      <div class="hero-stat"><b>${ic("clock")}${total}</b><span>min today</span></div>
      <div class="hero-stat"><b>${ic("layers")}${introduced().length}</b><span>French words</span></div>
    </div>
    <div class="mix">
      <div class="mixbar">${en ? `<i class="en" style="width:${enPct}%"></i>` : ""}<i class="fr" style="width:${100 - enPct}%"></i></div>
      <div class="mixlegend">${en ? `<span>English ${enPct}%</span>` : "<span></span>"}<span class="fr">French ${100 - enPct}%</span></div>
    </div>
  </section>
  ${studyReminderBanner(plan)}
  ${phaseCard()}
  <div class="section-title"><span>Today's plan</span><span>${plan.length} tasks</span></div>
  <div class="card tasks">
    ${plan.map(p => `<a class="task ${doneToday(p.id) ? "done" : ""}" href="${p.href}">
      ${tile(p.icon, p.tone)}
      <div class="grow"><div class="t">${esc(p.t)}</div><div class="s">${doneToday(p.id) ? `Done · score ${score(p)}` : esc(p.s)}</div></div>
      <div class="meta"><span class="dur">${p.min} min</span><span class="tick">${ic("check")}</span></div></a>`).join("")}
  </div>
  ${phase() === "english" ? `<div class="section-title"><span>Extra</span></div>
    <a class="card task" href="#french/unit/${currentUnit()}" style="padding:16px">${tile("cap", "lesson")}
    <div class="grow"><div class="t">French lesson · Unit ${currentUnit()}</div><div class="s">${esc(F.units[currentUnit() - 1].title)}</div></div><span class="chev" style="color:var(--faint)">${ic("right")}</span></a>` : ""}`;
};

/* ----- CELPIP ----- */
V.celpip = (sub, id) => {
  if (sub === "reading" && id) return readingView(C.reading.find(x => x.id === id));
  if (sub === "listening" && id) return listeningView(C.listening.find(x => x.id === id));
  if (sub === "writing" && id) return writingView(C.writing.find(x => x.id === id));
  if (sub === "speaking" && id) return speakingView(C.speaking.find(x => String(x.task) === id));
  if (sub === "vocab") return vocabQuizView();
  setHeader("CELPIP");
  const best = (skill, id) => { const h = S.history.filter(x => x.skill === skill && x.id === id); return h.length ? `<span class="chip good">${ic("check")}${h[h.length - 1].score}/${h[h.length - 1].total}</span>` : `<span class="chip">New</span>`; };
  const section = (key, title, items, href, label, sub, bestKey) => `
    <div class="card"><div class="card-head">${tile(SKILL[key][0], SKILL[key][1])}<h2>${title}</h2><span class="chip count">${items.length} sets</span></div>
    <div class="list">${items.map(x => `<a href="${href(x)}"><div class="grow"><div class="lt">${esc(label(x))}</div><div class="ls">${esc(sub(x))}</div></div>${best(key, bestKey(x))}</a>`).join("")}</div></div>`;
  return `
  <section class="hero" style="padding-bottom:18px">
    <div class="eyebrow">CELPIP-General</div>
    <h2>Aim for CLB 9+</h2>
    <div class="sub">One sitting, about 3 hours, on a computer. CLB 9 in every skill earns the most Express Entry points.</div>
    <div class="hero-stats">
      <div class="hero-stat"><b>${ic("headphones")}47</b><span>min listening</span></div>
      <div class="hero-stat"><b>${ic("book")}55</b><span>min reading</span></div>
      <div class="hero-stat"><b>${ic("pen")}53</b><span>min writing</span></div>
    </div>
  </section>
  ${section("reading", "Reading", C.reading, r => `#celpip/reading/${r.id}`, r => r.title, r => r.part.replace("Reading ", ""), r => r.id)}
  ${section("listening", "Listening", C.listening, r => `#celpip/listening/${r.id}`, r => r.title, r => r.part.replace("Listening ", ""), r => r.id)}
  ${section("writing", "Writing", C.writing, r => `#celpip/writing/${r.id}`, r => r.prompt.split("\n")[0].slice(0, 64) + "…", r => r.type, r => r.id)}
  ${section("speaking", "Speaking", C.speaking, r => `#celpip/speaking/${r.task}`, r => `Task ${r.task} · ${r.name}`, r => `${r.prep}s prep · ${r.speak}s speaking`, r => String(r.task))}
  <a class="card task" href="#celpip/vocab" style="padding:16px">${tile("type", "vocab")}<div class="grow"><div class="t">Vocabulary & linking words</div><div class="s">${C.vocab.length} high-value words for writing and speaking</div></div><span style="color:var(--faint)">${ic("right")}</span></a>
  <div class="card callout">${tile("info", "gold")}<div class="muted grow">Also take the free official practice tests on celpip.ca. They're the closest thing to the real exam. Do at least two full, timed tests before test day.</div></div>`;
};

function mdTable(text) {
  // render simple markdown tables inside passages, escape everything else
  const lines = text.split("\n"); let out = "", tbl = [];
  const flush = () => { if (!tbl.length) return; const rows = tbl.filter(r => !/^\|[-| ]+\|$/.test(r)).map(r => r.split("|").slice(1, -1).map(c => c.trim()));
    out += `<table class="md">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</table>`; tbl = []; };
  for (const l of lines) { if (l.trim().startsWith("|")) tbl.push(l.trim()); else { flush(); out += esc(l) + "\n"; } }
  flush(); return out;
}

// Shuffle answer options so the correct answer isn't always in the same place.
// Lists that have a natural order stay as they are: paragraph letters (A–E),
// and option lists shared by several questions (e.g. the plans in a table).
function mixQuestions(qs) {
  const key = q => q.options.join("|");
  return qs.map(q => {
    const ordered = q.options.every(o => o.length <= 2) || qs.filter(x => key(x) === key(q)).length > 1;
    if (ordered) return q;
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
  });
}
function questionsHTML(qs) {
  return qs.map((q, i) => `<div class="q">${i + 1}. ${esc(q.q)}</div>` + q.options.map((o, j) => `<button class="opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")).join("");
}
function wireQuestions(root, qs, onSubmit) {
  const ans = {};
  root.addEventListener("click", e => {
    const b = e.target.closest(".opt"); if (!b || root.dataset.locked) return;
    const qi = +b.dataset.q; ans[qi] = +b.dataset.o;
    root.querySelectorAll(`.opt[data-q="${qi}"]`).forEach(x => x.classList.toggle("sel", x === b));
  });
  return () => {
    root.dataset.locked = 1; let score = 0;
    qs.forEach((q, i) => {
      root.querySelectorAll(`.opt[data-q="${i}"]`).forEach(x => {
        const o = +x.dataset.o;
        if (o === q.answer) x.classList.add("right");
        else if (o === ans[i]) x.classList.add("wrong");
      });
      if (ans[i] === q.answer) score++;
    });
    onSubmit(score, qs.length, Object.keys(ans).length);
  };
}
function startTimer(el, minutes, onEnd) {
  let left = minutes * 60;
  const tick = () => { el.textContent = `${String(left / 60 | 0).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`; if (left <= 0) { clearInterval(h); onEnd && onEnd(); } left--; };
  tick(); const h = setInterval(tick, 1000);
  return () => clearInterval(h);
}

function readingView(r) {
  setHeader("Reading", true);
  const qs = mixQuestions(r.questions);
  setTimeout(() => {
    const stop = startTimer($("#timer"), r.minutes, () => $("#timer").textContent = "Time's up");
    const submit = wireQuestions($("#qs"), qs, (score, total) => {
      stop(); markDone("reading", "reading", r.id, score, total);
      $("#result").innerHTML = resultBox(score, total);
      $("#submit").disabled = true;
    });
    $("#submit").onclick = submit;
    cleanup = stop;
  });
  return `<div class="card"><div class="row"><div class="grow"><h2>${esc(r.title)}</h2><div class="muted">${esc(r.part)}</div></div><div class="timer" id="timer"></div></div>
    <h3 style="margin-top:16px">Read the text</h3><div class="passage">${mdTable(r.passage)}</div></div>
    <div class="card" id="qs">${questionsHTML(qs)}
    <div class="btns"><button class="btn block" id="submit">Submit answers</button></div><div id="result"></div></div>`;
}
function resultBox(score, total) {
  const pct = score / total;
  const msg = pct === 1 ? "Perfect score." : pct >= .8 ? "Strong — CLB 9+ territory." : pct >= .6 ? "Good. Review the red answers." : "Keep practising. Go over the red answers, then try again tomorrow.";
  return `<div class="card result" style="margin-top:14px">${ring(score, total, 120, `${score}/${total}`, `${Math.round(pct * 100)}%`)}
    <h2 style="margin-top:6px">${pct === 1 ? "Excellent" : pct >= .6 ? "Nice work" : "Good effort"}</h2><div class="muted">${msg}</div>
    <div class="btns" style="justify-content:center"><a class="btn" href="#today">Back to today</a></div></div>`;
}

function listeningView(l) {
  setHeader("Listening", true);
  const qs = mixQuestions(l.questions);
  let played = 0, playing = false;
  setTimeout(() => {
    const play = async () => {
      if (playing) return; playing = true; played++;
      $("#play").disabled = true; $("#play").innerHTML = ic("headphones") + " Playing…";
      const speakers = [...new Set(l.script.map(s => s[0]))];
      for (const [who, line] of l.script) {
        if (!playing) break;
        await speak(line, "en", { rate: 0.95, alt: speakers.indexOf(who) === 1 });
      }
      playing = false;
      $("#play").disabled = false; $("#play").textContent = "↻ Replay (practice only – the real test plays once)";
      $("#qs").classList.remove("hidden");
    };
    $("#play").onclick = play;
    $("#skip").onclick = () => $("#qs").classList.remove("hidden");
    const submit = wireQuestions($("#qs"), qs, (score, total) => {
      markDone("listening", "listening", l.id, score, total);
      $("#result").innerHTML = resultBox(score, total) + `<div class="card"><h3>Transcript</h3>${l.script.map(([w, t]) => `<p><b>${w}:</b> ${esc(t)}</p>`).join("")}</div>`;
      $("#submit").disabled = true;
    });
    $("#submit").onclick = submit;
    cleanup = () => { playing = false; speechSynthesis && speechSynthesis.cancel(); };
  });
  return `<div class="card"><h2>${esc(l.title)}</h2><div class="muted">${esc(l.part)}</div>
    <p class="muted">Your phone reads the conversation aloud. Listen once, like the real test, then answer. Turn up the volume and turn off silent mode on iPhone.</p>
    <div class="btns"><button class="btn block" id="play">${ic("play")} Play recording</button></div>
    <div class="btns"><button class="btn ghost" id="skip">No sound? Show questions</button></div></div>
    <div class="card hidden" id="qs">${questionsHTML(qs)}
    <div class="btns"><button class="btn block" id="submit">Submit answers</button></div><div id="result"></div></div>`;
}

function writingView(w) {
  setHeader("Writing", true);
  const isEmail = w.type.includes("email");
  setTimeout(() => {
    const ta = $("#essay"), wc = $("#wc");
    const count = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; wc.textContent = `${n} words`; wc.className = "chip " + (n >= 150 && n <= 200 ? "good" : n > 200 ? "red" : ""); S.drafts[w.id] = ta.value; save(); };
    ta.value = S.drafts[w.id] || ""; count(); ta.oninput = count;
    let stop = null;
    $("#start").onclick = () => { stop && stop(); stop = startTimer($("#timer"), w.minutes, () => { $("#timer").textContent = "Time's up – finish your sentence"; }); $("#start").textContent = "Restart timer"; ta.focus(); };
    $("#tpl").onclick = () => { if (!ta.value.trim() || confirm("Replace your text with the template?")) { ta.value = isEmail ? C.writingTemplates.email : C.writingTemplates.survey; count(); } };
    $("#finish").onclick = () => {
      const checks = [...document.querySelectorAll("#checklist input")];
      const score = checks.filter(c => c.checked).length;
      markDone("writing", "writing", w.id, score, checks.length);
      stop && stop();
      $("#result").innerHTML = resultBox(score, checks.length);
    };
    cleanup = () => stop && stop();
  });
  return `<div class="card"><div class="row"><div class="grow"><h2>${esc(w.type)}</h2><div class="muted">${w.minutes} minutes · ${w.words} words</div></div><div class="timer" id="timer"></div></div>
    <div class="passage" style="margin-top:10px">${esc(w.prompt)}</div>
    <div class="btns"><button class="btn" id="start">Start ${w.minutes}-min timer</button><button class="btn ghost" id="tpl">Insert structure</button></div></div>
    <div class="card"><div class="row" style="margin-bottom:8px"><b class="grow">Your answer</b><span class="chip" id="wc">0 words</span></div>
    <textarea id="essay" placeholder="Type here… (saved automatically)" autocapitalize="sentences"></textarea></div>
    <div class="card"><h2>Check your work</h2><div class="muted">Tick only what is truly done – this is your score.</div>
    <div id="checklist">${C.writingChecklist.map((c, i) => `<label class="check"><input type="checkbox" id="c${i}"> <span>${esc(c)}</span></label>`).join("")}</div>
    <div class="btns"><button class="btn block" id="finish">Finish & score</button></div>
    <p class="muted">Want feedback? Copy your answer and paste it into Claude with: "Score this CELPIP ${isEmail ? "Task 1 email" : "Task 2 survey response"} on the CLB scale and correct my mistakes."</p>
    <div id="result"></div></div>`;
}

function speakingView(t) {
  setHeader(`Speaking · Task ${t.task}`, true);
  const prompt = t.prompts[(dayIndex() + Math.floor(Math.random() * 3)) % t.prompts.length];
  let rec = null, chunks = [], stopT = null, stream = null;
  setTimeout(() => {
    const go = async () => {
      $("#go").disabled = true;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { stream = null; $("#micnote").textContent = "Microphone not available – practise speaking aloud with the timer."; }
      $("#phase").textContent = "Preparation";
      stopT = startTimer($("#timer"), t.prep / 60, async () => {
        $("#phase").textContent = "Speak now";
        if (stream && window.MediaRecorder) {
          chunks = []; rec = new MediaRecorder(stream);
          rec.ondataavailable = e => e.data.size && chunks.push(e.data);
          rec.onstop = () => { const blob = new Blob(chunks, { type: rec.mimeType || "audio/mp4" }); $("#playback").innerHTML = `<h3>Listen to yourself</h3><audio controls src="${URL.createObjectURL(blob)}" style="width:100%"></audio>`; stream.getTracks().forEach(tr => tr.stop()); };
          rec.start();
        }
        stopT = startTimer($("#timer"), t.speak / 60, () => { $("#phase").textContent = "Time's up"; rec && rec.state === "recording" && rec.stop(); $("#selfcheck").classList.remove("hidden"); });
      });
    };
    $("#go").onclick = go;
    $("#stop").onclick = () => { stopT && stopT(); rec && rec.state === "recording" && rec.stop(); $("#phase").textContent = "Stopped"; $("#selfcheck").classList.remove("hidden"); };
    $("#finish").onclick = () => {
      const checks = [...document.querySelectorAll("#selfcheck input")];
      const score = checks.filter(c => c.checked).length;
      markDone("speaking", "speaking", String(t.task), score, checks.length);
      $("#result").innerHTML = resultBox(score, checks.length);
    };
    cleanup = () => { stopT && stopT(); try { rec && rec.state === "recording" && rec.stop(); } catch {} stream && stream.getTracks().forEach(tr => tr.stop()); };
  });
  const checks = ["I answered the question directly", "I gave reasons AND specific examples", "I used linking words (first, also, however…)", "I spoke until the time was almost up", "I corrected myself less than 3 times", "My pronunciation was clear when I played it back"];
  return `<div class="card"><h2>Task ${t.task}: ${esc(t.name)}</h2><div class="muted">${t.prep}s to prepare · ${t.speak}s to speak</div>
    <div class="passage" style="margin-top:10px">${esc(prompt)}</div>
    <div class="row" style="margin-top:14px"><div class="grow"><b id="phase">Ready</b><div class="muted" id="micnote">Your answer is recorded on this phone only.</div></div><div class="timer" id="timer">--:--</div></div>
    <div class="btns"><button class="btn" id="go">Start</button><button class="btn ghost" id="stop">Stop</button></div><div id="playback"></div></div>
    <div class="card hidden" id="selfcheck"><h2>Rate yourself</h2>${checks.map(c => `<label class="check"><input type="checkbox"> <span>${c}</span></label>`).join("")}
    <div class="btns"><button class="btn block" id="finish">Finish & score</button></div><div id="result"></div></div>
    <div class="card"><h3>Tips</h3><ul class="muted">${C.speakingTips.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
}

function vocabQuizView() {
  setHeader("Vocabulary quiz", true);
  const qs = pick(C.vocab, 8).map(([w, m]) => ({ q: `What does "${w}" mean?`, options: shuffle([m, ...pick(C.vocab.filter(v => v[1] !== m), 3).map(v => v[1])]), answer: -1, m }));
  qs.forEach(q => q.answer = q.options.indexOf(q.m));
  setTimeout(() => {
    const submit = wireQuestions($("#qs"), qs, (score, total) => { markDone("vocab", "vocab", "vocab", score, total); $("#result").innerHTML = resultBox(score, total); $("#submit").disabled = true; });
    $("#submit").onclick = submit;
  });
  return `<div class="card" id="qs">${questionsHTML(qs)}<div class="btns"><button class="btn block" id="submit">Submit</button></div><div id="result"></div></div>
  <div class="card"><h2>All words</h2>${C.vocab.map(([w, m]) => `<div class="wordrow"><b>${esc(w)}</b><span class="muted grow">– ${esc(m)}</span></div>`).join("")}</div>`;
}

/* ----- French ----- */
V.french = (sub, id) => {
  if (sub === "cards") return cardsView();
  if (sub === "quiz") return frQuizView();
  if (sub === "unit") return unitView(F.units.find(u => String(u.id) === id));
  if (sub === "exam") return examView();
  if (sub === "shadow") return shadowView();
  if (sub === "write") return frWriteView();
  setHeader("French");
  const cu = currentUnit();
  const learned = allWords.filter(w => S.srs[w.key] && S.srs[w.key].box >= 3).length;
  const started = introduced().length;
  return `
  <section class="hero" style="background:radial-gradient(420px 220px at 100% 0%, rgba(126,162,255,.45), transparent 70%),radial-gradient(380px 260px at -10% 120%, rgba(210,40,63,.35), transparent 70%),linear-gradient(155deg,#0B1020 10%,#1A2B66 100%)">
    <div class="hero-top"><div class="grow"><div class="eyebrow">Your French path</div><h2>Unit ${cu} of ${F.units.length}</h2>
      <div class="sub">${esc(F.units[cu - 1].title)} · ${F.units[cu - 1].level}</div></div>
      ${ring(started, allWords.length, 92, `${Math.round(started / allWords.length * 100)}%`, "started")}</div>
    <div class="hero-stats">
      <div class="hero-stat"><b>${ic("layers")}${started}</b><span>words started</span></div>
      <div class="hero-stat"><b>${ic("check")}${learned}</b><span>well known</span></div>
      <div class="hero-stat"><b>${ic("target")}${dueCards().length}</b><span>due today</span></div>
    </div>
  </section>
  <div class="btns" style="margin:0 0 14px"><a class="btn" href="#french/cards">${ic("layers")} Flashcards</a><a class="btn ghost" href="#french/quiz">${ic("target")} Quiz</a></div>
  <a class="card task" href="#french/exam" style="padding:16px">${tile("trophy", "gold")}<div class="grow"><div class="t">TEF / TCF Canada goals</div><div class="s">Why NCLC 7 matters, plus a 12-month plan</div></div><span style="color:var(--faint)">${ic("right")}</span></a>
  <div class="section-title"><span>Units</span><span>A1 → B1</span></div>
  <div class="card"><div class="list">${F.units.map(u => `<a href="#french/unit/${u.id}"><div class="unitnum ${u.id < cu ? "done" : u.id === cu ? "now" : ""}">${u.id < cu ? ic("check") : u.id}</div>
    <div class="grow"><div class="lt">${esc(u.title)}</div><div class="ls">${u.level}${u.id > cu ? " · opens later" : u.id === cu ? " · current" : ""}</div></div>${u.id > cu ? `<span style="color:var(--faint)">${ic("lock")}</span>` : `<span style="color:var(--faint)">${ic("right")}</span>`}</a>`).join("")}</div>
  <p class="muted" style="margin:12px 0 0">New units open automatically as your daily flashcards introduce their words. You can read any unit early.</p></div>`;
};

function unitView(u) {
  setHeader(`Unit ${u.id}`, true);
  return `<div class="card"><h2>${esc(u.title)}</h2><span class="chip">${u.level}</span>
    <h3>Lesson</h3><div class="grammar">${u.grammar}</div>
    <h3>Words · tap to hear</h3>${u.words.map(([fr, en]) => `<div class="wordrow"><button class="speakword" onclick='sayFr(${JSON.stringify(fr)})'>${ic("volume")}</button><b>${esc(fr)}</b><span class="muted grow">– ${esc(en)}</span></div>`).join("")}
    <h3>Example sentences</h3>${u.sentences.map(([fr, en]) => `<div class="wordrow"><button class="speakword" onclick='sayFr(${JSON.stringify(fr)})'>${ic("volume")}</button><span class="grow"><b>${esc(fr)}</b><br><span class="muted">${esc(en)}</span></span></div>`).join("")}
    <p class="muted">Say each sentence out loud 3 times after the phone. Speaking out loud is the fastest way to remember.</p>
    <div class="btns"><button class="btn block" id="lessondone" ${doneToday("fr-lesson") ? "disabled" : ""}>${doneToday("fr-lesson") ? "Lesson done today" : "I've studied this lesson"}</button></div></div>`;
}
document.addEventListener("click", e => {
  if (e.target.id !== "lessondone") return;
  markDone("fr-lesson", "french-lesson", location.hash.split("/")[2] || "", 1, 1);
  location.hash = "#today";
});

function shadowView() {
  setHeader("Listen & repeat", true);
  const cu = currentUnit();
  const sents = F.units.filter(u => u.id === cu || u.id === cu - 1).flatMap(u => u.sentences);
  setTimeout(() => {
    $("#playall").onclick = async () => {
      $("#playall").disabled = true;
      for (const [fr] of sents) { await speak(fr, "fr", { rate: 0.85 }); await new Promise(r => setTimeout(r, Math.max(2500, fr.length * 120))); }
      $("#playall").disabled = false;
    };
    $("#shdone").onclick = () => { markDone("fr-shadow", "french-speaking", "shadow", sents.length, sents.length); location.hash = "#today"; };
    cleanup = () => speechSynthesis && speechSynthesis.cancel();
  });
  return `<div class="card"><div class="card-head">${tile("repeat", "shadow")}<h2>Shadowing</h2></div>
    <div class="muted">Play a sentence, pause, then say it out loud. Copy the rhythm and the sounds, not only the words. Do each sentence 3 times. "Play all" leaves a gap after each sentence for you to repeat.</div>
    <div class="btns"><button class="btn" id="playall">${ic("play")} Play all with pauses</button></div></div>
    <div class="card">${sents.map(([fr, en]) => `<div class="wordrow"><button class="speakword" onclick='sayFr(${JSON.stringify(fr)})'>${ic("volume")}</button><span class="grow"><b>${esc(fr)}</b><br><span class="muted">${esc(en)}</span></span></div>`).join("")}
    <div class="btns"><button class="btn block" id="shdone">I repeated them all</button></div></div>`;
}

function frWriteView() {
  setHeader("Write in French", true);
  const u = F.units[currentUnit() - 1];
  const key = "fr-write-" + todayISO();
  setTimeout(() => {
    const ta = $("#frtext");
    ta.value = S.drafts[key] || "";
    ta.oninput = () => { S.drafts[key] = ta.value; save(); };
    $("#frdone").onclick = () => {
      const checks = [...document.querySelectorAll("#frchecks input")];
      markDone("fr-write", "french-writing", String(u.id), checks.filter(c => c.checked).length, checks.length);
      $("#frresult").innerHTML = resultBox(checks.filter(c => c.checked).length, checks.length);
    };
  });
  const checks = ["I wrote 5 full sentences", "I used at least 5 words from this unit", "Each sentence has a verb in the right form", "I checked le/la/les and un/une", "I read my sentences out loud"];
  return `<div class="card"><div class="card-head">${tile("pen", "lesson")}<h2>Unit ${u.id}: ${esc(u.title)}</h2></div>
    <div class="muted">Write 5 sentences about your own life (family, work, your plans for Canada) using words from this unit. Short and correct is better than long.</div>
    <h3>Words to use</h3><div class="muted">${u.words.map(w => esc(w[0])).join(" · ")}</div></div>
    <div class="card"><textarea id="frtext" placeholder="1. …" autocapitalize="sentences" lang="fr" style="min-height:180px"></textarea>
    <p class="muted">For corrections, paste your sentences into Claude with: "Correct my French and explain each mistake simply."</p></div>
    <div class="card"><h2>Check</h2><div id="frchecks">${checks.map(c => `<label class="check"><input type="checkbox"> <span>${c}</span></label>`).join("")}</div>
    <div class="btns"><button class="btn block" id="frdone">Finish</button></div><div id="frresult"></div></div>`;
}

function examView() {
  setHeader("TEF / TCF Canada", true);
  return `<div class="card"><h2>Which exam?</h2><p>${esc(F.exams.summary)}</p>
    ${F.exams.targets.map(([a, b]) => `<h3>${esc(a)}</h3><p class="muted">${esc(b)}</p>`).join("")}</div>
    <div class="card"><h2>12-month plan for a beginner</h2>${F.exams.plan.map(([a, b]) => `<h3>${esc(a)}</h3><p class="muted">${esc(b)}</p>`).join("")}</div>`;
}

function cardsView() {
  setHeader("Flashcards", true);
  const queue = shuffle(dueCards()).slice(0, 40).concat(newCardsToday());
  const total = queue.length; let i = 0, right = 0, flipped = false;
  const missed = new Set();
  if (!total) return `<div class="card result">${ring(1, 1, 120, ic("check"), "")}<h2>All done for today</h2><p class="muted">Come back tomorrow for reviews and new words.</p><a class="btn" href="#today">Back to today</a></div>`;
  const render = () => {
    if (i >= queue.length) {
      if (!doneToday("fr-cards")) markDone("fr-cards", "french-cards", "cards", right, total);
      $("#fc").innerHTML = resultBox(right, total); return;
    }
    const w = queue[i]; flipped = false;
    const isNew = !S.srs[w.key];
    $("#fc").innerHTML = `<div class="muted" style="text-align:center">${Math.min(i + 1, queue.length)} / ${queue.length} ${isNew ? '· <span class="chip good">new word</span>' : ""} · Unit ${w.unit}</div>
      <div class="card flash" id="flip"><div class="fr">${esc(w.fr)}</div><div class="en hidden" id="en">${esc(w.en)}</div><div class="muted hint" id="hint" style="margin-top:14px">Tap to see the meaning</div></div>
      <div class="btns"><button class="btn ghost" id="say">${ic("volume")} Listen</button></div>
      <div class="btns hidden" id="gr"><button class="btn bad" style="flex:1" id="again">Again</button><button class="btn good" style="flex:1" id="got">I knew it</button></div>`;
    sayFr(w.fr);
    $("#say").onclick = () => sayFr(w.fr);
    $("#flip").onclick = () => { if (flipped) return; flipped = true; $("#en").classList.remove("hidden"); $("#hint").classList.add("hidden"); $("#gr").classList.remove("hidden"); };
    // missed cards come back at the end of today's session; score counts first-try answers only
    $("#again").onclick = () => { grade(w, false); missed.add(w.key); queue.push(w); i++; render(); };
    $("#got").onclick = () => { grade(w, true); if (!missed.has(w.key)) right++; i++; render(); };
  };
  setTimeout(render);
  return `<div id="fc"></div>`;
}

function frQuizView() {
  setHeader("French quiz", true);
  let pool = introduced(); if (pool.length < 10) pool = allWords.filter(w => w.unit <= Math.max(1, currentUnit()));
  const sentPool = F.units.filter(u => u.id <= currentUnit()).flatMap(u => u.sentences);
  const others = (w, field) => pick(allWords.filter(x => x[field] !== w[field] && Math.abs(x.unit - w.unit) <= 2), 3).map(x => x[field]);
  const qs = [];
  const words = pick(pool, quizLength());
  const sentOrder = shuffle(sentPool); let si = 0;
  words.forEach((w, n) => {
    const type = n % 4;
    if (type === 0) qs.push({ q: `"${w.fr}" means…`, options: shuffle([w.en, ...others(w, "en")]), correct: w.en, say: w.fr });
    else if (type === 1) qs.push({ q: `How do you say "${w.en}" in French?`, options: shuffle([w.fr, ...others(w, "fr")]), correct: w.fr });
    else if (type === 2) qs.push({ q: `Listen and choose what you hear`, options: shuffle([w.fr, ...others(w, "fr")]), correct: w.fr, audio: w.fr });
    else {
      const s = si < sentOrder.length ? sentOrder[si++] : null;
      if (s) qs.push({ q: `"${s[0]}" means…`, options: shuffle([s[1], ...pick(sentPool.filter(x => x !== s), 3).map(x => x[1])]), correct: s[1], say: s[0] });
      else qs.push({ q: `"${w.fr}" means…`, options: shuffle([w.en, ...others(w, "en")]), correct: w.en });
    }
  });
  qs.forEach(q => { q.options = [...new Set(q.options)]; q.answer = q.options.indexOf(q.correct); });
  let i = 0, score = 0;
  const render = () => {
    if (i >= qs.length) { markDone("fr-quiz", "french-quiz", "quiz", score, qs.length); $("#fq").innerHTML = resultBox(score, qs.length); return; }
    const q = qs[i];
    $("#fq").innerHTML = `<div class="muted">Question ${i + 1} / ${qs.length}</div><div class="bar" style="margin:6px 0 12px"><i style="width:${i / qs.length * 100}%"></i></div>
      <div class="q" style="font-size:18px">${esc(q.q)}</div>
      ${q.audio ? `<div class="btns"><button class="btn ghost" id="replay">${ic("volume")} Play again</button></div>` : ""}
      ${q.options.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}
      <div id="next"></div>`;
    if (q.audio) { sayFr(q.audio); $("#replay").onclick = () => sayFr(q.audio); }
    let answered = false;
    $("#fq").querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (answered) return; answered = true;
      const j = +b.dataset.j;
      if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); $("#fq").querySelector(`.opt[data-j="${q.answer}"]`).classList.add("right"); }
      if (q.say) sayFr(q.say);
      $("#next").innerHTML = `<div class="btns"><button class="btn block" id="nx">${i + 1 < qs.length ? "Next" : "See score"}</button></div>`;
      $("#nx").onclick = () => { i++; render(); };
    });
  };
  setTimeout(render);
  return `<div class="card" id="fq"></div>`;
}

/* ----- Test dates ----- */
V.dates = () => {
  setHeader("Test dates");
  setTimeout(async () => {
    const el = $("#sessions");
    let d;
    try {
      const r = await fetch("../status.json?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      d = await r.json();
    } catch (e) {
      el.innerHTML = `<div class="card muted">Couldn't load the latest list (${esc(e.message)}). Check your connection, or use the official page below.</div>`;
      return;
    }
    // older status.json had one Lagos list at the top level
    const cities = d.cities || { lagos: { name: "Lagos", public_topic: "", checked_at: d.checked_at, sessions: d.sessions || [] } };
    const keys = Object.keys(cities);
    const pickCity = () => { const k = S.settings.city; return cities[k] ? k : (cities.lagos ? "lagos" : keys[0]); };
    const fmt = iso => new Date(iso + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const place = s => /victoria island/i.test(s.address) ? "Victoria Island" : (s.address.split(",").pop().trim() || s.centre);
    const render = () => {
      const k = pickCity(), c = cities[k];
      const open = c.sessions.filter(s => s.available);
      const latest = c.sessions.length ? c.sessions[c.sessions.length - 1].date : null;
      const topic = c.public_topic;
      el.innerHTML = `
        <div class="card row">${tile("pin", "maple")}<label class="grow" for="city" style="font-weight:650;white-space:nowrap">Test city</label>
          <select id="city" style="max-width:62%">
          ${keys.map(x => `<option value="${x}" ${x === k ? "selected" : ""}>${esc(cities[x].name)} (${cities[x].sessions.filter(s => s.available).length} open)</option>`).join("")}</select></div></div>
        <section class="hero" style="padding-bottom:18px"><div class="eyebrow">${esc(c.name)} · CELPIP-General</div>
          <h2>${open.length} session${open.length === 1 ? "" : "s"} open</h2>
          <div class="sub">Checked ${new Date(c.checked_at).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}${latest ? ` · dates listed to ${fmt(latest)}` : ""}</div></section>
        ${topic ? `<div class="card"><div class="card-head">${tile("bell", "gold")}<div><h2>Seat alerts for ${esc(c.name)}</h2><div class="muted">Free. Checked every 3 hours.</div></div></div>
          <ol class="steps">
            <li>Install <b>ntfy</b>: <a href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank" rel="noopener">Android</a> · <a href="https://apps.apple.com/app/ntfy/id1625396347" target="_blank" rel="noopener">iPhone</a></li>
            <li>In ntfy, tap <b>+</b> and subscribe to this channel:</li></ol>
          <div class="topicbox"><code>${esc(topic)}</code><button class="btn ghost sm" id="copytopic">${ic("copy")} Copy</button></div>
          <div class="btns"><a class="btn gold" href="ntfy://ntfy.sh/${encodeURIComponent(topic)}">${ic("bell")} Open in ntfy</a>
            <button class="btn ghost" id="sharetopic">${ic("share")} Share</button></div></div>` : ""}
        <div class="section-title"><span>Open sessions</span><span>${open.length}</span></div><div class="card">${open.length ? open.map(s => { const d = new Date(s.date + "T12:00:00"); return `<div class="session">
          <div class="datebadge"><small>${d.toLocaleDateString(undefined, { month: "short" })}</small><b>${d.getDate()}</b></div>
          <div class="grow"><div style="font-weight:650">${d.toLocaleDateString(undefined, { weekday: "short" })} · ${esc(s.time.replace(/^0/, ""))}</div><div class="muted">${esc(place(s))} · ${esc(s.price.replace(" NGN", ""))}</div></div>
          <a class="btn sm" href="${esc(s.register_url || "https://www.celpip.ca/take-celpip/find-a-test-date/")}" target="_blank" rel="noopener">Book</a></div>`; }).join("") : `<p class="muted">No open seats right now.${topic ? " Subscribe above to get an alert as soon as one appears." : ""}</p>`}</div>
        <details class="card"><summary><span>Sold out · ${c.sessions.length - open.length}</span><span style="color:var(--faint)">${ic("right")}</span></summary><div class="muted" style="margin-top:8px">${c.sessions.filter(s => !s.available).map(s => `${fmt(s.date)} ${esc(s.time)} – ${esc(place(s))}`).join("<br>") || "None"}</div></details>`;
      $("#city").onchange = e => { S.settings.city = e.target.value; save(); render(); };
      if (topic) {
        $("#copytopic").onclick = async () => { try { await navigator.clipboard.writeText(topic); $("#copytopic").textContent = "Copied ✓"; } catch { prompt("Copy this channel name:", topic); } };
        $("#sharetopic").onclick = async () => {
          const text = `Get free alerts when CELPIP seats open in ${c.name}: install the ntfy app and subscribe to "${topic}". Study app: ${location.origin + location.pathname}`;
          if (navigator.share) { try { await navigator.share({ title: "CELPIP seat alerts", text }); } catch {} }
          else { try { await navigator.clipboard.writeText(text); $("#sharetopic").textContent = "Message copied ✓"; } catch { prompt("Copy and send this:", text); } }
        };
      }
    };
    render();
  });
  return `<div id="sessions"><div class="card muted">Loading…</div></div>
    <div class="card muted">Always confirm on the <a href="https://www.celpip.ca/take-celpip/find-a-test-date/" target="_blank" rel="noopener">official test date page</a>. Seats in Nigeria sell out fast, so book as soon as you get an alert.</div>`;
};

/* ----- Daily Reminders ----- */
V.reminders = () => {
  setHeader("Daily reminders", true);
  const rem = S.settings.reminder;
  const hasNotif = "Notification" in window;
  const perm = hasNotif ? Notification.permission : "unsupported";
  setTimeout(() => {
    const enableReminder = () => {
      S.settings.reminder.enabled = true;
      S.settings.reminder.dismissedOn = "";
      save();
      const sw = $("#rem-on");
      if (sw) sw.checked = true;
    };
    $("#rem-on").checked = !!rem.enabled;
    $("#rem-on").onchange = e => { S.settings.reminder.enabled = e.target.checked; save(); };
    $("#rem-time").value = rem.time || "19:00";
    $("#rem-time").onchange = e => {
      S.settings.reminder.time = e.target.value || "19:00";
      S.settings.reminder.browserNotifiedOn = "";
      save();
      const lbl = $("#ics-time");
      if (lbl) lbl.textContent = fmtTime12(S.settings.reminder.time);
    };
    $("#copy-study").onclick = async () => {
      enableReminder();
      try { await navigator.clipboard.writeText(STUDY_TOPIC); $("#copy-study").textContent = "Copied ✓"; }
      catch { prompt("Copy this channel name:", STUDY_TOPIC); }
    };
    $("#open-ntfy-study").onclick = enableReminder;
    $("#share-study").onclick = async () => {
      const text = `Stay consistent with Express Prep! Install the free ntfy app and subscribe to "${STUDY_TOPIC}" for daily 7 PM study nudges and 10 PM streak-saver reminders. Study app: ${location.origin + location.pathname}`;
      if (navigator.share) { try { await navigator.share({ title: "Express Prep daily study reminders", text }); } catch {} }
      else { try { await navigator.clipboard.writeText(text); $("#share-study").textContent = "Message copied ✓"; } catch { prompt("Copy and send this:", text); } }
    };
    $("#dl-ics").onclick = () => {
      enableReminder();
      downloadDailyICS(S.settings.reminder.time || "19:00");
      $("#dl-ics").textContent = "Calendar file downloaded ✓";
    };
    const nb = $("#test-notif");
    if (nb) {
      nb.onclick = async () => {
        enableReminder();
        if (Notification.permission === "default") {
          try { await Notification.requestPermission(); } catch {}
        }
        if (Notification.permission === "granted") {
          const st = streak();
          await sendBrowserNotification(
            st > 0 ? `🔥 Protect your ${st}-day streak!` : "🔥 Time for today's Express Prep",
            "Daily reminders are active. 45 minutes today builds CLB 9 & NCLC 7!"
          );
          $("#notif-status").textContent = "Sent! Check your notifications.";
        } else {
          $("#notif-status").textContent = "Blocked in browser settings. Use ntfy or Calendar above instead.";
        }
      };
    }
  });
  return `
  <section class="hero" style="padding-bottom:18px">
    <div class="eyebrow">Build the habit</div>
    <h2>Never miss a study day</h2>
    <div class="sub">Duolingo-style daily nudges and streak protection — free, private, and no account needed.</div>
  </section>

  <div class="card">
    <div class="card-head">${tile("bell", "gold")}<div><h2>1. Push notifications (Best)</h2><div class="muted">Works on iPhone &amp; Android even when the app is closed.</div></div></div>
    <p class="muted" style="margin:0 0 10px">Subscribe once to the public <b>Express Prep</b> study channel for two automatic daily nudges (Lagos time, WAT):</p>
    <ul class="tips" style="margin-bottom:12px">
      <li><b>~7:00 PM</b> — varied daily study reminder (CELPIP &amp; French)</li>
      <li><b>~10:00 PM</b> — urgent <i>"save your streak"</i> nudge before midnight</li>
    </ul>
    <ol class="steps">
      <li>Install <b>ntfy</b>: <a href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank" rel="noopener">Android</a> · <a href="https://apps.apple.com/app/ntfy/id1625396347" target="_blank" rel="noopener">iPhone</a></li>
      <li>Tap <b>Open in ntfy</b> below (or tap <b>+</b> in ntfy and enter this channel):</li>
    </ol>
    <div class="topicbox"><code>${esc(STUDY_TOPIC)}</code><button class="btn ghost sm" id="copy-study">${ic("copy")} Copy</button></div>
    <div class="btns">
      <a class="btn gold" id="open-ntfy-study" href="ntfy://ntfy.sh/${encodeURIComponent(STUDY_TOPIC)}">${ic("bell")} Open in ntfy</a>
      <button class="btn ghost" id="share-study">${ic("share")} Share</button>
    </div>
    <p class="muted" style="margin:12px 0 0">Samsung tip: set <b>Settings → Apps → ntfy → Battery → Unrestricted</b> so reminders arrive on time.</p>
  </div>

  <div class="card">
    <div class="card-head">${tile("calendar", "maple")}<div><h2>2. Daily calendar alarm</h2><div class="muted">No extra app needed. Rings at your exact chosen time.</div></div></div>
    <label class="setting" style="padding-top:4px"><span class="grow">Preferred study time<div class="muted">Used for your calendar alarm and in-app nudges</div></span><input type="time" id="rem-time"></label>
    <div class="btns" style="margin-top:12px">
      <button class="btn block" id="dl-ics">${ic("download")} Add daily <span id="ics-time">${fmtTime12(rem.time)}</span> alarm (.ics)</button>
    </div>
    <p class="muted" style="margin:10px 0 0">Open the downloaded file to add a repeating daily alarm with a 1-tap link straight to <b>Today</b>.</p>
  </div>

  <div class="card">
    <div class="card-head">${tile("flame", "speaking")}<div><h2>3. In-app streak alerts</h2><div class="muted">Shows streak-at-risk banners on Today after your study time.</div></div></div>
    <label class="setting" style="padding-top:4px"><span class="grow">Daily study &amp; streak banners<div class="muted">Highlights remaining tasks &amp; late-night streak warnings</div></span><input type="checkbox" class="switch" id="rem-on"></label>
    ${hasNotif ? `<div class="setting"><div class="grow"><div>Browser notification</div><div class="muted" id="notif-status">${perm === "granted" ? "Enabled while the app is open." : perm === "denied" ? "Blocked in browser settings." : "Optional alert while the app is open."}</div></div><button class="btn ghost sm" id="test-notif">${perm === "granted" ? "Test" : "Enable"}</button></div>` : ""}
  </div>`;
};

/* ----- Progress ----- */
V.progress = () => {
  setHeader("Progress");
  const skills = [["reading"], ["listening"], ["writing"], ["speaking"], ["french-quiz"], ["french-cards"]];
  const avg = sk => { const h = S.history.filter(x => x.skill === sk).slice(-7); return h.length ? Math.round(h.reduce((a, x) => a + x.score / x.total, 0) / h.length * 100) : null; };
  const daysActive = Object.keys(S.days).length;
  setTimeout(() => {
    $("#cd").value = S.settings.celpipDate || ""; $("#fd").value = S.settings.frenchDate || "";
    $("#cd").onchange = e => { S.settings.celpipDate = e.target.value; save(); };
    $("#fd").onchange = e => { S.settings.frenchDate = e.target.value; save(); };
    $("#np").value = S.settings.newPerDayOverride || ""; $("#np").placeholder = phase() === "french" ? "10" : "5"; $("#np").onchange = e => { const v = +e.target.value; S.settings.newPerDayOverride = v ? Math.max(3, Math.min(20, v)) : 0; save(); };
    $("#export").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `express-prep-backup-${todayISO()}.json`; a.click(); };
    $("#import").onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (!d.srs || !d.days) throw 0; if (confirm("Replace all progress on this phone with the backup?")) { S = d; save(); load(); route(); } } catch { alert("That file isn't a valid backup."); } };
  });
  return `<div class="stats" style="margin-bottom:14px"><div class="stat"><b>${streak()}</b><span>day streak</span></div><div class="stat"><b>${daysActive}</b><span>days studied</span></div><div class="stat"><b>${introduced().length}</b><span>French words</span></div></div>
  <div class="section-title"><span>Skills</span><span>last 7 attempts</span></div>
  <div class="card">${skills.map(([k]) => { const a = avg(k); const [icon, tone, name] = SKILL[k]; return `<div class="skillrow">${tile(icon, tone)}<div class="grow"><div style="font-weight:600;font-size:15px;margin-bottom:6px">${name}</div><div class="bar tone-${tone}"><i style="width:${a || 0}%"></i></div></div><div class="pct">${a === null ? "–" : a + "%"}</div></div>`; }).join("")}
  <p class="muted" style="margin:12px 0 0">A rough guide for reading and listening practice: 80%+ ≈ CLB 9, and 65–80% ≈ CLB 7–8.</p></div>
  <div class="section-title"><span>Recent activity</span></div>
  <div class="card">${S.history.slice(-10).reverse().map(h => { const [icon, tone, name] = SKILL[h.skill] || ["spark", "gold", h.skill]; return `<div class="skillrow">${tile(icon, tone)}<div class="grow"><div style="font-weight:600">${name}</div><div class="muted">${new Date(h.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</div></div><span class="chip ${h.score / h.total >= .8 ? "good" : ""}">${h.score}/${h.total}</span></div>`; }).join("") || '<p class="muted" style="margin:0">Nothing yet. Start with Today.</p>'}</div>
  <div class="section-title"><span>Settings</span></div>
  <div class="card">
    <a class="setting" href="#reminders"><span class="grow">Daily study reminders<div class="muted">Push nudges, streak saver &amp; calendar alarm</div></span><span class="chip ${S.settings.reminder.enabled ? "good" : ""}">${S.settings.reminder.enabled ? fmtTime12(S.settings.reminder.time) : "Off"}</span><span style="color:var(--faint)">${ic("right")}</span></a>
    <label class="setting"><span class="grow">CELPIP exam date</span><input type="date" id="cd"></label>
    <label class="setting"><span class="grow">French exam date</span><input type="date" id="fd"></label>
    <label class="setting"><span class="grow">New French words a day<div class="muted">Leave blank for automatic</div></span><input type="text" inputmode="numeric" id="np" style="width:72px;text-align:center"></label>
    <div class="btns"><button class="btn ghost" id="export">${ic("download")} Backup</button><label class="btn ghost">${ic("upload")} Restore<input type="file" id="import" accept="application/json" class="hidden"></label></div>
    <p class="muted" style="margin:12px 0 0">Progress is saved on this phone only, so each person has their own scores.</p></div>`;
};

/* ---------- router ---------- */
function route() {
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [tab, sub, id] = (location.hash.slice(1) || "today").split("/");
  const fn = V[tab] || V.today;
  $("#view").innerHTML = fn(sub, id);
  document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === (tab === "reminders" ? "progress" : V[tab] ? tab : "today")));
  window.scrollTo(0, 0);
}
document.querySelectorAll("#tabs a").forEach(a => a.insertAdjacentHTML("afterbegin", ic(a.dataset.icon)));
$("#back").innerHTML = ic("left");
addEventListener("scroll", () => $("#hdr").classList.toggle("scrolled", scrollY > 4), { passive: true });
addEventListener("hashchange", route);
setInterval(maybeFireBrowserReminder, 60000);
route();

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
})();
