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

const APSSB_PRACTICE_TOPICS = {
  Polity: [
    { label: "Historical Evolution and Features", tags: ["Historical Evolution and Features"] },
    { label: "Preamble to the Indian Constitution", tags: ["Preamble"] },
    { label: "Union and its Territory", tags: ["Union and its Territory"] },
    { label: "Citizenship", tags: ["Citizenship"] },
    { label: "Fundamental Rights", tags: ["Fundamental Rights"] },
    { label: "Directive Principles of State Policy", tags: ["Directive Principles of State Policy"] },
    { label: "Fundamental Duties", tags: ["Fundamental Duties"] },
    { label: "Constitutional Amendments and Basic Structure", tags: ["Constitutional Amendments", "Basic Structure"] },
    { label: "Parts and Schedules of the Constitution", tags: ["Parts of the Constitution", "Schedules of the Constitution"] },
    { label: "Centre-State Relations", tags: ["Centre-State Relations"] },
    { label: "Inter-State Relations", tags: ["Inter-State Relations", "Inter-State Council", "Inter-State Water Disputes"] },
    { label: "Emergency Provisions", tags: ["Emergency Provisions"] },
    { label: "The President", tags: ["President"] },
    { label: "Vice President", tags: ["Vice President"] },
    { label: "Prime Minister", tags: ["Prime Minister"] },
    { label: "Central Council of Ministers", tags: ["Central Council of Ministers"] },
    { label: "Parliament", tags: ["Parliament"] },
    { label: "Parliamentary Committees", tags: ["Parliamentary Committees"] },
    { label: "Parliamentary Process", tags: ["Legislative Procedure", "Parliamentary Privileges", "Budget Process"] },
    { label: "Anti-Defection Law", tags: ["Anti-Defection", "Tenth Schedule"] },
    { label: "Elections and Representation", tags: ["Elections and Representation", "Election Commission", "Representation of the People Act", "Delimitation"] },
    { label: "State Legislature", tags: ["State Legislature"] },
    { label: "Supreme Court", tags: ["Supreme Court"] },
    { label: "High Courts", tags: ["High Court"] },
    { label: "Judicial Review, PIL and Tribunals", tags: ["Judicial Review", "Public Interest Litigation", "Tribunals"] },
    { label: "The Governor", tags: ["Governor"] },
    { label: "Chief Minister", tags: ["Chief Minister"] },
    { label: "State Council of Ministers", tags: ["State Council of Ministers"] },
    { label: "Union Territories", tags: ["Union Territories"] },
    { label: "Scheduled and Tribal Areas", tags: ["Scheduled and Tribal Areas"] },
    { label: "Panchayati Raj", tags: ["Panchayati Raj"] },
    { label: "Municipalities", tags: ["Municipalities"] },
    { label: "73rd and 74th Constitutional Amendments", tags: ["73rd Amendment", "74th Amendment"] },
    { label: "Constitutional Bodies", tags: ["Constitutional Bodies"] },
    { label: "Non-Constitutional Bodies", tags: ["Non-Constitutional Bodies"] },
    { label: "Arunachal Pradesh and Northeast Polity (verify with official sources)", tags: ["Arunachal Pradesh and Northeast Polity"] }
  ],
  "History-Ancient History": [
    { label: "Prehistoric India", tags: ["Prehistoric India", "Palaeolithic", "Mesolithic", "Neolithic", "Chalcolithic", "Megalithic"] },
    { label: "Indus Valley Civilization", tags: ["Indus Valley Civilization", "Harappan Civilization"] },
    { label: "Vedic Society", tags: ["Vedic Society", "Vedic Period"] },
    { label: "Mahajanapadas and Rise of Magadha", tags: ["Ancient India", "Mahajanapadas", "Rise of Magadha", "Haryanka Dynasty", "Shishunaga Dynasty", "Nanda Dynasty"] },
    { label: "Growth of Jainism and Buddhism", tags: ["Growth of Jainism and Buddhism", "Jainism", "Buddhism"] },
    { label: "Mauryan Empire", tags: ["Mauryan Empire", "Maurya Empire", "Ashoka", "Mauryan Administration"] },
    { label: "Post-Mauryan Kingdoms", tags: ["Post-Mauryan Kingdoms", "Shunga", "Kanva", "Indo-Greek", "Shaka", "Kushan", "Satavahana"] },
    { label: "Imperial Guptas", tags: ["Imperial Guptas", "Gupta Empire", "Gupta Administration"] },
    { label: "Harshavardhana", tags: ["Harshavardhana", "Pushyabhuti Dynasty"] },
    { label: "Sangam Age and Ancient Tamil Kingdoms", tags: ["Sangam Age", "Sangam Literature", "Chera", "Chola", "Pandya"] },
    { label: "Southern Dynasties", tags: ["Southern Dynasties", "Pallava", "Chalukya", "Rashtrakuta"] },
    { label: "Ancient Art, Architecture and Cultural Heritage", tags: ["Ancient Art", "Ancient Architecture", "Buddhist Heritage", "Indian Temples", "Ajanta", "Sanchi", "Meenakshi Temple"] },
    { label: "Ancient Literature, Science and Education", tags: ["Ancient Literature", "Ancient Science", "Ancient Education", "Taxila", "Nalanda"] },
    { label: "Ancient Economy, Trade and Administration", tags: ["Ancient Economy", "Ancient Trade", "Ancient Administration", "Guilds", "Urbanization"] },
    { label: "Archaeological Sources, Inscriptions and Coins", tags: ["Archaeological Sources", "Inscriptions", "Ancient Coins", "Epigraphy"] }
  ],
  "History-Medieval History": [
    { label: "Delhi Sultanate", tags: ["Delhi Sultanate", "Slave Dynasty", "Khalji Dynasty", "Tughlaq Dynasty", "Sayyid Dynasty", "Lodi Dynasty"] },
    { label: "Early Mughals and Sur Empire", tags: ["Babur", "Humayun", "Sher Shah Suri", "Sur Empire"] },
    { label: "Consolidation and Expansion of the Empire - Akbar", tags: ["Akbar", "Mughal Empire", "Mughal Expansion"] },
    { label: "Later Mughals", tags: ["Jahangir", "Shah Jahan", "Aurangzeb", "Later Mughals"] },
    { label: "Regional Kingdoms and Powers", tags: ["Vijayanagara Empire", "Bahmani Kingdom", "Marathas", "Sikhs", "Ahom Kingdom"] },
    { label: "Bhakti and Sufi Movements", tags: ["Bhakti Movement", "Sufi Movement", "Bhakti and Sufi"] },
    { label: "Mughal Administration", tags: ["Mughal Administration", "Mansabdari", "Jagirdari", "Mughal Revenue System"] },
    { label: "Art, Architecture and Literature", tags: ["Medieval Art", "Medieval Architecture", "Mughal Architecture", "Medieval Literature"] },
    { label: "Trade, Agriculture and Urban Life", tags: ["Medieval Trade", "Medieval Agriculture", "Medieval Urban Life", "Medieval Economy"] },
    { label: "Economic Life - Patterns and Prospects", tags: ["Economic Life", "Medieval Economy"] },
    { label: "The Deccan and the Mughals (up to 1657)", tags: ["Deccan", "Mughals in the Deccan"] },
    { label: "Struggle for Empire in North India", tags: ["Struggle for Empire in North India"] },
    { label: "Climax and Crisis of the Mughal Empire", tags: ["Mughal Decline", "Crisis of the Mughal Empire"] },
    { label: "India in the First Half of the Seventeenth Century", tags: ["India in the First Half of the Seventeenth Century"] }
  ],
  "History-Modern History": [
    { label: "Scenario Before 1857", tags: ["Scenario Before 1857", "Company Rule", "East India Company"] },
    { label: "European Expansion and Establishment of British Rule", tags: ["European Expansion", "British Conquest", "British Rule", "Battle of Plassey", "Battle of Buxar"] },
    { label: "Structure of Government and Economic Policies, 1757-1857", tags: ["British Administration", "Colonial Economic Policies", "1757-1857", "Land Revenue Systems", "Drain of Wealth", "Deindustrialization"] },
    { label: "Revolt of 1857", tags: ["Revolt of 1857", "Rebellion of 1857", "Sepoy Mutiny"] },
    { label: "British Administration and Constitutional Developments", tags: ["British Administration After 1858", "Constitutional Acts", "Regulating Act", "Government of India Act", "Indian Councils Act"] },
    { label: "Peasant, Tribal and Regional Resistance", tags: ["Peasant Movements", "Tribal Movements", "Regional Resistance", "Northeast Resistance"] },
    { label: "Socio-Religious Reform Movements", tags: ["Socio-Religious Reform", "Brahmo Samaj", "Arya Samaj", "Prarthana Samaj", "Aligarh Movement"] },
    { label: "National Movement, 1858-1905", tags: ["National Movement 1858-1905", "Indian National Congress", "Moderates", "Early Nationalism"] },
    { label: "National Movement, 1905-1918", tags: ["National Movement 1905-1918", "Swadeshi Movement", "Extremists", "Home Rule Movement"] },
    { label: "Revolutionary Movements", tags: ["Revolutionary Movement", "Revolutionary Nationalism", "Indian Revolutionaries"] },
    { label: "Gandhian Movements and the Struggle for Swaraj", tags: ["Gandhian Movement", "Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement", "Struggle for Swaraj"] },
    { label: "Towards Independence: INA, Partition and Independence", tags: ["Indian National Army", "INA", "Cabinet Mission", "Partition", "Indian Independence"] }
  ],
  "History-Post Independence India": [
    { label: "Making of the Constitution and Establishment of the Republic", tags: ["Constitution Making", "Constituent Assembly", "Republic of India", "Constitution of India"] },
    { label: "National Integration and State Reorganization", tags: ["National Integration", "Integration of Princely States", "Princely States", "State Reorganization", "States Reorganisation"] },
    { label: "Linguistic Regionalism in India", tags: ["Linguistic Regionalism", "Linguistic States", "Linguistic Reorganization"] },
    { label: "Tribal Policy and Development", tags: ["Tribal Policy", "Tribal Development", "Scheduled Tribes", "Tribal Issues"] },
    { label: "Northeast Regional Movements", tags: ["Northeast Regional Movements", "Northeast India", "Regional Movements", "Autonomy Movements"] },
    { label: "Women in India Since Independence", tags: ["Women Since Independence", "Women in India", "Women and Society"] },
    { label: "Caste and Social Change", tags: ["Caste", "Social Change", "Caste Issues", "Social Consolidation"] },
    { label: "Agriculture and the Green Revolution", tags: ["Agriculture", "Green Revolution", "Agricultural Development"] },
    { label: "Land Reforms", tags: ["Land Reforms", "Land Reform"] },
    { label: "Wars, Foreign Policy and Neighbouring Countries", tags: ["India Foreign Policy", "India's Neighbours", "India Pakistan Relations", "India China Relations", "Indo-Pak Wars"] },
    { label: "Economic Planning and Policy Changes", tags: ["Economic Planning", "Five Year Plans", "Planning Commission", "Economic Policy"] },
    { label: "Emergency and Restoration of Democracy", tags: ["National Emergency 1975", "Emergency", "Restoration of Democracy"] },
    { label: "Economic Liberalization Since 1991", tags: ["Economic Liberalization", "Economic Reforms 1991", "Liberalization"] },
    { label: "Social Movements and Societal Change", tags: ["Social Movements", "Social Change", "Societal Change"] }
  ],
  "Geography-Physical Geography": [
    { label: "Interior of the Earth, Rocks and Plate Tectonics", tags: ["Interior of the Earth", "Rocks", "Plate Tectonics"] },
    { label: "Geomorphology", tags: ["Geomorphology", "Landforms", "Geomorphic Processes"] },
    { label: "Climatology", tags: ["Climatology", "Atmosphere", "Weather and Climate"] },
    { label: "Oceanography", tags: ["Oceanography", "Ocean Currents", "Tides"] },
    { label: "Biogeography", tags: ["Biogeography", "Ecosystems", "Biomes"] },
    { label: "India: Location, Extent and Neighbours", tags: ["India Location", "India Extent", "India Neighbours"] },
    { label: "India's Physiographic Divisions", tags: ["Indian Physiography", "Physiographic Divisions of India"] },
    { label: "Indian Rivers and Drainage", tags: ["Indian Rivers", "Drainage Systems of India", "River Systems"] },
    { label: "Indian Climate and Monsoon", tags: ["Indian Climate", "Indian Monsoon", "Monsoon"] },
    { label: "Soils, Natural Vegetation and Resources", tags: ["Indian Soils", "Natural Vegetation", "Natural Resources"] },
    { label: "Arunachal Pradesh and Northeast Geography", tags: ["Arunachal Geography", "Northeast Geography", "Geography of Arunachal Pradesh"] }
  ],
  "Geography-Human Geography": [
    { label: "Demography", tags: ["Demography", "Population"] },
    { label: "Population Distribution and Migration", tags: ["Population Distribution", "Migration"] },
    { label: "Urbanization and Settlements", tags: ["Urbanization", "Settlements", "Settlement Geography"] },
    { label: "Agriculture, Minerals and Resource Distribution", tags: ["Agriculture", "Minerals", "Resource Distribution"] },
    { label: "Industries and Industrial Regions", tags: ["Industries", "Industrial Regions"] },
    { label: "Transport and Connectivity", tags: ["Transport", "Connectivity"] }
  ],
  Economics: [
    { label: "Indian Economy and Planning", tags: ["Indian Economy", "Economic Planning", "Planning"] },
    { label: "Resource Mobilization", tags: ["Resource Mobilization"] },
    { label: "Inclusive Growth", tags: ["Inclusive Growth"] },
    { label: "Fiscal and Monetary Policy", tags: ["Fiscal Policy", "Monetary Policy"] },
    { label: "Taxation", tags: ["Taxation", "Taxes"] },
    { label: "Government Budgeting", tags: ["Government Budget", "Budgeting"] },
    { label: "Banking", tags: ["Banking", "Banks"] },
    { label: "Foreign Trade and International Organizations", tags: ["Foreign Trade", "International Organizations", "International Trade"] },
    { label: "Agriculture", tags: ["Agriculture", "Agricultural Economy"] },
    { label: "Land Reforms", tags: ["Land Reforms", "Land Reform"] },
    { label: "Industry", tags: ["Industry", "Industrial Development"] },
    { label: "Infrastructure", tags: ["Infrastructure"] },
    { label: "Food Security", tags: ["Food Security", "Public Distribution System"] },
    { label: "Investment Models", tags: ["Investment Models", "Public-Private Partnership"] },
    { label: "Poverty, Inequality and Human Development", tags: ["Poverty", "Inequality", "Human Development"] },
    { label: "National Income and GDP", tags: ["National Income", "GDP", "Economic Growth"] },
    { label: "Inflation and Price Indices", tags: ["Inflation", "Price Indices"] },
    { label: "Employment and Unemployment", tags: ["Employment", "Unemployment"] },
    { label: "RBI and Financial Markets", tags: ["RBI", "Reserve Bank of India", "Financial Markets", "Financial Inclusion"] },
    { label: "Public Finance: Debt, Deficits and Subsidies", tags: ["Public Finance", "Public Debt", "Fiscal Deficit", "Subsidies", "Public Expenditure"] },
    { label: "Balance of Payments, Exchange Rates and Foreign Investment", tags: ["Balance of Payments", "Exchange Rates", "Foreign Investment", "FDI"] },
    { label: "Economic Reforms Since 1991", tags: ["Economic Reforms", "Liberalization", "Privatization", "Globalization"] },
    { label: "Government Schemes and Economic Institutions", tags: ["Government Schemes", "Economic Institutions"] },
    { label: "Arunachal Pradesh Economy", tags: ["Arunachal Pradesh Economy", "Economy of Arunachal Pradesh", "State Economy"] }
  ]
};

