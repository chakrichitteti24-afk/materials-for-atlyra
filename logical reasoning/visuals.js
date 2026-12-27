/* ==========================================================================
   Simple Visual Concept Diagrams (SVG) for Every Topic (D1–D11)
   ========================================================================== */
window.TOPIC_VISUALS = {
  1: {
    image: "images/logic-rules.svg",
    caption: "Visual Cheat Sheet: EJOTY Anchors, Opposite-Pair Sum = 27 & Growth-Rate Test",
    svg: `
    <svg viewBox="0 0 760 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EJOTY and Series Growth Cheat Sheet">
      <rect width="760" height="148" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="28" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">EJOTY ANCHORS &amp; OPPOSITE PAIR RULE (SUM = 27)</text>
      <rect x="24" y="42" width="128" height="44" rx="8" fill="#14284b"/>
      <text x="88" y="69" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="800" fill="#fff">E = 5</text>
      <rect x="166" y="42" width="128" height="44" rx="8" fill="#2f8d46"/>
      <text x="230" y="69" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="800" fill="#fff">J = 10</text>
      <rect x="308" y="42" width="128" height="44" rx="8" fill="#14284b"/>
      <text x="372" y="69" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="800" fill="#fff">O = 15</text>
      <rect x="450" y="42" width="128" height="44" rx="8" fill="#2f8d46"/>
      <text x="514" y="69" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="800" fill="#fff">T = 20</text>
      <rect x="592" y="42" width="144" height="44" rx="8" fill="#c8922a"/>
      <text x="664" y="69" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="800" fill="#fff">Y = 25</text>
      <rect x="24" y="98" width="228" height="34" rx="6" fill="#e6f5ea" stroke="#9cd0aa"/>
      <text x="138" y="120" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#1b6b33">Slow growth → +d / multi-diff</text>
      <rect x="266" y="98" width="228" height="34" rx="6" fill="#eef4fb" stroke="#bfd4ee"/>
      <text x="380" y="120" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">Moderate → n², n³, n(n+1)</text>
      <rect x="508" y="98" width="228" height="34" rx="6" fill="#fff4e0" stroke="#efd59a"/>
      <text x="622" y="120" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#9c5b00">Rapid (3×+) → ×k ± c hybrid</text>
    </svg>`
  },
  2: {
    image: "images/logic-rules.svg",
    caption: "Visual Cheat Sheet: Letter Shifting, Reverse Sum Shortcut & Matrix (Row, Col)",
    svg: `
    <svg viewBox="0 0 760 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coding-Decoding Frameworks">
      <rect width="760" height="132" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">4 CORE CODING-DECODING CHECKS</text>
      <rect x="24" y="42" width="168" height="72" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="108" y="68" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">1. Letter Shift</text>
      <text x="108" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">±k, +1/+2/+3, V/C</text>
      <text x="108" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#1d6f33">Check reversal!</text>
      <rect x="206" y="42" width="168" height="72" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="290" y="68" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">2. Substitution</text>
      <text x="290" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Intersect sentences</text>
      <text x="290" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#b42318">Not positional!</text>
      <rect x="388" y="42" width="168" height="72" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="472" y="68" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">3. Reverse Sum</text>
      <text x="472" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Σ(27 − p)</text>
      <text x="472" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#1d6f33">= 27 × L − Σp</text>
      <rect x="570" y="42" width="168" height="72" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="654" y="68" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">4. Matrix 5×5</text>
      <text x="654" y="88" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#1d6f33">[Row][Column]</text>
      <text x="654" y="104" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Verify backwards</text>
    </svg>`
  },
  3: {
    image: "images/reasoning-strategy.svg",
    caption: "Visual Cheat Sheet: Family-Tree Symbols & Generation Tiers (+2 to −2)",
    svg: `
    <svg viewBox="0 0 760 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blood Relations Generation Tiers">
      <rect width="760" height="138" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">STANDARD FAMILY-TREE NOTATION &amp; GENERATION WEIGHTS</text>
      <rect x="24" y="42" width="132" height="50" rx="8" fill="#14284b"/>
      <text x="90" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Gen +2</text>
      <text x="90" y="81" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#cfe0f5">Grandparents</text>
      <rect x="169" y="42" width="132" height="50" rx="8" fill="#1d6f33"/>
      <text x="235" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Gen +1</text>
      <text x="235" y="81" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Parents / Uncles</text>
      <rect x="314" y="42" width="132" height="50" rx="8" fill="#2f8d46"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Gen 0</text>
      <text x="380" y="81" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Self / Sib / Spouse</text>
      <rect x="459" y="42" width="132" height="50" rx="8" fill="#c8922a"/>
      <text x="525" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Gen −1</text>
      <text x="525" y="81" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#fff8e6">Child / Niece</text>
      <rect x="604" y="42" width="132" height="50" rx="8" fill="#52606d"/>
      <text x="670" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Gen −2</text>
      <text x="670" y="81" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6edf3">Grandchildren</text>
      <text x="380" y="119" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">[+] Male  •  [−] Female  •  [?] Unknown  •  (=) Spouse  •  (—) Sibling  •  (|) Parent → Child</text>
    </svg>`
  },
  4: {
    image: "images/logic-rules.svg",
    caption: "Visual Cheat Sheet: Compass Bearings, Shadow Rules & Pythagorean Triples",
    svg: `
    <svg viewBox="0 0 760 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Direction Sense Cheat Sheet">
      <rect width="760" height="132" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">DIRECTION SENSE: SHADOWS, TURNS &amp; TRIPLES</text>
      <rect x="24" y="42" width="228" height="72" rx="8" fill="#fff4e0" stroke="#efd59a"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">☀️ Morning (Sun East)</text>
      <text x="138" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1f2933">All shadows → WEST</text>
      <text x="138" y="102" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Face N → Left · Face S → Right</text>
      <rect x="266" y="42" width="228" height="72" rx="8" fill="#eef4fb" stroke="#bfd4ee"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">🌇 Evening (Sun West)</text>
      <text x="380" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1f2933">All shadows → EAST</text>
      <text x="380" y="102" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Face N → Right · Face S → Left</text>
      <rect x="508" y="42" width="228" height="72" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">📐 Pythagorean Triples</text>
      <text x="622" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1b6b33">(3,4,5) · (5,12,13) · (8,15,17)</text>
      <text x="622" y="102" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Isosceles: (a, a, a√2)</text>
    </svg>`
  },
  5: {
    image: "images/reasoning-strategy.svg",
    caption: "Visual Cheat Sheet: Facing In vs. Out & Linear North vs. South Signs",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seating Arrangement Sign Rules">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">SEATING SIGN RULES — NEVER FLIP LEFT &amp; RIGHT</text>
      <rect x="24" y="42" width="340" height="68" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="194" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="700" fill="#14284b">LINEAR ROW (Seats 1 → N Left-to-Right)</text>
      <text x="194" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1d6f33">Facing North: Right = +1  ·  Left = −1</text>
      <text x="194" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#b42318">Facing South: Right = −1  ·  Left = +1</text>
      <rect x="396" y="42" width="340" height="68" rx="8" fill="#ffffff" stroke="#14284b" stroke-width="1.5"/>
      <text x="566" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="700" fill="#14284b">CIRCULAR (Seats 0 → N−1 Clockwise)</text>
      <text x="566" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1d6f33">Facing IN: Left = +1 CW  ·  Right = −1 CCW</text>
      <text x="566" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#b42318">Facing OUT: Left = −1 CCW  ·  Right = +1 CW</text>
    </svg>`
  },
  6: {
    image: "images/reasoning-strategy.svg",
    caption: "Visual Cheat Sheet: Puzzle Macro-Blocks & Arithmetic Gap Formula",
    svg: `
    <svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Puzzle Gap and Block Strategy">
      <rect width="760" height="120" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">FLOOR, SCHEDULE &amp; MATRIX PUZZLE WORKFLOW</text>
      <rect x="24" y="44" width="166" height="54" rx="8" fill="#14284b"/>
      <text x="107" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">1. FIXED ANCHORS</text>
      <text x="107" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#cfe0f5">Ends, odd/even, HOL</text>
      <text x="204" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="218" y="44" width="166" height="54" rx="8" fill="#2f8d46"/>
      <text x="301" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">2. GLUE BLOCKS</text>
      <text x="301" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">m between ⇒ |Δ| = m+1</text>
      <text x="398" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="412" y="44" width="166" height="54" rx="8" fill="#1d6f33"/>
      <text x="495" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">3. ELIMINATE (✗)</text>
      <text x="495" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Negative clues by row</text>
      <text x="592" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="606" y="44" width="130" height="54" rx="8" fill="#c8922a"/>
      <text x="671" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">4. AUDIT ✓</text>
      <text x="671" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#fff8e6">Every clue checked</text>
    </svg>`
  },
  7: {
    image: "images/reasoning-strategy.svg",
    caption: "Visual Cheat Sheet: Syllogism Quantifiers & Strict Either-Or Pairs",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Syllogism Set Relations">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">SYLLOGISMS: SET MEANING &amp; COMPLEMENTARY PAIRS</text>
      <rect x="24" y="42" width="168" height="68" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="108" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">All A are B</text>
      <text x="108" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#1b6b33">A ⊆ B</text>
      <text x="108" y="102" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Conv: Some B are A</text>
      <rect x="206" y="42" width="168" height="68" rx="8" fill="#fdeaea" stroke="#c53030"/>
      <text x="290" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#a51c1c">No A is B</text>
      <text x="290" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" fill="#a51c1c">A ∩ B = ∅</text>
      <text x="290" y="102" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Conv: No B is A</text>
      <rect x="388" y="42" width="168" height="68" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="472" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Only a few A are B</text>
      <text x="472" y="86" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#9c5b00">Some AND Some NOT</text>
      <text x="472" y="102" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">All B in A still possible!</text>
      <rect x="570" y="42" width="168" height="68" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="654" y="66" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Either-Or Pairs</text>
      <text x="654" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#14284b">Some + No (any order)</text>
      <text x="654" y="101" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#14284b">All + Some not (same!)</text>
    </svg>`
  },
  8: {
    image: "images/logic-rules.svg",
    caption: "Visual Cheat Sheet: Number & Letter Analogy Priority Order",
    svg: `
    <svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Analogy Priority Hierarchy">
      <rect width="760" height="120" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">NUMBER ANALOGY &amp; ODD-ONE-OUT PRIORITY ORDER</text>
      <rect x="24" y="44" width="166" height="54" rx="8" fill="#14284b"/>
      <text x="107" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">#1 Squares/Cubes</text>
      <text x="107" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#cfe0f5">n² ± k, n³ − n</text>
      <text x="204" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="218" y="44" width="166" height="54" rx="8" fill="#2f8d46"/>
      <text x="301" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">#2 Multiply/Divide</text>
      <text x="301" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">n : kn ± c</text>
      <text x="398" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="412" y="44" width="166" height="54" rx="8" fill="#1d6f33"/>
      <text x="495" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">#3 Prime / Divis.</text>
      <text x="495" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Multiple of 3 / 6</text>
      <text x="592" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="606" y="44" width="130" height="54" rx="8" fill="#c8922a"/>
      <text x="671" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">#4 Digit Ops</text>
      <text x="671" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#fff8e6">Sum / reverse</text>
    </svg>`
  },
  9: {
    image: "images/logic-rules.svg",
    caption: "Visual Cheat Sheet: Clock Angle Formula, 60/11 Rule & Century Odd Days",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clocks and Calendars Formulas">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">CLOCKS &amp; CALENDARS MASTER FORMULAS</text>
      <rect x="24" y="42" width="228" height="68" rx="8" fill="#ffffff" stroke="#2f8d46" stroke-width="1.5"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Clock Angle Formula</text>
      <text x="138" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="800" fill="#1d6f33">θ = |30H − 5.5M|</text>
      <text x="138" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">60/11 rule: last digit + num = 10</text>
      <rect x="266" y="42" width="228" height="68" rx="8" fill="#ffffff" stroke="#c8922a" stroke-width="1.5"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Faulty Clock Ratio</text>
      <text x="380" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="800" fill="#9c5b00">True = Faulty × 60/(60 ± g)</text>
      <text x="380" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">Never subtract flat minutes!</text>
      <rect x="508" y="42" width="228" height="68" rx="8" fill="#eef4fb" stroke="#14284b" stroke-width="1.5"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Century Odd-Day Anchors</text>
      <text x="622" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="700" fill="#14284b">100→5 · 200→3 · 300→1 · 400→0</text>
      <text x="622" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#52606d">0=Sun, 1=Mon ... 5=Fri, 6=Sat</text>
    </svg>`
  },
  10: {
    image: "images/reasoning-strategy.svg",
    caption: "Visual Cheat Sheet: Golden Isolation Protocol for Data Sufficiency",
    svg: `
    <svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Data Sufficiency Decision Tree">
      <rect width="760" height="120" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">INDEPENDENCE PROTOCOL — NEVER CARRY OVER STATEMENT I INTO II</text>
      <rect x="24" y="44" width="166" height="54" rx="8" fill="#14284b"/>
      <text x="107" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Test I Alone</text>
      <text x="107" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#cfe0f5">Erase II from memory</text>
      <text x="204" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="218" y="44" width="166" height="54" rx="8" fill="#2f8d46"/>
      <text x="301" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Test II Alone</text>
      <text x="301" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Erase I from memory</text>
      <text x="398" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="412" y="44" width="166" height="54" rx="8" fill="#1d6f33"/>
      <text x="495" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">Combine I + II</text>
      <text x="495" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#e6f5ea">Only if both fail</text>
      <text x="592" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="#2f8d46">→</text>
      <rect x="606" y="44" width="130" height="54" rx="8" fill="#c8922a"/>
      <text x="671" y="67" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">C vs. D</text>
      <text x="671" y="85" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="#fff8e6">Definite NO = ✓</text>
    </svg>`
  },
  11: {
    image: "images/reasoning-strategy.svg",
    caption: "Visual Cheat Sheet: Critical Reasoning Tests (Negation, Entailment & Triad)",
    svg: `
    <svg viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Critical Reasoning Triad">
      <rect width="760" height="128" rx="12" fill="#f4faf5" stroke="#b8dfc1"/>
      <text x="24" y="26" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#1d6f33">CRITICAL REASONING — 3 GOLDEN EVALUATION TESTS</text>
      <rect x="24" y="42" width="228" height="68" rx="8" fill="#eef4fb" stroke="#14284b"/>
      <text x="138" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#14284b">Assumptions → Negation</text>
      <text x="138" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Negate it: statement breaks?</text>
      <text x="138" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" font-weight="700" fill="#1d6f33">YES → Implicit ✓</text>
      <rect x="266" y="42" width="228" height="68" rx="8" fill="#e6f5ea" stroke="#2f8d46"/>
      <text x="380" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#1b6b33">Conclusions → Strict Proof</text>
      <text x="380" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">100% from given text alone</text>
      <text x="380" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" font-weight="700" fill="#b42318">No outside guesses!</text>
      <rect x="508" y="42" width="228" height="68" rx="8" fill="#fff4e0" stroke="#c8922a"/>
      <text x="622" y="64" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="700" fill="#9c5b00">Courses of Action → Triad</text>
      <text x="622" y="84" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" fill="#52606d">Relevant · Practical · Proportional</text>
      <text x="622" y="100" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" font-weight="700" fill="#b42318">Kill extreme words!</text>
    </svg>`
  }
};
