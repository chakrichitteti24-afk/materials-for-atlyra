/* ==========================================================================
   Generates an ISC2 Official Study Guide–style HTML textbook (print-ready A4)
   combining ISC2 certification guide structure with GeeksforGeeks clarity.
   ========================================================================== */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const dir = __dirname;
const sandbox = { window: {} };
["data-topics-1-3.js", "data-topics-4-6.js", "data-topics-7-9.js", "data-topics-10-11.js"].forEach((file) => {
  vm.runInNewContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox);
});

const ALL_TOPICS = [
  ...sandbox.window.LR_TOPICS_1_3,
  ...sandbox.window.LR_TOPICS_4_6,
  ...sandbox.window.LR_TOPICS_7_9,
  ...sandbox.window.LR_TOPICS_10_11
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

  const questionsHtml = topic.questions
    .map((q, i) => {
      let pHtml = "";
      if (q.passageId && passageMap[q.passageId] && !shownPassages[q.passageId]) {
        shownPassages[q.passageId] = true;
        const p = passageMap[q.passageId];
        pHtml = `
          <div class="passage-box">
            <div class="passage-label">${esc(p.label)}</div>
            <div>${p.text}</div>
          </div>`;
      }
      const itemsHtml = q.items
        ? `<div class="q-items">${q.items.map((line) => `<div>${esc(line)}</div>`).join("")}</div>`
        : "";
      const optsHtml = Object.keys(q.options)
        .map((k) => `<div class="q-opt"><span class="opt-key">${k}.</span> ${esc(q.options[k])}</div>`)
        .join("");
      const dCls = q.difficulty === "Easy" ? "diff-easy" : q.difficulty === "Medium" ? "diff-med" : "diff-hard";
      return `
        ${pHtml}
        <div class="review-q">
          <div class="review-q-head">
            <strong>${i + 1}.</strong>
            <span class="diff-pill ${dCls}">${esc(q.difficulty)}</span>
          </div>
          <div class="review-q-body">
            <p class="q-stem">${esc(q.prompt)}</p>
            ${itemsHtml}
            <div class="q-opts">${optsHtml}</div>
          </div>
        </div>`;
    })
    .join("\n");

  const termsHtml = (topic.flashcards || [])
    .map(
      (fc) => `
      <tr>
        <td class="term-name"><strong>${esc(fc.front)}</strong></td>
        <td style="white-space:pre-line;">${esc(fc.back)}</td>
      </tr>`
    )
    .join("");

  return `
  <section class="chapter page-break" id="domain-${topic.id}">
    <div class="domain-opener">
      <div class="domain-kicker">DOMAIN ${topic.id} OF ${ALL_TOPICS.length} &nbsp;|&nbsp; EXAM WEIGHT: ${esc(topic.weight)}</div>
      <h1 class="domain-title">${esc(topic.title)}</h1>
      <p class="domain-summary">${esc(topic.summary)}</p>
    </div>

    <div class="objectives-panel">
      <div class="panel-label">THE EXAM OBJECTIVES COVERED IN THIS DOMAIN</div>
      <ul>
        ${topic.objectives.map((o) => `<li><span class="obj-check">✓</span> ${esc(o)}</li>`).join("")}
      </ul>
    </div>

    ${topic.sections
      .map(
        (s) => `
      <div class="book-section">
        <h2 class="sec-h2">${esc(s.heading)}</h2>
        ${s.html}
      </div>`
      )
      .join("\n")}

    <div class="callout-box callout-trap">
      <div class="callout-head">⚠ EXAM TRAP ALERT — Common Pitfalls to Watch For</div>
      <ul>${topic.traps.map((t) => `<li>${t}</li>`).join("")}</ul>
    </div>

    <div class="callout-box callout-essentials">
      <div class="callout-head">★ EXAM ESSENTIALS — Shortcuts &amp; Rapid Eliminations</div>
      <ul>${topic.shortcuts.map((s) => `<li>${s}</li>`).join("")}</ul>
    </div>

    <div class="book-section avoid-break">
      <h2 class="sec-h2">Domain ${topic.id} Quick-Recall Glossary</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th style="width:34%;">Concept / Rule</th><th>Exam-Ready Definition</th></tr></thead>
          <tbody>${termsHtml}</tbody>
        </table>
      </div>
    </div>

    <div class="book-section page-break-soft">
      <h2 class="sec-h2">Domain ${topic.id} Review Questions</h2>
      <p class="note-muted">
        Complete these ${topic.questions.length} graded questions without peeking. Full answers, step-by-step rationales, and distractor eliminations are located in <strong>Appendix A: Official Answer Key &amp; Explanations</strong>.
      </p>
      ${questionsHtml}
    </div>
  </section>`;
}