APSSB_PRACTICE_TOPICS.History = [
  { label: "Ancient India", tags: ["Ancient"] },
  { label: "Medieval India", tags: ["Medieval"] },
  { label: "Modern India", tags: ["Modern"] },
  { label: "World history", tags: ["World"] }
];
APSSB_PRACTICE_TOPICS.Geography = [
  { label: "Indian geography", tags: ["Indian Geography"] }
];
APSSB_PRACTICE_TOPICS["Arunachal Pradesh GK"] = [
  { label: "Arunachal Pradesh culture and festivals", tags: ["Arunachal Pradesh Culture"] },
  { label: "Arunachal Pradesh geography", tags: ["Arunachal Pradesh Geography"] },
  { label: "State polity and institutions", tags: ["Arunachal Pradesh and Northeast Polity"] }
];
APSSB_PRACTICE_TOPICS.Environment = [
  { label: "Biodiversity and conservation", tags: ["Biodiversity", "Conservation"] },
  { label: "Climate change", tags: ["Climate Change"] },
  { label: "Ozone layer", tags: ["Ozone Layer"] }
];
APSSB_PRACTICE_TOPICS.Science = [
  { label: "General science and physics", tags: ["General Science", "Physics"] },
  { label: "Chemistry", tags: ["Chemistry"] },
  { label: "Biology and the human body", tags: ["Biology", "Human Body"] }
];
APSSB_PRACTICE_TOPICS.Aptitude = [
  { label: "Percentages", tags: ["Percentages"] },
  { label: "Ratio and proportion", tags: ["Ratio & Proportion"] },
  { label: "Averages", tags: ["Averages"] },
  { label: "Time and work", tags: ["Time & Work"] },
  { label: "Time, speed and distance", tags: ["Time, Speed & Distance"] },
  { label: "Number patterns", tags: ["Number Patterns"] },
  { label: "Interest", tags: ["Interest"] }
];

