/* ==========================================================================
   Generates an ISC2 Official Study Guide–style HTML textbook (print-ready A4)
   combining ISC2 certification guide structure with GeeksforGeeks clarity.
   ========================================================================== */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const dir = __dirname;
const sandbox = { window: {} };
["data-topics-1-3.js", "data-topics-4-6.js", "data-topics-7-9.js"].forEach((file) => {
  vm.runInNewContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox);
});

const ALL_TOPICS = [
  ...sandbox.window.VERBAL_TOPICS_1_3,
  ...sandbox.window.VERBAL_TOPICS_4_6,
  ...sandbox.window.VERBAL_TOPICS_7_9
];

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
            <p>${p.text}</p>
          </div>`;
      }
      const itemsHtml = q.items
        ? `<div class="q-items">${q.items.map((line) => `<div>${esc(line)}</div>`).join("")}</div>`
        : "";
      const optsHtml = Object.keys(q.options)
        .map(
          (k) => `<div class="q-opt"><span class="opt-key">${k}.</span> ${esc(q.options[k])}</div>`
        )
        .join("");
      const dCls =
        q.difficulty === "Easy"
          ? "diff-easy"
          : q.difficulty === "Medium"
          ? "diff-med"
          : "diff-hard";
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
      <div class="domain-kicker">DOMAIN ${topic.id} OF 9 &nbsp;|&nbsp; EXAM WEIGHT: ${esc(topic.weight)}</div>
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
      <ul>
        ${topic.traps.map((t) => `<li>${t}</li>`).join("")}
      </ul>
    </div>

    <div class="callout-box callout-essentials">
      <div class="callout-head">★ EXAM ESSENTIALS — Shortcuts &amp; Rapid Eliminations</div>
      <ul>
        ${topic.shortcuts.map((s) => `<li>${s}</li>`).join("")}
      </ul>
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
            <span class="diff-pill ${
              q.difficulty === "Easy"
                ? "diff-easy"
                : q.difficulty === "Medium"
                ? "diff-med"
                : "diff-hard"
            }">${esc(q.difficulty)}</span>
          </div>
          <p class="ans-option-text"><strong>${q.correct})</strong> ${esc(q.options[q.correct])}</p>
          <p class="ans-sol" style="white-space:pre-line;"><strong>Rationale:</strong> ${esc(q.solution)}</p>
          <ul class="ans-dist">
            ${(q.distractors || []).map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>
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
        <tr><td><strong>D1. SVA &amp; Tenses</strong></td><td>Ignore additive phrases (<code>along with</code>, <code>as well as</code>); proximity with <code>neither...nor</code>; no <code>will</code> in future time clauses.</td><td><strong>Bracket-and-Cross Check:</strong> Strike intervening phrases; match head noun directly to verb.</td></tr>
        <tr><td><strong>D2. Prepositions &amp; Articles</strong></td><td><code>a/an</code> by SOUND (<code>an MBA</code>, <code>a European</code>); zero-prep transitive verbs (<code>discuss</code>, <code>emphasize</code>, <code>enter</code>).</td><td><strong>Phonetic Read-Aloud:</strong> Say first syllable aloud (<code>"em"</code> → <code>an</code>, <code>"yoo"</code> → <code>a</code>).</td></tr>
        <tr><td><strong>D3. Error Spotting</strong></td><td><code>Hardly...when</code> | <code>No sooner...than</code> | <code>The reason...is that</code> | Insert <code>that of/those of</code> in comparisons.</td><td><strong>Mirror Test &amp; Comma Test:</strong> Verify category symmetry around <code>than</code> and subject after intro <code>-ing</code> comma.</td></tr>
        <tr><td><strong>D4. Synonyms &amp; Vocab</strong></td><td>Break morphemes (<code>bene/eu</code> vs. <code>mal/dys</code>); match exact semantic axis (<code>ephemeral ↔ perpetual</code>).</td><td><strong>Charge Elimination (+/−):</strong> Match polarity for synonyms; flip polarity for antonyms.</td></tr>
        <tr><td><strong>D5. Idioms &amp; One-Word</strong></td><td>Reject literal echoes; <code>call off</code> (cancel) vs. <code>put off</code> (postpone); <code>a-gnosis</code> vs. <code>a-theos</code>.</td><td><strong>Literal-Trap Kill:</strong> Instantly drop options repeating words from the idiom literally.</td></tr>
        <tr><td><strong>D6. Voice &amp; Speech</strong></td><td>Continuous → <code>being</code>; Perfect → <code>been</code>; <code>said to</code> → <code>told</code> (never <code>told to</code>); no inversion in indirect Qs.</td><td><strong>3-Word Speech Filter:</strong> Kill <code>that + wh-</code>, <code>did/had + S</code>, and <code>told to</code>.</td></tr>
        <tr><td><strong>D7. Para-Jumbles</strong></td><td>Never open with dangling pronouns/connectors; lock mandatory pairs (<code>AI systems → These AI systems</code>).</td><td><strong>Bad-Opener Kill:</strong> Eliminate options starting with <code>However</code>, <code>As a result</code>, <code>this/these</code>, or <code>Finally</code>.</td></tr>
        <tr><td><strong>D8. Reading Comp.</strong></td><td>Synthesize all paragraphs for Main Idea; strict text entailment for Inference; match adjective intensity for Tone.</td><td><strong>Absolute-Word Sweep:</strong> Flag and reject <code>always, never, all, sole, unanimously, permanently</code>.</td></tr>
        <tr><td><strong>D9. Blanks &amp; Cloze</strong></td><td>Grammar filter → Logical connector polarity → Collocation precision → Tighter-Blank-First.</td><td><strong>Predict-Before-Peek:</strong> Fill your own simple word first, then match closest formal collocation.</td></tr>
      </tbody>
    </table>
  </div>`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Verbal Ability — Official-Style Certification & Placement Study Guide</title>