function renderAnswerKey() {
  return ALL_TOPICS.map(
    (topic) => `
    <div class="answer-domain">
      <h3 class="ans-domain-head">Domain ${topic.id}: ${esc(topic.title)}</h3>
      ${topic.questions
        .map(
          (q, i) => `
        <div class="ans-card">
          <div class="ans-head">
            <span><strong>Q${i + 1}.</strong> Correct Answer: <span class="ans-badge">${q.correct}</span></span>
            <span class="diff-pill ${q.difficulty === "Easy" ? "diff-easy" : q.difficulty === "Medium" ? "diff-med" : "diff-hard"}">${esc(q.difficulty)}</span>
          </div>
          <p class="ans-option-text"><strong>${q.correct})</strong> ${esc(q.options[q.correct])}</p>
          <p class="ans-sol" style="white-space:pre-line;"><strong>Rationale:</strong> ${esc(q.solution)}</p>
          <ul class="ans-dist">${(q.distractors || []).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          <div class="ans-tip"><strong>Elimination Shortcut:</strong> ${esc(q.tip)}</div>
        </div>`
        )
        .join("\n")}
    </div>`
  ).join("\n");
}

function renderMasterCheatSheet() {
  return `
  <div class="table-wrap">
    <table>
      <thead><tr><th style="width:24%;">Domain</th><th style="width:38%;">#1 Core Formula / Rule</th><th>Fastest Elimination Check</th></tr></thead>
      <tbody>
        <tr><td><strong>D1. Number &amp; Letter Series</strong></td><td>EJOTY (5,10,15,20,25); opposite sum = <code>27</code>; wrap-around <code>((p−1+shift) mod 26)+1</code>.</td><td><strong>Growth-Rate &amp; Middle Stream:</strong> Slow→diff, moderate→powers, rapid→<code>×k±c</code>; check <code>n³+n</code> anchors.</td></tr>
        <tr><td><strong>D2. Coding-Decoding</strong></td><td>Reverse sum <code>27×L − Σp</code>; Matrix <code>[Row][Col]</code>; cross-sentence set intersection.</td><td><strong>Backwards Matrix Verify:</strong> Check last letter first; catch unreversed traps immediately.</td></tr>
        <tr><td><strong>D3. Blood Relations</strong></td><td><code>[+]</code> male, <code>[−]</code> female, <code>[?]</code> unknown; <code>=</code> spouse, <code>—</code> sibling, <code>|</code> child.</td><td><strong>Gender + Weight Check:</strong> Sum <code>+1/0/−1</code> weights and kill wrong gender before drawing.</td></tr>
        <tr><td><strong>D4. Direction Sense</strong></td><td><code>d = √(Δx²+Δy²)</code>; Morning shadow=West, Evening shadow=East; <code>δ = label − true</code>.</td><td><strong>Scale Triples:</strong> Spot <code>(3,4,5)</code>, <code>(5,12,13)</code>, <code>(8,15,17)</code>; cancel R+L pairs.</td></tr>
        <tr><td><strong>D5. Seating Arrangement</strong></td><td><code>Target = (pos + dir×side×k) mod N</code> (In: L=+1 CW; Out: L=−1 CCW).</td><td><strong>Fix Seat 0 &amp; Blocks:</strong> Check forced-direction deductions when one neighbor is already filled.</td></tr>
        <tr><td><strong>D6. Puzzles</strong></td><td><code>m between ⇒ |Δ| = m + 1</code>; track holidays explicitly as <code>HOL</code>.</td><td><strong>Macro-Blocks:</strong> Glue rigid adjacent blocks to collapse slots in one step.</td></tr>
        <tr><td><strong>D7. Syllogisms</strong></td><td><code>Only a few</code> = Some AND Some not; strict Either-Or: <code>Some+No</code> or <code>All+Some not</code> (same order).</td><td><strong>Counterexample Test:</strong> Draw target possibility first; no definite negative from positives.</td></tr>
        <tr><td><strong>D8. Analogies &amp; Odd-One-Out</strong></td><td>Squares/cubes → Ratios → Primes → Digits; <code>n³−n</code> always divisible by <code>6</code>.</td><td><strong>Digit-Sum &amp; Outer Pair:</strong> Check mod 3 on <code>n³−n</code>; verify element vs. alloy first.</td></tr>
        <tr><td><strong>D9. Clocks &amp; Calendars</strong></td><td><code>θ = |30H−5.5M|</code>; <code>True = Faulty×60/(60±g)</code>; 100→5, 200→3, 300→1, 400→0.</td><td><strong>60/11 Rule:</strong> Last digit of minutes + numerator = <code>10</code>; verify Feb-29 crossing!</td></tr>
        <tr><td><strong>D10. Data Sufficiency</strong></td><td>Value DS = unique value; Yes/No DS = always YES or always NO (both sufficient!).</td><td><strong>Two-Counterexample Kill:</strong> Test I and II in total isolation; stop at 2 conflicting cases.</td></tr>
        <tr><td><strong>D11. Critical Reasoning</strong></td><td>Assumptions = Negation Test; Conclusions = 100% strict; Actions = Relevant + Practical + Proportional.</td><td><strong>Extreme-Word Sweep:</strong> Flag <code>only, all, every, always, never, permanently, automatically</code>.</td></tr>
      </tbody>
    </table>
  </div>`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Logical Reasoning — Official-Style Certification &amp; Placement Study Guide</title>
<style>
  @page {
    size: A4;
    margin: 16mm 14mm 17mm 14mm;
    @top-left { content: "LOGICAL REASONING OFFICIAL STUDY GUIDE"; font-family: "Segoe UI", Arial, sans-serif; font-size: 7.5pt; font-weight: 700; letter-spacing: 0.7px; color: #5b6b7c; border-bottom: 0.5pt solid #d0d8e0; padding-bottom: 3pt; }
    @top-right { content: "GfG × ISC2 EDITION"; font-family: "Segoe UI", Arial, sans-serif; font-size: 7.5pt; font-weight: 700; letter-spacing: 0.7px; color: #1d6f33; border-bottom: 0.5pt solid #d0d8e0; padding-bottom: 3pt; }
    @bottom-left { content: "Campus Placement & Aptitude Certification Prep"; font-family: "Segoe UI", Arial, sans-serif; font-size: 7.5pt; color: #6b7b8c; }
    @bottom-right { content: "Page " counter(page) " of " counter(pages); font-family: "Segoe UI", Arial, sans-serif; font-size: 7.5pt; font-weight: 600; color: #0b2545; }
  }
  @page :first { margin: 0; @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }
  :root { --navy:#0b2545; --navy-mid:#1a3d6d; --gfg-green:#2f8d46; --gfg-dark:#1d6f33; --gfg-tint:#eef7f0; --gfg-border:#b6dec0; --gold:#c68e22; --gold-tint:#fdf6e6; --red:#b42318; --red-tint:#fef3f2; --red-border:#f4c7c3; --slate:#24303c; --muted:#546373; --line:#d4dde5; --bg-soft:#f5f7f9; }
  * { box-sizing: border-box; }
  body { margin:0; font-family:"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif; color:var(--slate); font-size:10pt; line-height:1.52; background:#e9edf1; }
  .book-container { max-width:210mm; margin:0 auto; background:#fff; box-shadow:0 6px 28px rgba(11,37,69,.14); }
  @media print { body{background:#fff;font-size:9.4pt;} .book-container{max-width:none;box-shadow:none;} .no-print{display:none!important;} }
  .page-break { page-break-before:always; break-before:page; }
  .avoid-break { break-inside:avoid; page-break-inside:avoid; }
  .screen-bar { position:sticky; top:0; z-index:50; background:var(--navy); color:#fff; padding:10px 22px; display:flex; justify-content:space-between; align-items:center; font-size:13px; }
  .screen-bar button { background:var(--gfg-green); color:#fff; border:none; padding:7px 14px; border-radius:5px; font-weight:600; cursor:pointer; }
  .cover-page { min-height:296mm; background:linear-gradient(155deg,#07192f 0%,#0b2545 52%,#14543d 100%); color:#fff; padding:36mm 22mm 24mm; display:flex; flex-direction:column; justify-content:space-between; position:relative; }
  .cover-accent-bar { position:absolute; top:0; left:0; right:0; height:10mm; background:linear-gradient(90deg,#2f8d46 0%,#52b76b 60%,#c68e22 100%); }
  .cover-kicker { display:inline-block; border:1px solid rgba(255,255,255,.4); background:rgba(255,255,255,.1); padding:6px 14px; border-radius:4px; font-size:9.5pt; font-weight:700; letter-spacing:1.8px; text-transform:uppercase; margin-bottom:18px; }
  .cover-title { font-size:38pt; font-weight:800; line-height:1.08; margin:0 0 12px; }
  .cover-subtitle { font-size:15pt; color:#d6e4f0; margin:0 0 28px; max-width:520px; line-height:1.4; }
  .cover-rule { width:84px; height:4px; background:#52b76b; margin-bottom:24px; }
  .cover-features { display:grid; grid-template-columns:1fr 1fr; gap:12px 24px; max-width:540px; }
  .cover-feat { background:rgba(255,255,255,.08); border-left:3px solid #52b76b; padding:10px 14px; font-size:9.8pt; }
  .cover-feat strong { display:block; color:#fff; font-size:10.5pt; }
  .cover-feat span { color:#c7d6e5; font-size:8.8pt; }
  .cover-footer { border-top:1px solid rgba(255,255,255,.22); padding-top:16px; display:flex; justify-content:space-between; font-size:9pt; color:#c5d5e4; }
  .cover-edition { font-weight:700; color:#fff; font-size:10.5pt; }
  .inner-pad { padding:14mm 15mm; }
  @media print { .inner-pad{padding:0;} }
  .front-heading { color:var(--navy); font-size:20pt; font-weight:800; border-bottom:3px solid var(--gfg-green); padding-bottom:6px; margin:0 0 14px; }
  .toc-item { display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px dotted #c4d0db; font-size:10pt; }
  .toc-item a { color:var(--navy); text-decoration:none; font-weight:600; }
  .toc-meta { font-size:8.5pt; color:var(--muted); }
  .domain-opener { background:linear-gradient(135deg,#0b2545 0%,#164838 100%); color:#fff; padding:16px 20px; border-radius:6px; border-left:6px solid #52b76b; margin-bottom:14px; break-inside:avoid; }
  .domain-kicker { font-size:8pt; font-weight:700; letter-spacing:1.4px; text-transform:uppercase; color:#9be0ab; margin-bottom:4px; }
  .domain-title { margin:0 0 6px; font-size:19pt; font-weight:800; }
  .domain-summary { margin:0; font-size:9.5pt; color:#dbe7f2; }
  .objectives-panel { background:#f0f5fa; border:1px solid #c4d6e8; border-top:3px solid var(--navy); border-radius:4px; padding:12px 16px; margin-bottom:14px; break-inside:avoid; }
  .panel-label { font-size:8pt; font-weight:800; letter-spacing:.9px; color:var(--navy); margin-bottom:6px; }
  .objectives-panel ul { margin:0; padding:0; list-style:none; }
  .objectives-panel li { margin-bottom:4px; font-size:9.3pt; }
  .obj-check { color:var(--gfg-dark); font-weight:800; margin-right:5px; }
  .sec-h2 { font-size:12.5pt; font-weight:700; color:var(--navy); border-bottom:2px solid var(--gfg-tint); padding-bottom:4px; margin:16px 0 8px; page-break-after:avoid; }
  code { font-family:"Cascadia Code",Consolas,monospace; font-size:8.6pt; background:var(--gfg-tint); color:var(--gfg-dark); padding:1px 4px; border-radius:3px; font-weight:600; }
  .formula-box { background:#f3f7f4; border-left:4px solid var(--gfg-green); padding:8px 12px; font-family:"Cascadia Code",Consolas,monospace; font-size:8.4pt; white-space:pre-wrap; margin:8px 0 12px; break-inside:avoid; }
  .example-line { background:var(--bg-soft); border:1px dashed #cbd5e1; padding:4px 8px; margin-top:4px; border-radius:3px; font-size:9pt; }
  .badge-correct { background:#def4e3; color:#166534; font-size:7.5pt; font-weight:800; padding:1px 5px; border-radius:3px; margin-right:4px; }
  .table-wrap { margin:8px 0 12px; }
  table { width:100%; border-collapse:collapse; font-size:8.6pt; }
  th { background:var(--navy); color:#fff; text-align:left; padding:5px 7px; font-weight:700; border:0.5pt solid var(--navy); }
  td { padding:5px 7px; border:0.5pt solid var(--line); vertical-align:top; }
  tbody tr:nth-child(even) { background:#f8fafb; }
  tr { break-inside:avoid; }
  .callout-box { border-radius:4px; padding:10px 14px; margin:12px 0; break-inside:avoid; font-size:9.1pt; }
  .callout-head { font-weight:800; font-size:9pt; margin-bottom:5px; }
  .callout-box ul { margin:0; padding-left:18px; }
  .callout-trap { background:var(--red-tint); border:1px solid var(--red-border); border-left:4px solid var(--red); }
  .callout-trap .callout-head { color:var(--red); }
  .callout-essentials { background:var(--gfg-tint); border:1px solid var(--gfg-border); border-left:4px solid var(--gfg-green); }
  .callout-essentials .callout-head { color:var(--gfg-dark); }
  .callout-note { background:var(--gold-tint); border:1px solid #ecd194; border-left:4px solid var(--gold); }
  .callout-title { font-weight:800; color:#8a5e0d; margin-bottom:3px; }
  .rule-list { margin:6px 0 10px; padding-left:18px; }
  .rule-list li { margin-bottom:4px; }
  .passage-box { background:#f4f7fa; border:1px solid #c9d6e3; border-left:4px solid var(--navy-mid); padding:10px 14px; margin:10px 0; font-size:8.8pt; break-inside:avoid; }
  .passage-label { font-size:8pt; font-weight:800; text-transform:uppercase; color:var(--navy); margin-bottom:6px; }
  .review-q { display:flex; gap:8px; padding:7px 0; border-bottom:0.5pt solid #dce4ec; break-inside:avoid; }
  .review-q-head { min-width:22px; text-align:right; display:flex; flex-direction:column; align-items:flex-end; gap:3px; }
  .review-q-body { flex:1; }
  .q-stem { margin:0 0 4px; font-weight:500; font-size:9.2pt; }
  .q-items { background:#f8fafc; border:0.5pt solid #dce4ec; padding:5px 9px; margin-bottom:5px; font-size:8.6pt; border-radius:3px; }
  .q-opts { display:grid; grid-template-columns:1fr 1fr; gap:3px 12px; font-size:8.8pt; }
  .opt-key { font-weight:700; color:var(--navy); margin-right:3px; }
  .diff-pill { font-size:6.5pt; font-weight:800; text-transform:uppercase; padding:1px 4px; border-radius:3px; white-space:nowrap; }
  .diff-easy { background:#e3f5e7; color:#176632; }
  .diff-med { background:#fff3db; color:#9a5a00; }
  .diff-hard { background:#fde8e8; color:#a11a1a; }
  .note-muted { font-size:8.6pt; color:var(--muted); font-style:italic; margin:0 0 8px; }
  .ans-domain-head { background:var(--navy); color:#fff; padding:6px 12px; border-radius:4px; font-size:10.5pt; margin:14px 0 8px; page-break-after:avoid; }
  .ans-card { border:0.5pt solid var(--line); border-left:3.5px solid var(--gfg-green); padding:7px 11px; margin-bottom:7px; border-radius:3px; font-size:8.5pt; break-inside:avoid; }
  .ans-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:2px; }
  .ans-badge { display:inline-block; background:var(--gfg-green); color:#fff; padding:0 6px; border-radius:3px; font-weight:800; }
  .ans-option-text { margin:2px 0 3px; color:var(--navy); }
  .ans-sol { margin:0 0 3px; }
  .ans-dist { margin:2px 0 3px; padding-left:16px; color:#405060; }
  .ans-tip { background:var(--gfg-tint); padding:4px 8px; border-radius:3px; font-size:8.3pt; color:var(--gfg-dark); }
</style>
</head>
<body>
<div class="book-container">
  <div class="screen-bar no-print">
    <span><strong>Logical Reasoning Official-Style Study Guide</strong> (ISC2 Textbook Format • A4 Print-Ready)</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <section class="cover-page">
    <div class="cover-accent-bar"></div>
    <div>
      <div class="cover-kicker">Official-Style Certification &amp; Placement Study Guide</div>
      <h1 class="cover-title">Logical Reasoning<br/>Study Guide</h1>
      <div class="cover-rule"></div>
      <p class="cover-subtitle">
        A structured, domain-by-domain preparation manual modeled after the <strong>ISC2 Official Study Guide</strong>
        with crisp <strong>GeeksforGeeks</strong>-style frameworks, reference tables, trap alerts, and ${TOTAL_QS} graded exam questions.
      </p>
      <div class="cover-features">
        <div class="cover-feat"><strong>${ALL_TOPICS.length} Official Exam Domains</strong><span>Objectives-mapped syllabus &amp; blueprint weights</span></div>
        <div class="cover-feat"><strong>${TOTAL_QS} Graded Review Questions</strong><span>Separated Answer Key &amp; distractor rationales</span></div>
        <div class="cover-feat"><strong>Exam Trap Alerts &amp; Essentials</strong><span>Rapid elimination rules for timed assessments</span></div>
        <div class="cover-feat"><strong>Master Cheat Sheet Appendix</strong><span>One-page formula, symbol &amp; logic summary</span></div>
      </div>
    </div>
    <div class="cover-footer">
      <div>
        <div class="cover-edition">2026 EDITION &nbsp;|&nbsp; SELF-STUDY TEXTBOOK</div>
        <div>Complete 60-Page Source Converted to Structured Study Format</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700; color:#9be0ab;">${ALL_TOPICS.length} Domains • ${TOTAL_QS} Questions</div>
        <div>Ready for A4 Print / PDF Export</div>
      </div>
    </div>
  </section>
  <div class="inner-pad">
    <section class="page-break">
      <h1 class="front-heading">Table of Contents</h1>
      <div class="toc-item"><a href="#blueprint">Introduction &amp; Exam Blueprint</a><span class="toc-meta">Domain Weights &amp; Study Plan</span></div>
      ${ALL_TOPICS.map((t) => `<div class="toc-item"><a href="#domain-${t.id}">Domain ${t.id}: ${esc(t.title)}</a><span class="toc-meta">${esc(t.weight)} • ${esc(t.readTime)}</span></div>`).join("\n")}
      <div class="toc-item"><a href="#appendix-a">Appendix A: Official Answer Key &amp; Detailed Explanations</a><span class="toc-meta">All ${TOTAL_QS} Questions</span></div>
      <div class="toc-item"><a href="#appendix-b">Appendix B: Master One-Page Cheat Sheet</a><span class="toc-meta">Rapid Pre-Exam Review</span></div>
    </section>
    <section id="blueprint" class="page-break">
      <h1 class="front-heading">Introduction &amp; Exam Blueprint</h1>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Domain</th><th>Topic Area</th><th>Weight</th><th>Questions</th><th>Recommended Time</th></tr></thead>
          <tbody>
            ${ALL_TOPICS.map((t) => `<tr><td><strong>Domain ${t.id}</strong></td><td>${esc(t.title)}</td><td>${esc(t.weight.split(" ")[0])}</td><td>${t.questions.length} Qs</td><td>${esc(t.readTime)}</td></tr>`).join("\n")}
            <tr style="background:#eef7f0; font-weight:700;"><td colspan="2">Total Blueprint Coverage</td><td>100%</td><td>${TOTAL_QS} Qs</td><td>~98 min read</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    ${ALL_TOPICS.map(renderDomainChapter).join("\n")}
    <section id="appendix-a" class="chapter page-break">
      <div class="domain-opener">
        <div class="domain-kicker">APPENDIX A &nbsp;|&nbsp; COMPLETE RATIONALES</div>
        <h1 class="domain-title">Official Answer Key &amp; Detailed Explanations</h1>
        <p class="domain-summary">Step-by-step solutions, distractor elimination breakdowns, and rapid shortcuts for all ${TOTAL_QS} domain review questions.</p>
      </div>
      ${renderAnswerKey()}
    </section>
    <section id="appendix-b" class="chapter page-break">
      <div class="domain-opener">
        <div class="domain-kicker">APPENDIX B &nbsp;|&nbsp; PRE-EXAM RAPID REVIEW</div>
        <h1 class="domain-title">Master One-Page Cheat Sheet</h1>
        <p class="domain-summary">High-yield summary of the single most tested rule and fastest elimination check across all ${ALL_TOPICS.length} domains.</p>
      </div>
      ${renderMasterCheatSheet()}
    </section>
  </div>
</div>
</body>
</html>`;

const outPath = path.join(dir, "study-guide.html");
fs.writeFileSync(outPath, html, "utf8");
console.log("Generated:", outPath, "Size:", (Buffer.byteLength(html, "utf8") / 1024).toFixed(1), "KB");