if (APPSCCE_2024_QUESTIONS.length !== 100 || APPSCCE_2024_QUESTIONS.some(q => APPSCCE_2024_SET_A_KEY[q.n] !== q.answer)) {
  console.error("APPSCCE 2024 paper data does not match the official Set A answer key.");
}

const app = document.getElementById("app");
const el = (t, c, x, kids = []) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.append(...kids); return e; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const btn = (text, cls, fn, off) => { const b = el("button", cls, text); b.onclick = fn; b.disabled = !!off; return b; };
const examBank = exam => bank.filter(q => !q.exam || q.exam === exam);
const taggedTopicQuestions = (questions, tags) => questions.filter(q => {
  const qtags = q.topics && q.topics.length ? q.topics : q.topic ? [q.topic] : [];
  return qtags.some(tag => tags.includes(tag));
});

let P = null;
let page = "chooser", materialsReturnPage = "appsc", openSubj = new Set(), sel = new Set(), selC = new Set(), topicSel = new Set(), examSel = new Set(["APPSC"]), yearSel = new Set(), cfg = { src: "all", n: 10, neg: 1 / 3 }, S = null, timer = null;

function chooser() {
  clearInterval(timer); S = null; P = null; app.replaceChildren();
  const hero = el("header", "exam-home-hero", null, [
    el("div", "brand-mark", "AP"), el("p", "eyebrow", "YOUR ARUNACHAL PRADESH EXAM STUDY DESK"),
    el("h1", 0, "Prepare with purpose"), el("p", "sub", "Choose an exam space to study, practise and track your progress.")
  ]);
  const shared = examBank("APPSC").length;
  const figures = el("div", "home-highlights", null, [
    el("div", "home-highlight", null, [el("strong", 0, String(shared)), el("span", 0, "original practice questions")]),
    el("div", "home-highlight", null, [el("strong", 0, "100"), el("span", 0, "official APPSC 2024 paper questions")]),
    el("div", "home-highlight", null, [el("strong", 0, "Free"), el("span", 0, "progress saved on this device")])
  ]);
  const cards = el("div", "exam-choice-grid");
  const makeCard = (title, subtitle, action) => {
    const b = btn("", "exam-choice-card", action);
    b.append(el("span", "exam-choice-icon", title === "APPSC" ? "✦" : "▣"),
      el("span", "exam-choice-copy", null, [el("strong", 0, title), el("small", 0, subtitle), el("span", "exam-choice-tag", title === "APPSC" ? `${shared} practice questions · 2024 official paper` : "Shared practice · APSSB practice · official paper links")]),
      el("span", "exam-choice-arrow", "›"));
    return b;
  };
  cards.append(makeCard("APPSC", "Arunachal Pradesh Public Service Commission", () => { page = "appsc"; route(); }),
    makeCard("APSSB", "Arunachal Pradesh Staff Selection Board", () => { page = "apssb"; route(); }));
  app.append(hero, figures, cards, el("p", "exam-home-foot", "Original practice is kept separate from official past papers. Your progress stays in this browser."));
}

