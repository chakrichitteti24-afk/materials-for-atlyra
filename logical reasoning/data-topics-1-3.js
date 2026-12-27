window.LR_TOPICS_1_3 = [
  {
    id: 1,
    slug: "number-letter-series",
    title: "Number & Letter Series",
    shortTitle: "Number & Letter Series",
    weight: "9% (6 Qs)",
    readTime: "10 min read",
    summary: "Alphabet position tables (EJOTY & opposite sum = 27), circular wrap-around, difference/hybrid/power series, wrong-term checks, and alphanumeric streams.",
    objectives: [
      "Recall forward (1–26), reverse (27 − p), and opposite-letter pairs instantly using EJOTY.",
      "Apply circular wrap-around (mod 26) without off-by-one errors.",
      "Identify linear, multi-level difference, hybrid multiplicative, power, special, and interleaved series.",
      "Spot wrong terms cleanly and split alphanumeric series into independent parallel streams."
    ],
    sections: [
      {
        id: "alphabet-table",
        heading: "A. Alphabet Forward, Reverse & Opposite Table (Sum = 27)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Letter</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th><th>J</th><th>K</th><th>L</th><th>M</th></tr></thead>
              <tbody>
                <tr><td><strong>Forward (+)</strong></td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td></tr>
                <tr><td><strong>Reverse (27−p)</strong></td><td>26</td><td>25</td><td>24</td><td>23</td><td>22</td><td>21</td><td>20</td><td>19</td><td>18</td><td>17</td><td>16</td><td>15</td><td>14</td></tr>
                <tr><td><strong>Opposite</strong></td><td>Z</td><td>Y</td><td>X</td><td>W</td><td>V</td><td>U</td><td>T</td><td>S</td><td>R</td><td>Q</td><td>P</td><td>O</td><td>N</td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Letter</th><th>N</th><th>O</th><th>P</th><th>Q</th><th>R</th><th>S</th><th>T</th><th>U</th><th>V</th><th>W</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
              <tbody>
                <tr><td><strong>Forward (+)</strong></td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td></tr>
                <tr><td><strong>Reverse (27−p)</strong></td><td>13</td><td>12</td><td>11</td><td>10</td><td>9</td><td>8</td><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr>
                <tr><td><strong>Opposite</strong></td><td>M</td><td>L</td><td>K</td><td>J</td><td>I</td><td>H</td><td>G</td><td>F</td><td>E</td><td>D</td><td>C</td><td>B</td><td>A</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="rule-list">
            <li><strong>Anchor Checkpoints (EJOTY):</strong> <code>E = 5</code>, <code>J = 10</code>, <code>O = 15</code>, <code>T = 20</code>, <code>Y = 25</code>.</li>
            <li><strong>Circular Wrap-Around (mod 26):</strong>
              <div class="formula-box">Forward wrap past 26:   27 → 1 (A),  28 → 2 (B),  31 → 5 (E)
Backward wrap below 1:  0 → 26 (Z), -1 → 25 (Y), -2 → 24 (X)
Exact 1-indexed rule:   ((p − 1 + shift) mod 26) + 1</div>
            </li>
          </ul>
          <p><em>Easy trick:</em> Always verify opposite letters by checking that <strong>Forward + Opposite = 27</strong> (e.g., <code>A(1) + Z(26) = 27</code>, <code>D(4) + W(23) = 27</code>).</p>
        `
      },
      {
        id: "number-pattern-hierarchy",
        heading: "B. Core Number Series Pattern Hierarchy",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Priority</th><th>Pattern Type</th><th>What to Look For / Examples</th></tr></thead>
              <tbody>
                <tr><td><strong>1</strong></td><td><strong>Constant / Linear Differences</strong></td><td>Arithmetic progression (<code>+d, −d</code>) or linearly growing steps (<code>+3, +5, +7, …</code>).</td></tr>
                <tr><td><strong>2</strong></td><td><strong>Multi-Level Differences</strong></td><td>Take 1st, 2nd, and 3rd differences until a constant or familiar row appears.</td></tr>
                <tr><td><strong>3</strong></td><td><strong>Multiplicative / Hybrid</strong></td><td>Rapid jumps: <code>×k ± c</code>, <code>×n + n</code>, or <code>×n + c</code>.</td></tr>
                <tr><td><strong>4</strong></td><td><strong>Power Series</strong></td><td><code>n²</code>, <code>n² ± 1</code>, <code>n³</code>, <code>n³ ± n</code> (<code>2, 10, 30, 68, 130, 222, 350</code>), <code>n³ ± n²</code>.</td></tr>
                <tr><td><strong>5</strong></td><td><strong>Special Sequences</strong></td><td>Primes (<code>2, 3, 5, 7, 11, 13, 17, …</code>), Pronic/Triangular (<code>n(n+1) = 2, 6, 12, 20, 30, 42</code>), Fibonacci (<code>aₙ = aₙ₋₁ + aₙ₋₂</code>).</td></tr>
                <tr><td><strong>6</strong></td><td><strong>Alternating / Interleaved</strong></td><td>Two independent sub-series on odd (<code>1, 3, 5, …</code>) and even (<code>2, 4, 6, …</code>) positions.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "wrong-term-alphanumeric",
        heading: "C. Wrong-Term & Alphanumeric Protocols",
        html: `
          <ul class="rule-list">
            <li><strong>Wrong-Term Protocol:</strong>
              <ul>
                <li>A single wrong term corrupts <strong>two adjacent differences</strong> (<code>dᵢ</code> and <code>dᵢ₊₁</code>) while preserving their sum <code>dᵢ + dᵢ₊₁</code>.</li>
                <li>Never accept a pattern until it reconstructs <strong>every other term</strong> in the sequence (not just 2 or 3 terms).</li>
              </ul>
            </li>
            <li><strong>Alphanumeric Protocol:</strong>
              <ul>
                <li>Split each term into independent parallel streams (e.g., <strong>1st letter</strong>, <strong>middle number</strong>, <strong>2nd letter</strong>).</li>
                <li>Test whether one stream depends on another (e.g., opposite letter = <code>27 − pos</code>, or middle number = function of letter index or term number <code>n</code>).</li>
              </ul>
            </li>
          </ul>
          <div class="example-line"><span class="badge-correct">EXAMPLE</span> In <code>A2Z, D5W, I10R, P17K</code>: 1st letter = <code>n²</code>, middle number = <code>n² + 1</code>, 3rd letter = opposite of 1st letter (sum = 27).</div>
        `
      }
    ],
    traps: [
      "<strong>Wrap-around off-by-one:</strong> Treating <code>7 − 7 = 0</code> as <code>A (1)</code> instead of <code>Z (26)</code>, or <code>26 + 1 = 27</code> as <code>B</code> instead of <code>A</code>.",
      "<strong>Confusing prime shifts with odd shifts:</strong> <code>2, 3, 5, 7</code> continues with <code>11</code> (primes), NOT <code>9</code> (odd numbers).",
      "<strong>Picking the neighbor of the wrong term:</strong> Reporting the <em>corrected</em> value or the term <em>after</em> the faulty term instead of the wrong term actually printed in the series.",
      "<strong>Forgetting opposite-pair sum = 27:</strong> Using <code>26 − pos</code> instead of <code>27 − pos</code> produces an off-by-one letter every time."
    ],
    shortcuts: [
      "<strong>Growth-rate test:</strong> Slow growth → difference/addition; moderate steady jump → squares/cubes; rapid growth (<code>3×+</code> per step) → multiplication or factorial/hybrid.",
      "<strong>Eliminate by easiest stream first:</strong> In alphanumeric questions, check the middle number first to cut 4 options down to 1–2.",
      "<strong>Boundary term first (wrong-term):</strong> Test the term sitting between two irregular differences instead of brute-forcing every term.",
      "<strong>Parity check:</strong> Quickly check odd/even alternation against options to kill impossible candidates."
    ],
    questions: [
      {
        id: "lr1-q1",
        difficulty: "Easy",
        prompt: "Find the missing term in the series: 5, 11, 23, 47, 95, ?",
        options: { A: "189", B: "190", C: "191", D: "193" },
        correct: "C",
        solution: "1. Check consecutive ratios and growth: each term is slightly more than double the previous term.\n2. Verify the hybrid rule next = (current × 2) + 1:\n   • 1st → 2nd: 5 × 2 + 1 = 11 (Matches)\n   • 2nd → 3rd: 11 × 2 + 1 = 23 (Matches)\n   • 3rd → 4th: 23 × 2 + 1 = 47 (Matches)\n   • 4th → 5th: 47 × 2 + 1 = 95 (Matches)\n3. Apply the rule to find the 6th term: 95 × 2 + 1 = 190 + 1 = 191.\n4. Cross-check via differences: +6, +12, +24, +48 (each doubles), so next difference is +96; 95 + 96 = 191.",
        distractors: [
          "Why A fails: 189 = 95 × 2 − 1 (wrong sign on +1).",
          "Why B fails: 190 = 95 × 2 (forgot to add 1).",
          "Why D fails: 193 = 95 × 2 + 3 (unit digit 3 does not match 5 + 6 = 11)."
        ],
        tip: "Differences double every step (+6, +12, +24, +48, +96). Check unit digit only: 5 + 6 = 11 (ends in 1), immediately eliminating A (9), B (0), and D (3)."
      },
      {
        id: "lr1-q2",
        difficulty: "Easy",
        prompt: "Find the next letter in the series: B, E, J, Q, ?",
        options: { A: "X", B: "Y", C: "Z", D: "A" },
        correct: "C",
        solution: "1. Convert each letter to its forward alphabetical position (A=1 … Z=26):\n   • B = 2, E = 5, J = 10, Q = 17\n2. Compute consecutive differences:\n   • 5 − 2 = +3\n   • 10 − 5 = +5\n   • 17 − 10 = +7\n3. The differences form consecutive odd integers (+3, +5, +7), so the next difference is +9.\n4. Add +9 to Q (17): 17 + 9 = 26.\n5. Map position 26 back to its letter: 26 → Z.",
        distractors: [
          "Why A fails: X = 24 (adds +7 instead of +9).",
          "Why B fails: Y = 25 (adds +8 instead of +9).",
          "Why D fails: A = 27 mod 26 (off-by-one wrap-around error)."
        ],
        tip: "Spot the square-plus-one rule directly using EJOTY: 1²+1=2 (B), 2²+1=5 (E), 3²+1=10 (J), 4²+1=17 (Q), 5²+1=26 (Z)."
      },
      {
        id: "lr1-q3",
        difficulty: "Medium",
        prompt: "Identify the wrong term in the series: 3, 4, 10, 32, 136, 685, 4116",
        options: { A: "10", B: "32", C: "136", D: "685" },
        correct: "B",
        solution: "1. Notice rapid growth toward the end (685 → 4116 is roughly ×6), indicating a multiplicative rule ×k + k where k increments by 1 each step.\n2. Verify from the first term (k = 1, 2, 3, 4, 5, 6):\n   • k = 1: 3 × 1 + 1 = 4 (Matches 4)\n   • k = 2: 4 × 2 + 2 = 10 (Matches 10)\n   • k = 3: 10 × 3 + 3 = 33 (Printed term is 32 — mismatch)\n   • k = 4: Using corrected 33: 33 × 4 + 4 = 132 + 4 = 136 (Matches 136)\n   • k = 5: 136 × 5 + 5 = 680 + 5 = 685 (Matches 685)\n   • k = 6: 685 × 6 + 6 = 4110 + 6 = 4116 (Matches 4116)\n3. Replacing 32 with 33 restores the entire sequence without error. Therefore, the wrong term is 32.",
        distractors: [
          "Why A fails: 10 = 4 × 2 + 2 matches the rule cleanly.",
          "Why C fails: 136 matches 33 × 4 + 4 and drives 136 × 5 + 5 = 685 cleanly.",
          "Why D fails: 685 matches 685 × 6 + 6 = 4116 cleanly."
        ],
        tip: "Test backwards from the largest pair (685 → 4116): 685 × 6 = 4110 (+6), 136 × 5 = 680 (+5), 136 is divisible by 4 after subtracting 4 → 132 / 4 = 33, instantly flagging 32."
      },
      {
        id: "lr1-q4",
        difficulty: "Medium",
        prompt: "Find the missing term in the alphanumeric series: A2Z, D5W, I10R, P17K, ?",
        options: { A: "Y26B", B: "Y25B", C: "Z26A", D: "Y26C" },
        correct: "A",
        solution: "1. Split each term into three streams: (1st Letter, Number, 3rd Letter) for term index n = 1, 2, 3, 4, 5.\n2. Stream 1 (1st Letter positions):\n   • A = 1 (1²), D = 4 (2²), I = 9 (3²), P = 16 (4²).\n   • For n = 5: 5² = 25 → Y.\n3. Stream 2 (Middle Number):\n   • 2 (1² + 1), 5 (2² + 1), 10 (3² + 1), 17 (4² + 1). Also equals (1st Letter position) + 1.\n   • For n = 5: 5² + 1 = 26 (and 25 + 1 = 26).\n4. Stream 3 (3rd Letter — opposite of 1st Letter, sum = 27):\n   • A(1)+Z(26)=27, D(4)+W(23)=27, I(9)+R(18)=27, P(16)+K(11)=27.\n   • For Y (25): 27 − 25 = 2 → B.\n5. Combine all three streams: Y26B.",
        distractors: [
          "Why B fails: Middle number 25 does not equal pos(Y) + 1 = 26.",
          "Why C fails: Z is position 26 (not 5² = 25).",
          "Why D fails: Y(25) + C(3) = 28 ≠ 27 (breaks opposite-pair rule)."
        ],
        tip: "Notice Number = pos(1st letter) + 1 in every given term (1+1=2, 4+1=5, 9+1=10, 16+1=17). That instantly eliminates B (Y25B), and pos(Y)+pos(B) = 25+2 = 27 confirms A over C and D."
      },
      {
        id: "lr1-q5",
        difficulty: "Campus Placement",
        prompt: "Identify the wrong term in the series: 2, 10, 30, 68, 128, 222, 350",
        options: { A: "30", B: "68", C: "128", D: "222" },
        correct: "C",
        solution: "1. Test the classic cubic-plus-linear pattern n³ + n for n = 1, 2, 3, 4, 5, 6, 7:\n   • n = 1: 1³ + 1 = 2 (Matches 2)\n   • n = 2: 2³ + 2 = 10 (Matches 10)\n   • n = 3: 3³ + 3 = 30 (Matches 30)\n   • n = 4: 4³ + 4 = 68 (Matches 68)\n   • n = 5: 5³ + 5 = 125 + 5 = 130 (Printed term is 128 — mismatch)\n   • n = 6: 6³ + 6 = 222 (Matches 222)\n   • n = 7: 7³ + 7 = 350 (Matches 350)\n2. Cross-check using multi-level differences with 130 restored:\n   • Series: 2, 10, 30, 68, 130, 222, 350\n   • 1st differences: 8, 20, 38, 62, 92, 128\n   • 2nd differences: 12, 18, 24, 30, 36 (constant step +6)\n   • 3rd differences: 6, 6, 6, 6 (exact constant)\n3. With 128 in place, the 1st differences around it (60 and 94) break the smooth 2nd-difference line (22 and 34 instead of 24 and 30). Therefore, 128 is the wrong term.",
        distractors: [
          "Why A fails: 30 = 3³ + 3 is exact.",
          "Why B fails: 68 = 4³ + 4 is exact.",
          "Why D fails: 222 = 6³ + 6 is exact."
        ],
        tip: "Memorize n³ + n anchors: 2, 10, 30, 68, 130, 222, 350, 520. The moment you spot 2, 10, 30, 68, __, 222, 350, 128 stands out instantly instead of 130."
      },
      {
        id: "lr1-q6",
        difficulty: "Campus Placement",
        prompt: "Find the next term in the alphanumeric series: C2Y, E6V, H12R, M20M, T30G, ?",
        options: { A: "D42Z", B: "E42A", C: "E42Z", D: "F40Z" },
        correct: "C",
        solution: "1. Decompose each term (1st Letter, Number, 3rd Letter) for term indices n = 1 through 6.\n2. Stream 1 (1st Letter positions with wrap-around mod 26):\n   • C = 3, E = 5, H = 8, M = 13, T = 20.\n   • Shifts: +2, +3, +5, +7 are consecutive prime numbers (not odd numbers, since 2 is even; not Fibonacci, since 3+5 = 8 ≠ 7).\n   • Next prime shift is +11: 20 + 11 = 31 → wrap-around: 31 − 26 = 5 → E.\n3. Stream 2 (Middle Number):\n   • 2, 6, 12, 20, 30 → differences +4, +6, +8, +10, so next is +12: 30 + 12 = 42.\n   • Cross-check pronic formula n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42.\n4. Stream 3 (3rd Letter positions with wrap-around mod 26):\n   • Y = 25, V = 22, R = 18, M = 13, G = 7.\n   • Shifts: −3, −4, −5, −6 → next shift is −7: 7 − 7 = 0.\n   • Backward wrap-around: 0 → 26 → Z.\n5. Combine all three streams: E42Z.",
        distractors: [
          "Why A fails: Uses shift +10 instead of prime shift +11 (20+10=30→D).",
          "Why B fails: Backward wrap-around trap treating 7 − 7 = 0 as A (1) instead of Z (26).",
          "Why D fails: Both 1st letter (F) and middle number (40 instead of 42) are wrong."
        ],
        tip: "Compute the middle number (42) first to eliminate D (F40Z). Check the 3rd-letter wrap-around trap: G(7) − 7 lands on Z(26), not A(1), eliminating B (E42A). Finally, prime shift T(20) + 11 = 31 → E(5) eliminates A (D42Z)."
      }
    ],
    flashcards: [
      { front: "EJOTY Anchor Checkpoints", back: "E = 5, J = 10, O = 15, T = 20, Y = 25.\nOpposite pair sum = 27 (e.g., A+Z = 27, D+W = 27)." },
      { front: "Circular Wrap-Around (mod 26)", back: "27 → A (1), 31 → E (5).\n0 → Z (26), −1 → Y (25).\nFormula: ((p − 1 + shift) mod 26) + 1." },
      { front: "n³ + n Anchor Sequence", back: "2, 10, 30, 68, 130, 222, 350, 520.\n3rd difference is constant +6." },
      { front: "Prime vs. Odd Shifts", back: "2, 3, 5, 7 continues with 11 (primes), NOT 9 (odd numbers)." }
    ]
  },
  {
    id: 2,
    slug: "coding-decoding",
    title: "Coding-Decoding",
    shortTitle: "Coding-Decoding",
    weight: "9% (6 Qs)",
    readTime: "9 min read",
    summary: "Letter-shifting ciphers, composite reversal + opposite rules, non-positional sentence substitution, letter-to-number reverse sums, and 5×5 matrix coordinates.",
    objectives: [
      "Identify constant, progressive, alternating, vowel/consonant, and reversed-composite shifts.",
      "Solve word/message substitution using cross-sentence set intersection (never positional guessing).",
      "Compute reverse alphabetical word sums rapidly using 27 × L − Σp.",
      "Read 5×5 Matrix Coding strictly as [Row][Column] and eliminate options backwards."
    ],
    sections: [
      {
        id: "letter-shifting",
        heading: "A. Letter-Shifting & Composite Transform Patterns",
        html: `
          <ul class="rule-list">
            <li><strong>Constant shift:</strong> Every letter shifts by the same <code>±k</code> (e.g., <code>+3</code> Caesar shift).</li>
            <li><strong>Progressive shift:</strong> Position <code>i</code> shifts by <code>±i</code> (e.g., <code>+1, +2, +3, +4, +5</code>).</li>
            <li><strong>Alternating shift:</strong> Odd and even positions shift differently (e.g., <code>+2, −1, +2, −1</code>).</li>
            <li><strong>Conditional shift:</strong> Vowels (<code>A, E, I, O, U</code>) and consonants follow separate rules.</li>
            <li><strong>Composite transforms:</strong> Always check for <strong>whole-word reversal</strong>, half-word reversal, or pairwise swaps combined with shifting or opposite-letter mapping (<code>27 − pos</code>).</li>
          </ul>
          <p><em>Reference:</em> Use the exact <code>A=1 … Z=26</code> and Reverse <code>27 − pos</code> table from Topic 1.</p>
        `
      },
      {
        id: "substitution-number",
        heading: "B. Message Substitution & Letter-to-Number Coding",
        html: `
          <ul class="rule-list">
            <li><strong>Word/Message Substitution (Deciphering Codes):</strong>
              <ul>
                <li>Treat each sentence as a set of <code>{code tokens} ↔ {words}</code>.</li>
                <li><strong>Do NOT assume positional correspondence</strong> (the 1st code token does NOT automatically match the 1st English word).</li>
                <li>Intersect pairs of sentences to isolate common code-token ↔ word pairs, then subtract resolved pairs to unlock remaining tokens.</li>
              </ul>
            </li>
            <li><strong>Letter-to-Number Coding:</strong>
              <ul>
                <li>Common mappings: sum of forward positions (<code>Σp</code>), sum of reverse positions (<code>Σ(27 − p)</code>), product/average, vowel/consonant counts, or letter count × constant.</li>
              </ul>
              <div class="formula-box">Reverse Sum Identity Check:   Σ(27 − p) = 27 × (word length L) − Σp</div>
            </li>
          </ul>
        `
      },
      {
        id: "matrix-coding",
        heading: "C. Matrix Coding (5×5 Grid Representation)",
        html: `
          <ul class="rule-list">
            <li>Each character is encoded as a 2-digit coordinate <strong><code>[Row][Column]</code></strong> — <strong>Row FIRST, Column SECOND</strong>.</li>
            <li>Check row/column index ranges carefully (commonly Matrix I: <code>0–4</code>, Matrix II: <code>5–9</code>).</li>
            <li>Verify <strong>every single character</strong> of a candidate option; distractors typically break on just one middle letter or swap row and column (e.g., <code>04</code> vs. <code>40</code>).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Forgetting to reverse the word:</strong> Outputting the shifted/opposite string in forward order when the rule reverses the result (often planted as Option A).",
      "<strong>Assuming positional order in substitution coding:</strong> Matching word 1 to token 1 without cross-sentence intersection.",
      "<strong>Row-column reversal in Matrix Coding:</strong> Reading <code>(Col, Row)</code> instead of <code>(Row, Col)</code> (e.g., reading <code>04</code> as <code>40</code>).",
      "<strong>Forward sum instead of reverse sum:</strong> Not testing <code>27 − p</code> when forward position sums fail to match the example.",
      "<strong>Partial matrix verification:</strong> Checking only the first and last letters of an option and missing a single wrong middle coordinate."
    ],
    shortcuts: [
      "<strong>Two-example check:</strong> When a rule looks like vowel/consonant or reversal, test the first and last letters across both examples simultaneously before decoding the entire target word.",
      "<strong>Matrix backwards check:</strong> Verify from the <em>last letter backwards</em> (or least frequent letter first) — test writers frequently plant traps where hurried candidates stop checking.",
      "<strong>Reverse-sum shortcut:</strong> Use <code>27 × L − Σp</code> instead of looking up reverse indices one by one.",
      "<strong>Targeted intersection:</strong> In substitution coding, only intersect sentences that actually contain the target word."
    ],
    passages: [
      {
        id: "lr2-matrix-game",
        label: "Matrices for Question 6 (Matrix I: Rows/Cols 0–4 | Matrix II: Rows/Cols 5–9)",
        text: `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px;">
            <div class="table-wrap" style="margin:0;">
              <table>
                <thead><tr><th>Row\\Col</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
                <tbody>
                  <tr><td><strong>0</strong></td><td>A</td><td>E</td><td>L</td><td>N</td><td>S</td></tr>
                  <tr><td><strong>1</strong></td><td>S</td><td>A</td><td>E</td><td>L</td><td>N</td></tr>
                  <tr><td><strong>2</strong></td><td>N</td><td>S</td><td>A</td><td>E</td><td>L</td></tr>
                  <tr><td><strong>3</strong></td><td>L</td><td>N</td><td>S</td><td>A</td><td>E</td></tr>
                  <tr><td><strong>4</strong></td><td>E</td><td>L</td><td>N</td><td>S</td><td>A</td></tr>
                </tbody>
              </table>
            </div>
            <div class="table-wrap" style="margin:0;">
              <table>
                <thead><tr><th>Row\\Col</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr></thead>
                <tbody>
                  <tr><td><strong>5</strong></td><td>C</td><td>D</td><td>G</td><td>M</td><td>T</td></tr>
                  <tr><td><strong>6</strong></td><td>T</td><td>C</td><td>D</td><td>G</td><td>M</td></tr>
                  <tr><td><strong>7</strong></td><td>M</td><td>T</td><td>C</td><td>D</td><td>G</td></tr>
                  <tr><td><strong>8</strong></td><td>G</td><td>M</td><td>T</td><td>C</td><td>D</td></tr>
                  <tr><td><strong>9</strong></td><td>D</td><td>G</td><td>M</td><td>T</td><td>C</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style="margin:8px 0 0; font-size:12.5px; color:var(--text-muted);"><em>Example:</em> <code>E</code> can be represented by <code>01</code> or <code>12</code>, and <code>G</code> by <code>57</code> or <code>68</code> (Row first, Column second).</p>
        `
      }
    ],
    questions: [
      {
        id: "lr2-q1",
        difficulty: "Easy",
        prompt: "In a certain code language, SMART is written as TODVY. How is BRAIN written in the same code language?",
        options: { A: "CTDMS", B: "CTDNS", C: "CSCLQ", D: "CTDMR" },
        correct: "A",
        solution: "1. Map each letter of SMART and TODVY to forward positions (A=1 … Z=26):\n   • S(19)→T(20): +1 | M(13)→O(15): +2 | A(1)→D(4): +3 | R(18)→V(22): +4 | T(20)→Y(25): +5\n2. Rule identified: progressive shift +1, +2, +3, +4, +5 by letter index.\n3. Apply to BRAIN:\n   • B(2)+1 = 3 → C\n   • R(18)+2 = 20 → T\n   • A(1)+3 = 4 → D\n   • I(9)+4 = 13 → M\n   • N(14)+5 = 19 → S\n4. Resulting code: CTDMS.",
        distractors: [
          "Why B fails: 4th letter uses +5 (N) instead of +4 (M).",
          "Why C fails: Uses constant +1/+2 shifts instead of progressive +1..+5.",
          "Why D fails: 5th letter uses +4 (R) instead of +5 (S)."
        ],
        tip: "Options A, B, and D all start with CTD. Jump straight to the 4th and 5th letters: I(9)+4 = M, N(14)+5 = S, locking in CTDMS (A) immediately."
      },
      {
        id: "lr2-q2",
        difficulty: "Easy",
        prompt: "In a certain code language, 'pa ki lo' means 'bright morning sun', 'ki re tu' means 'warm bright day', and 'lo tu za' means 'sun warm sky'. What is the code for 'sky'?",
        options: { A: "lo", B: "tu", C: "re", D: "za" },
        correct: "D",
        solution: "1. List the three equations (order is NOT positional):\n   • Eq 1: {pa, ki, lo} ↔ {bright, morning, sun}\n   • Eq 2: {ki, re, tu} ↔ {warm, bright, day}\n   • Eq 3: {lo, tu, za} ↔ {sun, warm, sky}\n2. Intersect Eq 1 & Eq 2 → common token ki = bright.\n3. Intersect Eq 1 & Eq 3 → common token lo = sun.\n4. Intersect Eq 2 & Eq 3 → common token tu = warm.\n5. Eliminate resolved tokens from Eq 3: remaining token za = sky.\n6. Cross-check: pa = morning (Eq 1), re = day (Eq 2). Every mapping is uniquely 1-to-1.",
        distractors: [
          "Why A fails: lo appears in both Eq 1 and Eq 3, so lo = sun.",
          "Why B fails: tu appears in both Eq 2 and Eq 3, so tu = warm.",
          "Why C fails: re does not even appear in Eq 3 (re = day)."
        ],
        tip: "'sky' appears only in Eq 3. Eliminate every token from Eq 3 that repeats in Eq 1 or Eq 2 (lo in Eq 1, tu in Eq 2), leaving za in one step."
      },
      {
        id: "lr2-q3",
        difficulty: "Medium",
        prompt: "In a certain code language, MIND is coded as WMRN and STAR is coded as IZGH. How is CODE coded in the same language?",
        options: { A: "XLWV", B: "VWLX", C: "VWLY", D: "XLMW" },
        correct: "B",
        solution: "1. Opposite-letter pairs (27 − pos) of MIND (M=13, I=9, N=14, D=4) are: M→N, I→R, N→M, D→W → NRMW.\n   Reversing NRMW produces WMRN — exact match!\n2. Verify on STAR:\n   • Reverse STAR → RATS.\n   • Opposite (27 − pos): R(18)→I(9), A(1)→Z(26), T(20)→G(7), S(19)→H(8) → IZGH — exact match!\n3. Rule confirmed: Reverse the word, then replace each letter with its opposite (27 − pos).\n4. Apply to CODE:\n   • Reverse CODE → EDOC.\n   • Opposites: E(5)→V(22), D(4)→W(23), O(15)→L(12), C(3)→X(24) → VWLX.",
        distractors: [
          "Why A fails: Unreversed opposite-letter trap (XLWV is forward opposite of CODE).",
          "Why C fails: Last letter Y (25) breaks C(3)+Y(25)=28 ≠ 27.",
          "Why D fails: Both unreversed and uses M instead of L."
        ],
        tip: "Check the last letter of the input (E) mapped to opposite (V) placed first in the output. Only B and C start with V; checking the first letter (C → X) placed last immediately picks B (VWLX)."
      },
      {
        id: "lr2-q4",
        difficulty: "Medium",
        prompt: "In a certain code language, CAT is coded as 57 and DOG is coded as 55. How is LION coded in the same language?",
        options: { A: "50", B: "56", C: "58", D: "60" },
        correct: "C",
        solution: "1. First test sum of forward positions:\n   • CAT: 3 + 1 + 20 = 24 (≠ 57).\n   • DOG: 4 + 15 + 7 = 26 (≠ 55).\n2. Test sum of reverse positions (27 − p):\n   • CAT: (27−3) + (27−1) + (27−20) = 24 + 26 + 7 = 57 (Matches)\n   • DOG: (27−4) + (27−15) + (27−7) = 23 + 12 + 20 = 55 (Matches)\n3. Apply to LION:\n   • L(12)→15, I(9)→18, O(15)→12, N(14)→13.\n   • Sum: 15 + 18 + 12 + 13 = 58.\n4. Cross-check using 27 × L − Σp: 27 × 4 − (12 + 9 + 15 + 14) = 108 − 50 = 58.",
        distractors: [
          "Why A fails: 50 is the forward-sum trap (12 + 9 + 15 + 14 = 50).",
          "Why B fails: Arithmetic error (off by −2).",
          "Why D fails: Arithmetic error (off by +2)."
        ],
        tip: "Notice CAT: 24 + 57 = 81 = 27×3 and DOG: 26 + 55 = 81 = 27×3. So for any 4-letter word, simply compute 108 − forward sum (108 − 50 = 58)."
      },
      {
        id: "lr2-q5",
        difficulty: "Campus Placement",
        prompt: "In a certain code language, APPLE is coded as GKOOC and TRAIN is coded as MKCQS. How is CLOUD coded in the same language?",
        options: { A: "BKQWC", B: "CWQKB", C: "CWQJB", D: "CVPKB" },
        correct: "B",
        solution: "1. Notice the two Ps in APPLE appear consecutively as OO in GKOOC (positions 2–3 when reversed). Reverse both outputs to align with the input:\n   • APPLE vs COOKG: A→C (+2 vowel), P→O (−1 cons), P→O (−1 cons), L→K (−1 cons), E→G (+2 vowel).\n   • TRAIN vs SQCKM: T→S (−1 cons), R→Q (−1 cons), A→C (+2 vowel), I→K (+2 vowel), N→M (−1 cons).\n2. Rule confirmed: Vowels (A, E, I, O, U) shift +2, consonants shift −1, and the resulting string is reversed.\n3. Apply to CLOUD:\n   • C(3)−1 = B, L(12)−1 = K, O(15)+2 = Q, U(21)+2 = W, D(4)−1 = C → BKQWC.\n4. Reverse the intermediate string: CWQKB.",
        distractors: [
          "Why A fails: Unreversed intermediate string trap (BKQWC).",
          "Why C fails: Uses L−2 = J instead of L−1 = K.",
          "Why D fails: Shifts vowels O and U by +1 (P, V) instead of +2 (Q, W)."
        ],
        tip: "Immediately eliminate Option A (BKQWC) as the unreversed trap. Transform vowels first (O→Q, U→W), reversed → _WQ__, eliminating D. Finally L−1 = K eliminates C, confirming B (CWQKB)."
      },
      {
        id: "lr2-q6",
        difficulty: "Campus Placement",
        passageId: "lr2-matrix-game",
        prompt: "Using the two matrices above (first digit = row, second digit = column), identify the exact code sequence for the word GAME.",
        options: { A: "57, 11, 75, 04", B: "68, 22, 86, 34", C: "85, 33, 98, 40", D: "97, 00, 69, 12" },
        correct: "B",
        solution: "Check every option by looking up (Row, Col) in Matrix I (0–4) or Matrix II (5–9) for G-A-M-E:\n• Option A (57, 11, 75, 04): 57=G ✓, 11=A ✓, 75=M ✓, 04=S ✗ (expected E; trap reverses valid code 40).\n• Option B (68, 22, 86, 34): 68=G ✓, 22=A ✓, 86=M ✓, 34=E ✓ — ALL MATCH!\n• Option C (85, 33, 98, 40): 85=G ✓, 33=A ✓, 98=T ✗ (expected M), 40=E ✓.\n• Option D (97, 00, 69, 12): 97=M ✗ (expected G), 00=A ✓, 69=M ✓, 12=E ✓.",
        distractors: [
          "Why A fails: Last code 04 gives S (row-col reversal trap for 40 = E).",
          "Why C fails: 3rd code 98 gives T instead of M.",
          "Why D fails: 1st code 97 gives M instead of G."
        ],
        tip: "Check the last letter (E) backwards first to catch Option A (04 = S), then the 3rd letter (M) to catch Option C (98 = T), then the 1st letter (G) to catch Option D (97 = M). You reach B immediately."
      }
    ],
    flashcards: [
      { front: "Reverse Sum Shortcut", back: "Σ(27 − p) = 27 × L − Σp.\nTest reverse sum whenever forward position sums don't match." },
      { front: "Matrix Coding Order", back: "Always [Row][Column] — Row FIRST, Column SECOND.\nVerify options from the LAST letter backwards to catch traps fast." },
      { front: "Message Substitution Rule", back: "NEVER assume word 1 = token 1.\nIntersect sentences sharing the target word and cancel duplicates." },
      { front: "Composite Shift Check", back: "Look for repeated letters (e.g., PP → OO) to spot whole-word reversal + vowel/consonant or opposite mapping." }
    ]
  },
  {
    id: 3,
    slug: "blood-relations",
    title: "Blood Relations",
    shortTitle: "Blood Relations",
    weight: "9% (6 Qs)",
    readTime: "9 min read",
    summary: "Standard family-tree symbols, generation tiers (+2 to −2), 'only son' vs. 'only child', pointing-to-a-person breakdowns, and coded-relation shortcuts.",
    objectives: [
      "Draw unambiguous family trees with [+], [−], [?], = (spouse), — (sibling), and | (parent-child).",
      "Distinguish 'only son/daughter' from 'only child' and paternal from maternal links.",
      "Resolve 'pointing to a person' statements outward from 'my' without self-reference slips.",
      "Eliminate coded-relation options rapidly using gender and generation-gap weights."
    ],
    sections: [
      {
        id: "family-tree-notation",
        heading: "A. Standardized Family-Tree Notation & Tiers",
        html: `
          <ul class="rule-list">
            <li><strong>Gender:</strong> Male = <code>[+]</code>, Female = <code>[−]</code>, Unspecified = <code>[?]</code> (<strong>never assume gender from a person's name alone</strong> unless stated).</li>
            <li><strong>Spouse (married couple):</strong> Double horizontal line <code>=</code> (e.g., <code>P[+] = Q[−]</code>).</li>
            <li><strong>Siblings:</strong> Single horizontal line <code>—</code> (e.g., <code>R[+] — T[−]</code>).</li>
            <li><strong>Parent → Child:</strong> Vertical line <code>|</code> placing parent on the upper tier and child below.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Generation Tier</th><th>Relations</th></tr></thead>
              <tbody>
                <tr><td><strong>+2</strong></td><td>Grandparents (Paternal = father's side; Maternal = mother's side)</td></tr>
                <tr><td><strong>+1</strong></td><td>Parents, Uncles, Aunts, In-laws (parental)</td></tr>
                <tr><td><strong>0</strong></td><td>Self, Siblings, Cousins, Spouse, Brothers/Sisters-in-law</td></tr>
                <tr><td><strong>−1</strong></td><td>Children, Nephews, Nieces, Son/Daughter-in-law</td></tr>
                <tr><td><strong>−2</strong></td><td>Grandchildren</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "key-phrases",
        heading: "B. Key Phrases & Exact Translations",
        html: `
          <ul class="rule-list">
            <li><strong>"Only son/daughter of X":</strong> X has exactly <strong>one</strong> child of that gender (X may still have children of the <em>opposite</em> gender).</li>
            <li><strong>"Only child of X":</strong> X has exactly <strong>one</strong> child in total.</li>
            <li><strong>"P is the uncle/aunt of Q":</strong> Sibling of Q's parent (paternal if father's sibling; maternal if mother's sibling).</li>
            <li><strong>"Daughter-in-law / Son-in-law":</strong> Wife of a son / Husband of a daughter.</li>
            <li><strong>"Pointing to a person" method:</strong> Always break the quote at <strong>"my"</strong> and trace from the speaker outward step by step, resolving the inner noun phrase first.</li>
          </ul>
        `
      },
      {
        id: "coded-relations",
        heading: "C. Coded Relations Protocol",
        html: `
          <ul class="rule-list">
            <li>Decode every symbol left to right (and check carefully whether <code>P * Q</code> means <em>P is … of Q</em> or the reverse <em>Q is … of P</em>!).</li>
            <li>Build the tree link-by-link, labeling <code>[+]</code>/<code>[−]</code> only when the relation <strong>forces</strong> gender (e.g., in <code>A + B = A is brother of B</code>, <code>A</code> is <code>[+]</code>, while <code>B</code> remains <code>[?]</code>).</li>
          </ul>
          <div class="formula-box">Generation Weight Rule:
father / mother = +1   |   brother / sister / spouse = 0   |   son / daughter = −1
For "grandmother": sum from K to N MUST equal +2 AND K must be [−]!</div>
        `
      }
    ],
    traps: [
      "<strong>Reverse-order question wording:</strong> Confusing <em>\"How is A related to B?\"</em> (return A's role toward B) with <em>\"How is B related to A?\"</em>.",
      "<strong>Assuming gender of the final person or a name:</strong> Treating <code>E</code> as male in <em>D is brother of E</em>, or guessing gender from a name when unspecified.",
      "<strong>Paternal vs. Maternal swap:</strong> Missing whether the connecting parent is male (paternal) or female (maternal).",
      "<strong>\"Only son\" vs. \"Only child\":</strong> Assuming \"my father's only son\" rules out daughters (it does not — a woman speaking about her father's only son means her <strong>brother</strong>).",
      "<strong>Self-reference slip:</strong> For a <em>man</em> saying \"my father's only son\", the answer is <strong>himself</strong>; for a <em>woman</em>, it is her <strong>brother</strong>."
    ],
    shortcuts: [
      "<strong>Gender elimination first (Coded):</strong> If the question asks for \"maternal grandmother\", <code>K</code> must be <code>[−]</code> — instantly kill options where <code>K</code> is <code>[+]</code> or <code>[?]</code>.",
      "<strong>Generation-gap count (Coded):</strong> Sum operator weights (<code>+1, 0, −1</code>) and kill any option whose total gap doesn't match the target relation before drawing a tree.",
      "<strong>Anchor on married couples first</strong> in multi-generation puzzles to lock tiers and resolve in-law links immediately."
    ],
    questions: [
      {
        id: "lr3-q1",
        difficulty: "Easy",
        prompt: "Pointing to a photograph of a boy, Riya (a woman) said, \"He is the only son of my father's only daughter.\" How is the boy related to Riya?",
        options: { A: "Brother", B: "Nephew", C: "Son", D: "Cousin" },
        correct: "C",
        solution: "1. Identify speaker and gender: Riya [−].\n2. Resolve the innermost phrase \"my father's only daughter\": since Riya is female ([−]) and her father has only one daughter, that daughter is Riya herself.\n3. Substitute back into the quote: \"He is the only son of [Riya].\"\n4. Relation direction: \"How is the boy related to Riya?\" → The boy is Riya's Son.",
        distractors: [
          "Why A fails: Treats \"my father's only daughter\" as someone else or misses \"only son of\".",
          "Why B fails: Would require a second sibling/sister, which \"only daughter\" rules out.",
          "Why D fails: No aunt/uncle branch exists."
        ],
        tip: "Replace \"my father's only daughter\" with \"me\" whenever the speaker is female. The sentence collapses to \"He is the only son of me\" → Son."
      },
      {
        id: "lr3-q2",
        difficulty: "Easy",
        prompt: "A is the brother of B. C is the father of A. D is the brother of E. E is the daughter of B. Who is the uncle of D?",
        options: { A: "B", B: "C", C: "E", D: "A" },
        correct: "D",
        solution: "1. Build the family tree tier by tier:\n   • C[+] | A[+] — B[?] (C is father of A and B; B's gender is not given).\n   • B[?] | E[−] — D[+] (E is daughter of B and D is brother of E, so B is parent of both).\n2. Trace upward from D:\n   • B[?] is D's parent (+1 generation).\n   • A[+] is the brother of B[?], so A[+] is D's uncle (paternal if B is male, maternal if B is female — uncle either way!).",
        distractors: [
          "Why A fails: B is D's parent, not uncle.",
          "Why B fails: C is D's grandfather (Gen +2).",
          "Why C fails: E is D's sister (female, Gen 0)."
        ],
        tip: "Only male individuals in generation +1 relative to D can be D's uncle. E is female (Gen 0), C is Gen +2 (grandfather), and B is D's parent, leaving A as the sole valid option."
      },
      {
        id: "lr3-q3",
        difficulty: "Medium",
        prompt: "Pointing to a woman, Vikram (a man) said, \"The only daughter of her father is my wife's mother-in-law.\" How is Vikram related to the woman?",
        options: { A: "Mother", B: "Son", C: "Husband", D: "Brother" },
        correct: "B",
        solution: "1. Identify genders: Vikram [+] and the woman [−].\n2. Right-hand side (\"my wife's mother-in-law\"): Vikram's wife's mother-in-law is the mother of Vikram (spouse's husband's mother).\n3. Left-hand side (\"the only daughter of her father\"): since the person is a woman ([−]), her father's only daughter is the woman herself.\n4. Equate both sides: The woman = Vikram's mother.\n5. Check exact direction: \"How is Vikram related to the woman?\" → Vikram is her Son.",
        distractors: [
          "Why A fails: Reverse-order trap answering how the woman is related to Vikram (and Vikram is a man!).",
          "Why C fails: Confuses wife's mother with wife's mother-in-law.",
          "Why D fails: Generation gap is 1 (parent-child), not 0 (sibling)."
        ],
        tip: "Option A (Mother) is the reverse-order trap. Since the question asks how Vikram (a man) is related to her, eliminate A immediately."
      },
      {
        id: "lr3-q4",
        difficulty: "Medium",
        prompt: "In the expression A × B ÷ C − D + E, how is A related to E?",
        items: [
          "• P + Q means P is the brother of Q",
          "• P − Q means P is the sister of Q",
          "• P × Q means P is the father of Q",
          "• P ÷ Q means P is the mother of Q"
        ],
        options: { A: "Paternal grandfather", B: "Maternal grandfather", C: "Father", D: "Maternal uncle" },
        correct: "B",
        solution: "1. Decode left to right:\n   • A × B: A[+] is father of B[?]\n   • B ÷ C: B[−] is mother of C[?] (fixes B as female)\n   • C − D: C[−] is sister of D[?]\n   • D + E: D[+] is brother of E[?]\n2. Assemble tiers: Gen +2: A[+] | Gen +1: B[−] | Gen 0: C[−] — D[+] — E[?].\n3. B[−] is E's mother and A[+] is B's father → A is the maternal grandfather of E. (E's unspecified gender doesn't affect A's relation to E.)",
        distractors: [
          "Why A fails: B is female (mother via ÷), making A maternal, not paternal.",
          "Why C fails: Generation gap is +2, not +1.",
          "Why D fails: A is in generation +2 (grandfather), not +1 (uncle)."
        ],
        tip: "Sum generation weights from A to E: ×(+1) + ÷(+1) + −(0) + +(0) = +2 (eliminates C, D). Since B ÷ C makes B female, it must be maternal grandfather (B)."
      },
      {
        id: "lr3-q5",
        difficulty: "Campus Placement",
        prompt: "Seven members — P, Q, R, S, T, U, and V — belong to a three-generation family with exactly two married couples and no single parents. How is T related to V?",
        items: [
          "1. P is the father of T, and Q is the mother of R.",
          "2. P is married to Q, and R is the only son of P.",
          "3. T is the unmarried sister of R.",
          "4. S is the daughter-in-law of Q.",
          "5. U is the son of S, and V is the daughter of R."
        ],
        options: { A: "Maternal aunt", B: "Paternal aunt", C: "Sister-in-law", D: "Grandmother" },
        correct: "B",
        solution: "1. Gen +2 (clues 1–2): P[+] = Q[−] (Couple #1), parents of R and T.\n2. Gen +1 (clues 2–4): R[+] is the only son of P=Q; T[−] is the unmarried daughter; S[−] (daughter-in-law of Q) must be married to R[+] → R[+] = S[−] (Couple #2).\n3. Gen 0 (clue 5): U[+] (son of S) and V[−] (daughter of R) are siblings and children of R[+] = S[−].\n4. Verify constraints: 7 members (P,Q,R,S,T,U,V ✓), 3 generations ✓, 2 couples (P=Q, R=S ✓), no single parents (T unmarried, no kids ✓).\n5. R[+] is V's father and T[−] is R's sister → T is the paternal aunt of V.",
        distractors: [
          "Why A fails: Connecting parent R[+] is V's father (paternal), not mother (maternal).",
          "Why C fails: T is Gen +1 above V, not same generation.",
          "Why D fails: T is Gen +1 above V, not Gen +2."
        ],
        tip: "T is a female sibling in Gen +1 above V (eliminates C, D). Because V's blood parent on T's side is R[+] (father), T is paternal aunt (B)."
      },
      {
        id: "lr3-q6",
        difficulty: "Campus Placement",
        prompt: "Which of the following expressions definitely establishes that K is the maternal grandmother of N?",
        items: [
          "• X @ Y means X is the husband of Y",
          "• X # Y means X is the mother of Y",
          "• X $ Y means X is the sister of Y",
          "• X % Y means X is the son of Y"
        ],
        options: { A: "K # M @ L # N", B: "K # M # L $ N", C: "K # L $ M @ N", D: "K % M # L $ N" },
        correct: "B",
        solution: "Required: K[−], generation gap K→N = +2, connecting parent of N is female ([−]).\n• Option A (K # M @ L # N): K[−] mother of M[+], husband of L[−], mother of N → M is N's father, so K is PATERNAL grandmother (✗).\n• Option B (K # M # L $ N): K[−] mother of M[−], mother of L[−], sister of N → M[−] is also N's mother, so K is MATERNAL grandmother (✓).\n• Option C (K # L $ M @ N): K[−] is mother of L[−], sister of M[+], husband of N[−] → K is N's mother-in-law (gap +1, ✗).\n• Option D (K % M # L $ N): K[+] is son of M[−] (male! brother of N, ✗).",
        distractors: [
          "Why A fails: M is a husband ([+]), giving paternal grandmother.",
          "Why C fails: Generation gap is #(+1) + $(0) + @(0) = +1 (mother-in-law).",
          "Why D fails: K is male ([+]) via % (son)."
        ],
        tip: "Apply gender + gap elimination first: D fails gender (% makes K male); C fails gap (+1 ≠ +2). Between A and B, M is husband ([+]) in A (paternal) and mother ([−]) in B (maternal) → B."
      }
    ],
    flashcards: [
      { front: "Only Son vs. Only Child", back: "'Only son' allows daughters (1 male child total).\n'Only child' means exactly 1 child in total." },
      { front: "Reverse-Order Trap", back: "'How is A related to B?' asks for A's role toward B — always verify the subject's gender!" },
      { front: "Coded Relation Weights", back: "Father/Mother = +1 | Brother/Sister/Spouse = 0 | Son/Daughter = −1.\nSum must match target generation gap." },
      { front: "Never Guess Gender by Name", back: "Label unknown gender as [?] until a relation explicitly forces [+] or [−]." }
    ]
  }
];
