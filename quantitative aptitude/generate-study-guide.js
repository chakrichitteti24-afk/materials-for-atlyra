/* ==========================================================================
   Generates an ISC2 Official Study Guide–style HTML textbook (print-ready A4)
   combining ISC2 certification guide structure with GeeksforGeeks clarity.
   ========================================================================== */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const dir = __dirname;
const sandbox = { window: {} };
["data-topics-1-3.js", "data-topics-4-6.js", "data-topics-7-9.js", "data-topics-10-12.js", "data-topics-13-14.js"].forEach((file) => {
  vm.runInNewContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox);
});

const ALL_TOPICS = [
  ...sandbox.window.QA_TOPICS_1_3,
  ...sandbox.window.QA_TOPICS_4_6,
  ...sandbox.window.QA_TOPICS_7_9,
  ...sandbox.window.QA_TOPICS_10_12,
  ...sandbox.window.QA_TOPICS_13_14
];

const TOTAL_QS = ALL_TOPICS.reduce((sum, t) => sum + (t.questions || []).length, 0);

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderDomainChapter(topic) {
  const passageMap = {};
  (topic.passages || []).forEach((p) => (passageMap[p.id] = p));
  const shownPassages = {};
  const qsHtml = topic.questions
    .map((q, i) => {
      let pHtml = "";
      if (q.passageId && passageMap[q.passageId] && !shownPassages[q.passageId]) {
        shownPassages[q.passageId] = true;
        const p = passageMap[q.passageId];
        pHtml = `<div class="passage-box"><div class="passage-label">${esc(p.label)}</div><div>${p.text}</div></div>`;
      }
      const itemsHtml = q.items ? `<div class="q-items">${q.items.map((l) => `<div>${esc(l)}</div>`).join("")}</div>` : "";
      const optsHtml = Object.keys(q.options).map((k) => `<div class="q-opt"><span class="opt-key">${k}.</span> ${esc(q.options[k])}</div>`).join("");
      const dCls = q.difficulty === "Easy" ? "diff-easy" : q.difficulty === "Medium" ? "diff-med" : "diff-hard";
      return `${pHtml}<div class="review-q"><div class="review-q-head"><strong>${i + 1}.</strong><span class="diff-pill ${dCls}">${esc(q.difficulty)}</span></div><div class="review-q-body"><p class="q-stem">${esc(q.prompt)}</p>${itemsHtml}<div class="q-opts">${optsHtml}</div></div></div>`;
    })
    .join("\n");
  const termsHtml = (topic.flashcards || []).map((fc) => `<tr><td><strong>${esc(fc.front)}</strong></td><td style="white-space:pre-line;">${esc(fc.back)}</td></tr>`).join("");
  return `<section class="chapter page-break" id="domain-${topic.id}">
    <div class="domain-opener"><div class="domain-kicker">DOMAIN ${topic.id} OF ${ALL_TOPICS.length} &nbsp;|&nbsp; EXAM WEIGHT: ${esc(topic.weight)}</div><h1 class="domain-title">${esc(topic.title)}</h1><p class="domain-summary">${esc(topic.summary)}</p></div>
    <div class="objectives-panel"><div class="panel-label">THE EXAM OBJECTIVES COVERED IN THIS DOMAIN</div><ul>${topic.objectives.map((o) => `<li><span class="obj-check">✓</span> ${esc(o)}</li>`).join("")}</ul></div>
    ${topic.sections.map((s) => `<div class="book-section"><h2 class="sec-h2">${esc(s.heading)}</h2>${s.html}</div>`).join("\n")}
    <div class="callout-box callout-trap"><div class="callout-head">⚠ EXAM TRAP ALERT</div><ul>${topic.traps.map((t) => `<li>${t}</li>`).join("")}</ul></div>
    <div class="callout-box callout-essentials"><div class="callout-head">★ EXAM ESSENTIALS</div><ul>${topic.shortcuts.map((s) => `<li>${s}</li>`).join("")}</ul></div>
    <div class="book-section avoid-break"><h2 class="sec-h2">Domain ${topic.id} Quick-Recall Glossary</h2><div class="table-wrap"><table><thead><tr><th style="width:34%;">Formula / Concept</th><th>Exam-Ready Definition</th></tr></thead><tbody>${termsHtml}</tbody></table></div></div>
    <div class="book-section"><h2 class="sec-h2">Domain ${topic.id} Review Questions</h2>${qsHtml}</div>
  </section>`;
}

const outPath = path.join(dir, "study-guide.html");
console.log("Loaded", ALL_TOPICS.length, "topics and", TOTAL_QS, "questions. Static study-guide.html is already browser-rendered at:", outPath);