function appscHome() {
  clearInterval(timer); S = null; P = null; app.replaceChildren();
  const questionCount = examBank("APPSC").length;
  const hero = el("header", "exam-section-hero", null, [
    el("div", "portal-brand", null, [
      el("div", "brand-mark", "AP"),
      el("div", "brand-copy", null, [el("strong", 0, "APQUIZ"), el("span", 0, "APPSC STUDY SPACE")])
    ]),
    el("p", "eyebrow", "ARUNACHAL PRADESH PUBLIC SERVICE COMMISSION"),
    el("h1", 0, "APPSC Preparation"),
    el("p", "sub", "A practical study desk for syllabus planning, original practice and the official 2024 prelims paper.")
  ]);
  const metrics = el("div", "dashboard-metrics", null, [
    el("div", "dashboard-metric", null, [el("strong", 0, String(questionCount)), el("span", 0, "practice questions")]),
    el("div", "dashboard-metric", null, [el("strong", 0, "100"), el("span", 0, "official 2024 paper questions")]),
    el("div", "dashboard-metric", null, [el("strong", 0, "On device"), el("span", 0, "private progress tracking")])
  ]);
  const cards = el("div", "exam-section-grid");
  const add = (title, desc, label, action) => {
    const b = btn("", "exam-section-card", action);
    b.append(el("span", "exam-choice-tag", label), el("strong", 0, title),
      el("span", "sub", desc), el("span", "exam-section-open", "Open section →"));
    cards.append(b);
  };
  add("Syllabus & study plan", "Track the available outline; confirm the complete, current syllabus in APPSC notifications.", "PLAN", () => { page = "syllabus"; route(); });
  add("Official past papers", "Practise the 2024 official Set A paper and open its original PDF.", "OFFICIAL PYQ", () => { page = "pyq"; route(); });
  add("Topic-wise practice", "Filter original questions by subject and topic, then review explanations.", "PRACTICE", () => { page = "practice"; cfg.src = "all"; route(); });
  add("Timed mock tests", "Build 20-, 50- or 100-question mocks from the live question bank.", "MOCK TEST", () => { page = "practice"; cfg.src = "all"; route(); });
  add("NCERT practice", "Review tagged NCERT questions by class and subject.", "NCERT", () => { page = "ncert"; cfg.src = "ncert"; route(); });
  add("Study materials", "Open official notifications, textbooks and government reference sources.", "RESOURCES", () => { materialsReturnPage = "appsc"; page = "materials"; route(); });
  app.append(hero, navBar(), metrics, cards);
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
    el("div", "portal-count", null, [el("strong", 0, String(pool.length)), el("span", 0, "QUESTIONS AVAILABLE")])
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
  const msg = el("p", "bad"), missed = pool.filter(q => store.miss[q.id]), marked = pool.filter(q => store.bm[q.id]);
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
      el("div", "mock-actions", null, [20, 50, 100].map(n => btn(`${n} questions`, "btn alt", () => run(n, true), pool.length < n)))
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

function pyqLibrary() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(
    el("h1", 0, "Official Past Papers"),
    el("p", "sub", "Use source-linked exam papers as PYQs. The regular practice bank contains original questions and is not presented as past-year content."),
    navBar()
  );
  const appsc = el("section", "paper-card", null, [
    el("div", "section-heading", null, [
      el("div", 0, "APPSCCE PRELIMS 2024 · PAPER I · SET A"),
      el("p", "section-note", "Official APPSC question booklet · 100 questions · 200 marks · final Set A key")
    ])
  ]);
  const appscActions = el("div", "paper-actions");
  const appscDownload = el("a", "btn alt", "Open official APPSC PDF");
  appscDownload.href = APPSCCE_2024_PAPER_META.officialPdf;
  appscDownload.target = "_blank"; appscDownload.rel = "noopener";
  appscActions.append(appscDownload, btn("Practise all 100 questions", "btn", () => { page = "paper"; paperHome(); }));
  appsc.append(appscActions, el("p", "section-note", "The site uses the official final Set A answer key for scoring. Supplementary explanations are incomplete."));
  app.append(appsc);

  const apssbPapers = apssbPaperFiles();
  const section = el("section", "official-papers");
  section.append(el("h2", 0, "APSSB source-linked papers"));
  if (!apssbPapers.length) section.append(el("p", "exp", "No official APSSB paper link is currently available."));
  apssbPapers.forEach(paper => {
    const card = el("article", "material-card", null, [
      el("strong", 0, `${paper.paper} ${paper.year}${paper.set ? " · Set " + paper.set : ""}`),
      el("p", "sub", `${paper.questions.length} topic summaries linked to the official PDF. This map is not a full transcription or answer key.`)
    ]);
    const link = el("a", "btn alt", "Open official APSSB PDF");
    link.href = paper.source; link.target = "_blank"; link.rel = "noopener";
    card.append(link);
    section.append(card);
  });
  section.append(btn("Browse the APSSB topic map", "btn alt", () => { page = "apssbPyqMap"; route(); }));
  app.append(section, el("p", "exp", "A source-less APSSB analysis and a current-affairs entry that conflicts with the stated paper date are not included in the public map. Verify the original PDF before relying on any topic summary."));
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
  [["appsc", "APPSC Home"], ["practice", "Practice"], ["paper", "2024 Paper I"], ["pyq", "Official papers"], ["syllabus", "Syllabus"], ["materials", "Materials"], ["ncert", "NCERT"]].forEach(([k, n]) => {
    const b = el("button", "tab" + (page === k ? " on" : ""), n);
    b.onclick = () => { page = k; if (k === "materials") materialsReturnPage = "appsc"; if (k === "ncert") cfg.src = "ncert"; if (k === "practice") cfg.src = "all"; route(); };
    t.append(b);
  });
  return t;
}

