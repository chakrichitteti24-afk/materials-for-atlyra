window.LR_TOPICS_7_9 = [
  {
    id: 7,
    slug: "syllogisms",
    title: "Syllogisms",
    shortTitle: "Syllogisms",
    weight: "9% (6 Qs)",
    readTime: "9 min read",
    summary: "Standard categorical conversions, 'Only a few' / 'Only' modern quantifiers, definite vs. possibility rules, and strict Either-Or complementary-pair checks.",
    objectives: [
      "Encode All, No, Some, and Some not statements as exact Venn/set relations.",
      "Apply valid definite conversions and handle 'Only a few' and 'Only' quantifiers cleanly.",
      "Distinguish definite conclusions (true in EVERY diagram) from possibilities (true in AT LEAST ONE diagram).",
      "Run the 3-step Strict Either-Or test without falling for reversed term-order traps."
    ],
    sections: [
      {
        id: "categorical-propositions",
        heading: "A. Standard Categorical Propositions & Valid Conversions",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Statement</th><th>Venn / Set Meaning</th><th>Valid Definite Converse</th></tr></thead>
              <tbody>
                <tr><td><code>All A are B</code></td><td><code>A ⊆ B</code> (no A outside B)</td><td><code>Some B are A</code> (<strong>NOT</strong> <em>All B are A</em>)</td></tr>
                <tr><td><code>No A is B</code></td><td><code>A ∩ B = ∅</code> (disjoint)</td><td><code>No B is A</code></td></tr>
                <tr><td><code>Some A are B</code></td><td><code>A ∩ B ≠ ∅</code> (overlap)</td><td><code>Some B are A</code></td></tr>
                <tr><td><code>Some A are not B</code></td><td><code>A \\ B ≠ ∅</code> (part of A outside B)</td><td><strong>None</strong> (<strong>NOT</strong> <em>Some B are not A</em>)</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Existential import note:</em> Standard placement syllogisms assume every category named in the statements is non-empty.</p>
        `
      },
      {
        id: "modern-quantifiers",
        heading: "B. Modern Quantifiers & Definite vs. Possibility Rule",
        html: `
          <ul class="rule-list">
            <li><strong><code>Only a few A are B</code>:</strong> Means BOTH <code>Some A are B</code> <strong>AND</strong> <code>Some A are not B</code>.
              <ul>
                <li>Definite consequence: <code>All A are B</code> is <strong>FALSE</strong>; <em>"All A being B is a possibility"</em> is <strong>FALSE</strong>.</li>
                <li>Crucial allowance: <code>All B are A</code> and <em>"All B being A is a possibility"</em> remain <strong>TRUE / POSSIBLE</strong>!</li>
              </ul>
            </li>
            <li><strong><code>Only A are B</code>:</strong> Means <code>All B are A</code>, plus <code>B</code> cannot intersect any other category <code>C</code> (B belongs exclusively to A).</li>
            <li><strong>Definite vs. Possibility Rule:</strong>
              <ul>
                <li><strong>Definite conclusion:</strong> TRUE only if it holds in <strong>every</strong> valid Venn diagram (one valid counterexample disproves it).</li>
                <li><strong>Possibility conclusion:</strong> TRUE if there exists <strong>at least one</strong> valid Venn diagram where it holds without violating any statement.</li>
                <li>If a conclusion is already <em>definitely true</em>, <em>"… is a possibility"</em> is treated as does <strong>NOT</strong> follow in strict placement exams.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "either-or-test",
        heading: "C. Strict 'Either-Or' (Complementary Pair) Test — All 3 Must Hold",
        html: `
          <div class="formula-box">1. Both conclusions share the EXACT same two terms (for All + Some not, EXACT same order!).
2. Both conclusions are INDIVIDUALLY FALSE (neither definitely follows on its own).
3. Together they form a strict contradictory pair:
   • Some A are B  +  No A is B         (terms may be swapped)
   • All A are B   +  Some A are not B  (MUST keep same term order!)</div>
          <p><em>Precision note:</em> Formal logic treats <code>Some A are B + Some A are not B</code> as a sub-contrary pair (both can be true at once); avoid assuming Either-Or unless an exam explicitly defines it.</p>
        `
      }
    ],
    traps: [
      "<strong>Invalid converses:</strong> Accepting <code>All B are A</code> from <code>All A are B</code>, or <code>Some B are not A</code> from <code>Some A are not B</code>.",
      "<strong>Over-blocking possibilities:</strong> Thinking <em>\"Only a few A are B\" + \"All B are C\"</em> prevents <em>\"All A being C is a possibility\"</em> (it does NOT — A can sit wholly inside C while keeping part of A outside B).",
      "<strong>Missing hidden Some-not links:</strong> Failing to see that <code>Some A are B + No B is C</code> proves <code>Some A are not C</code>, while NOT proving <code>Some C are not A</code>.",
      "<strong>Forgetting term order</strong> in <code>All A are B + Some A are not B</code> Either-Or checks."
    ],
    shortcuts: [
      "<strong>Minimal diagram + aggressive counterexample:</strong> Draw the simplest non-overlapping diagram first; to test any definite conclusion, immediately try to break it.",
      "<strong>Possibility shortcut:</strong> Draw the target possibility explicitly first, then verify every statement still holds.",
      "<strong>Negative-term sign rule:</strong> With only positive statements (<code>All, Some</code>), NO definite negative conclusion (<code>No, Some not</code>) can ever follow (though negative possibilities can!)."
    ],
    questions: [
      {
        id: "lr7-q1",
        difficulty: "Easy",
        prompt: "Read the statements and conclusions below and decide which conclusions logically follow.",
        items: [
          "Statement 1: All pens are books.",
          "Statement 2: All books are papers.",
          "Conclusion I: All pens are papers.",
          "Conclusion II: All papers are pens."
        ],
        options: { A: "Only I follows", B: "Only II follows", C: "Both I and II follow", D: "Neither I nor II follows" },
        correct: "A",
        solution: "1. Encode: Pens ⊆ Books and Books ⊆ Papers → Pens ⊆ Books ⊆ Papers ⇒ Pens ⊆ Papers.\n2. Conclusion I (All pens are papers): holds in EVERY valid diagram → TRUE.\n3. Conclusion II (All papers are pens): counterexample Pens={1}, Books={1,2}, Papers={1,2,3} has element 3 outside Pens → FALSE.\n4. Therefore, Only I follows.",
        distractors: [
          "Why B fails: Accepts invalid converse All papers are pens and rejects valid chain I.",
          "Why C fails: All A are B never converts to All B are A.",
          "Why D fails: Transitivity strictly guarantees Conclusion I."
        ],
        tip: "All A are B never converts to All B are A — only Some B are A follows. Eliminate II immediately."
      },
      {
        id: "lr7-q2",
        difficulty: "Easy",
        prompt: "Read the statements and conclusions below and decide which conclusions logically follow.",
        items: [
          "Statement 1: Some apples are mangoes.",
          "Statement 2: No mango is a banana.",
          "Conclusion I: Some apples are not bananas.",
          "Conclusion II: Some bananas are not apples."
        ],
        options: { A: "Only I follows", B: "Only II follows", C: "Both I and II follow", D: "Neither I nor II follows" },
        correct: "A",
        solution: "1. Encode: Apples ∩ Mangoes ≠ ∅ (pick x ∈ A ∩ M) and Mangoes ∩ Bananas = ∅.\n2. Conclusion I (Some apples are not bananas): since x ∈ Mangoes and Mangoes ∩ Bananas = ∅, x ∉ Bananas. Thus x ∈ Apples \\ Bananas always → TRUE.\n3. Conclusion II (Some bananas are not apples): counterexample Apples={1,2}, Mangoes={1}, Bananas={2} satisfies both statements yet all bananas are apples → FALSE.\n4. Therefore, Only I follows.",
        distractors: [
          "Why B fails: Reverses the valid direction of Some + No.",
          "Why C fails: Some A are not C never converts to Some C are not A.",
          "Why D fails: The A ∩ M overlap can never be inside B."
        ],
        tip: "Some A are B + No B is C ALWAYS implies Some A are not C (order preserved), and NEVER its converse Some C are not A."
      },
      {
        id: "lr7-q3",
        difficulty: "Medium",
        prompt: "Read the statements and conclusions below and decide which conclusions logically follow.",
        items: [
          "Statement 1: Some rivers are lakes.",
          "Statement 2: No lake is an ocean.",
          "Conclusion I: All oceans being rivers is a possibility.",
          "Conclusion II: All rivers being oceans is a possibility."
        ],
        options: { A: "Only I follows", B: "Only II follows", C: "Both I and II follow", D: "Neither I nor II follows" },
        correct: "A",
        solution: "1. Encode: Rivers ∩ Lakes ≠ ∅ and Lakes ∩ Oceans = ∅.\n2. Conclusion I (All oceans being rivers is a possibility): valid model Rivers={1,2}, Lakes={1}, Oceans={2}. Check: R∩L={1}≠∅ ✓, L∩O=∅ ✓, O⊆R ✓ → TRUE.\n3. Conclusion II (All rivers being oceans is a possibility): if Rivers ⊆ Oceans, any x ∈ R ∩ L would be in both Lakes and Oceans, contradicting Statement 2 → FALSE.\n4. Therefore, Only I follows.",
        distractors: [
          "Why B fails: Confuses the asymmetric possibility direction.",
          "Why C fails: The R ∩ L element permanently blocks Rivers ⊆ Oceans.",
          "Why D fails: A valid diagram explicitly exists for Oceans ⊆ Rivers."
        ],
        tip: "Remember the golden Some + No possibility asymmetry: All C being A is POSSIBLE, while All A being C is IMPOSSIBLE."
      },
      {
        id: "lr7-q4",
        difficulty: "Medium",
        prompt: "Read the statements and conclusions below and decide which conclusions logically follow.",
        items: [
          "Statement 1: Some doctors are engineers.",
          "Statement 2: Some engineers are teachers.",
          "Conclusion I: Some doctors are teachers.",
          "Conclusion II: No doctor is a teacher."
        ],
        options: { A: "Only I follows", B: "Only II follows", C: "Either I or II follows", D: "Neither I nor II follows" },
        correct: "C",
        solution: "1. Test individually:\n   • Diagram 1 (Disjoint): D={1}, E={1,2}, T={2} → I FALSE, II TRUE.\n   • Diagram 2 (Overlap): D={1}, E={1}, T={1} → I TRUE, II FALSE.\n   • Neither holds definitely across all models.\n2. Run 3-step Either-Or test:\n   • Same terms? Yes (doctors, teachers).\n   • Both individually false? Yes.\n   • Strict contradictory pair (Some + No)? Yes — exactly one holds in every model.\n3. Therefore, Either I or II follows.",
        distractors: [
          "Why A fails: Disjoint Diagram 1 disproves I.",
          "Why B fails: Overlapping Diagram 2 disproves II.",
          "Why D fails: Misses the strict complementary pair Some + No."
        ],
        tip: "Some + Some yields zero definite bridge between outer terms (D, T). Seeing Some + No on the same pair immediately locks Either I or II."
      },
      {
        id: "lr7-q5",
        difficulty: "Campus Placement",
        prompt: "Read the statements and conclusions below and decide which conclusions logically follow.",
        items: [
          "Statement 1: Only a few coders are designers.",
          "Statement 2: All designers are managers.",
          "Statement 3: No manager is an intern.",
          "Conclusion I: Some coders are not designers.",
          "Conclusion II: All coders being managers is a possibility.",
          "Conclusion III: Some designers being interns is a possibility."
        ],
        options: { A: "Only I follows", B: "Only I and III follow", C: "Both I and II follow", D: "All I, II, and III follow" },
        correct: "C",
        solution: "1. Encode: (C ∩ D ≠ ∅ AND C \\ D ≠ ∅), D ⊆ M, M ∩ I = ∅.\n2. Conclusion I (Some coders are not designers): directly guaranteed by 'Only a few' (C \\ D ≠ ∅) → TRUE.\n3. Conclusion II (All coders being managers is a possibility): valid model M={1,2}, D={1}, C={1,2}, I={3}. Check: 1∈C∩D and 2∈C\\D ✓, D⊆M ✓, M∩I=∅ ✓, C⊆M ✓ → TRUE.\n4. Conclusion III (Some designers being interns is a possibility): D⊆M and M∩I=∅ forces D∩I=∅ always → FALSE.\n5. Therefore, Both I and II follow.",
        distractors: [
          "Why A fails: Over-blocks Conclusion II — 'Only a few C are D' doesn't stop C from sitting inside superset M.",
          "Why B fails: III is strictly impossible (D ⊆ M and M ∩ I = ∅).",
          "Why D fails: Same error accepting III."
        ],
        tip: "'Only a few C are D' only restricts C inside D — never stops C from sitting wholly inside larger superset M. Reject III immediately."
      },
      {
        id: "lr7-q6",
        difficulty: "Campus Placement",
        prompt: "Read the statements and conclusions below and decide which conclusions logically follow.",
        items: [
          "Statement 1: Some laptops are tablets.",
          "Statement 2: No tablet is a printer.",
          "Statement 3: All printers are scanners.",
          "Conclusion I: All scanners are laptops.",
          "Conclusion II: Some scanners are not laptops.",
          "Conclusion III: Some scanners are not tablets."
        ],
        options: { A: "Only III follows", B: "Either I or II follows", C: "III and either I or II follow", D: "Only I and III follow" },
        correct: "C",
        solution: "1. Encode (non-empty sets): L∩T≠∅, T∩P=∅, P⊆S.\n2. Conclusion III (Some scanners are not tablets): pick any p∈P → p∈S and p∉T → p∈S\\T ALWAYS → TRUE.\n3. Conclusion I individually: counterexample L={1,2}, T={2}, P={3}, S={3} (3∈S\\L) → FALSE.\n4. Conclusion II individually: counterexample L={1,2}, T={2}, P={1}, S={1} (S⊆L) → FALSE.\n5. Either-Or check on (I, II): exact same terms in exact same order (scanners, laptops), both individually false, strict contradictory pair (All S are L + Some S are not L) → Either I or II follows!\n6. Answer: III and either I or II follow.",
        distractors: [
          "Why A fails: Misses the strict complementary pair All + Some not on (I, II).",
          "Why B fails: Drops definite Conclusion III.",
          "Why D fails: Wrongly marks I as definitely true."
        ],
        tip: "Spot the chain P⊆S + No P is T ⇒ III definitely follows (kills B). Then spot the strict pair All S are L + Some S are not L → C."
      }
    ],
    flashcards: [
      { front: "Only a few A are B", back: "Means BOTH Some A are B AND Some A are not B.\nAll A in B is FALSE, but All B in A is still POSSIBLE!" },
      { front: "Strict Either-Or Pairs", back: "1) Some A are B + No A is B (any order)\n2) All A are B + Some A are not B (SAME order!)\nBoth must be individually false." },
      { front: "Some A are B + No B is C", back: "Definite: Some A are not C (NOT converse).\nPossibility: All C being A ✓; All A being C ✗." },
      { front: "Negative-Term Sign Rule", back: "With ONLY positive statements (All, Some), NO definite negative conclusion (No, Some not) can ever follow." }
    ]
  },
  {
    id: 8,
    slug: "analogies-odd-one-out",
    title: "Analogies & Odd-One-Out",
    shortTitle: "Analogies & Odd-One-Out",
    weight: "9% (6 Qs)",
    readTime: "7 min read",
    summary: "Word relation taxonomy, number analogy priority order (n²/n³, ratios, primes, digits), divisibility cross-checks, and letter-pair reverse+opposite rules.",
    objectives: [
      "Classify word analogies by Instrument, Worker, Taxonomy (Element vs. Alloy), Part/Whole, Cause/Effect, or Intensity.",
      "Apply the number-analogy priority order and prefer algebraic rules over surface traits like 'ends in 0'.",
      "Check letter-pair analogies in exact order: internal gap → shift → opposite → reverse + opposite.",
      "Use two-anchor verification and the n³ − n divisibility-by-6 shortcut."
    ],
    sections: [
      {
        id: "word-analogies",
        heading: "A. Word Analogy & Odd-One-Out Relationship Types",
        html: `
          <ul class="rule-list">
            <li><strong>Instrument : Quantity</strong> — e.g., <code>Odometer : Distance :: Barometer : Pressure</code> (<em>Hygrometer = humidity, Anemometer = wind, Thermometer = temp</em>).</li>
            <li><strong>Worker : Tool / Workplace</strong> — e.g., <code>Surgeon : Scalpel</code>.</li>
            <li><strong>Taxonomy / Classification</strong> — e.g., Element vs. Alloy, Mammal vs. Fish, Planet type.</li>
            <li><strong>Part : Whole, Cause : Effect, Synonym / Antonym, Intensity / Degree</strong>.</li>
          </ul>
        `
      },
      {
        id: "number-letter-priority",
        heading: "B. Number & Letter-Pair Priority Order",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Number Priority Order</th><th>Letter-Pair Test Order (A=1…Z=26)</th></tr></thead>
              <tbody>
                <tr><td><strong>1.</strong> Squares &amp; Cubes: <code>n² ± k</code>, <code>n³ ± k</code>, <code>n(n ± 1)</code>, <code>n³ − n = (n−1)n(n+1)</code></td><td><strong>1.</strong> Internal gap (<code>pos2 − pos1</code>)</td></tr>
                <tr><td><strong>2.</strong> Multiplication / Division ratios: <code>n : kn ± c</code></td><td><strong>2.</strong> Forward/backward shift (mod 26)</td></tr>
                <tr><td><strong>3.</strong> Prime / Composite / Divisibility properties</td><td><strong>3.</strong> Opposite pair (<code>sum = 27</code>)</td></tr>
                <tr><td><strong>4.</strong> Digit operations (sum, product, reversed digits)</td><td><strong>4.</strong> Reverse + Opposite / Shift (spot unequal gaps!)</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Rule of Precision:</em> Always prefer algebraic/structural rules (<code>n³ − n</code>, element vs. alloy) over coincidental surface traits (like <em>"ends in 0"</em>).</p>
        `
      }
    ],
    traps: [
      "<strong>Surface-property distraction:</strong> Guessing \"divisible by 10\" when all four end in 0, instead of testing structural rules.",
      "<strong>Confusing uniform shift with reverse+opposite:</strong> On evenly spaced groups (<code>BDF, ACE</code>) they look similar; test unequal gaps (<code>ABD</code>).",
      "<strong>Forgetting to reverse the final letter group</strong> after taking opposite letters (<code>SRP</code> vs. <code>PRS</code>).",
      "<strong>Reversing the analogy direction:</strong> Reading <code>A : B :: C : ?</code> as <code>B → A</code> instead of <code>A → B</code>."
    ],
    shortcuts: [
      "<strong>Two-anchor rule:</strong> When two anchor pairs are given (<code>6:42 :: 7:56</code>), verify <code>n(n+1) / n²±k</code> across <em>both</em> before computing the target — kills false constants like <code>×8</code>.",
      "<strong>n³ − n divisibility-by-6 check:</strong> Every <code>n³ − n = (n−1)n(n+1)</code> is a product of 3 consecutive integers, so it is <strong>always divisible by 6</strong> (and 3!).",
      "<strong>Unequal gap signature:</strong> Under reversal + opposite, internal gaps reverse order (<code>+1, +2 → +2, +1</code>)."
    ],
    questions: [
      {
        id: "lr8-q1",
        difficulty: "Easy",
        prompt: "Complete the word analogy: Odometer : Distance :: Barometer : ?",
        options: { A: "Humidity", B: "Wind Speed", C: "Atmospheric Pressure", D: "Temperature" },
        correct: "C",
        solution: "1. Relationship: Instrument : Physical quantity it measures (odometer measures distance traveled).\n2. Check barometer:\n   • Humidity → hygrometer (✗)\n   • Wind Speed → anemometer (✗)\n   • Atmospheric Pressure → barometer (✓)\n   • Temperature → thermometer (✗).",
        distractors: [
          "Why A fails: Measured by a hygrometer.",
          "Why B fails: Measured by an anemometer.",
          "Why D fails: Measured by a thermometer."
        ],
        tip: "Recall the classic science quartet: Hygrometer (humidity), Anemometer (wind), Barometer (pressure), Thermometer (temperature)."
      },
      {
        id: "lr8-q2",
        difficulty: "Easy",
        prompt: "Find the odd letter-pair out among the following:",
        options: { A: "B — D", B: "G — I", C: "M — O", D: "P — S" },
        correct: "D",
        solution: "1. Compute pos(2nd) − pos(1st):\n   • A) B(2) — D(4): +2\n   • B) G(7) — I(9): +2\n   • C) M(13) — O(15): +2\n   • D) P(16) — S(19): +3 (mismatch)\n2. Only P — S skips 2 letters (Q, R) instead of 1.",
        distractors: [
          "Why A fails: Gap is +2 (skips C).",
          "Why B fails: Gap is +2 (skips H).",
          "Why C fails: Gap is +2 (skips N)."
        ],
        tip: "Count skipped letters visually: B(c)D, G(h)I, M(n)O skip 1 letter each; P(q,r)S skips 2 letters."
      },
      {
        id: "lr8-q3",
        difficulty: "Medium",
        prompt: "Complete the number analogy: 6 : 42 :: 7 : 56 :: 11 : ?",
        options: { A: "121", B: "132", C: "133", D: "144" },
        correct: "B",
        solution: "1. Constant multiplier fails (42/6 = 7, whereas 56/7 = 8).\n2. Test n : n(n + 1) (= n² + n):\n   • n=6: 6×7 = 42 ✓\n   • n=7: 7×8 = 56 ✓\n3. Apply to n=11: 11 × 12 = 132 (cross-check: 121 + 11 = 132).",
        distractors: [
          "Why A fails: 121 = 11² trap (forgot to add n = 11).",
          "Why C fails: Off by +1 (unit digit 3 ≠ 1×2 = 2).",
          "Why D fails: 144 = 12² (wrong formula)."
        ],
        tip: "11² = 121 (trap A). Add 11 → 132 immediately; unit digit 1 × 2 = 2 confirms B."
      },
      {
        id: "lr8-q4",
        difficulty: "Medium",
        prompt: "Find the odd number-pair out among the following:",
        options: { A: "(4, 60)", B: "(5, 120)", C: "(6, 210)", D: "(7, 340)" },
        correct: "D",
        solution: "1. All four second numbers end in 0, so divisibility by 10 doesn't separate them.\n2. Test (n, n³ − n):\n   • A) 4³ − 4 = 64 − 4 = 60 ✓\n   • B) 5³ − 5 = 125 − 5 = 120 ✓\n   • C) 6³ − 6 = 216 − 6 = 210 ✓\n   • D) 7³ − 7 = 343 − 7 = 336 (printed 340 — mismatch!)\n3. Cross-check n³ − n = (n−1)n(n+1): always divisible by 6 (and 3). 340 has digit sum 7 (not divisible by 3!).",
        distractors: [
          "Why A fails: 3×4×5 = 60 is valid.",
          "Why B fails: 4×5×6 = 120 is valid.",
          "Why C fails: 5×6×7 = 210 is valid."
        ],
        tip: "Sum digits to check divisibility by 3: 60 (6 ✓), 120 (3 ✓), 210 (3 ✓), 340 (7 ✗). D fails instantaneously."
      },
      {
        id: "lr8-q5",
        difficulty: "Campus Placement",
        prompt: "Complete the letter-group analogy: ABD : WYZ :: CDF : UWX :: HIK : ?",
        options: { A: "SRP", B: "PRS", C: "QST", D: "PRR" },
        correct: "B",
        solution: "1. Check uniform shift on ABD(1,2,4) → WYZ(23,25,26): shifts (−4, −3, −4) are NOT uniform.\n2. Test Reverse + Opposite (27 − pos):\n   • Reverse ABD → DBA(4,2,1) → opposites (23,25,26) = WYZ ✓\n   • Reverse CDF → FDC(6,4,3) → opposites (21,23,24) = UWX ✓\n3. Apply to HIK(8,9,11):\n   • Reverse → KIH(11,9,8) → opposites: K→P(16), I→R(18), H→S(19) → PRS.",
        distractors: [
          "Why A fails: SRP is the unreversed opposite-letter trap.",
          "Why C fails: Fails outer opposite-pair sum H(8) + T(20) = 28 ≠ 27.",
          "Why D fails: Fails outer opposite-pair sum H(8) + R(18) = 26 ≠ 27."
        ],
        tip: "Cross-check outer opposite-pair sum pos(1st) + pos(3rd') = 27: H(8) + S(19) = 27. Immediately kills A, C, and D."
      },
      {
        id: "lr8-q6",
        difficulty: "Campus Placement",
        prompt: "Find the odd word out among the following:",
        options: { A: "Bronze", B: "Brass", C: "Steel", D: "Aluminium" },
        correct: "D",
        solution: "Classify by chemical composition:\n• Bronze: Alloy (Copper + Tin)\n• Brass: Alloy (Copper + Zinc)\n• Steel: Alloy (Iron + Carbon)\n• Aluminium: Pure metallic element (Al, atomic number 13).\nOnly Aluminium is a pure element while the others are alloys.",
        distractors: [
          "Why A fails: Bronze is an alloy (Cu + Sn).",
          "Why B fails: Brass is an alloy (Cu + Zn).",
          "Why C fails: Steel is an alloy (Fe + C)."
        ],
        tip: "In science odd-one-out questions, always test element vs. alloy / compound / mixture first."
      }
    ],
    flashcards: [
      { front: "n³ − n Divisibility Shortcut", back: "n³ − n = (n−1)n(n+1) is always divisible by 6 (and 3!).\nUse digit-sum mod 3 to spot odd-one-out in 2 seconds." },
      { front: "Science Instruments Quartet", back: "Odometer = distance | Barometer = pressure\nHygrometer = humidity | Anemometer = wind | Thermometer = temp." },
      { front: "Letter-Pair Test Order", back: "1) Internal gap → 2) Uniform shift → 3) Opposite (sum=27) → 4) Reverse + Opposite." },
      { front: "Two-Anchor Rule", back: "Always verify a pattern (like n(n+1)) on BOTH anchor pairs before solving the target." }
    ]
  },
  {
    id: 9,
    slug: "clocks-calendars",
    title: "Clocks & Calendars",
    shortTitle: "Clocks & Calendars",
    weight: "9% (6 Qs)",
    readTime: "10 min read",
    summary: "Exact clock angle formula, overlap/right-angle/straight-line counts, faulty clock proportional ratios, leap year rules, century odd-day anchors, and calendar repetition.",
    objectives: [
      "Calculate smaller and reflex hand angles accurately using θ = |30H − 5.5M|.",
      "Find exact overlap (0°), opposite (180°), and right-angle (90°) times with the 60/11 rule.",
      "Solve faulty clock problems with exact proportional ratios (never flat subtraction).",
      "Compute day-of-week using century odd-day anchors (100→5, 200→3, 300→1, 400→0) and February-29 checks."
    ],
    sections: [
      {
        id: "clock-angles-special",
        heading: "A. Clock Speeds, Angle Formula & Special Positions",
        html: `
          <ul class="rule-list">
            <li>Minute hand speed: <code>360° / 60 = 6°/min</code> | Hour hand speed: <code>360° / 720 = 0.5°/min</code> | Relative speed: <code>5.5°/min = 11/2 °/min</code>.</li>
            <li><strong>Angle at H : M</strong> (for 12:xx, set <code>H = 0</code>):
              <div class="formula-box">Raw angle:      θ = |30H − 5.5M|
Smaller angle:  min(θ, 360° − θ)   (default when asked "the angle")
Reflex angle:   max(θ, 360° − θ)   (&gt; 180°)</div>
            </li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Hand Position</th><th>Formula</th><th>In 12 Hours</th><th>In 24 Hours</th></tr></thead>
              <tbody>
                <tr><td><strong>Coincide / Overlap (0°)</strong></td><td><code>M = (60/11) × H</code></td><td><strong>11 times</strong> (only 12:00 across 11–1)</td><td>22 times</td></tr>
                <tr><td><strong>Opposite / Straight (180°)</strong></td><td><code>|30H − 5.5M| = 180°</code></td><td><strong>11 times</strong> (only 6:00 across 5–7)</td><td>22 times</td></tr>
                <tr><td><strong>Right Angle (90°)</strong></td><td><code>M = (60/11)(H ± 3)</code></td><td><strong>22 times</strong> (shared 3:00 &amp; 9:00)</td><td>44 times</td></tr>
              </tbody>
            </table>
          </div>
          <div class="formula-box">Faulty Clock Ratio (NEVER flat subtraction!):
Gains g min/true hr:  True Elapsed = Faulty Elapsed × 60 / (60 + g)
Loses l min/true hr:  True Elapsed = Faulty Elapsed × 60 / (60 − l)</div>
        `
      },
      {
        id: "calendar-odd-days",
        heading: "B. Calendar Odd Days, Leap Years & Repetition",
        html: `
          <ul class="rule-list">
            <li><strong>Odd days</strong> = remainder when total days ÷ 7 (<code>days mod 7</code>). Ordinary year = <code>1</code> odd day; Leap year = <code>2</code> odd days.</li>
            <li><strong>Leap year rule:</strong> Non-century divisible by <code>4</code> (2024 yes, 2025 no); Century (<code>xx00</code>) divisible by <strong><code>400</code></strong> (1600, 2000 yes; 1700, 1800, 1900, 2100 <strong>NO</strong>!).</li>
            <li><strong>Century Odd-Day Anchors:</strong> <code>100 yrs = 5</code> | <code>200 yrs = 3</code> | <code>300 yrs = 1</code> | <code>400 yrs (800, 1200, 1600, 2000) = 0</code>.</li>
            <li><strong>Monthly Odd Days (Normal / Leap):</strong> <code>Jan 3 | Feb 0/1 | Mar 3 | Apr 2 | May 3 | Jun 2 | Jul 3 | Aug 3 | Sep 2 | Oct 3 | Nov 2 | Dec 3</code>.</li>
            <li><strong>Day-of-Week Code (Year 1 AD = Monday):</strong> <code>0 = Sun | 1 = Mon | 2 = Tue | 3 = Wed | 4 = Thu | 5 = Fri | 6 = Sat</code>.</li>
            <li><strong>Same-Calendar Repetition:</strong> Leap year repeats in <code>+28 yrs</code>; Leap+1 in <code>+6 yrs</code>; Leap+2 &amp; Leap+3 in <code>+11 yrs</code> (watch non-leap century breaks like 2100).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Reflex vs. smaller angle:</strong> Reporting <code>230°</code> instead of <code>130°</code> (always default to <code>≤ 180°</code> unless \"reflex angle\" is specified).",
      "<strong>Blindly adding +2 for a leap year:</strong> Only add <code>+2</code> odd days if the date interval actually crosses <strong>29 February</strong>.",
      "<strong>Treating 1900 or 2100 as leap years:</strong> Century years must be divisible by 400.",
      "<strong>Naive faulty-clock subtraction:</strong> Subtracting <code>g × (Faulty Hours)</code> instead of scaling by <code>60 / (60 + g)</code>.",
      "<strong>Saying hands overlap 12 times in 12 hours:</strong> It is <strong>11 times</strong> (and right angles are <strong>22</strong>, not 24)."
    ],
    shortcuts: [
      "<strong>60/11 Sum-of-Digits Rule:</strong> For every overlap/right-angle/opposite time <code>H : m n/11</code>, the <strong>last digit of m + numerator n ALWAYS equals 10</strong> (or a multiple of 10, e.g., <code>21 9/11 → 1+9=10</code>; <code>54 6/11 → 4+6=10</code>)!",
      "<strong>Year-code shortcut:</strong> <code>1600</code> and <code>2000</code> contribute <code>0</code> odd days immediately; <code>1900</code> completed = <code>1</code> odd day.",
      "<strong>Quick angle check:</strong> Every 5-min gap = <code>30°</code>; adjust by <code>0.5° × M</code> for hour-hand drift."
    ],
    questions: [
      {
        id: "lr9-q1",
        difficulty: "Easy",
        prompt: "What is the smaller angle between the hour hand and the minute hand of a clock at 3:40?",
        options: { A: "120°", B: "130°", C: "140°", D: "230°" },
        correct: "B",
        solution: "1. θ = |30H − 5.5M| with H=3, M=40:\n   • Hour hand: 30(3) + 0.5(40) = 90° + 20° = 110°.\n   • Minute hand: 6(40) = 240°.\n   • Raw diff: |110° − 240°| = 130°.\n2. Smaller angle (≤ 180°): min(130°, 360° − 130°) = 130°.",
        distractors: [
          "Why A fails: Off by −10°.",
          "Why C fails: Off by +10°.",
          "Why D fails: 230° is the REFLEX angle trap (360° − 130°)."
        ],
        tip: "Minute at 8 (40 min) and hour at 3 = 5 gaps = 150°. Hour drifted forward 40/2 = 20° toward 8 → 150° − 20° = 130°."
      },
      {
        id: "lr9-q2",
        difficulty: "Easy",
        prompt: "If 15 March 2024 was a Friday, what day of the week was 15 March 2025?",
        options: { A: "Saturday", B: "Sunday", C: "Friday", D: "Monday" },
        correct: "A",
        solution: "1. Although 2024 is a leap year, 29 February 2024 ALREADY PASSED before 15 March 2024.\n2. 2025 is an ordinary year (28 days in Feb 2025).\n3. Exact days = 365 → 365 mod 7 = +1 odd day.\n4. Friday + 1 = Saturday.",
        distractors: [
          "Why B fails: Sunday (+2) is the blind leap-year trap — Feb 29 is NOT inside the interval.",
          "Why C fails: Adds 0 odd days.",
          "Why D fails: Adds +3 odd days."
        ],
        tip: "Always check whether the interval crosses 29 February, not merely whether the year is divisible by 4."
      },
      {
        id: "lr9-q3",
        difficulty: "Medium",
        prompt: "At what exact time between 4:00 and 5:00 do the hour hand and the minute hand of a clock coincide (overlap completely)?",
        options: { A: "4:20", B: "4:21 9/11", C: "4:21 7/11", D: "4:22 9/11" },
        correct: "B",
        solution: "1. At coincidence, 30H − 5.5M = 0 ⇒ M = (60/11) × H.\n2. Substitute H = 4: M = 240/11 = 21 9/11 minutes past 4.\n3. Verify: Hour = 120 + 120/11 = 1440/11°; Minute = 6(240/11) = 1440/11° (diff = 0° ✓).",
        distractors: [
          "Why A fails: Ignores hour-hand drift during the 20 minutes.",
          "Why C fails: Unit digit + numerator = 1 + 7 = 8 ≠ 10.",
          "Why D fails: Unit digit + numerator = 2 + 9 = 11 ≠ 10."
        ],
        tip: "Apply the unit-digit + numerator = 10 check: ONLY B (1 + 9 = 10) passes!"
      },
      {
        id: "lr9-q4",
        difficulty: "Medium",
        prompt: "What day of the week was 15 August 1947?",
        options: { A: "Thursday", B: "Friday", C: "Saturday", D: "Wednesday" },
        correct: "B",
        solution: "1. Completed 1600 yrs = 0 odd days.\n2. Next 300 yrs (1601–1900) = 1 odd day.\n3. Next 46 yrs (1901–1946): ⌊46/4⌋ = 11 leap, 35 ordinary → (22 + 35) mod 7 = 57 mod 7 = 1 odd day.\n4. Days in 1947 up to 15 Aug (ordinary): Jan(3)+Feb(0)+Mar(3)+Apr(2)+May(3)+Jun(2)+Jul(3)+Aug(1) = 17 ≡ 3 (mod 7).\n5. Total = (0 + 1 + 1 + 3) mod 7 = 5 → Friday (0=Sun, 1=Mon, …, 5=Fri).",
        distractors: [
          "Why A fails: Off by −1 day (e.g., forgetting leap count).",
          "Why C fails: Off by +1 day (e.g., counting 1947 as leap or 1900 as leap).",
          "Why D fails: Off by −2 days."
        ],
        tip: "Anchor 1900 completed = 1 odd day and Jan–Jul ordinary = 16 ≡ 2. Just compute 1 + (46 + 11) + (2 + 15) = 75 ≡ 5 (mod 7) = Friday."
      },
      {
        id: "lr9-q5",
        difficulty: "Campus Placement",
        prompt: "At what exact times between 7:00 and 8:00 are the hour hand and the minute hand of a clock at right angles (90°) to each other?",
        options: { A: "7:21 9/11 and 7:54 6/11", B: "7:21 9/11 and 7:55 5/11", C: "7:20 and 7:54 6/11", D: "7:22 9/11 and 7:54 6/11" },
        correct: "A",
        solution: "1. |30(7) − (11/2)M| = 90° ⇒ |210 − (11/2)M| = 90°:\n   • Case 1 (behind): (11/2)M = 120 ⇒ M = 240/11 = 21 9/11 → 7:21 9/11.\n   • Case 2 (ahead): (11/2)M = 300 ⇒ M = 600/11 = 54 6/11 → 7:54 6/11.\n2. Both lie inside (0, 60) and give exact 90°.",
        distractors: [
          "Why B fails: 600/11 = 54 6/11, not 55 5/11 (594 + 6 = 600).",
          "Why C fails: 7:20 is an estimate missing hour-hand drift.",
          "Why D fails: 2 + 9 = 11 ≠ 10 (fails 60/11 rule)."
        ],
        tip: "Right angles occur at M = (60/11)(H ± 3): 7−3=4 → 240/11 = 21 9/11 and 7+3=10 → 600/11 = 54 6/11. Check 1+9=10 and 4+6=10 → A."
      },
      {
        id: "lr9-q6",
        difficulty: "Campus Placement",
        prompt: "A clock is set correctly at 8:00 AM on Monday. It gains 3 minutes every hour of true time. What true time will it be on Tuesday when this faulty clock displays 10:15 AM?",
        options: { A: "8:57 AM Tuesday", B: "9:00 AM Tuesday", C: "9:03 AM Tuesday", D: "8:45 AM Tuesday" },
        correct: "B",
        solution: "1. Exact ratio: Faulty / True = (60 + 3) / 60 = 63/60 = 21/20 → True = Faulty × (20/21).\n2. Faulty elapsed (8:00 AM Mon → 10:15 AM Tue): 26.25 hr = 105/4 hr.\n3. True elapsed = (105/4) × (20/21) = 5 × 5 = 25 hours.\n4. True time = 8:00 AM Mon + 25 hours = 9:00 AM Tuesday.\n5. Check forward: 25 × 3 = 75 min = 1 hr 15 min gain → 9:00 AM + 1:15 = 10:15 AM ✓.",
        distractors: [
          "Why A fails: Naive flat subtraction trap (subtracting 26 × 3 = 78 min from 10:15 AM = 8:57 AM).",
          "Why C fails: Rounding/ratio inversion error.",
          "Why D fails: Subtracts 90 min arbitrarily."
        ],
        tip: "A gain of 3 min/hr = +1 hr per 20 true hours (21 faulty hours). Multiply faulty elapsed by 20/21: 26.25 × 20/21 = 25 hr → 9:00 AM Tue."
      }
    ],
    flashcards: [
      { front: "60/11 Sum-of-Digits Rule", back: "At H : m n/11 (overlap, 90°, 180°), last digit of m + numerator n ALWAYS equals 10 (or multiple of 10)." },
      { front: "Special Hand Counts (12h / 24h)", back: "0° Overlap: 11 / 22 times\n180° Opposite: 11 / 22 times\n90° Right Angle: 22 / 44 times." },
      { front: "Century Odd-Day Anchors", back: "100 yrs → 5 | 200 yrs → 3 | 300 yrs → 1 | 400 yrs → 0.\n1900 & 2100 are NOT leap years!" },
      { front: "Faulty Clock Formula", back: "True = Faulty × 60 / (60 + g) for gaining.\nTrue = Faulty × 60 / (60 − l) for losing." }
    ]
  }
];
