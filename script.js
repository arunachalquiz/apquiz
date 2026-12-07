const KEY = "apquiz.v1";
let store = { subj: {}, miss: {}, bm: {}, syl: {} };
try { Object.assign(store, JSON.parse(localStorage[KEY])); } catch (e) {}
const save = () => { try { localStorage[KEY] = JSON.stringify(store); } catch (e) {} };
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h.toString(36); };
const ids = new Set();
const bank = QUESTIONS.map(([subject, q, answer, wrong, exp, t]) => ({ subject, q, answer, wrong, exp, ...(typeof t === "number" ? { cls: t } : t), id: hash(q) }))
  .filter(x => {
    const ok = x.q && x.answer && Array.isArray(x.wrong) && x.wrong.length === 3 && !x.wrong.includes(x.answer) && !ids.has(x.id);
    if (!ok) console.warn("Skipped bad question:", x.q); else ids.add(x.id);
    return ok;
  });

if (APPSCCE_2024_QUESTIONS.length !== 100 || APPSCCE_2024_QUESTIONS.some(q => APPSCCE_2024_SET_A_KEY[q.n] !== q.answer)) {
  console.error("APPSCCE 2024 paper data does not match the official Set A answer key.");
}

const app = document.getElementById("app");
const el = (t, c, x, kids = []) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.append(...kids); return e; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const btn = (text, cls, fn, off) => { const b = el("button", cls, text); b.onclick = fn; b.disabled = !!off; return b; };

let P = null;
let page = "chooser", openSubj = new Set(), sel = new Set(), selC = new Set(), topicSel = new Set(), examSel = new Set(["APPSC"]), yearSel = new Set(), cfg = { src: "all", n: 10, neg: 1 / 3 }, S = null, timer = null;

function chooser() {
  clearInterval(timer); S = null; P = null; app.replaceChildren();
  const hero = el("header", "exam-home-hero", null, [
    el("div", "brand-mark", "AP"), el("p", "eyebrow", "APQUIZ · ARUNACHAL PRADESH"),
    el("h1", 0, "Choose your exam"), el("p", "sub", "Select the examination you are preparing for.")
  ]);
  const cards = el("div", "exam-choice-grid");
  const makeCard = (title, subtitle, action) => {
    const b = btn("", "exam-choice-card", action);
    b.append(el("span", "exam-choice-icon", title === "APPSC" ? "✦" : "▣"),
      el("span", "exam-choice-copy", null, [el("strong", 0, title), el("small", 0, subtitle), el("span", "exam-choice-tag", "Explore preparation")]),
      el("span", "exam-choice-arrow", "›"));
    return b;
  };
  cards.append(makeCard("APPSC", "Arunachal Pradesh Public Service Commission", () => { page = "appsc"; route(); }),
    makeCard("APSSB", "Arunachal Pradesh Staff Selection Board", () => { page = "apssb"; route(); }));
  app.append(hero, cards, el("p", "exam-home-foot", "One platform · Dedicated preparation spaces"));
}

function appscHome() {
  clearInterval(timer); S = null; P = null; app.replaceChildren();
  const hero = el("header", "exam-section-hero", null, [
    el("p", "eyebrow", "ARUNACHAL PRADESH PUBLIC SERVICE COMMISSION"),
    el("h1", 0, "APPSC Preparation"),
    el("p", "sub", "Syllabus, previous-year papers, practice and study resources in one place.")
  ]);
  const cards = el("div", "exam-section-grid");
  const add = (title, desc, label, action) => {
    const b = btn("", "exam-section-card", action);
    b.append(el("span", "exam-choice-tag", label), el("strong", 0, title),
      el("span", "sub", desc), el("span", "exam-section-open", "Open section →"));
    cards.append(b);
  };
  add("Syllabus", "Browse the APPSC syllabus and track completed topics.", "PLAN", () => { page = "syllabus"; route(); });
  add("Previous-year papers", "Open available APPSC papers and answer review.", "PYQ", () => { page = "pyq"; route(); });
  add("Topic-wise practice", "Practise questions by subject and topic.", "PRACTICE", () => { page = "practice"; cfg.src = "all"; route(); });
  add("Mock tests", "Build a timed practice test from the available question bank.", "TEST", () => { page = "practice"; cfg.src = "all"; route(); });
  add("NCERT preparation", "Practise NCERT questions by class and subject.", "NCERT", () => { page = "ncert"; cfg.src = "ncert"; route(); });
  add("Study materials", "Access official notifications, papers and reference resources.", "RESOURCES", () => { page = "materials"; route(); });
  app.append(hero, navBar(), cards);
}

