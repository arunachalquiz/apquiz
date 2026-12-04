const KEY = "apquiz.v1";
let store = { subj: {}, miss: {} };
try { Object.assign(store, JSON.parse(localStorage[KEY])); } catch (e) {}
const save = () => { try { localStorage[KEY] = JSON.stringify(store); } catch (e) {} };
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h.toString(36); };
const ids = new Set();
const bank = QUESTIONS.map(([subject, q, answer, wrong, exp, cls]) => ({ subject, q, answer, wrong, exp, cls, id: hash(q) }))
  .filter(x => {
    const ok = x.q && x.answer && Array.isArray(x.wrong) && x.wrong.length === 3 && !x.wrong.includes(x.answer) && !ids.has(x.id);
    if (!ok) console.warn("Skipped bad question:", x.q); else ids.add(x.id);
    return ok;
  });

const app = document.getElementById("app");
const el = (t, c, x, kids = []) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.append(...kids); return e; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const btn = (text, cls, fn, off) => { const b = el("button", cls, text); b.onclick = fn; b.disabled = !!off; return b; };

let sel = new Set(), selC = new Set(), cfg = { src: "all", mode: "practice", n: 10, neg: 1 / 3 }, S = null, timer = null;

function home() {
  clearInterval(timer); S = null; app.replaceChildren();
  const inSrc = q => cfg.src === "all" || (cfg.src === "ncert" ? q.cls : !q.cls);
  const all = [...new Set(bank.map(q => q.subject))];
  const subjects = [...new Set(bank.filter(inSrc).map(q => q.subject))];
  sel = new Set([...sel].filter(s => subjects.includes(s)));
  const pick = (label, key, opts, f) => {
    const s = el("select");
    opts.forEach(o => { const op = el("option", 0, f(o)); op.value = o; op.selected = String(cfg[key]) === String(o); s.append(op); });
    s.onchange = () => { cfg[key] = key === "mode" || key === "src" ? s.value : +s.value; if (key === "src") home(); };
    return el("label", 0, label, [s]);
  };
  const chipRow = (items, set, f) => {
    const d = el("div", "chips");
    items.forEach(s => { const b = el("button", "chip" + (set.has(s) ? " on" : ""), f(s)); b.onclick = () => { set.has(s) ? set.delete(s) : set.add(s); b.classList.toggle("on"); }; d.append(b); });
    return d;
  };
  app.append(el("h1", 0, "Arunachal MCQ practice"), el("p", "sub", `${bank.length} questions`), el("h2", 0, "Question set"),
    pick("Source", "src", ["all", "ncert", "other"], s => ({ all: "All questions", ncert: "NCERT only (by class)", other: "Exam GK (non-NCERT)" })[s]));
  if (cfg.src === "ncert") {
    const cl = [...new Set(bank.filter(q => q.cls).map(q => q.cls))].sort((a, b) => a - b);
    selC = new Set([...selC].filter(c => cl.includes(c)));
    app.append(el("h2", 0, "Class (none selected means all)"), chipRow(cl, selC, c => "Class " + c));
  }
  app.append(el("h2", 0, "Subjects (none selected means all)"), chipRow(subjects, sel, s => s));
  app.append(el("h2", 0, "Settings"),
    pick("Mode", "mode", ["practice", "mock"], m => m === "mock" ? "Mock test (timed)" : "Practice (instant feedback)"),
    pick("Questions", "n", [10, 25, 50, 999], n => n === 999 ? "All" : n),
    pick("Negative marking (mock)", "neg", [0, 0.25, 1 / 3], n => n === 0 ? "None" : n === 1 / 3 ? "1/3 mark" : "1/4 mark"));
  const msg = el("p", "bad");
  const missed = bank.filter(q => store.miss[q.id]);
  app.append(el("div", "row", null, [
    btn("Start", "btn", () => { const p = bank.filter(q => inSrc(q) && (!sel.size || sel.has(q.subject)) && (cfg.src !== "ncert" || !selC.size || selC.has(q.cls))); p.length ? begin(shuffle(p).slice(0, cfg.n), cfg.mode === "mock") : msg.textContent = "No questions in this selection."; }),
    btn(`Revise mistakes (${missed.length})`, "btn alt", () => begin(shuffle(missed), false), !missed.length)]), msg);
  const rows = all.filter(s => store.subj[s]).map(s => { const { a, c } = store.subj[s]; return el("tr", 0, null, [el("td", 0, s), el("td", 0, a), el("td", 0, Math.round(100 * c / a) + "%")]); });
  if (rows.length) {
    app.append(el("h2", 0, "Your accuracy by subject"), el("table", "stats", null, [el("tr", 0, null, [el("th", 0, "Subject"), el("th", 0, "Attempted"), el("th", 0, "Correct")]), ...rows]),
      el("div", "row", null, [btn("Reset progress", "btn alt", () => { if (confirm("Clear all saved progress?")) { store = { subj: {}, miss: {} }; save(); home(); } })]));
  }
}

