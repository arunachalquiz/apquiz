// Run: node check-apppsc2024.js
const fs = require("fs");
const qsrc = fs.readFileSync("apppsc2024.js", "utf8");
const ksrc = fs.readFileSync("apppsc2024-key.js", "utf8");
const questions = new Function(qsrc + "; return APPSCCE_2024_QUESTIONS;")();
const key = new Function(ksrc + "; return APPSCCE_2024_SET_A_KEY;")();
const errors = [];
if (questions.length !== 100) errors.push("Expected exactly 100 questions");
const numbers = questions.map(q => q.n);
if (new Set(numbers).size !== 100 || Math.min(...numbers) !== 1 || Math.max(...numbers) !== 100) errors.push("Question numbers must be unique and cover 1–100");
questions.forEach(q => {
  if (!q.q || !Array.isArray(q.options) || q.options.length !== 4) errors.push("Q" + q.n + ": missing question or four options");
  if (!["A", "B", "C", "D"].includes(q.answer)) errors.push("Q" + q.n + ": invalid answer letter");
  if (key[q.n] !== q.answer) errors.push("Q" + q.n + ": answer differs from official Set A key");
});
if (Object.keys(key).length !== 100) errors.push("Official answer key must contain 100 entries");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("OK: 100 questions, four options each, all answers match the official final Set A key.");