function home() {
  clearInterval(timer); S = null; app.replaceChildren();
  const pyq = page === "pyq", src = pyq ? "pyq" : cfg.src;
  const inSrc = q => pyq ? q.year : src === "all" || (src === "ncert" ? q.cls : !q.cls);
  const uniq = a => [...new Set(a.filter(x => x != null))];
  const keep = (set, items) => [...set].forEach(x => items.includes(x) || set.delete(x));
  const base = bank.filter(inSrc), all = uniq(bank.map(q => q.subject)), subjects = uniq(base.map(q => q.subject));
  keep(sel, subjects);
  const topics = sel.size ? uniq(base.filter(q => sel.has(q.subject)).map(q => q.topic)) : [];
  const classes = uniq(base.map(q => q.cls)).sort((a, b) => a - b), years = uniq(base.map(q => q.year)).sort((a, b) => b - a);
  keep(topicSel, topics); keep(selC, classes); keep(yearSel, years);
  const pass = q => inSrc(q) && (!examSel.size || !q.exam || examSel.has(q.exam)) && (!sel.size || sel.has(q.subject)) && (!topicSel.size || topicSel.has(q.topic)) && (src !== "ncert" || !selC.size || selC.has(q.cls)) && (!yearSel.size || yearSel.has(q.year));
  const pool = bank.filter(pass);
  const filters = el("section", "filter-panel");
  filters.append(el("div", "section-heading", null, [
    el("div", 0, "PRACTICE CONFIGURATION"),
    el("p", "section-note", "Choose an exam, subject and topic to build a focused question set.")
  ]));
  const chipRow = (title, items, set, f) => {
    const d = el("div", "chips");
    items.forEach(s => { const b = el("button", "chip" + (set.has(s) ? " on" : ""), f(s)); b.onclick = () => { set.has(s) ? set.delete(s) : set.add(s); home(); }; d.append(b); });
    filters.append(el("h2", 0, title), d);
  };
  const pick = (label, key, opts, f) => {
    const s = el("select");
    opts.forEach(o => { const op = el("option", 0, f(o)); op.value = o; op.selected = String(cfg[key]) === String(o); s.append(op); });
    s.onchange = () => { cfg[key] = +s.value; };
    return el("label", 0, label, [s]);
  };
  const tabs = el("div", "tabs");
  [["all", "All questions"], ["ncert", "NCERT"], ["other", "Exam GK"]].forEach(([k, t]) => { const b = el("button", "tab" + (cfg.src === k ? " on" : ""), t); b.onclick = () => { cfg.src = k; home(); }; tabs.append(b); });
  const brand = el("div", "portal-brand", null, [
    el("div", "brand-mark", "AP"),
    el("div", "brand-copy", null, [el("strong", 0, "APQUIZ"), el("span", 0, "ARUNACHAL PRADESH EXAM PREPARATION")])
  ]);
  const hero = el("header", "portal-header", null, [
    brand,
    el("div", "portal-intro", null, [
      el("p", "eyebrow", "LEARN · PRACTISE · PROGRESS"),
      el("h1", 0, "APPSC Preparation"),
      el("p", "sub", "A focused preparation space for Arunachal Pradesh Civil Services aspirants.")
    ]),
    el("div", "portal-count", null, [el("strong", 0, String(bank.length)), el("span", 0, "QUESTIONS IN BANK")])
  ]);
  app.append(hero, navBar());
  if (!pyq) app.append(paperCard());
  if (!pyq) filters.append(tabs);
  if (pyq && !base.length) app.append(el("p", "exp", "No past-year questions yet. Add a year to a question's tags in questions.js, for example { exam: \"APPSC\", year: 2024 }. APPSC also publishes question-cum-answer booklets on appsc.gov.in (see Materials)."));
  if (pyq && !base.length) {
    const main = el("div", "main", null, [...app.childNodes]);
    app.replaceChildren(main);
    return;
  }
  if (src === "ncert") chipRow("Class (none selected means all)", classes, selC, c => "Class " + c);
  chipRow("Subjects (none selected means all)", subjects, sel, s => s);
  if (topics.length) chipRow("Topics", topics, topicSel, t => t);
  if (years.length) chipRow("Past-year questions", years, yearSel, y => y);
  app.append(filters);
  const msg = el("p", "bad"), missed = bank.filter(q => store.miss[q.id]), marked = bank.filter(q => store.bm[q.id]);
  const run = (n, mock) => pool.length ? begin(shuffle(pool).slice(0, n), mock) : msg.textContent = "No questions match these filters.";
  const practicePanel = el("section", "practice-panel", null, [
    el("div", "section-heading", null, [
      el("div", 0, "START PRACTISING"),
      el("p", "section-note", `${pool.length} questions match your current selection.`)
    ]),
    el("div", "practice-settings", null, [
      pick("Questions per practice set", "n", [10, 25, 50, 999], n => n === 999 ? "All available" : n),
      pick("Negative marking", "neg", [0, 0.25, 1 / 3], n => n === 0 ? "None" : n === 1 / 3 ? "1/3 mark" : "1/4 mark")
    ]),
    el("div", "practice-actions", null, [
      btn("Start practice", "btn", () => run(cfg.n, false)),
      btn(`Review mistakes · ${missed.length}`, "btn alt", () => begin(shuffle(missed), false), !missed.length),
      btn(`Saved questions · ${marked.length}`, "btn alt", () => begin(shuffle(marked), false), !marked.length)
    ]),
    el("div", "mock-row", null, [
      el("div", 0, null, [el("strong", 0, "Timed mock test"), el("span", "section-note", "72 seconds per question · choose a test length")]),
      el("div", "mock-actions", null, [20, 50, 100].map(n => btn(`${n} questions`, "btn alt", () => run(n, true))))
    ]),
    msg
  ]);
  app.append(practicePanel);
  const rows = all.filter(s => store.subj[s]).map(s => { const { a, c } = store.subj[s]; return el("tr", 0, null, [el("td", 0, s), el("td", 0, a), el("td", 0, Math.round(100 * c / a) + "%")]); });
  if (rows.length) {
    app.append(el("section", "progress-panel", null, [
      el("div", "section-heading", null, [
        el("div", 0, "YOUR PERFORMANCE"),
        el("p", "section-note", "Your practice accuracy, saved in this browser.")
      ]),
      el("table", "stats", null, [el("tr", 0, null, [el("th", 0, "Subject"), el("th", 0, "Attempted"), el("th", 0, "Correct")]), ...rows]),
      el("div", "row", null, [btn("Reset progress", "btn alt", () => { if (confirm("Clear accuracy and mistakes? Saved questions are kept.")) { store.subj = {}; store.miss = {}; save(); home(); } })])
    ]));
  }
  const side = el("div", "side", null, [el("h2", 0, "Browse by topic")]);
  subjects.forEach(s => {
    const qs = base.filter(q => q.subject === s), tp = uniq(qs.map(q => q.topic)), isOpen = openSubj.has(s);
    side.append(btn(`${isOpen ? "\u2212" : "+"} ${s} (${qs.length})`, "subj", () => { if (isOpen) openSubj.delete(s); else openSubj.add(s); home(); }));
    if (!isOpen) return;
    const go = (label, list) => side.append(btn(`${label} (${list.length})`, "topic", () => begin(shuffle(list), false)));
    go("All " + s, qs);
    tp.forEach(t => go(t, qs.filter(q => q.topic === t)));
    const un = qs.filter(q => !q.topic);
    if (tp.length && un.length) go("General", un);
  });
  const main = el("div", "main", null, [...app.childNodes]);
  app.replaceChildren(el("div", "layout", null, subjects.length ? [side, main] : [main]));
}


