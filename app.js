/* ==========================================================================
   Verbal Ability Prep — Interactive Study Engine
   ========================================================================== */

(function () {
  "use strict";

  const ALL_TOPICS = [
    ...(window.VERBAL_TOPICS_1_3 || []),
    ...(window.VERBAL_TOPICS_4_6 || []),
    ...(window.VERBAL_TOPICS_7_9 || [])
  ];

  const ALL_QUESTIONS = [];
  ALL_TOPICS.forEach((topic) => {
    const passageMap = {};
    (topic.passages || []).forEach((p) => (passageMap[p.id] = p));
    (topic.questions || []).forEach((q, idx) => {
      ALL_QUESTIONS.push({
        ...q,
        domainId: topic.id,
        domainTitle: topic.title,
        domainShort: topic.shortTitle,
        qNumInTopic: idx + 1,
        passage: q.passageId ? passageMap[q.passageId] : null
      });
    });
  });

  const ALL_FLASHCARDS = [];
  ALL_TOPICS.forEach((topic) => {
    (topic.flashcards || []).forEach((fc) => {
      ALL_FLASHCARDS.push({ ...fc, domainId: topic.id, domainShort: topic.shortTitle });
    });
  });

  // Persistent State
  const STORAGE_KEY = "va_gfg_isc2_state_v1";
  let state = loadState();

  function defaultState() {
    return {
      theme: "light",
      completedDomains: [],
      understanding: {}, // { domainId: 20|40|60|80|100 }
      answered: {}, // { qId: "A" }
      currentView: "overview", // "overview" | "domain" | "practice" | "analytics" | "flashcards" | "mock"
      currentDomainId: 1,
      practiceTab: "examples", // "examples" | "solve"
      diffFilter: "All",
      fcDomainFilter: "All",
      fcIndex: 0,
      fcFlipped: false,
      subtopicDone: {}, // { domainId: [subtopicId, ...] }
      subtopicMode: "step", // "step" | "all"
      activeSubtopic: {} // { domainId: index }
    };
  }

  function getSubtopics(topic) {
    const items = (topic.sections || []).map((s, idx) => ({
      id: s.id,
      num: idx + 1,
      shortLabel: s.heading.replace(/^[A-Z]\.\s*/, ""),
      heading: s.heading,
      kind: "section",
      html: s.html
    }));
    items.push({
      id: "traps-section",
      num: items.length + 1,
      shortLabel: "Common Mistakes",
      heading: "⚠ Common Mistakes to Avoid",
      kind: "traps",
      html: `
        <div class="callout callout-trap" style="margin:0;">
          <div class="callout-title">⚠ Common Mistakes to Avoid</div>
          <ul>${(topic.traps || []).map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      `
    });
    items.push({
      id: "shortcuts-section",
      num: items.length + 1,
      shortLabel: "Quick Shortcuts",
      heading: "⚡ Quick Shortcuts & Tips",
      kind: "shortcuts",
      html: `
        <div class="callout callout-shortcut" style="margin:0;">
          <div class="callout-title">⚡ Quick Shortcuts &amp; Tips</div>
          <ul>${(topic.shortcuts || []).map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
      `
    });
    return items;
  }

  function ensureSubtopicState() {
    if (!state.subtopicDone || typeof state.subtopicDone !== "object") state.subtopicDone = {};
    if (!state.activeSubtopic || typeof state.activeSubtopic !== "object") state.activeSubtopic = {};
    if (state.subtopicMode !== "step" && state.subtopicMode !== "all") state.subtopicMode = "step";
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  // Mock Exam transient state
  let mock = {
    active: false,
    submitted: false,
    questions: [],
    answers: {},
    secondsLeft: 0,
    timerId: null
  };

  // DOM Elements
  const mainEl = document.getElementById("mainContent");
  const sidebarEl = document.getElementById("sidebar");
  const domainListEl = document.getElementById("sidebarDomains");
  const progressTextEl = document.getElementById("progressText");
  const progressBarEl = document.getElementById("progressBar");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const themeBtn = document.getElementById("themeToggle");
  const menuBtn = document.getElementById("menuToggle");

  // Helpers
  function showToast(msg) {
    let toast = document.getElementById("appToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "appToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function computeTopicStats(topic) {
    const qs = topic.questions || [];
    let attempted = 0, correct = 0, wrong = 0;
    const byDiff = {
      Easy: { total: 0, attempted: 0, correct: 0 },
      Medium: { total: 0, attempted: 0, correct: 0 },
      "Campus Placement": { total: 0, attempted: 0, correct: 0 }
    };
    qs.forEach((q) => {
      if (!byDiff[q.difficulty]) byDiff[q.difficulty] = { total: 0, attempted: 0, correct: 0 };
      byDiff[q.difficulty].total++;
      const ans = state.answered[q.id];
      if (ans) {
        attempted++;
        byDiff[q.difficulty].attempted++;
        if (ans === q.correct) {
          correct++;
          byDiff[q.difficulty].correct++;
        } else {
          wrong++;
        }
      }
    });
    const total = qs.length;
    const remaining = total - attempted;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    let statusLabel = "Not Started", statusCls = "status-none", barColor = "#9aa5b1";
    if (attempted > 0) {
      if (accuracy >= 80) { statusLabel = "Mastered"; statusCls = "status-mastered"; barColor = "var(--gfg-green)"; }
      else if (accuracy >= 60) { statusLabel = "In Progress"; statusCls = "status-good"; barColor = "#c68e22"; }
      else { statusLabel = "Needs Review"; statusCls = "status-weak"; barColor = "#c53030"; }
    }
    return { total, attempted, correct, wrong, remaining, accuracy, statusLabel, statusCls, barColor, byDiff };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function diffClass(diff) {
    const d = (diff || "").toLowerCase();
    if (d === "easy") return "diff-easy";
    if (d === "medium") return "diff-medium";
    return "diff-hard";
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function stopMockTimer() {
    if (mock.timerId) {
      clearInterval(mock.timerId);
      mock.timerId = null;
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    themeBtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
    themeBtn.title = state.theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  }

  function updateNavPills() {
    document.querySelectorAll("[data-nav-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav-view") === state.currentView);
    });
  }

  function renderSidebar() {
    const completed = state.completedDomains.length;
    const total = ALL_TOPICS.length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    progressTextEl.textContent = `${completed}/${total} Domains (${pct}%)`;
    progressBarEl.style.width = `${pct}%`;

    domainListEl.innerHTML = ALL_TOPICS.map((t) => {
      const isDone = state.completedDomains.includes(t.id);
      const isActive = (state.currentView === "domain" || state.currentView === "practice") && state.currentDomainId === t.id;
      const pct = state.understanding[t.id];
      return `
        <div class="sidebar-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}" data-domain-id="${t.id}">
          <span class="sidebar-domain-num">D${t.id}</span>
          <span>${escapeHtml(t.shortTitle)}${pct ? ` <small style="opacity:0.75;">(${pct}%)</small>` : ""}</span>
          ${isDone ? '<span class="sidebar-check">✓</span>' : ""}
        </div>
      `;
    }).join("");

    domainListEl.querySelectorAll("[data-domain-id]").forEach((item) => {
      item.addEventListener("click", () => {
        navigateToDomain(Number(item.getAttribute("data-domain-id")));
      });
    });

    document.querySelectorAll(".sidebar-quick").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-view") === state.currentView);
    });
  }

  function closeMobileSidebar() {
    sidebarEl.classList.remove("open");
  }

  // Navigation
  function navigateTo(view) {
    if (view !== "mock") stopMockTimer();
    state.currentView = view;
    saveState();
    updateNavPills();
    renderSidebar();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === "overview") renderOverview();
    else if (view === "analytics") renderAnalyticsBoard();
    else if (view === "flashcards") renderFlashcards();
    else if (view === "mock") renderMockExam();
    else if (view === "practice") renderPracticePage(state.currentDomainId);
    else if (view === "domain") renderDomain(state.currentDomainId);
  }

  function navigateToPractice(domainId, tab) {
    stopMockTimer();
    state.currentView = "practice";
    state.currentDomainId = domainId;
    if (tab) state.practiceTab = tab;
    saveState();
    updateNavPills();
    renderSidebar();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderPracticePage(domainId);
  }

  function navigateToDomain(domainId, scrollTargetId) {
    stopMockTimer();
    ensureSubtopicState();
    state.currentView = "domain";
    state.currentDomainId = domainId;
    if (scrollTargetId && state.subtopicMode === "step") {
      const topic = ALL_TOPICS.find((t) => t.id === domainId);
      if (topic) {
        const idx = getSubtopics(topic).findIndex((st) => st.id === scrollTargetId);
        if (idx >= 0) state.activeSubtopic[domainId] = idx;
      }
    }
    saveState();
    updateNavPills();
    renderSidebar();
    closeMobileSidebar();
    renderDomain(domainId);
    if (scrollTargetId) {
      setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ==========================================================================
  // 1. Overview / Home View
  // ==========================================================================
  function renderOverview() {
    const answeredCount = Object.keys(state.answered).length;
    let correctCount = 0;
    ALL_QUESTIONS.forEach((q) => {
      if (state.answered[q.id] === q.correct) correctCount++;
    });
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;

    mainEl.innerHTML = `
      <div class="hero-card">
        <div class="hero-split">
          <div>
            <div class="hero-badge">Interactive Learning &amp; Practice Portal</div>
            <h1>Verbal Ability Prep</h1>
            <p>
              Simple visual notes, quick self-rating, solved examples, and live accuracy boards across all 9 topics.
            </p>
            <div class="hero-actions">
              <button class="btn btn-light" id="startStudyBtn">Start Topic 1 →</button>
              <button class="btn btn-primary" id="openAnalyticsBtn">Analysis Board</button>
              <button class="btn btn-outline-light" id="startMockBtn">Mock Exam</button>
              <button class="btn btn-outline-light" id="startFlashBtn">Flashcards</button>
            </div>
          </div>
          <div class="hero-visual">
            <img src="images/hero-verbal.svg" alt="Verbal Ability Study Illustration" />
          </div>
        </div>
      </div>

      <div class="steps-strip">
        <div class="step-card"><span class="step-num">1</span><div><strong>Read Quick Notes</strong><div style="font-size:12.5px; color:var(--text-muted);">Visual cheat-sheet + 30s recall</div></div></div>
        <div class="step-card"><span class="step-num">2</span><div><strong>Rate How Clear It Is</strong><div style="font-size:12.5px; color:var(--text-muted);">Pick 20–100% &amp; press Submit</div></div></div>
        <div class="step-card"><span class="step-num">3</span><div><strong>Solved Examples &amp; Practice</strong><div style="font-size:12.5px; color:var(--text-muted);">Live accuracy tracking included</div></div></div>
      </div>

      <h2 class="section-heading">Pick a Topic (9 Domains)</h2>
      <p style="color:var(--text-muted); margin-top:-6px; font-size:13.5px;">
        Practiced: <strong>${answeredCount}/${ALL_QUESTIONS.length}</strong> &nbsp;•&nbsp; Overall Accuracy: <strong>${answeredCount ? accuracy + "%" : "—"}</strong>
      </p>

      <div class="domain-grid">
        ${ALL_TOPICS.map((t) => {
          const st = computeTopicStats(t);
          const self = state.understanding[t.id];
          const subCount = getSubtopics(t).length;
          return `
            <div class="domain-card" data-open-domain="${t.id}">
              <div class="domain-card-top">
                <span class="domain-tag">Topic ${t.id}</span>
                <span class="status-pill ${st.statusCls}">${st.attempted ? `${st.accuracy}%` : (self ? `Rated ${self}%` : "Start")}</span>
              </div>
              <h3>${escapeHtml(t.shortTitle)}</h3>
              <p>${escapeHtml(t.summary)}</p>
              <div class="acc-bar-wrap" style="margin-bottom:8px;">
                <div class="acc-bar-track"><div class="acc-bar-fill" style="width:${st.attempted ? st.accuracy : 0}%; background:${st.barColor};"></div></div>
                <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">${st.correct}/${st.total}</span>
              </div>
              <div class="domain-card-footer">
                <span>${subCount} sub-topics · ${st.total} examples</span>
                <span style="color:var(--gfg-green-dark); font-weight:700;">Open →</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    document.getElementById("startStudyBtn").addEventListener("click", () => navigateToDomain(1));
    document.getElementById("startMockBtn").addEventListener("click", () => navigateTo("mock"));
    document.getElementById("openAnalyticsBtn").addEventListener("click", () => navigateTo("analytics"));
    document.getElementById("startFlashBtn").addEventListener("click", () => navigateTo("flashcards"));
    mainEl.querySelectorAll("[data-open-domain]").forEach((card) => {
      card.addEventListener("click", () => navigateToDomain(Number(card.getAttribute("data-open-domain"))));
    });
  }

  // ==========================================================================
  // 2. Stage 1 — Domain Learn Page (Info + Understanding Check & Auto-Redirect)
  // ==========================================================================
  function renderDomain(domainId) {
    ensureSubtopicState();
    const topic = ALL_TOPICS.find((t) => t.id === domainId) || ALL_TOPICS[0];
    const isDone = state.completedDomains.includes(topic.id);
    const prevTopic = ALL_TOPICS.find((t) => t.id === topic.id - 1);
    const nextTopic = ALL_TOPICS.find((t) => t.id === topic.id + 1);
    const st = computeTopicStats(topic);
    const savedRating = state.understanding[topic.id] || 60;

    const ratingLevels = [
      { val: 20, emoji: "🌱", label: "Just Started" },
      { val: 40, emoji: "🙂", label: "Somewhat Clear" },
      { val: 60, emoji: "👍", label: "Mostly Clear" },
      { val: 80, emoji: "🔥", label: "Very Clear" },
      { val: 100, emoji: "🏆", label: "Mastered" }
    ];

    const subtopics = getSubtopics(topic);
    const doneIds = Array.isArray(state.subtopicDone[topic.id]) ? state.subtopicDone[topic.id] : [];
    const doneCount = subtopics.filter((sub) => doneIds.includes(sub.id)).length;
    const subPct = subtopics.length ? Math.round((doneCount / subtopics.length) * 100) : 0;
    const isStepMode = state.subtopicMode === "step";
    const currentIdx = Math.min(Math.max(0, Number(state.activeSubtopic[topic.id] || 0)), Math.max(0, subtopics.length - 1));
    const activeSub = subtopics[currentIdx];
    const isActiveDone = activeSub && doneIds.includes(activeSub.id);
    const isLastSub = currentIdx === subtopics.length - 1;

    mainEl.innerHTML = `
      <article class="article-card">
        <div class="breadcrumb">
          <a id="bcHome">Home</a> / <span>Domain ${topic.id}: ${escapeHtml(topic.shortTitle)}</span> / <span>Step 1: Learn</span>
        </div>

        <header class="article-header">
          <h1 class="article-title">Domain ${topic.id}: ${escapeHtml(topic.title)}</h1>
          <div class="article-meta">
            <span class="meta-chip">📘 Exam Weight: ${escapeHtml(topic.weight)}</span>
            <span class="meta-chip">⏱ ${escapeHtml(topic.readTime)}</span>
            <span class="meta-chip">🧩 ${subtopics.length} bite-sized sub-topics</span>
            <span class="meta-chip">📝 ${topic.questions.length} Solved Examples &amp; Practice Qs</span>
            ${st.attempted ? `<span class="meta-chip" style="color:var(--gfg-green-dark);">🎯 Accuracy: ${st.accuracy}%</span>` : ""}
            <button class="btn ${isDone ? "btn-primary" : "btn-outline"} no-print" id="toggleCompleteBtn" style="padding:4px 11px; font-size:12px;">
              ${isDone ? "✓ Completed" : "Mark as Completed"}
            </button>
            <button class="btn btn-outline no-print" id="jumpPracticeBtn" style="padding:4px 11px; font-size:12px;">
              Skip to Solved Examples →
            </button>
          </div>
        </header>

        <div class="calm-note">
          <span class="calm-note-icon" aria-hidden="true">🌿</span>
          <span>Take your time! Everything here is split into tiny, calm pieces — stop anytime, revisit anytime, zero pressure.</span>
        </div>

        <section class="objectives-box">
          <h4>What You Will Learn in This Topic</h4>
          <ul>
            ${topic.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
          </ul>
        </section>

        ${(window.TOPIC_VISUALS && window.TOPIC_VISUALS[topic.id]) ? `
          <div class="visual-card">
            <img src="${window.TOPIC_VISUALS[topic.id].image}" alt="${escapeHtml(topic.shortTitle)} concept illustration" style="margin-bottom:12px;" />
            ${window.TOPIC_VISUALS[topic.id].svg}
            <div class="visual-caption">${escapeHtml(window.TOPIC_VISUALS[topic.id].caption)}</div>
          </div>
        ` : ""}

        ${(topic.flashcards && topic.flashcards.length) ? `
          <section class="quick-recall-strip" aria-label="Quick Recall Strip">
            <div class="recall-header">
              <div>
                <h3 class="recall-title">⚡ Quick Recall Strip</h3>
                <span class="recall-subtitle">30-second memory cards — scan these key rules before reading details.</span>
              </div>
              <button type="button" class="recall-link no-print" id="openTopicFlashcardsBtn">Flip as Flashcards →</button>
            </div>
            <div class="recall-list">
              ${topic.flashcards.map((fc) => {
                const oneLineBack = String(fc.back || "").replace(/\s*\n+\s*/g, " · ");
                return `
                  <div class="recall-item">
                    <span class="recall-front">${escapeHtml(fc.front)}</span>
                    <span class="recall-arrow" aria-hidden="true">→</span>
                    <span class="recall-back">${escapeHtml(oneLineBack)}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        ` : ""}

        <!-- Calm Sub-Topic Progress Strip & Stepper -->
        <section class="subtopic-panel no-print" id="subtopicPanel">
          <div class="subtopic-progress-row">
            <div class="subtopic-progress-text">
              <strong>${doneCount} of ${subtopics.length} sub-topics done</strong>
              <span class="subtopic-calm-dot">•</span>
              <span>No rush — go at your own pace!</span>
            </div>
            <div class="subtopic-mode-toggle" role="group" aria-label="Reading view mode">
              <button type="button" class="subtopic-mode-btn ${isStepMode ? "active" : ""}" data-sub-mode="step">Step by Step</button>
              <button type="button" class="subtopic-mode-btn ${!isStepMode ? "active" : ""}" data-sub-mode="all">Show All</button>
            </div>
          </div>
          <div class="subtopic-progress-track">
            <div class="subtopic-progress-fill" style="width:${subPct}%;"></div>
          </div>
          <div class="subtopic-pills" role="list">
            ${subtopics.map((sub, idx) => {
              const subIsDone = doneIds.includes(sub.id);
              const subIsActive = isStepMode && idx === currentIdx;
              return `
                <button type="button" class="subtopic-pill ${subIsActive ? "active" : ""} ${subIsDone ? "done" : ""}" data-sub-idx="${idx}">
                  <span class="subtopic-pill-badge">${subIsDone ? "✓" : idx + 1}</span>
                  <span>${escapeHtml(sub.shortLabel)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </section>

        ${isStepMode && activeSub ? `
          <section class="subtopic-focus-card" id="${activeSub.id}">
            <div class="subtopic-focus-head">
              <span class="subtopic-focus-kicker">Sub-topic ${currentIdx + 1} of ${subtopics.length}</span>
              <button type="button" class="subtopic-done-btn ${isActiveDone ? "done" : ""}" data-toggle-sub="${activeSub.id}">
                ${isActiveDone ? "✓ Marked Done" : "Mark Done"}
              </button>
            </div>
            ${activeSub.kind === "section" ? `<h2 class="section-heading">${escapeHtml(activeSub.heading)}</h2>` : ""}
            <div class="subtopic-focus-body">
              ${activeSub.html}
            </div>
            <div class="subtopic-nav-row no-print">
              <button type="button" class="btn btn-outline" id="subPrevBtn" ${currentIdx === 0 ? "disabled" : ""}>← Previous</button>
              <button type="button" class="btn btn-primary" id="subNextBtn">
                ${isLastSub ? "Mark Done &amp; Rate Topic ↓" : "Mark Done &amp; Next →"}
              </button>
            </div>
          </section>
        ` : `
          ${subtopics.map((sub) => {
            const subIsDone = doneIds.includes(sub.id);
            return `
              <section class="section-block" id="${sub.id}">
                ${sub.kind === "section" ? `
                  <div class="subtopic-all-head">
                    <h2 class="section-heading" style="margin:0; border:none; padding:0;">${escapeHtml(sub.heading)}</h2>
                    <button type="button" class="subtopic-done-btn no-print ${subIsDone ? "done" : ""}" data-toggle-sub="${sub.id}">
                      ${subIsDone ? "✓ Done" : "Mark Done"}
                    </button>
                  </div>
                ` : `
                  <div class="subtopic-all-head" style="border:none; margin-bottom:8px;">
                    <span class="subtopic-focus-kicker">Sub-topic ${sub.num} of ${subtopics.length}</span>
                    <button type="button" class="subtopic-done-btn no-print ${subIsDone ? "done" : ""}" data-toggle-sub="${sub.id}">
                      ${subIsDone ? "✓ Done" : "Mark Done"}
                    </button>
                  </div>
                `}
                ${sub.html}
              </section>
            `;
          }).join("")}
        `}

        <!-- Understanding Self-Rating & Auto-Redirect Card -->
        <section class="understand-card no-print" id="understand-section">
          <h3 class="understand-title">Step 2: How clear is this topic to you?</h3>
          <p class="understand-sub">
            Pick your comfort level and hit <strong>Submit</strong> — we'll take you straight to the best starting point for Topic ${topic.id}.
            <br /><span class="understand-calm-line">Take your time. There's no wrong rating — even 20% is a great start!</span>
          </p>

          <div class="rating-grid" id="ratingGrid">
            ${ratingLevels.map((lvl) => `
              <button type="button" class="rating-btn ${savedRating === lvl.val ? "selected" : ""}" data-rating="${lvl.val}">
                <span class="rating-emoji">${lvl.emoji}</span>
                <span class="rating-pct">${lvl.val}%</span>
                <span class="rating-label">${lvl.label}</span>
              </button>
            `).join("")}
          </div>

          <div class="understand-slider-wrap">
            <span style="font-size:12.5px; font-weight:700; color:var(--text-muted);">Fine-tune:</span>
            <input type="range" min="20" max="100" step="20" value="${savedRating}" class="understand-slider" id="understandSlider" />
            <strong id="sliderValText" style="min-width:44px; text-align:right; color:var(--gfg-green-dark);">${savedRating}%</strong>
          </div>

          <div class="understand-actions">
            <span style="font-size:13px; color:var(--text-muted);" id="ratingHintText">
              ${getRatingHint(savedRating)}
            </span>
            <button class="btn btn-primary" id="submitUnderstandingBtn" style="padding:11px 22px; font-size:14.5px;">
              ${savedRating <= 60 ? "Submit &amp; Open Solved Examples →" : "Submit &amp; Start Practice →"}
            </button>
          </div>
        </section>

        <div class="topic-footer-nav no-print">
          ${prevTopic ? `<button class="btn btn-outline" id="prevTopicBtn">← Domain ${prevTopic.id}: ${escapeHtml(prevTopic.shortTitle)}</button>` : `<span></span>`}
          ${nextTopic ? `<button class="btn btn-outline" id="nextTopicBtn">Skip to Domain ${nextTopic.id}: ${escapeHtml(nextTopic.shortTitle)} →</button>` : `<button class="btn btn-primary" id="finishToMockBtn">Take Full Mock Exam →</button>`}
        </div>
      </article>
    `;

    let selectedPct = savedRating;
    const slider = document.getElementById("understandSlider");
    const sliderValText = document.getElementById("sliderValText");
    const hintText = document.getElementById("ratingHintText");

    const submitBtnEl = document.getElementById("submitUnderstandingBtn");

    function syncRatingUI(val) {
      selectedPct = Number(val);
      slider.value = selectedPct;
      sliderValText.textContent = `${selectedPct}%`;
      hintText.textContent = getRatingHint(selectedPct);
      if (submitBtnEl) {
        submitBtnEl.textContent = selectedPct <= 60 ? "Submit & Open Solved Examples →" : "Submit & Start Practice →";
      }
      mainEl.querySelectorAll(".rating-btn").forEach((b) => {
        b.classList.toggle("selected", Number(b.getAttribute("data-rating")) === selectedPct);
      });
    }

    const openTopicFcBtn = document.getElementById("openTopicFlashcardsBtn");
    if (openTopicFcBtn) {
      openTopicFcBtn.addEventListener("click", () => {
        state.fcDomainFilter = String(topic.id);
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        navigateTo("flashcards");
      });
    }

    mainEl.querySelectorAll(".rating-btn").forEach((btn) => {
      btn.addEventListener("click", () => syncRatingUI(btn.getAttribute("data-rating")));
    });
    slider.addEventListener("input", () => syncRatingUI(slider.value));

    document.getElementById("submitUnderstandingBtn").addEventListener("click", () => {
      state.understanding[topic.id] = selectedPct;
      if (!state.completedDomains.includes(topic.id)) {
        state.completedDomains.push(topic.id);
      }
      // If low/moderate understanding → open Solved Examples walkthroughs first;
      // If high understanding (80–100%) → jump straight into interactive Solve mode (examples tab still 1 click away)
      const targetTab = selectedPct <= 60 ? "examples" : "solve";
      state.diffFilter = selectedPct <= 40 ? "Easy" : "All";
      saveState();
      showToast(`Saved ${selectedPct}% — Opening ${targetTab === "examples" ? "Solved Examples" : "Practice Questions"}!`);
      navigateToPractice(topic.id, targetTab);
    });

    document.getElementById("jumpPracticeBtn").addEventListener("click", () => {
      navigateToPractice(topic.id, "examples");
    });

    document.getElementById("bcHome").addEventListener("click", () => navigateTo("overview"));
    document.getElementById("toggleCompleteBtn").addEventListener("click", () => {
      if (state.completedDomains.includes(topic.id)) {
        state.completedDomains = state.completedDomains.filter((id) => id !== topic.id);
      } else {
        state.completedDomains.push(topic.id);
      }
      saveState();
      renderSidebar();
      renderDomain(topic.id);
    });

    mainEl.querySelectorAll("[data-sub-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.subtopicMode = btn.getAttribute("data-sub-mode");
        saveState();
        renderDomain(topic.id);
      });
    });

    mainEl.querySelectorAll("[data-sub-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-sub-idx"));
        if (state.subtopicMode === "step") {
          state.activeSubtopic[topic.id] = idx;
          saveState();
          renderDomain(topic.id);
          const panel = document.getElementById("subtopicPanel");
          if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          const target = subtopics[idx] && document.getElementById(subtopics[idx].id);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    mainEl.querySelectorAll("[data-toggle-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subId = btn.getAttribute("data-toggle-sub");
        const list = Array.isArray(state.subtopicDone[topic.id]) ? [...state.subtopicDone[topic.id]] : [];
        const exists = list.includes(subId);
        state.subtopicDone[topic.id] = exists ? list.filter((id) => id !== subId) : [...list, subId];
        saveState();
        showToast(exists ? "Unmarked — take all the time you need." : "Nice! Sub-topic marked done ✓");
        renderDomain(topic.id);
      });
    });

    const subPrevBtn = document.getElementById("subPrevBtn");
    if (subPrevBtn) {
      subPrevBtn.addEventListener("click", () => {
        if (currentIdx > 0) {
          state.activeSubtopic[topic.id] = currentIdx - 1;
          saveState();
          renderDomain(topic.id);
          const panel = document.getElementById("subtopicPanel");
          if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    const subNextBtn = document.getElementById("subNextBtn");
    if (subNextBtn) {
      subNextBtn.addEventListener("click", () => {
        const list = Array.isArray(state.subtopicDone[topic.id]) ? [...state.subtopicDone[topic.id]] : [];
        if (activeSub && !list.includes(activeSub.id)) {
          list.push(activeSub.id);
          state.subtopicDone[topic.id] = list;
        }
        if (!isLastSub) {
          state.activeSubtopic[topic.id] = currentIdx + 1;
          saveState();
          renderDomain(topic.id);
          const panel = document.getElementById("subtopicPanel");
          if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          saveState();
          renderDomain(topic.id);
          showToast("All done! Rate your comfort level below whenever you're ready.");
          setTimeout(() => {
            const uEl = document.getElementById("understand-section");
            if (uEl) uEl.scrollIntoView({ behavior: "smooth" });
          }, 60);
        }
      });
    }

    mainEl.querySelectorAll("[data-scroll-to]").forEach((link) => {
      link.addEventListener("click", () => {
        const target = document.getElementById(link.getAttribute("data-scroll-to"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });

    if (prevTopic) document.getElementById("prevTopicBtn").addEventListener("click", () => navigateToDomain(prevTopic.id));
    if (nextTopic) document.getElementById("nextTopicBtn").addEventListener("click", () => navigateToDomain(nextTopic.id));
    const finishBtn = document.getElementById("finishToMockBtn");
    if (finishBtn) finishBtn.addEventListener("click", () => navigateTo("mock"));
  }

  function getRatingHint(pct) {
    if (pct <= 40) return "No worries! We'll start with Easy Solved Examples so everything clicks.";
    if (pct === 60) return "Good start! We'll open Solved Examples first, then you can try Practice.";
    if (pct === 80) return "Nice! We'll jump straight to Practice so you can test your accuracy.";
    return "Awesome confidence! Let's prove it in Practice and lock in 100%.";
  }

  // ==========================================================================
  // 2A. Stage 2 — Dedicated Solved Examples & Practice Page (with Live Analysis)
  // ==========================================================================
  function renderPracticePage(domainId) {
    const topic = ALL_TOPICS.find((t) => t.id === domainId) || ALL_TOPICS[0];
    const nextTopic = ALL_TOPICS.find((t) => t.id === topic.id + 1);
    const st = computeTopicStats(topic);
    const selfPct = state.understanding[topic.id];
    const tab = state.practiceTab || "examples";

    const passageMap = {};
    (topic.passages || []).forEach((p) => (passageMap[p.id] = p));

    const filteredQs = (topic.questions || []).filter((q) => {
      if (tab === "examples") return state.diffFilter === "All" || q.difficulty === state.diffFilter;
      if (state.diffFilter === "Wrong") return state.answered[q.id] && state.answered[q.id] !== q.correct;
      return state.diffFilter === "All" || q.difficulty === state.diffFilter;
    });

    let renderedPassages = {};
    const listHtml = filteredQs.map((q) => {
      const globalIdx = topic.questions.indexOf(q) + 1;
      let pHtml = "";
      if (q.passageId && passageMap[q.passageId] && !renderedPassages[q.passageId]) {
        renderedPassages[q.passageId] = true;
        const p = passageMap[q.passageId];
        pHtml = `<div class="passage-box"><div class="passage-label">${escapeHtml(p.label)}</div><div>${p.text}</div></div>`;
      }
      if (tab === "examples") {
        // Fully solved example walkthrough card
        const itemsHtml = q.items
          ? `<div class="q-items">${q.items.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}</div>`
          : "";
        const optsHtml = Object.keys(q.options).map((k) => {
          const isRight = k === q.correct;
          return `<div class="option-btn ${isRight ? "correct" : ""}" style="cursor:default;"><span class="option-letter">${k}</span><span>${escapeHtml(q.options[k])}${isRight ? " &nbsp;✓" : ""}</span></div>`;
        }).join("");
        return `
          ${pHtml}
          <div class="question-card" id="card-${q.id}">
            <div class="q-header">
              <span class="q-num">Solved Example ${globalIdx}</span>
              <span class="diff-badge ${diffClass(q.difficulty)}">${escapeHtml(q.difficulty)}</span>
            </div>
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            ${itemsHtml}
            <div class="options-grid">${optsHtml}</div>
            <div class="explanation-box open">
              <div class="exp-answer">Correct Answer: ${q.correct}) ${escapeHtml(q.options[q.correct])}</div>
              <div style="white-space:pre-line;"><strong>Step-by-Step Walkthrough:</strong> ${escapeHtml(q.solution)}</div>
              ${q.distractors && q.distractors.length ? `<ul class="exp-distractors">${q.distractors.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>` : ""}
              ${q.tip ? `<div class="exp-tip"><strong>⚡ Shortcut / Elimination Tip:</strong> ${escapeHtml(q.tip)}</div>` : ""}
            </div>
          </div>
        `;
      }
      return pHtml + buildQuestionCardHtml(q, globalIdx, false);
    }).join("");

    // Calibration insight comparing Self-Rated Understanding vs Actual Accuracy
    let calibrationHtml = "";
    if (selfPct && st.attempted > 0) {
      const gap = st.accuracy - selfPct;
      let msg = "";
      if (gap >= 10) msg = `🎉 <strong>Even better than you thought!</strong> You rated yourself <strong>${selfPct}%</strong>, and you scored <strong>${st.accuracy}%</strong> (+${gap}%).`;
      else if (gap <= -20) msg = `💡 <strong>Quick Check:</strong> You rated yourself <strong>${selfPct}%</strong>, and your score so far is <strong>${st.accuracy}%</strong> (${gap}%). Peek at the <em>Solved Examples</em> tab and retry any missed questions!`;
      else msg = `🎯 <strong>Spot on!</strong> Your self-rating (<strong>${selfPct}%</strong>) matches your actual accuracy (<strong>${st.accuracy}%</strong>).`;
      calibrationHtml = `<div class="calibration-banner">${msg}</div>`;
    } else if (selfPct) {
      calibrationHtml = `<div class="calibration-banner">You rated this topic <strong>${selfPct}%</strong>. Try the <strong>Solve Practice Questions</strong> tab to see your real score!</div>`;
    }

    mainEl.innerHTML = `
      <article class="article-card">
        <div class="breadcrumb">
          <a id="pHome">Home</a> / <a id="pBackNotes">Domain ${topic.id}: ${escapeHtml(topic.shortTitle)}</a> / <span>Solved Examples &amp; Practice</span>
        </div>

        <header class="article-header">
          <h1 class="article-title">Domain ${topic.id} — Solved Examples &amp; Practice</h1>
          <div class="article-meta">
            <span class="meta-chip">📘 ${escapeHtml(topic.title)}</span>
            ${selfPct ? `<span class="meta-chip">🧠 Self-Rated: ${selfPct}%</span>` : ""}
            <button class="btn btn-outline no-print" id="backToNotesBtn" style="padding:4px 11px; font-size:12px;">← Back to Topic Notes</button>
          </div>
        </header>

        <!-- Per-Topic Live Analysis & Accuracy Board -->
        <section class="analytics-board">
          <div class="analytics-board-head">
            <span class="analytics-board-title">📊 Domain ${topic.id} Live Analysis &amp; Accuracy Board</span>
            <span class="status-pill ${st.statusCls}">${st.statusLabel}</span>
          </div>
          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-val">${selfPct ? selfPct + "%" : "—"}</div>
              <div class="kpi-label">Self-Rated</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-val ${st.attempted ? (st.accuracy >= 80 ? "green" : st.accuracy >= 60 ? "gold" : "red") : ""}">${st.attempted ? st.accuracy + "%" : "—"}</div>
              <div class="kpi-label">Actual Accuracy</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-val">${st.attempted}/${st.total}</div>
              <div class="kpi-label">Attempted</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-val green">${st.correct}</div>
              <div class="kpi-label">Correct</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-val red">${st.wrong}</div>
              <div class="kpi-label">Incorrect</div>
            </div>
          </div>
          <div class="acc-bar-wrap" style="margin-bottom:8px;">
            <div class="acc-bar-track"><div class="acc-bar-fill" style="width:${st.attempted ? st.accuracy : 0}%; background:${st.barColor};"></div></div>
            <span style="font-size:12px; font-weight:700;">${st.attempted ? st.accuracy + "% Mastery" : "0% Attempted"}</span>
          </div>
          <div class="diff-strip">
            <span class="diff-chip">Easy: ${st.byDiff.Easy.correct}/${st.byDiff.Easy.total}</span>
            <span class="diff-chip">Medium: ${st.byDiff.Medium.correct}/${st.byDiff.Medium.total}</span>
            <span class="diff-chip">Campus Placement: ${st.byDiff["Campus Placement"].correct}/${st.byDiff["Campus Placement"].total}</span>
          </div>
          ${calibrationHtml}
        </section>

        <!-- Mode Switcher: Solved Examples vs Solve Practice -->
        <div class="mode-tabs no-print">
          <button class="mode-tab ${tab === "examples" ? "active" : ""}" data-ptab="examples">📖 Solved Examples (${topic.questions.length})</button>
          <button class="mode-tab ${tab === "solve" ? "active" : ""}" data-ptab="solve">✍ Solve Practice Questions (${topic.questions.length})</button>
        </div>

        <div class="q-controls no-print">
          <div class="filter-group">
            ${(tab === "solve" ? ["All", "Easy", "Medium", "Campus Placement", "Wrong"] : ["All", "Easy", "Medium", "Campus Placement"]).map((lvl) => `
              <button class="filter-btn ${state.diffFilter === lvl ? "active" : ""}" data-diff="${lvl}">${lvl === "Wrong" ? `Wrong Only (${st.wrong})` : lvl}</button>
            `).join("")}
          </div>
          ${tab === "solve" ? `
            <div style="display:flex; gap:8px;">
              <button class="btn btn-outline" id="revealAllBtn" style="padding:5px 11px; font-size:12px;">Reveal All</button>
              <button class="btn btn-outline" id="resetTopicBtn" style="padding:5px 11px; font-size:12px;">Reset Answers</button>
            </div>
          ` : ""}
        </div>

        <div id="questionsContainer">
          ${listHtml || `
            <div class="empty-state-card">
              <div class="empty-state-emoji">${state.diffFilter === "Wrong" ? "🎉" : "🔎"}</div>
              <div class="empty-state-title">${state.diffFilter === "Wrong" ? "No wrong answers here!" : "No questions match this filter"}</div>
              <p class="empty-state-sub">${state.diffFilter === "Wrong"
                ? (st.attempted > 0 ? "You got every attempted question right so far. Keep it up!" : "Try answering a few questions first — any missed ones will show up here.")
                : "Switch back to All to see every question in this topic."}</p>
              <button class="btn btn-outline" id="emptyResetFilterBtn">Show All Questions</button>
            </div>
          `}
        </div>

        <div class="topic-footer-nav no-print">
          <button class="btn btn-outline" id="footerAnalysisBtn">📊 View Global Analysis Board</button>
          ${nextTopic ? `<button class="btn btn-primary" id="nextDomainBtn">Next Topic: Domain ${nextTopic.id}: ${escapeHtml(nextTopic.shortTitle)} →</button>` : `<button class="btn btn-primary" id="finishMockBtn">Take Full Mock Exam →</button>`}
        </div>
      </article>
    `;

    document.getElementById("pHome").addEventListener("click", () => navigateTo("overview"));
    document.getElementById("pBackNotes").addEventListener("click", () => navigateToDomain(topic.id));
    document.getElementById("backToNotesBtn").addEventListener("click", () => navigateToDomain(topic.id));
    document.getElementById("footerAnalysisBtn").addEventListener("click", () => navigateTo("analytics"));
    const nextBtn = document.getElementById("nextDomainBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => navigateToDomain(nextTopic.id));
    const finishBtn = document.getElementById("finishMockBtn");
    if (finishBtn) finishBtn.addEventListener("click", () => navigateTo("mock"));

    mainEl.querySelectorAll("[data-ptab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceTab = btn.getAttribute("data-ptab");
        if (state.practiceTab === "examples" && state.diffFilter === "Wrong") state.diffFilter = "All";
        saveState();
        renderPracticePage(topic.id);
      });
    });

    mainEl.querySelectorAll("[data-diff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.diffFilter = btn.getAttribute("data-diff");
        saveState();
        renderPracticePage(topic.id);
      });
    });

    const emptyResetBtn = document.getElementById("emptyResetFilterBtn");
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", () => {
        state.diffFilter = "All";
        saveState();
        renderPracticePage(topic.id);
      });
    }

    if (tab === "solve") {
      document.getElementById("revealAllBtn").addEventListener("click", () => {
        mainEl.querySelectorAll(".explanation-box").forEach((box) => box.classList.add("open"));
      });
      document.getElementById("resetTopicBtn").addEventListener("click", () => {
        topic.questions.forEach((q) => delete state.answered[q.id]);
        saveState();
        showToast("Answers cleared — ready for a fresh try!");
        renderPracticePage(topic.id);
      });
      bindQuestionCardEvents(topic.questions, false);
    }
  }

  function buildQuestionCardHtml(q, displayNum, isMockMode) {
    const picked = isMockMode ? mock.answers[q.id] : state.answered[q.id];
    const showFeedback = isMockMode ? mock.submitted : Boolean(picked);
    const letters = Object.keys(q.options);

    const optionsHtml = letters.map((letter) => {
      let cls = "option-btn";
      if (isMockMode && !mock.submitted && picked === letter) cls += " selected";
      if (showFeedback) {
        if (letter === q.correct) cls += " correct";
        else if (picked === letter) cls += " incorrect";
      }
      return `
        <button class="${cls}" data-qid="${q.id}" data-opt="${letter}">
          <span class="option-letter">${letter}</span>
          <span>${escapeHtml(q.options[letter])}</span>
        </button>
      `;
    }).join("");

    const itemsHtml = q.items
      ? `<div class="q-items">${q.items.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}</div>`
      : "";

    const expOpen = showFeedback ? "open" : "";

    return `
      <div class="question-card" id="card-${q.id}">
        <div class="q-header">
          <span class="q-num">Question ${displayNum}${isMockMode && q.domainShort ? ` • ${escapeHtml(q.domainShort)}` : ""}</span>
          <span class="diff-badge ${diffClass(q.difficulty)}">${escapeHtml(q.difficulty)}</span>
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        ${itemsHtml}
        <div class="options-grid">${optionsHtml}</div>
        ${!isMockMode ? `
          <div class="q-actions no-print">
            <button class="btn btn-outline" data-toggle-exp="${q.id}" style="padding:5px 11px; font-size:12.5px;">
              ${expOpen ? "Hide Explanation" : "Show Answer & Explanation"}
            </button>
            ${picked ? `<span style="font-size:12.5px; font-weight:700; color:${picked === q.correct ? "var(--easy-text)" : "var(--danger-text)"};">${picked === q.correct ? "✓ Correct!" : `✗ Incorrect (Answer: ${q.correct})`}</span>` : ""}
          </div>
        ` : ""}
        <div class="explanation-box ${expOpen}" id="exp-${q.id}">
          <div class="exp-answer">Correct Option: ${q.correct}) ${escapeHtml(q.options[q.correct])}</div>
          <div style="white-space:pre-line;"><strong>Step-by-Step Solution:</strong> ${escapeHtml(q.solution)}</div>
          ${q.distractors && q.distractors.length ? `
            <ul class="exp-distractors">
              ${q.distractors.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
          ` : ""}
          ${q.tip ? `<div class="exp-tip"><strong>⚡ Shortcut / Elimination Tip:</strong> ${escapeHtml(q.tip)}</div>` : ""}
        </div>
      </div>
    `;
  }

  function bindQuestionCardEvents(questions, isMockMode) {
    mainEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-qid");
        const opt = btn.getAttribute("data-opt");
        if (isMockMode) {
          if (mock.submitted) return;
          mock.answers[qId] = opt;
          const card = document.getElementById(`card-${qId}`);
          if (card) {
            card.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");
          }
          const answeredEl = document.getElementById("mockAnsweredCount");
          if (answeredEl) answeredEl.textContent = `${Object.keys(mock.answers).length}/${mock.questions.length} answered`;
        } else {
          state.answered[qId] = opt;
          saveState();
          renderPracticePage(state.currentDomainId);
        }
      });
    });

    if (!isMockMode) {
      mainEl.querySelectorAll("[data-toggle-exp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qId = btn.getAttribute("data-toggle-exp");
          const exp = document.getElementById(`exp-${qId}`);
          if (exp) {
            exp.classList.toggle("open");
            btn.textContent = exp.classList.contains("open") ? "Hide Explanation" : "Show Answer & Explanation";
          }
        });
      });
    }
  }

  // ==========================================================================
  // 2B. Global Analysis & Accuracy Board (All 9 Domains)
  // ==========================================================================
  function renderAnalyticsBoard() {
    const domainStats = ALL_TOPICS.map((t) => ({ topic: t, st: computeTopicStats(t) }));
    const totalQs = ALL_QUESTIONS.length;
    const totalAttempted = domainStats.reduce((s, d) => s + d.st.attempted, 0);
    const totalCorrect = domainStats.reduce((s, d) => s + d.st.correct, 0);
    const totalWrong = domainStats.reduce((s, d) => s + d.st.wrong, 0);
    const overallAcc = totalAttempted ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
    const masteredCount = domainStats.filter((d) => d.st.statusLabel === "Mastered").length;

    const diffTotals = {
      Easy: { attempted: 0, correct: 0, total: 0 },
      Medium: { attempted: 0, correct: 0, total: 0 },
      "Campus Placement": { attempted: 0, correct: 0, total: 0 }
    };
    domainStats.forEach(({ st }) => {
      Object.keys(diffTotals).forEach((k) => {
        diffTotals[k].total += st.byDiff[k].total;
        diffTotals[k].attempted += st.byDiff[k].attempted;
        diffTotals[k].correct += st.byDiff[k].correct;
      });
    });

    const started = domainStats.filter((d) => d.st.attempted > 0);
    const strongest = started.length ? [...started].sort((a, b) => b.st.accuracy - a.st.accuracy)[0] : null;
    const weakest = started.length ? [...started].sort((a, b) => a.st.accuracy - b.st.accuracy)[0] : null;
    const unstarted = domainStats.find((d) => d.st.attempted === 0);

    mainEl.innerHTML = `
      <div class="article-card">
        <div class="breadcrumb"><a id="anHome">Home</a> / <span>Analysis &amp; Accuracy Board</span></div>
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
          <div>
            <h1 class="article-title" style="margin-bottom:4px;">Verbal Ability Analysis &amp; Accuracy Board</h1>
            <p style="color:var(--text-muted); margin:0; font-size:14px;">Live performance tracking across all 9 domains and difficulty tiers.</p>
          </div>
          <div style="display:flex; gap:8px;" class="no-print">
            <button class="btn btn-outline" onclick="window.print()">Print Report</button>
            <button class="btn btn-outline" id="resetAllStatsBtn">Reset All Progress</button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-val ${totalAttempted ? (overallAcc >= 80 ? "green" : overallAcc >= 60 ? "gold" : "red") : ""}">${totalAttempted ? overallAcc + "%" : "—"}</div>
            <div class="kpi-label">Overall Accuracy</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val">${totalAttempted}/${totalQs}</div>
            <div class="kpi-label">Questions Attempted</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val green">${totalCorrect}</div>
            <div class="kpi-label">Total Correct</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val red">${totalWrong}</div>
            <div class="kpi-label">Total Wrong</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val">${masteredCount}/${ALL_TOPICS.length}</div>
            <div class="kpi-label">Domains Mastered</div>
          </div>
        </div>

        <div class="insight-grid">
          <div class="insight-card">
            <div class="kpi-label" style="text-align:left;">Strongest Topic</div>
            <div style="font-weight:700; font-size:15px; margin-top:4px;">
              ${strongest ? `D${strongest.topic.id}: ${escapeHtml(strongest.topic.shortTitle)} (${strongest.st.accuracy}%)` : "Answer a question to see your top topic"}
            </div>
          </div>
          <div class="insight-card weak">
            <div class="kpi-label" style="text-align:left;">Needs Extra Practice</div>
            <div style="font-weight:700; font-size:15px; margin-top:4px;">
              ${weakest ? `D${weakest.topic.id}: ${escapeHtml(weakest.topic.shortTitle)} (${weakest.st.accuracy}%)` : "No weak spots yet — keep going!"}
            </div>
          </div>
          <div class="insight-card neutral">
            <div class="kpi-label" style="text-align:left;">Suggested Next Step</div>
            <div style="font-weight:700; font-size:15px; margin-top:4px;">
              ${unstarted ? `Try D${unstarted.topic.id}: ${escapeHtml(unstarted.topic.shortTitle)}` : "Take the 54-Q Full Mock Exam"}
            </div>
          </div>
        </div>

        <h2 class="section-heading">Accuracy by Difficulty Tier</h2>
        <div class="analytics-board" style="margin-top:8px;">
          ${Object.keys(diffTotals).map((lvl) => {
            const d = diffTotals[lvl];
            const pct = d.attempted ? Math.round((d.correct / d.attempted) * 100) : 0;
            const color = !d.attempted ? "#9aa5b1" : pct >= 80 ? "var(--gfg-green)" : pct >= 60 ? "#c68e22" : "#c53030";
            return `
              <div class="domain-score-row" style="margin-bottom:10px;">
                <span><strong>${lvl}</strong> (${d.attempted}/${d.total} attempted)</span>
                <div class="acc-bar-track"><div class="acc-bar-fill" style="width:${pct}%; background:${color};"></div></div>
                <span style="text-align:right; font-weight:700;">${d.attempted ? pct + "%" : "—"}</span>
              </div>
            `;
          }).join("")}
        </div>

        <h2 class="section-heading">Domain-by-Domain Analysis Table</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Domain</th>
                <th>Self-Rated</th>
                <th>Attempted</th>
                <th>Correct / Wrong</th>
                <th>Actual Accuracy</th>
                <th>Status</th>
                <th class="no-print">Action</th>
              </tr>
            </thead>
            <tbody>
              ${domainStats.map(({ topic, st }) => {
                const self = state.understanding[topic.id];
                return `
                <tr>
                  <td><strong>D${topic.id}:</strong> ${escapeHtml(topic.shortTitle)}</td>
                  <td style="font-weight:700; color:var(--text-muted);">${self ? self + "%" : "—"}</td>
                  <td>${st.attempted}/${st.total}</td>
                  <td><span style="color:var(--easy-text); font-weight:700;">${st.correct}</span> / <span style="color:var(--danger-text); font-weight:700;">${st.wrong}</span></td>
                  <td>
                    <div class="acc-bar-wrap">
                      <div class="acc-bar-track"><div class="acc-bar-fill" style="width:${st.attempted ? st.accuracy : 0}%; background:${st.barColor};"></div></div>
                      <span style="font-weight:700; min-width:34px; text-align:right;">${st.attempted ? st.accuracy + "%" : "—"}</span>
                    </div>
                  </td>
                  <td><span class="status-pill ${st.statusCls}">${st.statusLabel}</span></td>
                  <td class="no-print">
                    <button class="btn btn-outline" data-an-open="${topic.id}" style="padding:3px 9px; font-size:12px;">
                      ${st.wrong > 0 ? "Fix Missed Qs" : st.attempted ? "Review" : "Start Practice"}
                    </button>
                  </td>
                </tr>
              `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("anHome").addEventListener("click", () => navigateTo("overview"));
    document.getElementById("resetAllStatsBtn").addEventListener("click", () => {
      if (confirm("Reset all answered questions and completed topic checkmarks?")) {
        state.answered = {};
        state.completedDomains = [];
        saveState();
        renderSidebar();
        showToast("All progress reset — fresh start!");
        renderAnalyticsBoard();
      }
    });
    mainEl.querySelectorAll("[data-an-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dId = Number(btn.getAttribute("data-an-open"));
        const topic = ALL_TOPICS.find((t) => t.id === dId);
        const st = computeTopicStats(topic);
        state.diffFilter = st.wrong > 0 ? "Wrong" : "All";
        navigateToPractice(dId, st.wrong > 0 ? "solve" : "examples");
      });
    });
  }

  // ==========================================================================
  // 3. Flashcards Review Mode
  // ==========================================================================
  function renderFlashcards() {
    const deck = ALL_FLASHCARDS.filter(
      (c) => state.fcDomainFilter === "All" || String(c.domainId) === String(state.fcDomainFilter)
    );
    if (state.fcIndex >= deck.length) state.fcIndex = 0;
    const card = deck[state.fcIndex];

    mainEl.innerHTML = `
      <div class="article-card">
        <div class="breadcrumb"><a id="fcHome">Home</a> / <span>Quick-Review Flashcards</span></div>
        <h1 class="article-title">Quick-Review Flashcards</h1>
        <p style="color:var(--text-muted); margin-top:-4px;">Click any card to flip between the rule prompt and exam-ready answer.</p>

        <div class="filter-group" style="margin-bottom:14px;">
          <button class="filter-btn ${state.fcDomainFilter === "All" ? "active" : ""}" data-fc-filter="All">All (${ALL_FLASHCARDS.length})</button>
          ${ALL_TOPICS.map((t) => `
            <button class="filter-btn ${String(state.fcDomainFilter) === String(t.id) ? "active" : ""}" data-fc-filter="${t.id}">D${t.id}: ${escapeHtml(t.shortTitle)}</button>
          `).join("")}
        </div>

        <div class="flashcard-stage">
          ${card ? `
            <div class="flashcard" id="flashcardEl">
              <div class="fc-tag">Domain ${card.domainId} • ${escapeHtml(card.domainShort)} • ${state.fcFlipped ? "ANSWER" : "PROMPT"}</div>
              <div class="${state.fcFlipped ? "fc-back" : "fc-front"}" style="white-space:pre-line;">
                ${escapeHtml(state.fcFlipped ? card.back : card.front)}
              </div>
              <div class="fc-hint">${state.fcFlipped ? "Tap card to flip back" : "Tap card to reveal answer"}</div>
            </div>
            <div class="fc-controls">
              <button class="btn btn-outline" id="fcPrevBtn">← Previous</button>
              <span style="font-weight:700; color:var(--text-muted); font-size:14px;">${state.fcIndex + 1} / ${deck.length}</span>
              <button class="btn btn-primary" id="fcNextBtn">Next →</button>
            </div>
          ` : `
            <div class="empty-state-card">
              <div class="empty-state-emoji">🗂️</div>
              <div class="empty-state-title">No flashcards in this view</div>
              <p class="empty-state-sub">Pick another topic above or switch back to All Flashcards.</p>
            </div>
          `}
        </div>
      </div>
    `;

    document.getElementById("fcHome").addEventListener("click", () => navigateTo("overview"));
    mainEl.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fcDomainFilter = btn.getAttribute("data-fc-filter");
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderFlashcards();
      });
    });

    const fcEl = document.getElementById("flashcardEl");
    if (fcEl) {
      fcEl.addEventListener("click", () => {
        state.fcFlipped = !state.fcFlipped;
        renderFlashcards();
      });
    }
    const prevBtn = document.getElementById("fcPrevBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.fcIndex = (state.fcIndex - 1 + deck.length) % deck.length;
        state.fcFlipped = false;
        renderFlashcards();
      });
    }
    const nextBtn = document.getElementById("fcNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.fcIndex = (state.fcIndex + 1) % deck.length;
        state.fcFlipped = false;
        renderFlashcards();
      });
    }
  }

  // ==========================================================================
  // 4. Timed Mock Exam Simulator
  // ==========================================================================
  function startMockExam(count) {
    stopMockTimer();
    const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
    const chosen = count === "all" ? [...ALL_QUESTIONS] : shuffled.slice(0, Number(count));
    mock = {
      active: true,
      submitted: false,
      questions: chosen,
      answers: {},
      secondsLeft: chosen.length * 60, // 1 min per question
      timerId: null
    };
    mock.timerId = setInterval(() => {
      if (mock.submitted) return stopMockTimer();
      mock.secondsLeft--;
      const timerEl = document.getElementById("mockTimer");
      if (timerEl) timerEl.textContent = formatTime(Math.max(0, mock.secondsLeft));
      if (mock.secondsLeft <= 0) {
        stopMockTimer();
        submitMockExam();
      }
    }, 1000);
    renderMockExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitMockExam() {
    stopMockTimer();
    mock.submitted = true;
    renderMockExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMockExam() {
    if (!mock.active) {
      mainEl.innerHTML = `
        <div class="article-card">
          <div class="breadcrumb"><a id="mockHome">Home</a> / <span>Mock Exam Simulator</span></div>
          <h1 class="article-title">Verbal Ability Mock Exam</h1>
          <p style="color:var(--text-muted);">
            Test yourself under exam timing (1 minute per question). After submission you will receive an
            overall pass/fail score report (70% benchmark), per-domain breakdown, and full distractor explanations.
          </p>
          <div class="domain-grid" style="margin-top:20px;">
            <div class="domain-card" id="mock18">
              <div class="domain-card-top"><span class="domain-tag">Quick Sprint</span><span class="domain-weight">18 mins</span></div>
              <h3>18-Question Mini Mock</h3>
              <p>Randomly sampled across all 9 domains for a fast diagnostic check.</p>
              <div class="domain-card-footer"><span>Start Now →</span></div>
            </div>
            <div class="domain-card" id="mock30">
              <div class="domain-card-top"><span class="domain-tag">Standard Test</span><span class="domain-weight">30 mins</span></div>
              <h3>30-Question Campus Mock</h3>
              <p>Balanced timed test simulating a campus placement verbal section.</p>
              <div class="domain-card-footer"><span>Start Now →</span></div>
            </div>
            <div class="domain-card" id="mockAll">
              <div class="domain-card-top"><span class="domain-tag">Full Exam</span><span class="domain-weight">54 mins</span></div>
              <h3>Complete 54-Question Exam</h3>
              <p>Every single question across Domains 1–9 in full exam order.</p>
              <div class="domain-card-footer"><span>Start Now →</span></div>
            </div>
          </div>
        </div>
      `;
      document.getElementById("mockHome").addEventListener("click", () => navigateTo("overview"));
      document.getElementById("mock18").addEventListener("click", () => startMockExam(18));
      document.getElementById("mock30").addEventListener("click", () => startMockExam(30));
      document.getElementById("mockAll").addEventListener("click", () => startMockExam("all"));
      return;
    }

    let summaryHtml = "";
    if (mock.submitted) {
      let correct = 0;
      const byDomain = {};
      mock.questions.forEach((q) => {
        if (!byDomain[q.domainId]) byDomain[q.domainId] = { title: q.domainShort, right: 0, total: 0 };
        byDomain[q.domainId].total++;
        if (mock.answers[q.id] === q.correct) {
          correct++;
          byDomain[q.domainId].right++;
        }
      });
      const pct = Math.round((correct / mock.questions.length) * 100);
      const passed = pct >= 70;
      summaryHtml = `
        <div class="score-summary">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px; margin-bottom:16px;">
            <div>
              <div class="domain-tag" style="margin-bottom:6px; background:${passed ? "var(--easy-bg)" : "var(--danger-bg)"}; color:${passed ? "var(--easy-text)" : "var(--danger-text)"};">
                ${passed ? "GREAT JOB! PASS (≥ 70%)" : "ALMOST THERE — REVIEW MISSED Qs (< 70%)"}
              </div>
              <div class="score-big">${pct}%</div>
              <div style="color:var(--text-muted); font-size:14px;">${correct} out of ${mock.questions.length} correct</div>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-outline" id="newMockBtn">New Mock Exam</button>
              <button class="btn btn-primary" onclick="window.print()">Print Report</button>
            </div>
          </div>
          <h4 style="margin:0 0 10px;">Domain Mastery Breakdown</h4>
          ${Object.keys(byDomain).sort((a, b) => a - b).map((id) => {
            const d = byDomain[id];
            const dp = Math.round((d.right / d.total) * 100);
            return `
              <div class="domain-score-row">
                <span><strong>D${id}:</strong> ${escapeHtml(d.title)}</span>
                <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${dp}%; background:${dp >= 70 ? "var(--gfg-green)" : "#c53030"};"></div></div>
                <span style="text-align:right; font-weight:700;">${d.right}/${d.total}</span>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    mainEl.innerHTML = `
      <div class="exam-banner no-print">
        <div>
          <strong>${mock.submitted ? "Exam Review Mode" : "Live Mock Exam"}</strong>
          <div style="font-size:12.5px; color:var(--text-muted);" id="mockAnsweredCount">${Object.keys(mock.answers).length}/${mock.questions.length} answered</div>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          ${!mock.submitted ? `<span class="exam-timer" id="mockTimer">${formatTime(mock.secondsLeft)}</span>` : ""}
          ${!mock.submitted ? `<button class="btn btn-primary" id="submitMockBtn">Submit Exam</button>` : `<button class="btn btn-outline" id="exitMockBtn">Exit Review</button>`}
        </div>
      </div>

      ${summaryHtml}

      <div>
        ${mock.questions.map((q, idx) => {
          const pHtml = q.passage ? `
            <div class="passage-box">
              <div class="passage-label">${escapeHtml(q.passage.label)}</div>
              <div>${q.passage.text}</div>
            </div>
          ` : "";
          return pHtml + buildQuestionCardHtml(q, idx + 1, true);
        }).join("")}
      </div>
    `;

    bindQuestionCardEvents(mock.questions, true);

    const submitBtn = document.getElementById("submitMockBtn");
    if (submitBtn) submitBtn.addEventListener("click", submitMockExam);
    const exitBtn = document.getElementById("exitMockBtn");
    if (exitBtn) exitBtn.addEventListener("click", () => { mock.active = false; renderMockExam(); });
    const newBtn = document.getElementById("newMockBtn");
    if (newBtn) newBtn.addEventListener("click", () => { mock.active = false; renderMockExam(); });
  }

  // ==========================================================================
  // 5. Instant Search across all Domains & Questions
  // ==========================================================================
  function handleSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (q.length < 2) {
      searchResults.classList.remove("open");
      return;
    }

    const hits = [];
    ALL_TOPICS.forEach((t) => {
      const hay = (t.title + " " + t.summary + " " + t.sections.map((s) => s.heading + " " + s.html.replace(/<[^>]+>/g, " ")).join(" ") + " " + t.traps.join(" ") + " " + t.shortcuts.join(" ")).toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          domainId: t.id,
          title: `Domain ${t.id}: ${t.title}`,
          snippet: t.summary,
          target: null
        });
      }
      t.questions.forEach((qu, i) => {
        if ((qu.prompt + " " + qu.solution).toLowerCase().includes(q)) {
          hits.push({
            domainId: t.id,
            title: `D${t.id} Q${i + 1} (${qu.difficulty})`,
            snippet: qu.prompt.slice(0, 100) + (qu.prompt.length > 100 ? "..." : ""),
            target: `card-${qu.id}`
          });
        }
      });
    });

    if (!hits.length) {
      searchResults.innerHTML = `<div class="search-result-item"><div class="search-result-snippet">No matches for "${escapeHtml(q)}" — try a simpler word like "tense" or "article".</div></div>`;
    } else {
      searchResults.innerHTML = hits.slice(0, 10).map((h) => `
        <div class="search-result-item" data-s-domain="${h.domainId}" data-s-target="${h.target || ""}">
          <div class="search-result-title">${escapeHtml(h.title)}</div>
          <div class="search-result-snippet">${escapeHtml(h.snippet)}</div>
        </div>
      `).join("");
      searchResults.querySelectorAll(".search-result-item").forEach((el) => {
        el.addEventListener("click", () => {
          const dId = Number(el.getAttribute("data-s-domain"));
          const tgt = el.getAttribute("data-s-target") || null;
          searchResults.classList.remove("open");
          searchInput.value = "";
          if (tgt && tgt.startsWith("card-")) {
            state.diffFilter = "All";
            navigateToPractice(dId, "examples");
            setTimeout(() => {
              const node = document.getElementById(tgt);
              if (node) node.scrollIntoView({ behavior: "smooth" });
            }, 60);
          } else {
            navigateToDomain(dId, tgt);
          }
        });
      });
    }
    searchResults.classList.add("open");
  }

  // Global Listeners
  document.getElementById("brandHome").addEventListener("click", () => navigateTo("overview"));
  document.querySelectorAll("[data-nav-view]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav-view")));
  });
  document.querySelectorAll(".sidebar-quick").forEach((el) => {
    el.addEventListener("click", () => navigateTo(el.getAttribute("data-view")));
  });
  themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });
  menuBtn.addEventListener("click", () => sidebarEl.classList.toggle("open"));
  searchInput.addEventListener("input", handleSearch);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".topbar-center")) searchResults.classList.remove("open");
  });

  // Boot
  applyTheme();
  updateNavPills();
  renderSidebar();
  if (state.currentView === "domain") renderDomain(state.currentDomainId);
  else if (state.currentView === "practice") renderPracticePage(state.currentDomainId);
  else if (state.currentView === "analytics") renderAnalyticsBoard();
  else if (state.currentView === "flashcards") renderFlashcards();
  else if (state.currentView === "mock") renderMockExam();
  else renderOverview();
})();
