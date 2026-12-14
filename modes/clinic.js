// Walk-In Clinic: how many patients can you calm down before one of them blows up? One attack and the clinic closes.
// Answers are typed from memory, with step-by-step hints. Each one earns 50-500 points by accuracy (steps of 50).
// The picture is office.js; this file holds the questions, the rules and the text. Sounds: window.SFX (see ART.md).
(function () {
  const ID = "clinic";
  const RAGE_MAX = 4;
  const CALM_PTS = 300;          // an answer worth this much also calms the patient down by one step
  const CURE_PTS = 250;          // bonus for a patient who leaves happy
  const need = n => Math.min(6, 3 + Math.floor(n / 2));        // right answers patient n (from 0) needs
  const arrival = n => Math.min(2, Math.floor(n / 2));         // and the temper they walk in with

  const CSS = `
.mode-${ID} .wc-wrap { max-width: 720px; margin: 0 auto; display: grid; gap: 14px; }
.mode-${ID} .wc-stage { width: 100%; max-width: min(720px, max(340px, calc((100vh - 400px) * 1.65))); justify-self: center; }
.mode-${ID} .wc-wrap { max-width: 720px; margin: 0 auto; display: grid; gap: 14px; }
.mode-${ID} .wc-panel { padding: 18px; }
.mode-${ID} .px-title { margin: 0 0 6px; }
.mode-${ID} .wc-muted { color: var(--muted); font-size: 16px; line-height: 1.5; margin: 6px 0; }
.mode-${ID} .wc-rules { margin: 12px 0; padding-left: 20px; font-size: 16px; line-height: 1.55; }
.mode-${ID} .wc-scale { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
.mode-${ID} .wc-btns { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.mode-${ID} .wc-btns .px-btn, .mode-${ID} form .px-btn { min-height: 44px; padding: 8px 16px; }
.mode-${ID} .wc-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.mode-${ID} .wc-q { font-family: var(--font); font-size: 20px; font-weight: 600; line-height: 1.4; margin: 4px 0 12px; }
.mode-${ID} .wc-hint { border: var(--line, 2px) dashed var(--panel-2); background: var(--bg); padding: 8px 12px; margin-bottom: 10px; font-size: 16px; line-height: 1.4; }
.mode-${ID} .wc-letters { font-family: var(--pixel); font-size: 26px; letter-spacing: 6px; color: var(--accent-2); word-break: break-all; line-height: 1.1; }
.mode-${ID} form { display: flex; gap: 8px; }
.mode-${ID} input[type=text] { flex: 1; min-width: 0; background: var(--bg); color: var(--text); border: var(--line, 2px) solid var(--panel-2); border-radius: 0; padding: 11px 12px; font: inherit; font-size: 16px; }
.mode-${ID} input[type=text]:focus { outline: none; border-color: var(--accent); }
.mode-${ID} .wc-row { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
.mode-${ID} .wc-row .px-btn { font-size: 17px; padding: 7px 12px; min-height: 40px; }
.mode-${ID} .wc-msg { min-height: 22px; font-size: 15px; color: var(--warn); margin-top: 10px; }
.mode-${ID} .wc-mc { display: grid; gap: 8px; }
.mode-${ID} .wc-mc button { text-align: left; background: var(--bg); color: var(--text); border: var(--line, 2px) solid var(--panel-2); border-radius: 0; padding: 10px 12px; font: inherit; font-size: 16px; line-height: 1.35; display: flex; gap: 10px; box-shadow: var(--shadow); cursor: pointer; }
.mode-${ID} .wc-mc button:hover, .mode-${ID} .wc-mc button:focus-visible { border-color: var(--accent-2); outline: none; }
.mode-${ID} .wc-mc button:active { transform: translate(2px,2px); box-shadow: none; }
.mode-${ID} .wc-mc kbd { font-family: var(--pixel); font-size: 20px; color: var(--accent-2); }
.mode-${ID} .wc-fb { border: var(--line, 2px) solid var(--panel-2); background: var(--bg); padding: 12px 14px; }
.mode-${ID} .wc-fb.good { border-color: var(--good); }
.mode-${ID} .wc-fb.bad { border-color: var(--bad); }
.mode-${ID} .wc-acc { font-family: var(--pixel); font-size: 30px; line-height: 1; letter-spacing: 1px; text-transform: uppercase; }
.mode-${ID} .wc-fb p { margin: 8px 0 0; font-size: 16px; line-height: 1.45; }
.mode-${ID} .wc-out { font-family: var(--pixel); font-size: 22px; text-transform: uppercase; letter-spacing: 1px; min-height: 26px; margin-top: 10px; }
.mode-${ID} .wc-big small { font-size: .5em; color: var(--text); }
.mode-${ID} .wc-big { font-family: var(--pixel); font-size: 54px; line-height: 1; color: var(--accent-2); text-shadow: 3px 3px 0 #050a14; }
.mode-${ID} .wc-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 8px; margin: 12px 0; }
.mode-${ID} .wc-stat { border: var(--line, 2px) solid var(--panel-2); background: var(--bg); padding: 8px; text-align: center; }
.mode-${ID} .wc-stat b { display: block; font-family: var(--pixel); font-size: 28px; font-weight: 400; color: var(--text); line-height: 1; }
.mode-${ID} .wc-list { list-style: none; padding: 0; margin: 8px 0 0; display: grid; gap: 6px; }
.mode-${ID} .wc-list li { background: var(--bg); border-left: 4px solid var(--panel-2); padding: 8px 10px; font-size: 15px; line-height: 1.4; display: flex; gap: 10px; align-items: baseline; }
.mode-${ID} .wc-list li .wc-pts { font-family: var(--pixel); font-size: 20px; min-width: 46px; flex: none; }
.mode-${ID} .wc-list.missed li { border-left-color: var(--bad); display: block; }
.mode-${ID} .wc-list.missed li span { display: block; color: var(--accent); margin-top: 3px; }
.mode-${ID} h3 { font-family: var(--pixel); font-weight: 400; font-size: 22px; letter-spacing: 1px; text-transform: uppercase; margin: 14px 0 0; }
.mode-${ID} .wc-shakeq { animation: clinic-wc-shake .35s steps(4); }
@keyframes clinic-wc-shake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
@media (max-width: 480px) {
  .mode-${ID} .wc-panel { padding: 12px; }
  .mode-${ID} .wc-q { font-size: 18px; }
  .mode-${ID} .wc-top .px-label { letter-spacing: .5px; }
  .mode-${ID} form { flex-wrap: wrap; }
  .mode-${ID} form input[type=text], .mode-${ID} form .px-btn { flex: 1 1 100%; }
  .mode-${ID} .wc-btns .px-btn { flex: 1 1 auto; }
  .mode-${ID} .wc-out { font-size: 18px; letter-spacing: 0; }
  .mode-${ID} .wc-stat b { font-size: 22px; }
  .mode-${ID} .wc-big { font-size: 42px; }
}
@media (prefers-reduced-motion: reduce) {
  .mode-${ID} .wc-shakeq { animation: none; }
}
`;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

  // The same grading as Therapy Session. The key word alone is only enough once the clue, whose blank it fills, is shown.
  function check(q, raw, level) {
    const r = window.GRADER.checkRecall(raw, q);
    if (r.ok) return { ok: true, typos: r.fuzzy ? 1 : 0 };
    return { ok: level >= 1 && window.GRADER.norm(raw) === q.word.toLowerCase(), typos: 0 };
  }

  // Accuracy: start 500; -50 for a typo, -50 per wrong attempt, -100 clue, -100 letters, choices cap it at 150; floor 50.
  function accuracy(p) {
    const parts = [];
    let s = 500;
    if (p.clue) { s -= 100; parts.push("−100 clue"); }
    if (p.letters) { s -= 100; parts.push("−100 letters"); }
    if (p.wrong) { s -= 50 * p.wrong; parts.push(`−${50 * p.wrong} ${p.wrong === 1 ? "miss" : "misses"}`); }
    if (p.typos) { s -= 50 * p.typos; parts.push(`−${50 * p.typos} ${p.typos === 1 ? "typo" : "typos"}`); }
    if (p.mc && s > 150) { s = 150; parts.push("capped 150 (choices)"); }
    if (s < 50) { s = 50; parts.push("floor 50"); }
    return { score: s, parts };
  }
  function label(s) {
    if (s >= 500) return "Perfect";
    if (s >= 400) return "Sharp";
    if (s >= 300) return "Solid";
    if (s >= 200) return "Steady";
    if (s >= 100) return "Shaky";
    if (s >= 50) return "Scraped by";
    return "Missed";
  }


  window.registerMode({
    id: ID,
    name: "Walk-In Clinic",
    tagline: "Patient after patient, each one touchier than the last. One attack and the clinic closes. How many can you calm down?",
    inspiredBy: "krillion.io",
    order: 4,
    mount(el, api) {
      const style = document.createElement("style");
      style.textContent = CSS;
      el.appendChild(style);
      const wrap = document.createElement("div");
      wrap.className = "wc-wrap";
      wrap.innerHTML = `<div class="wc-stage"></div><div class="px-panel wc-panel"></div>`;
      el.appendChild(wrap);
      const stage = wrap.querySelector(".wc-stage"), panel = wrap.querySelector(".wc-panel");

      const all = api.data.questions, BEST_KEY = "psych-clinic-best-ch" + api.chapter;
      const rmq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
      const reduced = () => !!(rmq && rmq.matches);
      const sfx = name => { try { window.SFX && window.SFX.play(name); } catch (e) {} };
      const music = n => { try { window.MUSIC && window.MUSIC.setIntensity(n); } catch (e) {} };
      const best = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch (e) { return 0; } };
      const SOUND = { growl: "growl", roar: "roar", leap: "whoosh", smash: "smash", breathe: "breathe", bye: "pop", enter: "door" };
      const MOODS = window.OFFICE.RAGE.map(m => m.toLowerCase()), who = id => window.OFFICE.PATIENTS[id];
      let S = null, lineup = api.shuffle(window.OFFICE.order), lastType = 0;
      const scene = window.OFFICE.create(stage, { patient: lineup[0], reduced, onEvent: n => { if (S && S.phase !== "intro") sfx(SOUND[n]); } });

      function note() { scene.note(S.phase === "intro" ? "" : `Session ${S.eased}/${need(S.n)} · ${fmt(S.score)} pts`); }
      function showTop() {                       // scroll up if the top of the office is hidden above or behind the top bar
        const bar = document.querySelector(".topbar"), d = wrap.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 8;
        if (d < 0) window.scrollBy(0, d);
      }
      function queue() {                         // the weakest questions first
        const st = api.stats() || {}, score = q => { const r = st[q.id] || { right: 0, wrong: 0 }; return r.right - r.wrong * 1.5; };
        return api.shuffle(all).sort((a, b) => score(a) - score(b));
      }
      const freshPen = () => ({ clue: false, letters: false, mc: false, wrong: 0, typos: 0 });

      // ---------- intro ----------
      function intro() {
        S = { phase: "intro" };
        music(0);
        scene.reset({ patient: lineup[0], rage: 0, hurt: false });
        note();
        const b = best();
        panel.innerHTML = `
          <h2 class="px-title">Walk-In Clinic</h2>
          <p class="wc-muted">They keep coming, and each patient is harder to calm than the last. One attack and the clinic closes for good.</p>
          <div class="wc-btns"><button class="px-btn primary" id="wcGo">Open the clinic</button></div>
          ${b ? `<p class="wc-muted">Your best: <b style="color:var(--accent-2)">${fmt(b)} points</b></p>` : ""}
          <ul class="wc-rules">
            <li>Type your answer and press Enter. A small typo gets autocorrected (−50).</li>
            <li>Stuck? Esc takes the next hint: clue (−100), first letter (−100), then 4 choices (keys 1-4, worth 150 at most).</li>
            <li>Each wrong attempt costs 50. Three and you are on the choices.</li>
            <li>An answer worth ${CALM_PTS} or more calms the patient by one step. Lower ones only keep them where they are.</li>
            <li>Miss a question and they get angrier. At the fourth step they attack.</li>
            <li>Enough right answers and the patient leaves happy: +${CURE_PTS}. The next one may walk in already annoyed.</li>
          </ul>`;
        panel.querySelector("#wcGo").addEventListener("click", start);
        panel.querySelector("#wcGo").focus({ preventScroll: true });
      }

      function start() {
        lineup = api.shuffle(window.OFFICE.order);
        S = { phase: "q", queue: queue(), idx: 0, results: [], level: 0, pen: freshPen(), opts: null, msg: "", streak: 0, best: 0,
          score: 0, n: 0, rage: 0, eased: 0, cured: 0, over: false };
        sfx("start");
        scene.reset({ patient: lineup[0], rage: 0, hurt: false });
        note();
        renderQ();
      }

      // ---------- question ----------
      function renderQ() {
        const q = S.queue[S.idx], name = who(scene.patient).name, left = RAGE_MAX - S.rage;
        music(Math.min(4, 1 + S.rage));
        let hints = "";
        if (S.level >= 1) hints += `<div class="wc-hint"><span class="px-label">Clue</span><br>${esc(q.clue)}</div>`;
        if (S.level >= 2) hints += `<div class="wc-hint"><span class="px-label">Key word, ${q.word.length} letters</span><br><span class="wc-letters">${esc(q.word[0] + "_".repeat(q.word.length - 1))}</span></div>`;
        let body;
        if (S.level >= 3) {
          if (!S.opts) S.opts = api.shuffle([window.CHAPTER_MIX.right(q)].concat(q.wrong));
          body = `<div class="wc-mc">${S.opts.map((o, i) => `<button type="button" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join("")}</div>
            <div class="wc-row"><button class="px-btn danger" id="wcGive" type="button">Give up</button></div>`;
        } else {
          body = `<form autocomplete="off"><input type="text" id="wcIn" placeholder="Type your answer…" aria-label="Your answer" autocapitalize="off" spellcheck="false"><button class="px-btn primary" type="submit">Answer</button></form>
            <div class="wc-row"><button class="px-btn" id="wcHint" type="button">${["Clue", "Letters", "Choices"][S.level]} (Esc)</button><button class="px-btn danger" id="wcGive" type="button">Give up</button></div>`;
        }
        panel.innerHTML = `
          <div class="wc-top"><span class="px-label">Patient ${S.n + 1} · ${esc(window.CHAPTER_MIX.videoLabel(q))}</span><span class="px-chip">Worth up to ${accuracy(S.pen).score}</span></div>
          <div class="wc-q">${esc(q.q)}</div>
          ${hints}
          ${body}
          <div class="wc-msg" id="wcMsg" role="status">${esc(S.msg || (left === 1 ? `Careful: one more miss and ${name} attacks.` : ""))}</div>`;
        S.msg = "";
        const form = panel.querySelector("form");
        if (form) {
          const input = panel.querySelector("#wcIn");
          form.addEventListener("submit", e => { e.preventDefault(); guess(input.value); });
          input.addEventListener("input", () => { const t = performance.now(); if (t - lastType > 90) { lastType = t; sfx("type"); } });
          panel.querySelector("#wcHint").addEventListener("click", hint);
          input.focus({ preventScroll: true });
        }
        panel.querySelector("#wcGive").addEventListener("click", () => finish(false, { gaveUp: true }));
        panel.querySelectorAll(".wc-mc button").forEach(b => b.addEventListener("click", () => pick(+b.dataset.i)));
        const firstMc = panel.querySelector(".wc-mc button");
        if (firstMc) firstMc.focus({ preventScroll: true });
      }

      function guess(val) {
        if (!S || S.phase !== "q") return;
        const q = S.queue[S.idx];
        if (!window.GRADER.norm(val)) { panel.querySelector("#wcMsg").textContent = "Type something first, or press Esc for a hint."; return; }
        const r = check(q, val, S.level);
        if (r.ok) { S.pen.typos = r.typos; return finish(true, { typed: val, typos: r.typos }); }
        S.pen.wrong++;
        sfx("wrong");
        if (S.pen.wrong >= 3) {
          S.msg = `"${val.trim()}" isn't it either. Three tries: pick from the choices.`;
          S.level = 3; S.pen.mc = true;
        } else S.msg = `"${val.trim()}" isn't it (−50). Try again or take a hint.`;
        renderQ();
        if (reduced()) return;
        panel.classList.remove("wc-shakeq");
        void panel.offsetWidth;
        panel.classList.add("wc-shakeq");
      }

      function hint() {
        if (!S || S.phase !== "q" || S.level >= 3) return;
        sfx("hint");
        S.level++;
        S.pen[["clue", "letters", "mc"][S.level - 1]] = true;
        renderQ();
      }

      function pick(i) {
        if (!S || S.phase !== "q" || !S.opts || !S.opts[i]) return;
        finish(S.opts[i] === window.CHAPTER_MIX.right(S.queue[S.idx]), { picked: S.opts[i] });
      }

      function finish(correct, info) {
        const q = S.queue[S.idx], name = who(scene.patient).name;
        S.phase = "fb";
        api.record(q.id, correct);
        const acc = correct ? accuracy(S.pen) : { score: 0, parts: [] }, pts = acc.score;
        let mood;
        if (correct) {
          S.streak++; S.best = Math.max(S.best, S.streak); S.eased++; S.score += pts;
          const was = S.rage;
          if (pts >= CALM_PTS) S.rage = Math.max(0, S.rage - 1);
          const cured = S.eased >= need(S.n), last = S.idx + 1 >= S.queue.length;
          sfx(pts >= 450 ? "great" : "correct");
          if (cured) {
            S.cured++; S.score += CURE_PTS; S.n++; S.eased = 0; S.rage = last ? 0 : arrival(S.n);
            const next = last ? null : lineup[S.n % lineup.length];
            mood = `${name} leaves happy! +${CURE_PTS}`;
            scene.calm({ rage: 0, cured: true, next, nextRage: S.rage });
          } else {
            mood = S.rage < was ? `${name} calms down: ${MOODS[S.rage]}` : was ? `${name} stays ${MOODS[was]}` : `${name} stays calm`;
            scene.calm({ rage: S.rage });
          }
        } else {
          S.streak = 0;
          S.rage++;
          sfx("wrong");
          S.over = S.rage >= RAGE_MAX;
          mood = S.over ? `${name} attacks!` : `${name} is ${MOODS[S.rage]}!`;
          scene.anger({ rage: S.rage });
        }
        note();
        S.results.push({ q, correct, pts });
        const over = S.over || S.idx + 1 >= S.queue.length;
        const color = !correct ? "var(--bad)" : pts >= 400 ? "var(--good)" : pts >= 200 ? "var(--accent-2)" : "var(--accent-3)";
        panel.innerHTML = `
          <div class="wc-q">${esc(q.q)}</div>
          <div class="wc-fb ${correct ? "good" : "bad"}">
            <div class="wc-acc" style="color:${color}">${correct ? `Accuracy ${pts} · ${label(pts)}` : info.gaveUp ? "Gave up · 0" : "Missed · 0"}</div>
            ${correct ? `<p class="wc-muted" style="margin-top:4px">${acc.parts.length ? acc.parts.join(", ") : "No deductions. Clean recall!"}</p>` : ""}
            ${correct && info.typos ? `<p class="wc-muted">Autocorrect accepted "${esc(info.typed.trim())}".</p>` : ""}
            ${!correct && info.picked ? `<p class="wc-muted">You picked: ${esc(info.picked)}</p>` : ""}
            <p><b>Answer:</b> ${esc(q.a)}</p>
          </div>
          <div class="wc-out" role="status" style="color:${correct ? "var(--good)" : "var(--bad)"}">${esc(mood)}</div>
          <div class="wc-btns"><button class="px-btn primary" id="wcNext">${over ? "See results" : "Next question"} (Enter)</button></div>`;
        const go = panel.querySelector("#wcNext");
        go.addEventListener("click", next);
        go.focus({ preventScroll: true });
        showTop();
      }

      function next() {
        if (!S || S.phase !== "fb") return;
        scene.finish();
        if (S.over || S.idx + 1 >= S.queue.length) return end();
        S.idx++;
        S.level = 0;
        S.opts = null;
        S.pen = freshPen();
        S.phase = "q";
        note();
        renderQ();
      }

      // ---------- end ----------
      function end() {
        S.phase = "end";
        music(0);
        sfx(S.over ? "crash" : "fanfare");
        const res = S.results, missed = res.filter(r => !r.correct), right = res.length - missed.length, was = best(), record = S.score > was;
        if (record) { try { localStorage.setItem(BEST_KEY, String(S.score)); } catch (e) {} }
        const avg = res.length ? Math.round(res.reduce((s, r) => s + r.pts, 0) / res.length) : 0;
        const rank = S.cured >= 8 ? "Zen Master" : S.cured >= 5 ? "Head of the Clinic" : S.cured >= 3 ? "Licensed Therapist" : S.cured >= 1 ? "Trainee" : "Receptionist";
        panel.innerHTML = `
          <h2 class="px-title">${S.over ? "Clinic closed" : S.rage ? "Closing time" : "Everyone is calm"}: ${rank}</h2>
          <div class="wc-big">${fmt(S.score)} <small>points</small></div>
          <p class="wc-muted">${S.over ? `${who(scene.patient).name} went berserk after ${res.length} question${res.length === 1 ? "" : "s"}.` : `You answered all ${res.length} questions without an attack.`} ${record ? (was ? `New best! The old one was ${fmt(was)}.` : "That is your first score to beat.") : was ? `Your best is ${fmt(was)}.` : ""}</p>
          <div class="wc-stats">
            <div class="wc-stat"><b>${S.cured}</b><span class="px-label">patients calmed</span></div>
            <div class="wc-stat"><b>${right}/${res.length}</b><span class="px-label">correct</span></div>
            <div class="wc-stat"><b>${avg}</b><span class="px-label">average accuracy</span></div>
            <div class="wc-stat"><b>${S.best}</b><span class="px-label">best streak</span></div>
          </div>
          <div class="wc-btns">
            <button class="px-btn primary" id="wcAgain">Open again</button>
            <button class="px-btn" id="wcHome">Back to modes</button>
          </div>
          ${missed.length ? `<h3>Review what you missed</h3>
            <ul class="wc-list missed">${missed.map(r => `<li>${esc(r.q.q)}<span>${esc(r.q.a)}</span></li>`).join("")}</ul>` : `<p style="color:var(--good)">No misses at all!</p>`}
          <h3>Accuracy by question</h3>
          <ul class="wc-list">${res.map(r => `<li style="border-left-color:${r.correct ? "var(--good)" : "var(--bad)"}"><span class="wc-pts" style="color:${r.pts >= 400 ? "var(--good)" : r.pts > 0 ? "var(--accent-2)" : "var(--bad)"}">${r.pts}</span><span>${esc(r.q.q)}</span></li>`).join("")}</ul>`;
        panel.querySelector("#wcAgain").addEventListener("click", start);
        panel.querySelector("#wcHome").addEventListener("click", () => api.home());
        panel.querySelector("#wcAgain").focus({ preventScroll: true });
        showTop();
      }

      // ---------- keyboard ----------
      function onKey(e) {
        if (!S || e.metaKey || e.ctrlKey || e.altKey) return;
        if (S.phase === "q") {
          if (e.key === "Escape") { e.preventDefault(); hint(); }
          else if (S.level >= 3 && /^[1-4]$/.test(e.key)) { e.preventDefault(); pick(+e.key - 1); }
        } else if (S.phase === "fb" && e.key === "Enter") {
          e.preventDefault();
          if (!e.repeat) next();
        }
      }
      document.addEventListener("keydown", onKey);
      intro();
      return function cleanup() {
        S = null;
        scene.stop();
        document.removeEventListener("keydown", onKey);
      };
    }
  });
})();