<style>
  /* ================= PRINT & PAGE SETUP (ISC2 Sybex Book Format) ================= */
  @page {
    size: A4;
    margin: 16mm 14mm 17mm 14mm;
    @top-left {
      content: "VERBAL ABILITY OFFICIAL STUDY GUIDE";
      font-family: "Segoe UI", Arial, sans-serif;
      font-size: 7.5pt;
      font-weight: 700;
      letter-spacing: 0.7px;
      color: #5b6b7c;
      border-bottom: 0.5pt solid #d0d8e0;
      padding-bottom: 3pt;
    }
    @top-right {
      content: "GfG × ISC2 EDITION";
      font-family: "Segoe UI", Arial, sans-serif;
      font-size: 7.5pt;
      font-weight: 700;
      letter-spacing: 0.7px;
      color: #1d6f33;
      border-bottom: 0.5pt solid #d0d8e0;
      padding-bottom: 3pt;
    }
    @bottom-left {
      content: "Campus Placement & Aptitude Certification Prep";
      font-family: "Segoe UI", Arial, sans-serif;
      font-size: 7.5pt;
      color: #6b7b8c;
    }
    @bottom-right {
      content: "Page " counter(page) " of " counter(pages);
      font-family: "Segoe UI", Arial, sans-serif;
      font-size: 7.5pt;
      font-weight: 600;
      color: #0b2545;
    }
  }
  @page :first {
    margin: 0;
    @top-left { content: none; }
    @top-right { content: none; }
    @bottom-left { content: none; }
    @bottom-right { content: none; }
  }

  :root {
    --navy: #0b2545;
    --navy-mid: #1a3d6d;
    --gfg-green: #2f8d46;
    --gfg-dark: #1d6f33;
    --gfg-tint: #eef7f0;
    --gfg-border: #b6dec0;
    --gold: #c68e22;
    --gold-tint: #fdf6e6;
    --red: #b42318;
    --red-tint: #fef3f2;
    --red-border: #f4c7c3;
    --slate: #24303c;
    --muted: #546373;
    --line: #d4dde5;
    --bg-soft: #f5f7f9;
  }

  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif;
    color: var(--slate);
    font-size: 10.2pt;
    line-height: 1.54;
    background: #e9edf1;
  }
  .book-container {
    max-width: 210mm;
    margin: 0 auto;
    background: #ffffff;
    box-shadow: 0 6px 28px rgba(11, 37, 69, 0.14);
  }
  @media print {
    body { background: #fff; font-size: 9.6pt; }
    .book-container { max-width: none; box-shadow: none; }
    .no-print { display: none !important; }
  }

  .page-break { page-break-before: always; break-before: page; }
  .page-break-soft { page-break-before: auto; }
  .avoid-break { break-inside: avoid; page-break-inside: avoid; }

  /* Floating print bar for screen reading */
  .screen-bar {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--navy);
    color: #fff;
    padding: 10px 22px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
  }
  .screen-bar button {
    background: var(--gfg-green);
    color: #fff;
    border: none;
    padding: 7px 14px;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
    font-size: 13px;
  }
  .screen-bar button:hover { background: var(--gfg-dark); }

  /* ================= COVER PAGE (ISC2 Official Study Guide Look) ================= */
  .cover-page {
    min-height: 296mm;
    background: linear-gradient(155deg, #07192f 0%, #0b2545 52%, #14543d 100%);
    color: #ffffff;
    padding: 36mm 22mm 24mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }
  .cover-accent-bar {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 10mm;
    background: linear-gradient(90deg, #2f8d46 0%, #52b76b 60%, #c68e22 100%);
  }
  .cover-kicker {
    display: inline-block;
    border: 1px solid rgba(255,255,255,0.4);
    background: rgba(255,255,255,0.1);
    padding: 6px 14px;
    border-radius: 4px;
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 18px;
  }
  .cover-title {
    font-size: 38pt;
    font-weight: 800;
    line-height: 1.08;
    margin: 0 0 12px;
    letter-spacing: -0.5px;
  }
  .cover-subtitle {
    font-size: 15.5pt;
    font-weight: 400;
    color: #d6e4f0;
    margin: 0 0 28px;
    max-width: 520px;
    line-height: 1.4;
  }
  .cover-rule {
    width: 84px;
    height: 4px;
    background: #52b76b;
    margin-bottom: 24px;
  }
  .cover-features {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px 24px;
    max-width: 540px;
    margin-top: 10px;
  }
  .cover-feat {
    background: rgba(255,255,255,0.08);
    border-left: 3px solid #52b76b;
    padding: 10px 14px;
    font-size: 9.8pt;
  }
  .cover-feat strong { display: block; color: #fff; font-size: 10.5pt; }
  .cover-feat span { color: #c7d6e5; font-size: 8.8pt; }
  .cover-footer {
    border-top: 1px solid rgba(255,255,255,0.22);
    padding-top: 16px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    font-size: 9pt;
    color: #c5d5e4;
  }
  .cover-edition {
    font-weight: 700;
    color: #fff;
    font-size: 10.5pt;
    letter-spacing: 0.6px;
  }

  /* ================= INNER PAGES ================= */
  .inner-pad { padding: 14mm 15mm; }
  @media print { .inner-pad { padding: 0; } }

  .front-heading {
    color: var(--navy);
    font-size: 20pt;
    font-weight: 800;
    border-bottom: 3px solid var(--gfg-green);
    padding-bottom: 6px;
    margin: 0 0 14px;
  }

  /* TOC */
  .toc-item {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 7px 0;
    border-bottom: 1px dotted #c4d0db;
    font-size: 10pt;
  }
  .toc-item a { color: var(--navy); text-decoration: none; font-weight: 600; }
  .toc-item a:hover { color: var(--gfg-dark); }
  .toc-meta { font-size: 8.5pt; color: var(--muted); }

  /* Domain Opener Banner */
  .domain-opener {
    background: linear-gradient(135deg, #0b2545 0%, #164838 100%);
    color: #ffffff;
    padding: 18px 22px;
    border-radius: 6px;
    border-left: 6px solid #52b76b;
    margin-bottom: 14px;
    break-inside: avoid;
  }
  .domain-kicker {
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: #9be0ab;
    margin-bottom: 4px;
  }
  .domain-title { margin: 0 0 6px; font-size: 20pt; font-weight: 800; line-height: 1.18; }
  .domain-summary { margin: 0; font-size: 9.8pt; color: #dbe7f2; }

  /* Objectives Panel (Signature ISC2 Box) */
  .objectives-panel {
    background: #f0f5fa;
    border: 1px solid #c4d6e8;
    border-top: 3px solid var(--navy);
    border-radius: 4px;
    padding: 12px 16px;
    margin-bottom: 16px;
    break-inside: avoid;
  }
  .panel-label {
    font-size: 8pt;
    font-weight: 800;
    letter-spacing: 0.9px;
    color: var(--navy);
    margin-bottom: 6px;
  }
  .objectives-panel ul { margin: 0; padding: 0; list-style: none; }
  .objectives-panel li { margin-bottom: 4px; font-size: 9.5pt; }
  .obj-check { color: var(--gfg-dark); font-weight: 800; margin-right: 5px; }

  /* Headings */
  .sec-h2 {
    font-size: 13pt;
    font-weight: 700;
    color: var(--navy);
    border-bottom: 2px solid var(--gfg-tint);
    padding-bottom: 4px;
    margin: 18px 0 8px;
    page-break-after: avoid;
  }

  /* Inline code & formulas (GfG Green Touch) */
  code {
    font-family: "Cascadia Code", Consolas, "Courier New", monospace;
    font-size: 8.8pt;
    background: var(--gfg-tint);
    color: var(--gfg-dark);
    padding: 1px 4px;
    border-radius: 3px;
    font-weight: 600;
  }
  .formula-box {
    background: #f3f7f4;
    border-left: 4px solid var(--gfg-green);
    padding: 8px 12px;
    font-family: "Cascadia Code", Consolas, monospace;
    font-size: 8.6pt;
    white-space: pre-wrap;
    margin: 8px 0 12px;
    break-inside: avoid;
  }
  .example-line {
    background: var(--bg-soft);
    border: 1px dashed #cbd5e1;
    padding: 4px 8px;
    margin-top: 4px;
    border-radius: 3px;
    font-size: 9.2pt;
  }
  .badge-correct {
    background: #def4e3; color: #166534;
    font-size: 7.5pt; font-weight: 800;
    padding: 1px 5px; border-radius: 3px; margin-right: 4px;
  }

  /* Tables */
  .table-wrap { margin: 8px 0 14px; }
  table { width: 100%; border-collapse: collapse; font-size: 8.9pt; }
  th {
    background: var(--navy);
    color: #fff;
    text-align: left;
    padding: 6px 8px;
    font-weight: 700;
    border: 0.5pt solid var(--navy);
  }
  td {
    padding: 5.5px 8px;
    border: 0.5pt solid var(--line);
    vertical-align: top;
  }
  tbody tr:nth-child(even) { background: #f8fafb; }
  tr { break-inside: avoid; }

  /* Callouts */
  .callout-box {
    border-radius: 4px;
    padding: 11px 14px;
    margin: 12px 0;
    break-inside: avoid;
    font-size: 9.3pt;
  }
  .callout-head { font-weight: 800; font-size: 9.2pt; letter-spacing: 0.4px; margin-bottom: 6px; }
  .callout-box ul { margin: 0; padding-left: 18px; }
  .callout-box li { margin-bottom: 4px; }
  .callout-trap {
    background: var(--red-tint);
    border: 1px solid var(--red-border);
    border-left: 4px solid var(--red);
  }
  .callout-trap .callout-head { color: var(--red); }
  .callout-essentials {
    background: var(--gfg-tint);
    border: 1px solid var(--gfg-border);
    border-left: 4px solid var(--gfg-green);
  }
  .callout-essentials .callout-head { color: var(--gfg-dark); }
  .callout-note {
    background: var(--gold-tint);
    border: 1px solid #ecd194;
    border-left: 4px solid var(--gold);
    padding: 9px 12px;
    margin: 10px 0;
    font-size: 9pt;
    break-inside: avoid;
  }
  .callout-title { font-weight: 800; color: #8a5e0d; margin-bottom: 3px; }

  .rule-list { margin: 6px 0 10px; padding-left: 18px; }
  .rule-list li { margin-bottom: 5px; }

  /* Passages */
  .passage-box {
    background: #f4f7fa;
    border: 1px solid #c9d6e3;
    border-left: 4px solid var(--navy-mid);
    padding: 10px 14px;
    margin: 10px 0;
    font-size: 9.2pt;
    line-height: 1.56;
    break-inside: avoid;
  }
  .passage-label {
    font-size: 8pt; font-weight: 800; text-transform: uppercase;
    letter-spacing: 0.6px; color: var(--navy); margin-bottom: 4px;
  }
  .passage-box p { margin: 0; }

  /* Review Questions */
  .review-q {
    display: flex;
    gap: 8px;
    padding: 8px 0;
    border-bottom: 0.5pt solid #dce4ec;
    break-inside: avoid;
  }
  .review-q-head { min-width: 22px; text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }
  .review-q-body { flex: 1; }
  .q-stem { margin: 0 0 5px; font-weight: 500; font-size: 9.4pt; }
  .q-items {
    background: #f8fafc; border: 0.5pt solid #dce4ec; padding: 6px 10px;
    margin-bottom: 6px; font-size: 8.8pt; border-radius: 3px;
  }
  .q-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 12px; font-size: 9pt; }
  .opt-key { font-weight: 700; color: var(--navy); margin-right: 3px; }
  .diff-pill {
    font-size: 6.5pt; font-weight: 800; text-transform: uppercase;
    padding: 1px 4px; border-radius: 3px; white-space: nowrap;
  }
  .diff-easy { background: #e3f5e7; color: #176632; }
  .diff-med { background: #fff3db; color: #9a5a00; }
  .diff-hard { background: #fde8e8; color: #a11a1a; }
  .note-muted { font-size: 8.8pt; color: var(--muted); font-style: italic; margin: 0 0 10px; }

  /* Answer Key */
  .ans-domain-head {
    background: var(--navy); color: #fff; padding: 6px 12px;
    border-radius: 4px; font-size: 11pt; margin: 16px 0 8px;
    page-break-after: avoid;
  }
  .ans-card {
    border: 0.5pt solid var(--line); border-left: 3.5px solid var(--gfg-green);
    padding: 8px 12px; margin-bottom: 8px; border-radius: 3px;
    font-size: 8.8pt; break-inside: avoid;
  }
  .ans-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3px; }
  .ans-badge {
    display: inline-block; background: var(--gfg-green); color: #fff;
    padding: 0 6px; border-radius: 3px; font-weight: 800; font-size: 8.8pt;
  }
  .ans-option-text { margin: 2px 0 4px; color: var(--navy); }
  .ans-sol { margin: 0 0 4px; }
  .ans-dist { margin: 3px 0 4px; padding-left: 16px; color: #405060; }
  .ans-dist li { margin-bottom: 2px; }
  .ans-tip {
    background: var(--gfg-tint); padding: 4px 8px; border-radius: 3px;
    font-size: 8.5pt; color: var(--gfg-dark);
  }
</style>
</head>
<body>
<div class="book-container">
  <div class="screen-bar no-print">
    <span><strong>Verbal Ability Official-Style Study Guide</strong> (ISC2 Textbook Format • A4 Print-Ready)</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>

  <!-- ================= COVER PAGE ================= -->
  <section class="cover-page">
    <div class="cover-accent-bar"></div>
    <div>
      <div class="cover-kicker">Official-Style Certification &amp; Placement Study Guide</div>
      <h1 class="cover-title">Verbal Ability<br/>Study Guide</h1>
      <div class="cover-rule"></div>
      <p class="cover-subtitle">
        A structured, domain-by-domain preparation manual modeled after the
        <strong>ISC2 Official Study Guide</strong> with crisp <strong>GeeksforGeeks</strong>-style
        frameworks, reference tables, trap alerts, and 54 graded exam questions.
      </p>
      <div class="cover-features">
        <div class="cover-feat"><strong>9 Official Exam Domains</strong><span>Objectives-mapped syllabus &amp; blueprint weights</span></div>
        <div class="cover-feat"><strong>54 Graded Review Questions</strong><span>Separated Answer Key &amp; distractor rationales</span></div>
        <div class="cover-feat"><strong>Exam Trap Alerts &amp; Essentials</strong><span>Rapid elimination rules for timed assessments</span></div>
        <div class="cover-feat"><strong>Master Cheat Sheet Appendix</strong><span>One-page formula, root &amp; strategy summary</span></div>
      </div>
    </div>
    <div class="cover-footer">
      <div>
        <div class="cover-edition">2026 EDITION &nbsp;|&nbsp; SELF-STUDY TEXTBOOK</div>
        <div>Complete 56-Page Source Converted to Structured Study Format</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700; color:#9be0ab;">9 Domains • 54 Questions</div>
        <div>Ready for A4 Print / PDF Export</div>
      </div>
    </div>
  </section>

  <!-- ================= INNER BOOK CONTENT ================= -->
  <div class="inner-pad">

    <!-- TABLE OF CONTENTS -->
    <section class="page-break">
      <h1 class="front-heading">Table of Contents</h1>
      <div class="toc-item"><a href="#blueprint">Introduction &amp; Exam Blueprint</a><span class="toc-meta">Domain Weights &amp; Study Plan</span></div>
      ${ALL_TOPICS.map(
        (t) => `<div class="toc-item"><a href="#domain-${t.id}">Domain ${t.id}: ${esc(t.title)}</a><span class="toc-meta">${esc(t.weight)} • ${esc(t.readTime)}</span></div>`
      ).join("\n")}
      <div class="toc-item"><a href="#appendix-a">Appendix A: Official Answer Key &amp; Detailed Explanations</a><span class="toc-meta">All 54 Questions</span></div>
      <div class="toc-item"><a href="#appendix-b">Appendix B: Master One-Page Cheat Sheet</a><span class="toc-meta">Rapid Pre-Exam Review</span></div>
    </section>

    <!-- INTRODUCTION & EXAM BLUEPRINT -->
    <section id="blueprint" class="page-break">
      <h1 class="front-heading">Introduction &amp; Exam Blueprint</h1>
      <p>
        This study guide is structured to replicate the proven pedagogy of official <strong>ISC2 certification study guides</strong>:
        clear exam objectives at the start of every domain, authoritative concept explanations, highlighted
        <strong>Exam Trap Alerts</strong>, distilled <strong>Exam Essentials</strong>, quick-recall glossaries, and
        end-of-domain review questions with a separated Answer Key in Appendix A.
      </p>

      <h2 class="sec-h2">Domain Weighting Matrix</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Domain</th><th>Topic Area</th><th>Weight</th><th>Questions</th><th>Recommended Time</th></tr></thead>
          <tbody>
            ${ALL_TOPICS.map(
              (t) => `<tr><td><strong>Domain ${t.id}</strong></td><td>${esc(t.title)}</td><td>${esc(t.weight.split(" ")[0])}</td><td>${t.questions.length} Qs</td><td>${esc(t.readTime)}</td></tr>`
            ).join("\n")}
            <tr style="background:#eef7f0; font-weight:700;">
              <td colspan="2">Total Blueprint Coverage</td><td>100%</td><td>54 Qs</td><td>~84 min read</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="sec-h2">Recommended 2-Week Study Schedule</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th style="width:18%;">Schedule</th><th>Focus Domains</th><th>Actionable Deliverable</th></tr></thead>
          <tbody>
            <tr><td><strong>Days 1–2</strong></td><td>Domains 1 &amp; 2 (SVA, Tenses, Prepositions, Articles)</td><td>Memorize 12 Tenses &amp; Fixed Preposition tables; solve 12 Review Qs.</td></tr>
            <tr><td><strong>Days 3–4</strong></td><td>Domain 3 (Error Spotting &amp; Sentence Correction)</td><td>Practice 8-Point Audit Checklist &amp; Redundancy Kill-List; solve 6 Qs.</td></tr>
            <tr><td><strong>Days 5–6</strong></td><td>Domains 4 &amp; 5 (Vocab, Idioms &amp; One-Word)</td><td>Drill Greek/Latin roots, phrasal verb particles &amp; idioms; solve 12 Qs.</td></tr>
            <tr><td><strong>Days 7–8</strong></td><td>Domain 6 (Active/Passive &amp; Direct/Indirect)</td><td>Master <code>being/been</code> rule, SON pronoun shifts &amp; backshifts; solve 6 Qs.</td></tr>
            <tr><td><strong>Days 9–10</strong></td><td>Domain 7 (Para-Jumbles)</td><td>Practice Mandatory-Pair First &amp; S1–S6 bridge checks; solve 6 Qs.</td></tr>
            <tr><td><strong>Days 11–12</strong></td><td>Domains 8 &amp; 9 (Reading Comp &amp; Cloze Test)</td><td>Apply Line-Back Proof &amp; 3-Pass Cloze protocol; solve 12 Qs.</td></tr>
            <tr><td><strong>Days 13–14</strong></td><td>Full Revision &amp; Appendix B Cheat Sheet</td><td>Re-attempt missed questions using Appendix A rationales.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout-box callout-essentials">
        <div class="callout-head">★ HOW TO USE THIS STUDY GUIDE EFFECTIVELY</div>
        <ul>
          <li><strong>Step 1:</strong> Review the <em>Exam Objectives</em> panel at the start of each domain.</li>
          <li><strong>Step 2:</strong> Read the core tables and formula blocks actively—test yourself by covering the right-hand column.</li>
          <li><strong>Step 3:</strong> Attempt the end-of-domain <em>Review Questions</em> under timed conditions (~1 minute per question).</li>
          <li><strong>Step 4:</strong> Check your responses against <strong>Appendix A</strong>, reading <em>why every wrong option fails</em>, not just the right answer.</li>
        </ul>
      </div>
    </section>

    <!-- ALL 9 DOMAINS -->
    ${ALL_TOPICS.map(renderDomainChapter).join("\n")}

    <!-- APPENDIX A: ANSWER KEY -->
    <section id="appendix-a" class="chapter page-break">
      <div class="domain-opener">
        <div class="domain-kicker">APPENDIX A &nbsp;|&nbsp; COMPLETE RATIONALES</div>
        <h1 class="domain-title">Official Answer Key &amp; Detailed Explanations</h1>
        <p class="domain-summary">Step-by-step solutions, distractor elimination breakdowns, and rapid shortcuts for all 54 domain review questions.</p>
      </div>
      ${renderAnswerKey()}
    </section>

    <!-- APPENDIX B: MASTER CHEAT SHEET -->
    <section id="appendix-b" class="chapter page-break">
      <div class="domain-opener">
        <div class="domain-kicker">APPENDIX B &nbsp;|&nbsp; PRE-EXAM RAPID REVIEW</div>
        <h1 class="domain-title">Master One-Page Cheat Sheet</h1>
        <p class="domain-summary">High-yield summary of the single most tested rule and fastest elimination check across all 9 domains.</p>
      </div>
      ${renderMasterCheatSheet()}
      <div class="callout-box callout-note" style="margin-top:16px;">
        <div class="callout-title">Exam-Day Readiness Checklist</div>
        <ul>
          <li>Always lock <strong>subject number</strong> before tense on SVA items (2-vs-2 option split).</li>
          <li>Run the <strong>Phonetic Read-Aloud Test</strong> for <code>a/an</code> and <strong>Zero-Preposition Check</strong> on transitive verbs.</li>
          <li>Flag <strong>absolutes</strong> (<code>always, never, all, sole, unanimously</code>) on Reading Comprehension items.</li>
          <li>Apply <strong>Mandatory-Pair First</strong> on Para-Jumbles before attempting full ordering.</li>
          <li>Verify <strong>both blanks</strong> together on double-blank items—never pick on Blank 1 alone.</li>
        </ul>
      </div>
    </section>

  </div>
</div>
</body>
</html>`;

const outPath = path.join(dir, "study-guide.html");
fs.writeFileSync(outPath, html, "utf8");
console.log("Generated:", outPath, "Size:", (Buffer.byteLength(html, "utf8") / 1024).toFixed(1), "KB");
