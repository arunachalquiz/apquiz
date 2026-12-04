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
  if (k !== undefined && !(Number.isInteger(k) && k >= 6 && k <= 12)) p.push("class must be a number from 6 to 12");
  if (seen.has(q)) p.push("duplicate question"); seen.add(q);
  if (p.length) { bad++; console.log(`#${i + 1} ${q}\n   ${p.join("; ")}`); }
});
console.log(bad ? `${bad} problem(s)` : `OK: ${QUESTIONS.length} questions`);
