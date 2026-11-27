/* Express Prep – daily CELPIP + French practice. Everything is stored on this phone (localStorage). */
(() => {
"use strict";
const C = window.CELPIP, F = window.FRENCH;
const KEY = "express-prep-v1";
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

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
  const cards = { id: "fr-cards", lang: "fr", min: fr ? 12 : 8, icon: "🃏", t: "French flashcards", s: `${due} to review · ${nw} new`, href: "#french/cards" };
  const quiz = { id: "fr-quiz", lang: "fr", min: fr ? 8 : 5, icon: "🧠", t: "French quiz", s: `${quizLength()} questions · listening + meaning`, href: "#french/quiz" };
  if (fr) return [
    { id: "fr-lesson", lang: "fr", min: 10, icon: "📘", t: `Lesson · Unit ${unit.id}`, s: unit.title, href: `#french/unit/${unit.id}` },
    cards, quiz,
    { id: "fr-shadow", lang: "fr", min: 8, icon: "🗣️", t: "Speak: listen & repeat", s: "Say each sentence aloud 3 times", href: "#french/shadow" },
    { id: "fr-write", lang: "fr", min: 10, icon: "✍️", t: "Write in French", s: "5 sentences using this unit's words", href: "#french/write" },
  ];
  const r = C.reading[(d / 2 | 0) % C.reading.length];
  const l = C.listening[d % C.listening.length];
  const w = C.writing[(d / 2 | 0) % C.writing.length];
  const sp = C.speaking[(d / 2 | 0) % C.speaking.length];
  const listening = { id: "listening", lang: "en", min: 8, icon: "🎧", t: "CELPIP Listening", s: `${l.part} · ${l.title}`, href: `#celpip/listening/${l.id}` };
  const english = d % 2 === 0
    ? [listening, { id: "writing", lang: "en", min: 27, icon: "✍️", t: "CELPIP Writing", s: w.type, href: `#celpip/writing/${w.id}` }]
    : [{ id: "reading", lang: "en", min: 12, icon: "📖", t: "CELPIP Reading", s: `${r.part} · ${r.title}`, href: `#celpip/reading/${r.id}` },
       listening,
       { id: "speaking", lang: "en", min: 8, icon: "🎙️", t: "CELPIP Speaking", s: `Task ${sp.task}: ${sp.name}`, href: `#celpip/speaking/${sp.task}` },
       { id: "vocab", lang: "en", min: 4, icon: "🔤", t: "English vocabulary", s: "8 quick words for writing & speaking", href: "#celpip/vocab" }];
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

/* ---------- views ---------- */
const V = {};
let cleanup = null;
function setHeader(title, back) {
  $("#title").textContent = title;
  $("#back").classList.toggle("hidden", !back);
}

function phaseCard() {
  const s = S.settings, t = todayISO();
  if (!s.celpipDate) {
    setTimeout(() => { const el = $("#setcd"); if (el) el.onchange = e => { S.settings.celpipDate = e.target.value; save(); route(); }; });
    return `<div class="card"><h2>When is your CELPIP test?</h2>
      <div class="muted">Until then, each day is about 70% English and 30% French. The day after your test, the app switches to French only.</div>
      <div class="btns"><input type="date" id="setcd"></div></div>`;
  }
  if (t === s.celpipDate) return `<div class="card" style="text-align:center"><div class="big">🍀</div><h2>CELPIP test day!</h2><div class="muted">No studying today. Bring your ID, arrive 30 minutes early, and take a deep breath before Speaking. You've got this.</div></div>`;
  if (t === addDays(s.celpipDate, -1)) return `<div class="card"><h2>🧳 Test tomorrow</h2><div class="muted">Keep today light: one listening set and some French cards. Check your ID, the test centre address and your travel time, then sleep early.</div></div>`;
  if (phase() === "french") return `<div class="card"><h2>🥐 French focus</h2><div class="muted">Your CELPIP was on ${fmtDate(s.celpipDate)}, so every day is now 100% French. Goal: NCLC 7 in TEF or TCF Canada.</div></div>`;
  return `<div class="card row"><div class="stat"><b>${countdown(s.celpipDate)}</b><span>to CELPIP (${fmtDate(s.celpipDate)})</span></div>
    ${s.frenchDate ? `<div class="stat"><b>${countdown(s.frenchDate)}</b><span>to French exam</span></div>` : ""}</div>`;
}

V.today = () => {
  setHeader("Today");
  const plan = todayPlan();
  const done = plan.filter(p => doneToday(p.id)).length;
  const total = plan.reduce((a, p) => a + p.min, 0);
  const en = plan.filter(p => p.lang === "en").reduce((a, p) => a + p.min, 0);
  const mix = en ? `≈ ${Math.round(en / total * 100)}% English · ${100 - Math.round(en / total * 100)}% French` : "100% French";
  return `
  ${phaseCard()}
  <div class="card">
    <div class="row"><div class="grow"><h2>Day ${dayIndex() + 1} · ${done}/${plan.length} done</h2>
    <div class="muted">${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })} · about ${total} min · ${mix}</div></div>
    <div class="chip ${streak() ? "good" : ""}">🔥 ${streak()}</div></div>
    <div class="bar" style="margin-top:10px"><i style="width:${done / plan.length * 100}%"></i></div>
  </div>
  <div class="card">
    ${plan.map(p => `<a class="task ${doneToday(p.id) ? "done" : ""}" href="${p.href}">
      <div class="ic">${doneToday(p.id) ? "✅" : p.icon}</div>
      <div class="grow"><div class="t">${p.t}</div><div class="s">${esc(p.s)} · ${p.min} min${doneToday(p.id) ? ` · score ${S.days[todayISO()][p.id].score}/${S.days[todayISO()][p.id].total}` : ""}</div></div>
      <div class="chev">›</div></a>`).join("")}
  </div>
  ${phase() === "english" ? `<div class="card"><h2>📘 French lesson: Unit ${currentUnit()}</h2>
    <div class="muted">${esc(F.units[currentUnit() - 1].title)} · read it when you have extra time</div>
    <div class="btns"><a class="btn ghost" href="#french/unit/${currentUnit()}">Read the lesson</a></div></div>` : ""}`;
};

/* ----- CELPIP ----- */
V.celpip = (sub, id) => {
  if (sub === "reading" && id) return readingView(C.reading.find(x => x.id === id));
  if (sub === "listening" && id) return listeningView(C.listening.find(x => x.id === id));
  if (sub === "writing" && id) return writingView(C.writing.find(x => x.id === id));
  if (sub === "speaking" && id) return speakingView(C.speaking.find(x => String(x.task) === id));
  if (sub === "vocab") return vocabQuizView();
  setHeader("CELPIP-General");
  const best = (skill, id) => { const h = S.history.filter(x => x.skill === skill && x.id === id); return h.length ? `<span class="chip good">${h[h.length - 1].score}/${h[h.length - 1].total}</span>` : `<span class="chip">new</span>`; };
  return `
  <div class="card"><h2>About the test</h2><div class="muted">Computer-based, about 3 hours, all in one sitting: Listening (6 parts, ~47 min), Reading (4 parts, ~55 min), Writing (2 tasks, 53 min), Speaking (8 tasks, ~20 min). For Express Entry, aim for <b>CLB 9+</b> in every skill for the most points.</div></div>
  <div class="card"><h2>📖 Reading</h2><div class="list">${C.reading.map(r => `<a href="#celpip/reading/${r.id}"><span>${esc(r.title)}<br><span class="muted">${esc(r.part)}</span></span>${best("reading", r.id)}</a>`).join("")}</div></div>
  <div class="card"><h2>🎧 Listening</h2><div class="list">${C.listening.map(r => `<a href="#celpip/listening/${r.id}"><span>${esc(r.title)}<br><span class="muted">${esc(r.part)}</span></span>${best("listening", r.id)}</a>`).join("")}</div></div>
  <div class="card"><h2>✍️ Writing</h2><div class="list">${C.writing.map(r => `<a href="#celpip/writing/${r.id}"><span>${esc(r.prompt.split("\n")[0].slice(0, 70))}…<br><span class="muted">${esc(r.type)}</span></span>${best("writing", r.id)}</a>`).join("")}</div></div>
  <div class="card"><h2>🎙️ Speaking</h2><div class="list">${C.speaking.map(r => `<a href="#celpip/speaking/${r.task}"><span>Task ${r.task}: ${esc(r.name)}<br><span class="muted">${r.prep}s prep · ${r.speak}s speaking</span></span>${best("speaking", String(r.task))}</a>`).join("")}</div></div>
  <div class="card"><h2>🔤 Vocabulary & linking words</h2><div class="muted">${C.vocab.length} high-value words for writing and speaking.</div><div class="btns"><a class="btn ghost" href="#celpip/vocab">Quick vocab quiz</a></div></div>
  <div class="card muted">Also use the free official practice tests on celpip.ca – they are the closest to the real exam. Do at least 2 full timed practice tests before your test day.</div>`;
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
    <h3>Read the text</h3><div class="passage">${mdTable(r.passage)}</div></div>
    <div class="card" id="qs">${questionsHTML(qs)}
    <div class="btns"><button class="btn block" id="submit">Submit answers</button></div><div id="result"></div></div>`;
}
function resultBox(score, total) {
  const pct = score / total;
  const msg = pct === 1 ? "Perfect! 🎉" : pct >= .8 ? "Strong – CLB 9+ territory." : pct >= .6 ? "Good. Review the red answers." : "Keep practising – go over the red answers, then try again tomorrow.";
  return `<div class="card" style="margin-top:12px;text-align:center"><div class="big">${score}/${total}</div><div class="muted">${msg}</div><div class="btns" style="justify-content:center"><a class="btn" href="#today">Back to today</a></div></div>`;
}

function listeningView(l) {
  setHeader("Listening", true);
  const qs = mixQuestions(l.questions);
  let played = 0, playing = false;
  setTimeout(() => {
    const play = async () => {
      if (playing) return; playing = true; played++;
      $("#play").disabled = true; $("#play").textContent = "▶ Playing…";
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
    <div class="btns"><button class="btn block" id="play">▶ Play recording</button></div>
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
        $("#phase").textContent = "Speak now 🎙️";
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
  return `
  <div class="card"><h2>Your French path</h2>
    <div class="muted">${introduced().length} of ${allWords.length} words started · ${learned} well known</div>
    <div class="bar" style="margin-top:8px"><i style="width:${introduced().length / allWords.length * 100}%"></i></div>
    <div class="btns"><a class="btn" href="#french/cards">Flashcards</a><a class="btn ghost" href="#french/quiz">Quiz</a><a class="btn ghost" href="#french/exam">TEF / TCF goals</a></div></div>
  <div class="card"><h2>Units</h2><div class="list">${F.units.map(u => `<a href="#french/unit/${u.id}"><span>${u.id <= cu ? "" : "🔒 "}${u.id}. ${esc(u.title)}<br><span class="muted">${u.level}</span></span><span class="chip ${u.id < cu ? "good" : ""}">${u.id < cu ? "done" : u.id === cu ? "now" : "later"}</span></a>`).join("")}</div>
  <p class="muted">New units open automatically as your daily flashcards introduce their words (8 new words a day ≈ one unit every 2 days). You can read any unit early.</p></div>`;
};

function unitView(u) {
  setHeader(`Unit ${u.id}`, true);
  return `<div class="card"><h2>${esc(u.title)}</h2><span class="chip">${u.level}</span>
    <h3>Lesson</h3><div class="grammar">${u.grammar}</div>
    <h3>Words (tap 🔊 to hear)</h3>${u.words.map(([fr, en]) => `<div class="wordrow"><button class="speakword" onclick='sayFr(${JSON.stringify(fr)})'>🔊</button><b>${esc(fr)}</b><span class="muted grow">– ${esc(en)}</span></div>`).join("")}
    <h3>Example sentences</h3>${u.sentences.map(([fr, en]) => `<div class="wordrow"><button class="speakword" onclick='sayFr(${JSON.stringify(fr)})'>🔊</button><span class="grow"><b>${esc(fr)}</b><br><span class="muted">${esc(en)}</span></span></div>`).join("")}
    <p class="muted">Say each sentence out loud 3 times after the phone. Speaking out loud is the fastest way to remember.</p>
    <div class="btns"><button class="btn block" id="lessondone" ${doneToday("fr-lesson") ? "disabled" : ""}>${doneToday("fr-lesson") ? "✅ Lesson done today" : "I've studied this lesson"}</button></div></div>`;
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
  return `<div class="card"><h2>🗣️ Shadowing</h2>
    <div class="muted">Play a sentence, pause, then say it out loud. Copy the rhythm and the sounds, not only the words. Do each sentence 3 times. "Play all" leaves a gap after each sentence for you to repeat.</div>
    <div class="btns"><button class="btn" id="playall">▶ Play all with pauses</button></div></div>
    <div class="card">${sents.map(([fr, en]) => `<div class="wordrow"><button class="speakword" onclick='sayFr(${JSON.stringify(fr)})'>🔊</button><span class="grow"><b>${esc(fr)}</b><br><span class="muted">${esc(en)}</span></span></div>`).join("")}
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
  return `<div class="card"><h2>✍️ Unit ${u.id}: ${esc(u.title)}</h2>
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
  if (!total) return `<div class="card" style="text-align:center"><div class="big">🎉</div><h2>All done for today</h2><p class="muted">Come back tomorrow for reviews and new words.</p><a class="btn" href="#today">Back to today</a></div>`;
  const render = () => {
    if (i >= queue.length) {
      if (!doneToday("fr-cards")) markDone("fr-cards", "french-cards", "cards", right, total);
      $("#fc").innerHTML = resultBox(right, total); return;
    }
    const w = queue[i]; flipped = false;
    const isNew = !S.srs[w.key];
    $("#fc").innerHTML = `<div class="muted" style="text-align:center">${Math.min(i + 1, queue.length)} / ${queue.length} ${isNew ? '· <span class="chip good">new word</span>' : ""} · Unit ${w.unit}</div>
      <div class="card flash" id="flip"><div class="fr">${esc(w.fr)}</div><div class="en hidden" id="en">${esc(w.en)}</div><div class="muted" id="hint" style="margin-top:14px">Tap to see the meaning</div></div>
      <div class="btns"><button class="btn ghost" id="say">🔊 Listen</button></div>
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
    else if (type === 2) qs.push({ q: `🔊 Listen and choose what you hear`, options: shuffle([w.fr, ...others(w, "fr")]), correct: w.fr, audio: w.fr });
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
      ${q.audio ? `<div class="btns"><button class="btn ghost" id="replay">🔊 Play again</button></div>` : ""}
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
  setHeader("CELPIP test dates");
  setTimeout(async () => {
    const el = $("#sessions");
    let d;
    try {
      const r = await fetch("status.json?t=" + Date.now(), { cache: "no-store" });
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
        <div class="card"><div class="row"><label class="grow" for="city"><b>City</b></label>
          <select id="city" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink)">
          ${keys.map(x => `<option value="${x}" ${x === k ? "selected" : ""}>${esc(cities[x].name)} (${cities[x].sessions.filter(s => s.available).length} open)</option>`).join("")}</select></div></div>
        <div class="card"><h2>${open.length} session${open.length === 1 ? "" : "s"} with seats in ${esc(c.name)}</h2>
          <div class="muted">Last checked ${new Date(c.checked_at).toLocaleString()}${latest ? ` · dates listed up to ${fmt(latest)}` : ""}</div></div>
        ${topic ? `<div class="card"><h2>🔔 Get seat alerts for ${esc(c.name)}</h2>
          <div class="muted">Free phone alerts when a seat opens or new dates are released. Checked every 3 hours.</div>
          <ol class="muted" style="padding-left:20px">
            <li>Install <b>ntfy</b>: <a href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank" rel="noopener">Android</a> · <a href="https://apps.apple.com/app/ntfy/id1625396347" target="_blank" rel="noopener">iPhone</a></li>
            <li>In ntfy, tap <b>+</b> and subscribe to this channel:</li></ol>
          <div class="row" style="background:var(--chip);border-radius:10px;padding:10px 12px"><code class="grow" style="font-size:15px;word-break:break-all">${esc(topic)}</code>
            <button class="btn ghost" id="copytopic" style="min-height:36px;padding:8px 12px">Copy</button></div>
          <div class="btns"><a class="btn" href="ntfy://ntfy.sh/${encodeURIComponent(topic)}">Open in ntfy</a>
            <button class="btn ghost" id="sharetopic">Share with a friend</button></div></div>` : ""}
        <div class="card">${open.length ? open.map(s => `<div class="session"><div class="row"><div class="grow"><b>${fmt(s.date)} · ${esc(s.time)}</b><br><span class="muted">${esc(place(s))} – ${esc(s.centre)} · ${esc(s.price)}</span></div>
          <a class="btn" href="${esc(s.register_url || "https://www.celpip.ca/take-celpip/find-a-test-date/")}" target="_blank" rel="noopener">Book</a></div></div>`).join("") : `<p class="muted">No open seats right now.${topic ? " Subscribe above to get an alert as soon as one appears." : ""}</p>`}</div>
        <details class="card"><summary><b>Sold out (${c.sessions.length - open.length})</b></summary><div class="muted" style="margin-top:8px">${c.sessions.filter(s => !s.available).map(s => `${fmt(s.date)} ${esc(s.time)} – ${esc(place(s))}`).join("<br>") || "None"}</div></details>`;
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

/* ----- Progress ----- */
V.progress = () => {
  setHeader("Progress");
  const skills = [["reading", "📖 Reading"], ["listening", "🎧 Listening"], ["writing", "✍️ Writing"], ["speaking", "🎙️ Speaking"], ["french-quiz", "🧠 French quiz"], ["french-cards", "🃏 Flashcards"]];
  const avg = sk => { const h = S.history.filter(x => x.skill === sk).slice(-7); return h.length ? Math.round(h.reduce((a, x) => a + x.score / x.total, 0) / h.length * 100) : null; };
  const daysActive = Object.keys(S.days).length;
  setTimeout(() => {
    $("#cd").value = S.settings.celpipDate || ""; $("#fd").value = S.settings.frenchDate || "";
    $("#cd").onchange = e => { S.settings.celpipDate = e.target.value; save(); };
    $("#fd").onchange = e => { S.settings.frenchDate = e.target.value; save(); };
    $("#np").value = S.settings.newPerDayOverride || ""; $("#np").placeholder = phase() === "french" ? "10" : "5"; $("#np").onchange = e => { const v = +e.target.value; S.settings.newPerDayOverride = v ? Math.max(3, Math.min(20, v)) : 0; save(); };
    $("#export").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `express-prep-backup-${todayISO()}.json`; a.click(); };
    $("#import").onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (!d.srs || !d.days) throw 0; if (confirm("Replace all progress on this phone with the backup?")) { S = d; save(); route(); } } catch { alert("That file isn't a valid backup."); } };
  });
  return `<div class="card row"><div class="stat"><b>🔥 ${streak()}</b><span>day streak</span></div><div class="stat"><b>${daysActive}</b><span>days studied</span></div><div class="stat"><b>${introduced().length}</b><span>French words</span></div></div>
  <div class="card"><h2>Average of last 7 attempts</h2>${skills.map(([k, n]) => { const a = avg(k); return `<div style="margin:10px 0"><div class="row"><span class="grow">${n}</span><b>${a === null ? "–" : a + "%"}</b></div><div class="bar"><i style="width:${a || 0}%"></i></div></div>`; }).join("")}
  <p class="muted">Rough guide for CELPIP reading/listening practice: 80%+ ≈ CLB 9, 65–80% ≈ CLB 7–8.</p></div>
  <div class="card"><h2>Recent activity</h2>${S.history.slice(-12).reverse().map(h => `<div class="wordrow"><span class="grow">${h.date} · ${h.skill}</span><b>${h.score}/${h.total}</b></div>`).join("") || '<p class="muted">Nothing yet – start with Today.</p>'}</div>
  <div class="card"><h2>Settings</h2>
    <label class="row" style="margin:8px 0"><span class="grow">CELPIP exam date</span><input type="date" id="cd"></label>
    <label class="row" style="margin:8px 0"><span class="grow">French exam date</span><input type="date" id="fd"></label>
    <label class="row" style="margin:8px 0"><span class="grow">New French words per day <span class="muted">(blank = automatic)</span></span><input type="text" inputmode="numeric" id="np" style="width:60px"></label>
    <div class="btns"><button class="btn ghost" id="export">Download backup</button><label class="btn ghost">Restore backup<input type="file" id="import" accept="application/json" class="hidden"></label></div>
    <p class="muted">Progress is saved on this phone only, so each of you has your own scores.</p></div>`;
};

/* ---------- router ---------- */
function route() {
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [tab, sub, id] = (location.hash.slice(1) || "today").split("/");
  const fn = V[tab] || V.today;
  $("#view").innerHTML = fn(sub, id);
  document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === (V[tab] ? tab : "today")));
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
})();