function apssbPaperFiles() {
  return [PYQ_ANALYSIS, ...(typeof PYQ_ANALYSIS_ADDITIONAL === "undefined" ? [] : PYQ_ANALYSIS_ADDITIONAL)]
    .filter(paper => paper.exam === "APSSB" && paper.source);
}

function apssbNav() {
  const nav = el("nav", "apssb-nav", null, [
    btn("APSSB home", "tab" + (page === "apssb" ? " on" : ""), () => { page = "apssb"; route(); }),
    btn("Study roadmap", "tab" + (page === "apssbRoadmap" ? " on" : ""), () => { page = "apssbRoadmap"; route(); }),
    btn("Topic practice", "tab" + (page === "apssbPractice" ? " on" : ""), () => { page = "apssbPractice"; route(); }),
    btn("Mock tests", "tab" + (page === "apssbMocks" ? " on" : ""), () => { page = "apssbMocks"; route(); }),
    btn("Official papers", "tab" + (page === "apssbPapers" || page === "apssbPyqMap" ? " on" : ""), () => { page = "apssbPapers"; route(); }),
    btn("PYQ topic map", "tab" + (page === "apssbPyqMap" ? " on" : ""), () => { page = "apssbPyqMap"; route(); }),
    btn("India map", "tab" + (page === "apssbIndiaMap" ? " on" : ""), () => { page = "apssbIndiaMap"; route(); }),
    btn("Materials", "tab" + (page === "materials" ? " on" : ""), () => { materialsReturnPage = "apssb"; page = "materials"; route(); }),
    btn("← Exams", "tab nav-home", () => { page = "chooser"; route(); })
  ]);
  nav.setAttribute("aria-label", "APSSB sections");
  return nav;
}