function paperCard() {
  const card = el("section", "paper-card");
  card.append(el("div", "section-heading", null, [
    el("div", 0, "APPSCCE PRELIMS 2024 · PAPER I (GENERAL STUDIES)"),
    el("p", "section-note", "100 questions · 200 marks · 2 hours · Official final Set A answer key")
  ]));
  const actions = el("div", "paper-actions");
  const download = el("a", "btn alt", "Download PDF");
  download.href = APPSCCE_2024_PAPER_META.officialPdf;
  download.target = "_blank"; download.rel = "noopener";
  actions.append(download, btn("Start Practice", "btn", () => { page = "paper"; paperHome(); }));
  card.append(actions);
  return card;
}

function paperHome() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(el("h1", 0, APPSCCE_2024_PAPER_META.title), el("p", "sub", "Official booklet transcription · Set A"), navBar());
  const card = el("section", "practice-panel");
  card.append(el("h2", 0, "Practice Mode"), el("p", "sub", "Recommended default. Work at your own pace, get instant correctness feedback, change answers, and move freely between all 100 questions."));
  card.append(el("div", "paper-actions", null, [
    btn("Start Practice", "btn", () => startPaper("practice")),
    btn("Download PDF", "btn alt", () => window.open(APPSCCE_2024_PAPER_META.officialPdf, "_blank", "noopener"))
  ]));
  card.append(el("h2", 0, "Optional Exam Mode"), el("p", "sub", "Full 2-hour simulation. Navigate and review freely; answers and score are revealed only after submission or when time expires."));
  card.append(el("div", "paper-actions", null, [
    btn("Start 2-hour Exam", "btn alt", () => startPaper("exam"))
  ]));
  card.append(el("p", "exp", "Official marking: +2 for each correct answer, −⅔ for each wrong answer, and 0 for an unanswered question. Detailed supplementary explanations are still being prepared; the official Set A answer key is used for correctness."));
  app.append(card);
}

