// Run: node check.js   (checks questions.js for mistakes)
const fs = require("fs");
const QUESTIONS = new Function(fs.readFileSync("questions.js", "utf8") + "; return QUESTIONS;")();
const seen = new Set(); let bad = 0;
QUESTIONS.forEach(([s, q, a, w, e, k], i) => {
  const p = [];
  if (!s || !q || !a) p.push("missing subject/question/answer");
  if (!Array.isArray(w) || w.length !== 3) p.push("needs exactly 3 wrong options");
  else if (w.includes(a) || new Set(w).size !== 3) p.push("wrong options repeat or include the answer");
  if (!e) p.push("no explanation");
  const t = typeof k === "number" ? { cls: k } : (k || {});
  if (t.cls !== undefined && !(Number.isInteger(t.cls) && t.cls >= 6 && t.cls <= 12)) p.push("cls must be a number from 6 to 12");
  if (t.exam !== undefined && !["UPSC", "APPSC", "APSSB"].includes(t.exam)) p.push('exam must be "UPSC", "APPSC", or "APSSB"');
  if (t.year !== undefined && !(Number.isInteger(t.year) && t.year >= 1990 && t.year <= 2030)) p.push("year must be a number like 2019");
  if (t.topic !== undefined && !t.topic) p.push("topic is empty");
  if (seen.has(q)) p.push("duplicate question"); seen.add(q);
  if (p.length) { bad++; console.log(`#${i + 1} ${q}\n   ${p.join("; ")}`); }
});
console.log(bad ? `${bad} problem(s)` : `OK: ${QUESTIONS.length} questions`);
