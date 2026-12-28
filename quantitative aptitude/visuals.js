/* ==========================================================================
   Simple Visual Concept Diagrams (SVG) for Every Topic (D1–D14)
   ========================================================================== */
window.TOPIC_VISUALS = {
  1: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: Unit-Digit Cyclicity, Composite Divisibility & HCF × LCM",
    svg: `
    <svg viewBox="0 0 760 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number System Visual">
      <rect width="760" height="132" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">UNIT DIGIT CYCLICITY &amp; COMPOSITE DIVISIBILITY</text>
      <rect x="24" y="42" width="168" height="72" rx="8" fill="#14284b"/>
      <text x="108" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Cycle 1 (Same)</text>
      <text x="108" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="800" fill="#9be0ab">0, 1, 5, 6</text>
      <text x="108" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#cfe0f5">Never changes</text>
      <rect x="206" y="42" width="168" height="72" rx="8" fill="#2f8d46"/>
      <text x="290" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Cycle 2 (Odd/Even)</text>
      <text x="290" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="800" fill="#fff">4 → 4, 6 | 9 → 9, 1</text>
      <text x="290" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Check parity of n</text>
      <rect x="388" y="42" width="168" height="72" rx="8" fill="#1d6f33"/>
      <text x="472" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Cycle 4 (n mod 4)</text>
      <text x="472" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="800" fill="#fff">2, 3, 7, 8</text>
      <text x="472" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">r = 0 ⇒ power 4!</text>
      <rect x="570" y="42" width="166" height="72" rx="8" fill="#fff4e0" stroke="#efd59a"/>
      <text x="653" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Coprime Splits</text>
      <text x="653" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">72 = 8×9 | 88 = 8×11</text>
      <text x="653" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#9c5b00">Solve 8 first!</text>
    </svg>`
  },
  2: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: Base-Shift Rule, Successive Change & Key Fractions",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Percentages Visual">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">BASE-SHIFT &amp; SUCCESSIVE PERCENTAGE CHANGE</text>
      <rect x="24" y="42" width="228" height="68" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Base Shift (A vs. B)</text>
      <text x="138" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1d6f33">+x% ⇒ −x/(100+x) × 100%</text>
      <text x="138" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">e.g., +25% up ⇒ −20% down</text>
      <rect x="266" y="42" width="228" height="68" rx="8" fill="#ffffff" stroke="#14284b" stroke-width="1.5"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Successive (+a%, +b%)</text>
      <text x="380" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="800" fill="#14284b">a + b + (a × b)/100</text>
      <text x="380" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Chain fractions for "remaining"</text>
      <rect x="508" y="42" width="228" height="68" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">Exam Marks Gap</text>
      <text x="622" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#1b6b33">(p2−p1)% of M = fail + surplus</text>
      <text x="622" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Always ADD fail gap!</text>
    </svg>`
  },
  3: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: Inverted-N Ratio, Alligation Cross & Repeated Replacement",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ratio and Alligation Visual">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">RATIO COMBINATION, ALLIGATION &amp; REPLACEMENT</text>
      <rect x="24" y="42" width="228" height="68" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Inverted-N (a:b &amp; b':c)</text>
      <text x="138" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">(a·b') : (b·b') : (b·c)</text>
      <text x="138" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Equalize common term B</text>
      <rect x="266" y="42" width="228" height="68" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">Alligation Rule (C &lt; M &lt; D)</text>
      <text x="380" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#1b6b33">Qty C : Qty D = (D−M) : (M−C)</text>
      <text x="380" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Use CP only (never raw SP!)</text>
      <rect x="508" y="42" width="228" height="68" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Repeated Replacement</text>
      <text x="622" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="800" fill="#9c5b00">Pure = V × (1 − x/V)ⁿ</text>
      <text x="622" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Milk:Water = num : (den−num)</text>
    </svg>`
  },
  4: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: Inclusion, Replacement & Weighted Average Shortcuts",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Averages Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">AVERAGES — DEVIATION SHORTCUTS (NO BIG MULTIPLIES)</text>
      <rect x="24" y="42" width="228" height="64" rx="8" fill="#14284b"/>
      <text x="138" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Inclusion (Joins Group)</text>
      <text x="138" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#9be0ab">New = A + (n + 1) × d</text>
      <rect x="266" y="42" width="228" height="64" rx="8" fill="#2f8d46"/>
      <text x="380" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Replacement (Same n)</text>
      <text x="380" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#e6f5ea">New = Replaced + (n × d)</text>
      <rect x="508" y="42" width="228" height="64" rx="8" fill="#c8922a"/>
      <text x="622" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Batting (k-th Inning)</text>
      <text x="622" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#fff8e6">New Avg = Score − (k−1)×d</text>
    </svg>`
  },
  5: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: CP → MP → SP Flow, Markup-Discount & False Weight",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Profit Loss Discount Visual">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">PROFIT, LOSS, DISCOUNT &amp; DISHONEST DEALER</text>
      <rect x="24" y="42" width="166" height="68" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="107" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Base Anchor</text>
      <text x="107" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#14284b">Profit/Loss % on CP</text>
      <text x="107" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Discount % on MP</text>
      <rect x="204" y="42" width="174" height="68" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="291" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">Markup + Discount</text>
      <text x="291" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#1b6b33">Net = m − d − md/100</text>
      <text x="291" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">CP/MP = (100−d)/(100+p)</text>
      <rect x="392" y="42" width="166" height="68" rx="8" fill="#fdeaea" stroke="#c53030"/>
      <text x="475" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#a51c1c">Equal SP (±x%)</text>
      <text x="475" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#a51c1c">Always Loss x²/100%</text>
      <text x="475" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">On Total CP!</text>
      <rect x="572" y="42" width="164" height="68" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="654" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">False Weight</text>
      <text x="654" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" font-weight="700" fill="#9c5b00">SP/CP = Factor × Cl/Act</text>
      <text x="654" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Denom = ACTUAL wt</text>
    </svg>`
  },
  6: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: SI vs. CI, 2-Yr/3-Yr Differences & Half-Yearly Adjustment",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SI and CI Visual">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">SIMPLE &amp; COMPOUND INTEREST DIFFERENCE SHORTCUTS</text>
      <rect x="24" y="42" width="228" height="68" rx="8" fill="#14284b"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">2-Year CI − SI</text>
      <text x="138" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="800" fill="#9be0ab">P × (R / 100)²</text>
      <text x="138" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#cfe0f5">10%: 21% | 5%: 10.25%</text>
      <rect x="266" y="42" width="228" height="68" rx="8" fill="#2f8d46"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">3-Year CI − SI</text>
      <text x="380" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="800" fill="#fff">P × (R/100)² × (3 + R/100)</text>
      <text x="380" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">10%: 33.1% (diff = 3.1%)</text>
      <rect x="508" y="42" width="228" height="68" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Non-Annual (k/yr)</text>
      <text x="622" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#9c5b00">r = R/k · n = T × k</text>
      <text x="622" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">CI = A − P (not A!)</text>
    </svg>`
  },
  7: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: LCM Work Method, Ghost Work & MDH Chain Rule",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Time and Work Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">TIME, WORK &amp; PIPES — LCM + MDH + GHOST WORK</text>
      <rect x="24" y="42" width="228" height="64" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="138" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">2 Workers / Pipes</text>
      <text x="138" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#1b6b33">Both: ab/(a+b) · Leak: ab/(b−a)</text>
      <rect x="266" y="42" width="228" height="64" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="380" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">MDH Chain Rule</text>
      <text x="380" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">(M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂</text>
      <rect x="508" y="42" width="228" height="64" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="622" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Ghost-Work / Alternate</text>
      <text x="622" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#9c5b00">Leaves d before ⇒ +r·d to LCM</text>
    </svg>`
  },
  8: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: Unit Anchor Pairs, Relative Speed & Boats/Streams",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Time Speed Distance Visual">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">TIME, SPEED &amp; DISTANCE ANCHORS (km/h ↔ m/s)</text>
      <rect x="24" y="42" width="228" height="68" rx="8" fill="#14284b"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">km/h × 5/18 = m/s</text>
      <text x="138" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#9be0ab">18→5 · 36→10 · 54→15</text>
      <text x="138" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#cfe0f5">72→20 · 90→25 · 108→30</text>
      <rect x="266" y="42" width="228" height="68" rx="8" fill="#2f8d46"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Equal-Distance Avg Speed</text>
      <text x="380" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="800" fill="#fff">2ab / (a + b)</text>
      <text x="380" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Always &lt; (a+b)/2!</text>
      <rect x="508" y="42" width="228" height="68" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Boats &amp; Streams</text>
      <text x="622" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">B = (D+U)/2 · S = (D−U)/2</text>
      <text x="622" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Early/Late: [S₁S₂/|S₁−S₂|]·Δt</text>
    </svg>`
  },
  9: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: P vs. C, Bundle Method vs. Gap Method & Leading Zero",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Permutations and Combinations Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">PERMUTATIONS &amp; COMBINATIONS DECISION GUIDE</text>
      <rect x="24" y="42" width="166" height="64" rx="8" fill="#14284b"/>
      <text x="107" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Order Matters?</text>
      <text x="107" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#9be0ab">Yes → P(n,r) · No → C(n,r)</text>
      <rect x="204" y="42" width="174" height="64" rx="8" fill="#2f8d46"/>
      <text x="291" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Bundle ("Together")</text>
      <text x="291" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#e6f5ea">Treat as 1 unit × k!</text>
      <rect x="392" y="42" width="174" height="64" rx="8" fill="#1d6f33"/>
      <text x="479" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Gap ("No 2 Adj.")</text>
      <text x="479" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#e6f5ea">m! × P(m + 1, k)</text>
      <rect x="580" y="42" width="156" height="64" rx="8" fill="#c8922a"/>
      <text x="658" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Factorials</text>
      <text x="658" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#fff8e6">5!=120 · 6!=720 · 7!=5040</text>
    </svg>`
  },
  10: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: Union Overlap, Complement Rule & Bayes Population Trick",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Probability Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">PROBABILITY — CORE RULES &amp; BAYES SHORTCUT</text>
      <rect x="24" y="42" width="228" height="64" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="138" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">Addition (Subtract Overlap!)</text>
      <text x="138" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#1b6b33">P(A∪B) = P(A)+P(B)−P(A∩B)</text>
      <rect x="266" y="42" width="228" height="64" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="380" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">At Least One</text>
      <text x="380" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">1 − P(none) = 1 − Π(1−pᵢ)</text>
      <rect x="508" y="42" width="228" height="64" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="622" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Bayes 1,000-Item Trick</text>
      <text x="622" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#9c5b00">Target defectives / Total def.</text>
    </svg>`
  },
  11: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: Age-Sum Shifting & Capital × Time Partnership Splits",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ages and Partnerships Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">AGES &amp; PARTNERSHIPS — TIME-SHIFT DISCIPLINE</text>
      <rect x="24" y="42" width="340" height="64" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="194" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="700" fill="#14284b">Age Shifting (n People, k Years)</text>
      <text x="194" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#14284b">Diff stays CONSTANT • Sum shifts by ±(n × k)</text>
      <rect x="396" y="42" width="340" height="64" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="566" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="700" fill="#1b6b33">Partnership Profit Ratio</text>
      <text x="566" y="87" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1b6b33">Σ(Capitalᵢ × Monthsᵢ) — keep small ratio integers!</text>
    </svg>`
  },
  12: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: Vieta's Formulas, Discriminant & Reciprocal Identities",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Algebra Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">QUADRATIC ROOTS, DISCRIMINANT &amp; IDENTITIES</text>
      <rect x="24" y="42" width="228" height="64" rx="8" fill="#14284b"/>
      <text x="138" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Vieta's Formulas</text>
      <text x="138" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#9be0ab">α+β = −b/a · αβ = c/a</text>
      <rect x="266" y="42" width="228" height="64" rx="8" fill="#2f8d46"/>
      <text x="380" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Discriminant D = b²−4ac</text>
      <text x="380" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#e6f5ea">&gt;0 Distinct · =0 Equal · &lt;0 None</text>
      <rect x="508" y="42" width="228" height="64" rx="8" fill="#c8922a"/>
      <text x="622" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">If x + 1/x = k</text>
      <text x="622" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#fff8e6">x²+1/x²=k²−2 · x³+1/x³=k³−3k</text>
    </svg>`
  },
  13: {
    image: "images/quant-strategy.svg",
    caption: "Visual Cheat Sheet: Circle Anchor (r=7), 3D Volumes & Outer-Path Formula",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mensuration Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">MENSURATION ANCHORS &amp; VOLUME SCALING</text>
      <rect x="24" y="42" width="228" height="64" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="138" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">Circle Anchor (π=22/7)</text>
      <text x="138" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="800" fill="#1b6b33">r = 7 ↔ C = 44 ↔ A = 154</text>
      <rect x="266" y="42" width="228" height="64" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="380" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Outer Border Path (w)</text>
      <text x="380" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">Area = 2w(l + b + 2w)</text>
      <rect x="508" y="42" width="228" height="64" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="622" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Recasting (Cancel π!)</text>
      <text x="622" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#9c5b00">Cone: ⅓πr²h · Sphere: ⁴⁄₃πR³</text>
    </svg>`
  },
  14: {
    image: "images/quant-rules.svg",
    caption: "Visual Cheat Sheet: Pie-Chart Angle Conversion & Rebasing Rule",
    svg: `
    <svg viewBox="0 0 760 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Data Interpretation Visual">
      <rect width="760" height="124" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">DATA INTERPRETATION — PIE ANGLES &amp; SHARE GROWTH</text>
      <rect x="24" y="42" width="228" height="64" rx="8" fill="#14284b"/>
      <text x="138" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Pie Angle Rule</text>
      <text x="138" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#9be0ab">1% = 3.6° · 10% = 36° · 25% = 90°</text>
      <rect x="266" y="42" width="228" height="64" rx="8" fill="#2f8d46"/>
      <text x="380" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">pp vs. Relative %</text>
      <text x="380" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#e6f5ea">16%→20% = +4 pp = +25% rel!</text>
      <rect x="508" y="42" width="228" height="64" rx="8" fill="#c8922a"/>
      <text x="622" y="65" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Pie Rebasing</text>
      <text x="622" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#fff8e6">New Angle = (New / New Tot)×360°</text>
    </svg>`
  }
};