function startPaper(mode) {
  clearInterval(timer); S = null;
  P = { mode, i: 0, answers: {}, left: 120 * 60, submitted: false };
  if (mode === "exam") timer = setInterval(() => {
    if (!P || P.submitted) return;
    P.left--;
    const t = document.getElementById("paper-timer");
    if (t) t.textContent = fmt(P.left);
    if (P.left <= 0) finishPaper();
  }, 1000);
  renderPaper();
}

function renderPaper() {
  if (!P) return;
  const q = APPSCCE_2024_QUESTIONS[P.i], chosen = P.answers[q.n], isPractice = P.mode === "practice";
  app.replaceChildren();
  const head = el("div", "bar", null, [
    el("strong", 0, `Question ${q.n} of 100`),
    el("span", "sub", isPractice ? "Practice Mode · self-paced" : "Exam Mode · 2 hours")
  ]);
  if (!isPractice) { const t = el("span", "timer", fmt(P.left)); t.id = "paper-timer"; head.append(t); }
  app.append(head);
  const progress = el("div", "paper-progress");
  progress.append(el("div", 0, `Answered ${Object.keys(P.answers).length} / 100`));
  const track = el("div", "paper-track"), fill = el("div", "paper-fill");
  fill.style.width = (Object.keys(P.answers).length) + "%"; track.append(fill); progress.append(track);
  app.append(progress, el("p", "q", q.q));
  const opts = el("div", "opts paper-options");
  q.options.forEach((option, i) => {
    const letter = "ABCD"[i], b = btn(`${letter}. ${option}`, "opt", () => { P.answers[q.n] = letter; renderPaper(); });
    if (chosen === letter) b.classList.add("pick");
    if (isPractice && chosen) {
      if (letter === q.answer) b.classList.add("right");
      else if (letter === chosen) b.classList.add("wrong");
    }
    opts.append(b);
  });
  app.append(opts);
  if (isPractice && chosen) {
    const correct = chosen === q.answer;
    app.append(el("p", correct ? "exp paper-correct" : "exp paper-incorrect", correct ? "Correct." : `Not quite. The official Set A answer is ${q.answer}.`));
    app.append(el("p", "sub", q.explanation || "A detailed supplementary explanation has not yet been added for this question."));
  }
  const nav = el("div", "row paper-nav");
  nav.append(btn("Previous", "btn alt", () => { P.i = Math.max(0, P.i - 1); renderPaper(); }, P.i === 0));
  nav.append(btn("Next", "btn", () => { if (P.i === 99) { if (confirm("Finish and review the paper?")) finishPaper(); } else { P.i++; renderPaper(); } }));
  nav.append(btn("Submit / Finish", "btn alt", () => { if (confirm("Submit the paper and view your result?")) finishPaper(); }));
  nav.append(btn("Exit", "btn alt", () => { if (confirm("Exit this paper session? Your current answers will be lost.")) { clearInterval(timer); P = null; paperHome(); } }));
  app.append(nav);
  const grid = el("div", "paper-grid");
  APPSCCE_2024_QUESTIONS.forEach((item, i) => {
    const letter = P.answers[item.n];
    const b = btn(String(item.n), (letter ? "ans " : "") + (i === P.i ? "cur" : ""), () => { P.i = i; renderPaper(); });
    b.title = letter ? `Question ${item.n}: answered ${letter}` : `Question ${item.n}: unanswered`;
    grid.append(b);
  });
  app.append(grid);
}

function finishPaper() {
  if (!P || P.submitted) return;
  clearInterval(timer); P.submitted = true;
  let correct = 0, wrong = 0, skipped = 0;
  APPSCCE_2024_QUESTIONS.forEach(q => {
    const a = P.answers[q.n];
    if (!a) skipped++; else if (a === q.answer) correct++; else wrong++;
  });
  const marks = correct * 2 - wrong * (2 / 3);
  P.result = { correct, wrong, skipped, marks };
  showPaperResult();
}