function begin(pool, mock) {
  if (!pool.length) return;
  S = { pool: pool.map(q => ({ ...q, opts: shuffle([q.answer, ...q.wrong]) })), i: 0, ans: {}, mock, left: Math.ceil(pool.length * 72) };
  clearInterval(timer);
  if (mock) timer = setInterval(() => { S.left--; const t = document.getElementById("t"); if (t) t.textContent = fmt(S.left); if (S.left <= 0) finish(); }, 1000);
  quiz();
}

function record(q, ok) {
  const s = store.subj[q.subject] || (store.subj[q.subject] = { a: 0, c: 0 });
  s.a++; if (ok) { s.c++; delete store.miss[q.id]; } else store.miss[q.id] = 1;
  save();
}

function choose(o) {
  const q = S.pool[S.i];
  if (!S.mock) { if (S.ans[S.i] != null) return; S.ans[S.i] = o; record(q, o === q.answer); } else S.ans[S.i] = o;
  quiz();
}

function go(d) { const n = S.i + d; if (n < 0) return; if (n >= S.pool.length) return finish(); S.i = n; quiz(); }

function quiz() {
  app.replaceChildren();
  const q = S.pool[S.i], a = S.ans[S.i], done = a != null && !S.mock, last = S.i === S.pool.length - 1;
  const head = el("div", "bar", null, [el("span", 0, `Question ${S.i + 1} of ${S.pool.length}`)]);
  if (S.mock) { const t = el("span", "timer", fmt(S.left)); t.id = "t"; head.append(t); } else head.append(el("span", 0, q.cls ? `Class ${q.cls} \u00b7 ${q.subject}` : q.subject));
  const box = el("div", "opts");
  q.opts.forEach(o => {
    const b = btn(o, "opt", () => choose(o), done);
    if (S.mock && a === o) b.classList.add("pick");
    if (done) { if (o === q.answer) b.classList.add("right"); else if (o === a) b.classList.add("wrong"); }
    box.append(b);
  });
  app.append(head, el("p", "q", q.q), box);
  if (done && q.exp) app.append(el("p", "exp", q.exp));
  const nav = el("div", "row");
  if (S.mock) nav.append(btn("Previous", "btn alt", () => go(-1), S.i === 0), btn("Clear", "btn alt", () => { delete S.ans[S.i]; quiz(); }, a == null));
  nav.append(btn(last ? (S.mock ? "Submit" : "See result") : "Next", "btn", () => go(1), !S.mock && a == null), btn("Quit", "btn alt", () => confirm("Quit this test?") && home()));
  app.append(nav);
  if (S.mock) {
    const g = el("div", "grid");
    S.pool.forEach((_, i) => g.append(btn(i + 1, (S.ans[i] != null ? "ans " : "") + (i === S.i ? "cur" : ""), () => { S.i = i; quiz(); })));
    app.append(g);
  }
}

function finish() {
  clearInterval(timer);
  let c = 0, w = 0, sk = 0; const by = {}, miss = [];
  S.pool.forEach((q, i) => {
    const a = S.ans[i], b = by[q.subject] || (by[q.subject] = { c: 0, n: 0 }); b.n++;
    if (a == null) { sk++; miss.push(i); } else if (a === q.answer) { c++; b.c++; } else { w++; miss.push(i); }
    if (S.mock && a != null) record(q, a === q.answer);
  });
  const marks = c - w * cfg.neg;
  app.replaceChildren(el("h1", 0, S.mock ? `${marks.toFixed(2)} marks` : `${c} / ${S.pool.length}`),
    el("p", "sub", `${c} correct, ${w} wrong, ${sk} skipped` + (S.mock ? ` (${c} out of ${S.pool.length}${cfg.neg ? `, minus ${+cfg.neg.toFixed(2)} per wrong answer` : ""})` : "")),
    el("h2", 0, "By subject"),
    el("table", "stats", null, Object.entries(by).map(([s, b]) => el("tr", 0, null, [el("td", 0, s), el("td", 0, `${b.c} / ${b.n}`)]))));
  const retry = miss.map(i => S.pool[i]);
  app.append(el("div", "row", null, [btn("Home", "btn", home), btn(`Retry mistakes (${retry.length})`, "btn alt", () => begin(retry, false), !retry.length)]));
  if (miss.length) app.append(el("h2", 0, "Review"));
  miss.forEach(i => {
    const q = S.pool[i], a = S.ans[i];
    app.append(el("div", "rev", null, [el("p", 0, q.q), el("p", a == null ? "sub" : "bad", a == null ? "Skipped" : `Your answer: ${a}`), el("p", "ok", `Correct: ${q.answer}`), el("p", "sub", q.exp)]));
  });
}

home();