function apssb() {
  clearInterval(timer); S = null; P = null;
  const available = examBank("APSSB"), papers = apssbPaperFiles();
  app.replaceChildren(
    el("header", "apssb-hero", null, [
      el("div", "apssb-kicker", "ARUNACHAL PRADESH STAFF SELECTION BOARD"),
      el("h1", 0, "APSSB Preparation"),
      el("p", "sub", "Build exam-ready knowledge with original practice, a source-linked paper library and a focused topic roadmap.")
    ])
  );

  const stats = el("div", "apssb-stats", null, [
    el("div", "apssb-stat", null, [el("strong", 0, String(papers.length)), el("span", 0, "official paper links")]),
    el("div", "apssb-stat", null, [el("strong", 0, String(available.length)), el("span", 0, "shared + APSSB practice questions")]),
    el("div", "apssb-stat", null, [el("strong", 0, String([20, 50, 100].filter(n => available.length >= n).length)), el("span", 0, "timed mock lengths available")])
  ]);
  app.append(apssbNav(), stats);

  const sections = [
    ["Study roadmap", "Use a topic guide to focus study; always check the latest post-specific official notification.", "STUDY PLAN"],
    ["Previous-year papers", "Browse official APSSB previous-year question papers as PDFs.", "PDF library"],
    ["India Map", "Explore state and union territory boundaries and capitals.", "Geography"],
    ["Topic-wise practice", "Practise questions by subject and topic, with instant feedback and explanations.", "Question bank"],
    ["Mock examinations", "Take timed 20-, 50- or 100-question tests and review missed questions.", "MOCK TESTS"],
    ["Study materials", "Keep official notifications and reference PDFs together in one place.", "Materials"]
  ];
  const grid = el("div", "apssb-grid");
  sections.forEach(([title, desc, tag]) => {
    const isPaperLibrary = title === "Previous-year papers";
    const isIndiaMap = title === "India Map";
    const isTopicPractice = title === "Topic-wise practice";
    const isRoadmap = title === "Study roadmap";
    const isMock = title === "Mock examinations";
    const status = isPaperLibrary
      ? (papers.length + " source-linked PDF" + (papers.length === 1 ? "" : "s"))
      : isIndiaMap ? "Interactive reference"
        : isTopicPractice ? `${available.length} questions across covered topics`
          : isMock ? `${[20, 50, 100].filter(n => available.length >= n).join(", ") || "No"} question lengths ready`
            : isRoadmap ? "Topic guide · verify the current official notice" : "Official reference links";
    const card = el("section", "apssb-card", null, [
      el("span", "apssb-tag", tag),
      el("h2", 0, title),
      el("p", "sub", desc),
      el("span", "apssb-status", status)
    ]);
    if (isPaperLibrary) card.append(btn("View question-paper PDFs", "btn alt", () => { page = "apssbPapers"; route(); }));
    if (isIndiaMap) card.append(btn("Explore India map", "btn alt", () => { page = "apssbIndiaMap"; route(); }));
    if (isTopicPractice) card.append(btn("Browse subject topics", "btn alt", () => { page = "apssbPractice"; route(); }));
    if (isRoadmap) card.append(btn("Open study roadmap", "btn alt", () => { page = "apssbRoadmap"; route(); }));
    if (isMock) card.append(btn("Build a timed mock", "btn alt", () => { page = "apssbMocks"; route(); }));
    if (title === "Study materials") card.append(btn("Browse references", "btn alt", () => { materialsReturnPage = "apssb"; page = "materials"; route(); }));
    grid.append(card);
  });
  app.append(grid);

  app.append(el("section", "apssb-source", null, [
    el("h2", 0, "Know what you're practising"),
    el("p", "sub", "Practice questions are original study material, not claimed as past-year questions. Only paper links with an official source URL appear in the PYQ library."),
    el("p", "apssb-note", "A topic roadmap is not a substitute for the latest APSSB notification for your post. One unsourced paper analysis and a date-conflicted current-affairs entry are withheld from the public PYQ map pending verification.")
  ]));
}