function showPaperResult() {
  const { correct, wrong, skipped, marks } = P.result;
  app.replaceChildren(el("h1", 0, P.mode === "exam" ? `${marks.toFixed(2)} / 200 marks` : `${correct} / 100 correct`));
  app.append(el("p", "sub", `${correct} correct · ${wrong} wrong · ${skipped} unanswered`));
  if (P.mode === "exam") app.append(el("p", "exp", `Official marking: ${correct} × 2 − ${wrong} × ⅔ = ${marks.toFixed(2)} marks.`));
  app.append(el("div", "row", null, [
    btn("Return to Paper Home", "btn", () => { P = null; paperHome(); }),
    btn("Review Answers", "btn alt", () => reviewPaper())
  ]));
}

function reviewPaper() {
  if (!P) return;
  const result = P.result;
  app.replaceChildren(el("h1", 0, "Paper review"), el("p", "sub", `${result.correct} correct · ${result.wrong} wrong · ${result.skipped} unanswered`));
  app.append(btn("Back to result", "btn alt", () => showPaperResult()));
  APPSCCE_2024_QUESTIONS.forEach(q => {
    const a = P.answers[q.n], correct = a === q.answer;
    const item = el("section", "paper-review-item");
    item.append(el("p", "review-question", `Q${q.n}. ${q.q}`));
    if (!a) item.append(el("p", "review-status review-skipped", "Unanswered"));
    else item.append(el("p", correct ? "review-status review-right" : "review-status review-wrong", `Your answer: ${a}`));
    item.append(el("p", "review-status review-right", `Official answer: ${q.answer}. ${q.options["ABCD".indexOf(q.answer)]}`));
    if (q.explanation) item.append(el("p", "sub", q.explanation));
    app.append(item);
  });
}

function navBar() {
  const t = el("div", "tabs");
  const home = btn("← Exams", "tab nav-home", () => { page = "chooser"; route(); });
  home.setAttribute("aria-label", "Return to exam selection");
  t.append(home);
  [["appsc", "APPSC Home"], ["practice", "Practice"], ["paper", "2024 Paper I"], ["pyq", "PYQ"], ["syllabus", "Syllabus"], ["materials", "Materials"], ["ncert", "NCERT"]].forEach(([k, n]) => {
    const b = el("button", "tab" + (page === k ? " on" : ""), n);
    b.onclick = () => { page = k; if (k === "ncert") cfg.src = "ncert"; if (k === "practice") cfg.src = "all"; route(); };
    t.append(b);
  });
  return t;
}

function apssbPaperFiles() {
  return [PYQ_ANALYSIS, ...(typeof PYQ_ANALYSIS_ADDITIONAL === "undefined" ? [] : PYQ_ANALYSIS_ADDITIONAL)]
    .filter(paper => paper.exam === "APSSB" && paper.source);
}

function apssb() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(
    el("header", "apssb-hero", null, [
      el("div", "apssb-kicker", "ARUNACHAL PRADESH STAFF SELECTION BOARD"),
      el("h1", 0, "APSSB Preparation"),
      el("p", "sub", "A dedicated space for APSSB syllabus, previous-year papers, topic-wise practice and mock examinations.")
    ]),
    btn("← Choose exam", "tab nav-home", () => { page = "chooser"; route(); })
  );

  const stats = el("div", "apssb-stats", null, [
    el("div", "apssb-stat", null, [el("strong", 0, "0"), el("span", 0, "Papers added")]),
    el("div", "apssb-stat", null, [el("strong", 0, "0"), el("span", 0, "Questions available")]),
    el("div", "apssb-stat", null, [el("strong", 0, "0"), el("span", 0, "Mock tests ready")])
  ]);
  app.append(stats);
  app.append(btn("Open APSSB PYQ Map · 200 questions", "btn", () => { page = "apssbPyqMap"; route(); }));

  const sections = [
    ["Syllabus", "Browse the APSSB exam syllabus and track completed topics.", "Syllabus"],
    ["Previous-year papers", "Browse official APSSB previous-year question papers as PDFs.", "PDF library"],
    ["India Map", "Explore state and union territory boundaries and capitals.", "Geography"],
    ["Topic-wise practice", "Practise questions by subject and topic, with instant feedback and explanations.", "Question bank"],
    ["Mock examinations", "Take timed tests, move between questions, submit and review your performance.", "Mock tests"],
    ["Study materials", "Keep official notifications and reference PDFs together in one place.", "Materials"]
  ];
  const grid = el("div", "apssb-grid");
  sections.forEach(([title, desc, tag]) => {
    const isPaperLibrary = title === "Previous-year papers";
    const isIndiaMap = title === "India Map";
    const status = isPaperLibrary
      ? (apssbPaperFiles().length + " PDF" + (apssbPaperFiles().length === 1 ? "" : "s") + " available")
      : isIndiaMap ? "Interactive reference" : "Ready for source content";
    const card = el("section", "apssb-card", null, [
      el("span", "apssb-tag", tag),
      el("h2", 0, title),
      el("p", "sub", desc),
      el("span", "apssb-status", status)
    ]);
    if (isPaperLibrary) card.append(btn("View question-paper PDFs", "btn alt", () => { page = "apssbPapers"; route(); }));
    if (isIndiaMap) card.append(btn("Explore India map", "btn alt", () => { page = "apssbIndiaMap"; route(); }));
    grid.append(card);
  });
  app.append(grid);

  app.append(el("section", "apssb-source", null, [
    el("h2", 0, "Add official APSSB content"),
    el("p", "sub", "Open Previous-year papers to browse the official PDFs currently available. Papers without a verified PDF link are not listed."),
    el("p", "apssb-note", "Source-first workflow: question wording and options will be preserved from the uploaded papers; answer keys will be checked separately. No sample or invented questions are included.")
  ]));
}

function syllabus() {
  clearInterval(timer);
  app.replaceChildren(el("h1", 0, "Syllabus"), el("p", "sub", "Tick topics as you finish them. Progress is saved in this browser."), navBar());
  const subjects = new Set(bank.map(q => q.subject));
  SYLLABUS.filter(sec => sec.exam === "APPSC").forEach(sec => {
    const keyOf = t => `${sec.exam}|${sec.paper}|${t}`;
    const h = el("h2"), upd = () => { h.textContent = `${sec.exam} \u00b7 ${sec.paper} (${sec.items.filter(([, t]) => store.syl[keyOf(t)]).length}/${sec.items.length} done)`; };
    upd(); app.append(h);
    if (sec.note) app.append(el("p", "exp", sec.note));
    sec.items.forEach(([subj, t]) => {
      const cb = el("input"); cb.type = "checkbox"; cb.checked = !!store.syl[keyOf(t)];
      cb.onchange = () => { if (cb.checked) store.syl[keyOf(t)] = 1; else delete store.syl[keyOf(t)]; save(); upd(); };
      const kids = subjects.has(subj) ? [btn("Practice", "chip", () => { page = "practice"; cfg.src = "all"; sel = new Set([subj]); route(); }), cb] : [cb];
      app.append(el("label", 0, t, kids));
    });
  });
}

function materials() {
  clearInterval(timer);
  app.replaceChildren(el("h1", 0, "Study materials"), el("p", "sub", "Add your own links in materials.js."), navBar());
  const groups = {};
  MATERIALS.filter(m => m[0] === "APPSC" || m[0] === "NCERT").forEach(m => (groups[m[0]] = groups[m[0]] || []).push(m));
  Object.entries(groups).forEach(([g, list]) => {
    app.append(el("h2", 0, g));
    list.forEach(([, title, url, note]) => { const local = !/^https?:/.test(url), a = el("a", "link", local ? `${title} (PDF, download)` : title); a.href = url; if (local) a.download = ""; else { a.target = "_blank"; a.rel = "noopener"; } app.append(a); if (note) app.append(el("p", "sub", note)); });
  });
}

function apssbIndiaMap() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(
    el("h1", 0, "APSSB India Map"),
    el("p", "sub", "Explore state and union territory boundaries and capitals."),
    btn("← APSSB Home", "btn alt", () => { page = "apssb"; route(); })
  );
  if (typeof window.renderIndiaMap === "function") window.renderIndiaMap(app);
  else app.append(el("p", "exp", "The India map could not be loaded. Refresh the page and try again."));
}

function apssbPapers() {
  clearInterval(timer); S = null; P = null;
  const papers = apssbPaperFiles();
  app.replaceChildren(
    el("h1", 0, "APSSB Previous-Year Papers"),
    el("p", "sub", "Official APSSB question papers in PDF format."),
    btn("← APSSB Home", "btn alt", () => { page = "apssb"; route(); })
  );
  const panel = el("section", "apssb-paper-list");
  if (!papers.length) panel.append(el("p", "exp", "No APSSB question-paper PDFs have been added yet."));
  papers.forEach(paper => {
    const card = el("article", "apssb-paper-card", null, [
      el("div", "apssb-paper-details", null, [
        el("h2", 0, paper.paper + " " + paper.year + " · Question Paper" + (paper.set ? " · Set " + paper.set : "")),
        el("p", "section-note", "Official question paper PDF" + (paper.questions?.length ? " · " + paper.questions.length + " questions analyzed" : ""))
      ])
    ]);
    const link = el("a", "btn", "Open PDF");
    link.href = paper.source;
    link.target = "_blank";
    link.rel = "noopener";
    card.append(link);
    panel.append(card);
  });
  app.append(panel);
}