function apssbPractice() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(
    el("h1", 0, "APSSB Topic-wise Practice"),
    el("p", "sub", "Browse original shared and APSSB-tagged practice questions. Counts are for material currently available, not an official syllabus checklist."),
    apssbNav()
  );
  const search = el("input", "topic-practice-search");
  search.type = "search";
  search.placeholder = "Search subjects or topics";
  search.setAttribute("aria-label", "Search APSSB practice subjects or topics");
  const grid = el("div", "topic-card-grid");
  const questions = examBank("APSSB");
  const draw = () => {
    grid.replaceChildren();
    const query = search.value.trim().toLocaleLowerCase();
    Object.entries(APSSB_PRACTICE_TOPICS).forEach(([subject, topics]) => {
      const visible = topics.filter(entry => !query || subject.toLocaleLowerCase().includes(query) || entry.label.toLocaleLowerCase().includes(query));
      if (query && !subject.toLocaleLowerCase().includes(query) && !visible.length) return;
      const available = visible.map(entry => ({ entry, matching: taggedTopicQuestions(questions, entry.tags) })).filter(item => item.matching.length);
      if (!available.length) return;
      const card = el("section", "topic-subject-card");
      card.append(el("h2", "topic-subject-heading", subject));
      available.forEach(({ entry, matching }) => {
        const item = btn("→ " + entry.label + " (" + matching.length + ")", "topic-card-topic", () => begin(shuffle(matching), false), matching.length === 0);
        card.append(item);
      });
      grid.append(card);
    });
    if (!grid.children.length) grid.append(el("p", "topic-card-empty", "No subjects or topics match this search."));
  };
  search.addEventListener("input", draw);
  draw();
  app.append(search, grid);
}

function apssbRoadmap() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(
    el("h1", 0, "APSSB Study Roadmap"),
    el("p", "sub", "A practical index of topics with questions available on this site. It is not an official or complete syllabus; confirm your post's current syllabus and exam scheme in APSSB notices."),
    apssbNav()
  );
  const official = MATERIALS.find(item => item[0] === "APSSB");
  if (official) {
    const link = el("a", "btn alt", "Check official APSSB notices");
    link.href = official[2]; link.target = "_blank"; link.rel = "noopener";
    app.append(link);
  }
  const questions = examBank("APSSB"), grid = el("div", "topic-card-grid");
  Object.entries(APSSB_PRACTICE_TOPICS).forEach(([subject, topics]) => {
    const available = topics.map(entry => ({ entry, matching: taggedTopicQuestions(questions, entry.tags) })).filter(item => item.matching.length);
    if (!available.length) return;
    const card = el("section", "topic-subject-card");
    card.append(el("h2", "topic-subject-heading", subject));
    available.forEach(({ entry, matching }) => card.append(btn(
      `${entry.label} · ${matching.length} ${matching.length === 1 ? "question" : "questions"}`,
      "topic-card-topic",
      () => begin(shuffle(matching), false, "apssbRoadmap")
    )));
    grid.append(card);
  });
  app.append(grid);
}

function apssbMocks() {
  clearInterval(timer); S = null; P = null;
  const questions = examBank("APSSB");
  app.replaceChildren(
    el("h1", 0, "APSSB Timed Mock Tests"),
    el("p", "sub", "Each question has a 72-second timer. Answers, score and explanations appear after submission; your progress is stored only in this browser."),
    apssbNav()
  );
  const panel = el("section", "practice-panel", null, [
    el("div", "section-heading", null, [
      el("div", 0, "CHOOSE A TEST LENGTH"),
      el("p", "section-note", `${questions.length} original shared and APSSB-tagged questions are available to draw from.`)
    ]),
    el("div", "mock-actions", null, [20, 50, 100].map(n => btn(
      `${n} questions`,
      "btn",
      () => begin(shuffle(questions).slice(0, n), true, "apssbMocks"),
      questions.length < n
    ))),
    el("p", "section-note", "Tests are assembled from the available practice bank. They are not official APSSB papers.")
  ]);
  app.append(panel);
}

function syllabus() {
  clearInterval(timer);
  app.replaceChildren(
    el("h1", 0, "APPSC Syllabus Outline"),
    el("p", "sub", "Tick topics as you study; progress is saved in this browser. This site contains a starter outline, not a complete transcription of the latest official syllabus."),
    navBar()
  );
  const official = MATERIALS.find(item => item[0] === "APPSC" && item[1].includes("notifications"));
  if (official) {
    const note = el("p", "exp", "Before planning your attempt, confirm the full, current syllabus and scheme in the official APPSC notification.");
    const link = el("a", "link", "Open APPSC notifications");
    link.href = official[2]; link.target = "_blank"; link.rel = "noopener";
    note.append(link); app.append(note);
  }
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
  app.replaceChildren(
    el("h1", 0, "Study Materials & Official References"),
    el("p", "sub", "Primary sources and freely available references. Check the latest exam notification before relying on an older scheme or syllabus."),
    materialsReturnPage === "apssb" ? apssbNav() : navBar()
  );
  const groups = {};
  MATERIALS.forEach(m => (groups[m[0]] = groups[m[0]] || []).push(m));
  Object.entries(groups).forEach(([g, list]) => {
    const section = el("section", "material-group");
    section.append(el("h2", 0, g));
    list.forEach(([, title, url, note]) => {
      const local = !/^https?:/.test(url), a = el("a", "material-link", title);
      a.href = url;
      if (local) a.download = ""; else { a.target = "_blank"; a.rel = "noopener"; }
      const card = el("article", "material-card", null, [a]);
      if (note) card.append(el("p", "sub", note));
      section.append(card);
    });
    app.append(section);
  });
}

function apssbIndiaMap() {
  clearInterval(timer); S = null; P = null;
  app.replaceChildren(
    el("h1", 0, "APSSB India Map"),
    el("p", "sub", "Explore state and union territory boundaries and capitals."),
    apssbNav()
  );
  if (typeof window.renderIndiaMap === "function") window.renderIndiaMap(app);
  else app.append(el("p", "exp", "The India map could not be loaded. Refresh the page and try again."));
}