function apssbPyqMap() {
  clearInterval(timer); S = null; P = null;
  const papers = [PYQ_ANALYSIS, ...(typeof PYQ_ANALYSIS_ADDITIONAL === "undefined" ? [] : PYQ_ANALYSIS_ADDITIONAL)];
  const total = papers.reduce((n, paper) => n + paper.questions.length, 0);
  const paperNames = papers.map(paper => paper.paper + " " + paper.year).join(" + ");
  const homeButton = btn("← APSSB Home", "btn alt", () => { page = "apssb"; route(); });
  app.replaceChildren(el("h1", 0, "APSSB PYQ Map"), el("p", "sub", paperNames + " · " + total + " questions"), homeButton);
  const questions = papers.flatMap(paper => paper.questions.map(([questionNo, subject, topic, topics, summary, pdfPage]) => ({
    id: paper.exam + "|" + paper.paper + "|" + paper.year + "|" + questionNo,
    exam: paper.exam, paper: paper.paper, year: paper.year, set: paper.set,
    questionNo, subject, topic, topics, summary,
    source: paper.source ? paper.source + "#page=" + pdfPage : ""
  })));
  const groups = new Map();
  questions.forEach(q => {
    const subject = q.subject || "Unclassified", topic = q.topic || "Unclassified";
    if (!groups.has(subject)) groups.set(subject, new Map());
    const byTopic = groups.get(subject);
    if (!byTopic.has(topic)) byTopic.set(topic, { questions: new Map(), subtopics: new Map() });
    const entry = byTopic.get(topic);
    entry.questions.set(q.id, q);
    (q.topics && q.topics.length ? q.topics : ["General"]).forEach(subtopic => {
      if (!entry.subtopics.has(subtopic)) entry.subtopics.set(subtopic, new Map());
      entry.subtopics.get(subtopic).set(q.id, q);
    });
  });
  store.pyqImportance = store.pyqImportance || {};
  const importance = key => {
    const select = el("select", "importance-select");
    select.setAttribute("aria-label", "Set importance");
    [["", "Importance"], ["High", "High"], ["Medium", "Medium"], ["Low", "Low"]].forEach(([value, label]) => {
      const option = el("option", 0, label); option.value = value; select.append(option);
    });
    select.value = store.pyqImportance[key] || "";
    select.onchange = () => { if (select.value) store.pyqImportance[key] = select.value; else delete store.pyqImportance[key]; save(); };
    return select;
  };
  const renderQuestion = (q, block) => {
    const row = el("article", "pyq-map-item");
    const detail = el("div", "pyq-map-detail");
    detail.append(el("span", "review-question", q.year + " " + q.paper + ": " + q.summary + " (Q" + q.questionNo + ")"));
    if (q.source) {
      const link = el("a", "link pyq-map-source", "PDF");
      link.href = q.source; link.target = "_blank"; link.rel = "noopener"; detail.append(link);
    }
    row.append(detail); block.append(row);
  };
  groups.forEach((byTopic, subject) => {
    const section = el("section", "pyq-map-subject");
    const ids = new Set([...byTopic.values()].flatMap(entry => [...entry.questions.keys()]));
    section.append(el("h2", 0, subject + " · " + ids.size + (ids.size === 1 ? " question" : " questions")));
    let topicNumber = 0;
    byTopic.forEach((entry, topic) => {
      topicNumber++;
      const block = el("div", "pyq-map-topic");
      const topicIds = [...entry.questions.keys()];
      block.append(el("div", "pyq-map-heading", null, [
        el("h3", 0, topicNumber + ". " + topic + " (" + topicIds.length + (topicIds.length === 1 ? " question)" : " questions)")),
        importance("APSSB|" + subject + "|" + topic)
      ]));
      entry.subtopics.forEach((items, subtopic) => {
        const sub = el("div", "pyq-map-subtopic"), subIds = [...items.keys()];
        sub.append(el("div", "pyq-map-heading", null, [
          el("h4", 0, subtopic + " (" + subIds.length + (subIds.length === 1 ? " question)" : " questions)")),
          importance("APSSB|" + subject + "|" + topic + "|" + subtopic)
        ]));
        subIds.map(id => items.get(id)).forEach(q => renderQuestion(q, sub));
        block.append(sub);
      });
      section.append(block);
    });
    app.append(section);
  });
}
const route = () => ({ chooser, appsc: appscHome, practice: home, ncert: home, paper: paperHome, apssb, apssbPapers, apssbIndiaMap, apssbPyqMap: apssbPyqMap, pyq: home, syllabus, materials })[page]();

function begin(pool, mock) {
  if (!pool.length) return;
  S = { pool: pool.map(q => ({ ...q, opts: shuffle([q.answer, ...q.wrong]) })), i: 0, ans: {}, rev: {}, mock, left: Math.ceil(pool.length * 72) };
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

function reveal(withExp) {
  const q = S.pool[S.i];
  if (S.ans[S.i] == null && !S.rev[S.i]) { S.rev[S.i] = 1; store.miss[q.id] = 1; save(); }
  quiz();
  if (withExp) drawer(q);
}

function drawer(q) {
  const esc = e => { if (e.key === "Escape") close(); };
  const close = () => { ov.remove(); document.removeEventListener("keydown", esc); };
  const panel = el("div", "panel", null, [el("h2", 0, "Explanation"), el("p", "ans", `Answer: ${q.answer}`), el("p", 0, q.exp || "No explanation added yet."), btn("Close", "btn alt", close)]);
  const ov = el("div", "overlay", null, [panel]);
  ov.onclick = e => { if (e.target === ov) close(); };
  document.addEventListener("keydown", esc);
  document.body.append(ov);
}

function quiz() {
  app.replaceChildren();
  const q = S.pool[S.i], a = S.ans[S.i], done = !S.mock && (a != null || !!S.rev[S.i]), last = S.i === S.pool.length - 1;
  const head = el("div", "bar", null, [el("span", 0, `Question ${S.i + 1} of ${S.pool.length}`)]);
  if (S.mock) { const t = el("span", "timer", fmt(S.left)); t.id = "t"; head.append(t); } else head.append(el("span", 0, [q.cls && `Class ${q.cls}`, q.subject, q.topic, q.year && `${q.exam || ""} ${q.year}`.trim()].filter(Boolean).join(" \u00b7 ")));
  head.append(btn(store.bm[q.id] ? "\u2605 Saved" : "\u2606 Save", "star", () => { if (store.bm[q.id]) delete store.bm[q.id]; else store.bm[q.id] = 1; save(); quiz(); }));
  const box = el("div", "opts");
  q.opts.forEach(o => {
    const b = btn(o, "opt", () => choose(o), done);
    if (S.mock && a === o) b.classList.add("pick");
    if (done) {
      if (o === q.answer) {
        b.classList.add("right");
        const status = el("span", "answer-status", a === o ? "✓ CORRECT — YOUR ANSWER" : "✓ CORRECT ANSWER");
        b.append(status);
        b.setAttribute("aria-label", o + ". Correct answer.");
      } else if (o === a) {
        b.classList.add("wrong");
        const status = el("span", "answer-status", "✕ YOUR ANSWER — INCORRECT");
        b.append(status);
        b.setAttribute("aria-label", o + ". Your answer, incorrect.");
      }
    }
    box.append(b);
  });
  app.append(head, el("p", "q", q.q), box);
  if (!S.mock) app.append(el("div", "row", null, [
    btn("View answer", "btn alt", () => reveal(false), done),
    btn("View explanation", "btn alt", () => reveal(true)),
    btn("Search Google", "btn alt", () => window.open("https://www.google.com/search?q=" + encodeURIComponent(q.q), "_blank", "noopener"))]));
  if (done && q.exp) app.append(el("p", "exp", q.exp));
  const nav = el("div", "row");
  if (S.mock) nav.append(btn("Previous", "btn alt", () => go(-1), S.i === 0), btn("Clear", "btn alt", () => { delete S.ans[S.i]; quiz(); }, a == null));
  if (!S.mock && a == null) nav.append(btn("Skip question", "btn alt", () => go(1)));
  nav.append(btn(last ? (S.mock ? "Submit" : "See result") : "Next", "btn", () => go(1), !S.mock && !done), btn("Quit", "btn alt", () => confirm("Quit this test?") && home()));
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
    const review = [el("p", "review-question", q.q)];
    if (a == null) review.push(el("p", "review-status review-skipped", "— SKIPPED"));
    else review.push(el("p", "review-status review-wrong", `✕ YOUR ANSWER — INCORRECT: ${a}`));
    review.push(el("p", "review-status review-right", `✓ CORRECT ANSWER: ${q.answer}`));
    if (q.exp) review.push(el("p", "sub", q.exp));
    app.append(el("div", "rev", null, review));
  });
}

route();