function apssbPapers() {
  clearInterval(timer); S = null; P = null;
  const papers = apssbPaperFiles();
  app.replaceChildren(
    el("h1", 0, "APSSB Previous-Year Papers"),
    el("p", "sub", "Official APSSB question-paper PDFs with source links. Analyses without a source link are not shown here."),
    apssbNav()
  );
  const panel = el("section", "apssb-paper-list");
  if (!papers.length) panel.append(el("p", "exp", "No source-linked APSSB question-paper PDFs have been added yet."));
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
  const papers = apssbPaperFiles();
  const total = papers.reduce((n, paper) => n + paper.questions.length, 0);
  const paperNames = papers.map(paper => paper.paper + " " + paper.year).join(" + ");
  app.replaceChildren(
    el("h1", 0, "APSSB PYQ Topic Map"),
    el("p", "sub", (paperNames || "No source-linked papers") + " · " + total + " mapped question summaries"),
    apssbNav(),
    el("p", "exp", "This is a topic index, not a transcription of the questions or an answer key. Source-less paper analysis is excluded. A current-affairs entry that conflicts with the paper's stated date is withheld pending source review.")
  );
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
const route = () => ({ chooser, appsc: appscHome, practice: home, ncert: home, paper: paperHome, apssb, apssbPractice, apssbRoadmap, apssbMocks, apssbPapers, apssbIndiaMap, apssbPyqMap: apssbPyqMap, pyq: pyqLibrary, syllabus, materials })[page]();

function begin(pool, mock, returnPage = page) {
  if (!pool.length) return;
  S = { pool: pool.map(q => ({ ...q, opts: shuffle([q.answer, ...q.wrong]) })), i: 0, ans: {}, rev: {}, flagged: {}, mock, left: Math.ceil(pool.length * 72), returnPage };
  clearInterval(timer);
  if (mock) timer = setInterval(() => { S.left--; const t = document.getElementById("t"); if (t) t.textContent = fmt(S.left); if (S.left <= 0) finish(); }, 1000);
  quiz();
}

function returnToQuizOrigin() {
  if (!S) return;
  clearInterval(timer);
  const destination = S.returnPage || "appsc";
  S = null; page = destination; route();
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
  if (S.mock) {
    const marked = !!S.flagged[S.i];
    const flag = btn(marked ? "⚑ Marked for review" : "⚐ Mark for review", "review-flag" + (marked ? " on" : ""), () => {
      if (S.flagged[S.i]) delete S.flagged[S.i]; else S.flagged[S.i] = 1;
      quiz();
    });
    flag.setAttribute("aria-pressed", String(marked));
    head.append(flag);
  }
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
  nav.append(btn(last ? (S.mock ? "Submit" : "See result") : "Next", "btn", () => go(1), !S.mock && !done), btn("Quit", "btn alt", () => confirm("Quit this test?") && returnToQuizOrigin()));
  app.append(nav);
  if (S.mock) {
    const g = el("div", "grid");
    S.pool.forEach((_, i) => {
      const marked = !!S.flagged[i], answered = S.ans[i] != null;
      const item = btn(i + 1, (answered ? "ans " : "") + (marked ? "flag " : "") + (i === S.i ? "cur" : ""), () => { S.i = i; quiz(); });
      item.title = `Question ${i + 1}${answered ? " · answered" : " · unanswered"}${marked ? " · marked for review" : ""}`;
      item.setAttribute("aria-label", item.title);
      g.append(item);
    });
    app.append(g);
  }
}

function finish() {
  clearInterval(timer);
  let c = 0, w = 0, sk = 0; const by = {}, miss = [], flagged = [];
  S.pool.forEach((q, i) => {
    const a = S.ans[i], b = by[q.subject] || (by[q.subject] = { c: 0, n: 0 }); b.n++;
    if (a == null) { sk++; miss.push(i); } else if (a === q.answer) { c++; b.c++; } else { w++; miss.push(i); }
    if (S.flagged[i]) flagged.push({ q, a, n: i + 1 });
    if (S.mock && a != null) record(q, a === q.answer);
  });
  const marks = c - w * cfg.neg;
  app.replaceChildren(el("h1", 0, S.mock ? `${marks.toFixed(2)} marks` : `${c} / ${S.pool.length}`),
    el("p", "sub", `${c} correct, ${w} wrong, ${sk} skipped${flagged.length ? ` · ${flagged.length} marked for review` : ""}` + (S.mock ? ` (${c} out of ${S.pool.length}${cfg.neg ? `, minus ${+cfg.neg.toFixed(2)} per wrong answer` : ""})` : "")),
    el("h2", 0, "By subject"),
    el("table", "stats", null, Object.entries(by).map(([s, b]) => el("tr", 0, null, [el("td", 0, s), el("td", 0, `${b.c} / ${b.n}`)]))));
  const retry = miss.map(i => S.pool[i]), returnPage = S.returnPage;
  app.append(el("div", "row", null, [
    btn("Return to section", "btn", returnToQuizOrigin),
    btn(`Retry mistakes (${retry.length})`, "btn alt", () => begin(retry, false, returnPage), !retry.length)
  ]));
  if (flagged.length) {
    app.append(el("h2", 0, "Marked for review"));
    flagged.forEach(({ q, a, n }) => {
      const review = [el("p", "review-question", `Q${n}. ${q.q}`)];
      review.push(el("p", a == null ? "review-status review-skipped" : a === q.answer ? "review-status review-right" : "review-status review-wrong",
        a == null ? "Not answered" : `Your answer: ${a}`));
      review.push(el("p", "review-status review-right", `Correct answer: ${q.answer}`));
      if (q.exp) review.push(el("p", "sub", q.exp));
      app.append(el("div", "rev", null, review));
    });
  }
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
