window.QA_TOPICS_1_3 = [
  {
    id: 1,
    slug: "number-system",
    title: "Number System (Divisibility, Unit Digit, Remainders, HCF & LCM)",
    shortTitle: "Number System",
    weight: "8% (6 Qs)",
    readTime: "10 min read",
    summary: "Divisibility rules (coprime splits like 72=8×9), unit-digit cyclicity (1, 2, 4 cycles), modular remainders, and HCF/LCM identities & fractions.",
    objectives: [
      "Apply divisibility tests for 2, 3, 4, 5, 8, 9, 10, 11 and coprime composites (6, 12, 72, 88).",
      "Compute unit digits of large powers using Cycle 1, Cycle 2, and Cycle 4 rules.",
      "Find remainders with modular arithmetic, negative remainders, and smallest power ≡ ±1.",
      "Use A×B = HCF×LCM (for 2 numbers), coprime pairs (Ha, Hb), fraction HCF/LCM, and LCM×k + R."
    ],
    sections: [
      {
        id: "divisibility-rules",
        heading: "A. Divisibility Rules & Coprime Splits",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Divisor</th><th>Exact Rule for Integer N</th></tr></thead>
              <tbody>
                <tr><td><strong>2 / 4 / 8</strong></td><td>Last <code>1 / 2 / 3</code> digits of N divisible by <code>2 / 4 / 8</code>.</td></tr>
                <tr><td><strong>3 / 9</strong></td><td>Sum of digits of N divisible by <code>3 / 9</code>.</td></tr>
                <tr><td><strong>5 / 10</strong></td><td>Last digit is <code>0 or 5</code> / last digit is <code>0</code>.</td></tr>
                <tr><td><strong>6 / 12 / 72 / 88</strong></td><td>Split into <strong>coprime factors</strong> (<code>6 = 2×3</code>, <code>12 = 3×4</code>, <code>72 = 8×9</code>, <code>88 = 8×11</code>) and check each separately.</td></tr>
                <tr><td><strong>11</strong></td><td><code>|(Sum of odd-position digits) − (Sum of even-position digits)|</code> is <code>0</code> or a multiple of <code>11</code>.</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Easy trick:</em> For 72 or 88, always check divisibility by <strong>8 first</strong> to pin down the units digit before checking 9 or 11.</p>
        `
      },
      {
        id: "unit-digit-cyclicity",
        heading: "B. Unit Digit Cyclicity (for aⁿ, n ≥ 1)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Cycle Length</th><th>Base Digits</th><th>Rule / Cycle Sequence</th></tr></thead>
              <tbody>
                <tr><td><strong>Cycle 1</strong></td><td><code>0, 1, 5, 6</code></td><td>Unit digit <strong>never changes</strong>.</td></tr>
                <tr><td><strong>Cycle 2</strong></td><td><code>4, 9</code></td><td><code>4^(odd) → 4</code>, <code>4^(even) → 6</code> &nbsp;|&nbsp; <code>9^(odd) → 9</code>, <code>9^(even) → 1</code>.</td></tr>
                <tr><td><strong>Cycle 4</strong></td><td><code>2, 3, 7, 8</code></td><td>Find <code>r = n mod 4</code>. If <code>r = 0</code>, use <strong>power 4</strong>; else use power <code>r</code>.<br/><code>2: 2,4,8,6</code> | <code>3: 3,9,7,1</code> | <code>7: 7,9,3,1</code> | <code>8: 8,4,2,6</code>.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="formula-box">Remainders &amp; Modular Arithmetic:
(a + b) mod d = ((a mod d) + (b mod d)) mod d
(a × b) mod d = ((a mod d) × (b mod d)) mod d
Negative remainder: if N ≡ −r (mod d), positive remainder = d − r
Parity identity: (aⁿ + bⁿ) is divisible by (a + b) when n is odd.</div>
        `
      },
      {
        id: "hcf-lcm-rules",
        heading: "C. HCF & LCM Core Formulas",
        html: `
          <ul class="rule-list">
            <li><strong>Two positive integers A and B:</strong> <code>A × B = HCF(A, B) × LCM(A, B)</code> (valid for <strong>2 numbers only</strong>!).</li>
            <li>If <code>HCF(A, B) = H</code>, write <code>A = Ha, B = Hb</code> where <code>HCF(a, b) = 1</code> (coprime), and <code>LCM(A, B) = H × a × b</code>.</li>
            <li><strong>Fractions:</strong>
              <ul>
                <li><code>HCF(a/b, c/d) = HCF(a, c) / LCM(b, d)</code></li>
                <li><code>LCM(a/b, c/d) = LCM(a, c) / HCF(b, d)</code></li>
              </ul>
            </li>
            <li><strong>Same remainder R when divided by x, y, z:</strong> <code>N = LCM(x, y, z) × k + R</code>.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Non-coprime split:</strong> Splitting 24 into 4 and 6 instead of coprime <strong>3 and 8</strong>.",
      "<strong>Power-zero error:</strong> Treating <code>n mod 4 = 0</code> as <code>a⁰ = 1</code> (fails for even bases: <code>2⁴ → 6</code>, not 1; <code>8⁴ → 6</code>, not 1!).",
      "<strong>3-number HCF×LCM trap:</strong> Applying <code>A × B = HCF × LCM</code> to 3+ numbers (invalid!).",
      "<strong>Ignoring coprimality / digit-length</strong> when listing factor pairs of <code>a × b = LCM / HCF</code>.",
      "<strong>Negative remainder trap:</strong> Reporting <code>−r</code> directly instead of adding divisor <code>d</code>."
    ],
    shortcuts: [
      "<strong>Composite divisibility order:</strong> Solve the last-digits rule (<code>8</code>) first, then digit-sum (<code>9</code> or <code>11</code>).",
      "<strong>Modular reduction:</strong> Rewrite <code>a^k ≡ ±1 (mod d)</code> for the smallest <code>k</code>, then reduce <code>n mod k</code>.",
      "<strong>Fast mod 4:</strong> Only divide the <em>last two digits</em> of exponent <code>n</code> by 4.",
      "<strong>LCM + extra divisor:</strong> Test options directly against the extra divisor (e.g., 11) and verify <code>(N − R)</code> is divisible by LCM."
    ],
    questions: [
      {
        id: "qa1-q1",
        difficulty: "Easy",
        prompt: "If the 6-digit number 742A84 is divisible by 9, what is the value of the single digit A (where 0 ≤ A ≤ 9)?",
        options: { A: "1", B: "2", C: "5", D: "7" },
        correct: "B",
        solution: "1. A number is divisible by 9 iff the sum of its digits is divisible by 9.\n2. Sum of digits: 7 + 4 + 2 + A + 8 + 4 = 25 + A.\n3. For 0 ≤ A ≤ 9, range of (25 + A) is [25, 34]. The only multiple of 9 in [25, 34] is 27.\n4. Set 25 + A = 27 → A = 2.\n5. Verification: 742284 ÷ 9 = 82476 (exact, remainder 0).",
        distractors: [
          "Why A fails: 25 + 1 = 26 (not divisible by 9).",
          "Why C fails: 25 + 5 = 30 (not divisible by 9).",
          "Why D fails: 25 + 7 = 32 (not divisible by 9)."
        ],
        tip: "Cast out nines as you scan: 7 + 2 = 9 (cancel). Remaining sum: 4 + 8 + 4 = 16 ≡ 7 (mod 9) → 7 + A = 9 → A = 2."
      },
      {
        id: "qa1-q2",
        difficulty: "Easy",
        prompt: "What is the unit digit of 7^253?",
        options: { A: "1", B: "3", C: "7", D: "9" },
        correct: "C",
        solution: "1. Cyclicity of 7: 7¹=7, 7²=49(9), 7³=343(3), 7⁴=2401(1), repeating every 4 powers.\n2. Divide 253 by 4: 253 = 4 × 63 + 1 → remainder r = 1.\n3. Unit digit of 7^253 matches 7¹ = 7.",
        distractors: [
          "Why A fails: Corresponds to remainder r = 0 (7⁴ → 1).",
          "Why B fails: Corresponds to remainder r = 3 (7³ → 3).",
          "Why D fails: Corresponds to remainder r = 2 (7² → 9)."
        ],
        tip: "Only divide the last two digits of the exponent by 4: 53 ÷ 4 leaves remainder 1 → unit digit is 7¹ = 7."
      },
      {
        id: "qa1-q3",
        difficulty: "Medium",
        prompt: "The HCF and LCM of two two-digit numbers are 14 and 210 respectively. What is the sum of the two numbers?",
        options: { A: "98", B: "112", C: "126", D: "224" },
        correct: "B",
        solution: "1. Let the two numbers be 14a and 14b with HCF(a, b) = 1.\n2. LCM = 14ab = 210 → ab = 210 ÷ 14 = 15.\n3. Coprime factor pairs (a, b) of 15:\n   • (1, 15) → 14 and 210 (reject: 210 is 3-digit!).\n   • (3, 5) → 42 and 70 (both 2-digit, valid!).\n4. Sum = 42 + 70 = 112 (verify: HCF(42,70)=14, LCM(42,70)=210).",
        distractors: [
          "Why A fails: 98 = 14 × 7 (no coprime pair of 15 sums to 7).",
          "Why C fails: 126 = 14 × 9 (no coprime pair of 15 sums to 9).",
          "Why D fails: Trap from adding HCF + LCM = 14 + 210 = 224."
        ],
        tip: "Sum must be a multiple of HCF = 14, and coprime pair (3, 5) gives 14 × (3 + 5) = 14 × 8 = 112."
      },
      {
        id: "qa1-q4",
        difficulty: "Medium",
        prompt: "What is the remainder when 2^83 is divided by 7?",
        options: { A: "1", B: "2", C: "4", D: "6" },
        correct: "C",
        solution: "1. Find smallest power of 2 giving ±1 mod 7: 2³ = 8 ≡ 1 (mod 7).\n2. Express 83 = 3 × 27 + 2 → 2^83 = (2³)^27 × 2².\n3. Substitute: 2^83 ≡ (1)^27 × 4 = 4 (mod 7).\n4. Since 0 ≤ 4 < 7, remainder = 4.",
        distractors: [
          "Why A fails: Corresponds to 83 mod 3 = 0 (2³ ≡ 1).",
          "Why B fails: Corresponds to 83 mod 3 = 1 (2¹ ≡ 2).",
          "Why D fails: Off-by-one / wrong modular cycle."
        ],
        tip: "Powers of 2 mod 7 cycle (2, 4, 1) every 3 steps. Since 83 mod 3 = 2, pick the 2nd term: 4."
      },
      {
        id: "qa1-q5",
        difficulty: "Campus Placement",
        prompt: "If the 9-digit number 785x3678y is divisible by 72, find the value of (3x − 2y).",
        options: { A: "8", B: "10", C: "12", D: "14" },
        correct: "B",
        solution: "1. Factor 72 = 8 × 9 (coprime).\n2. Divisibility by 8 (last 3 digits 78y): 780 ÷ 8 leaves remainder 4 → y = 4 uniquely (784 ÷ 8 = 98; next is 792 which alters tens digit).\n3. Divisibility by 9: sum = 7+8+5+x+3+6+7+8+4 = 48 + x. Only multiple of 9 in [48, 57] is 54 → x = 6.\n4. Compute 3x − 2y = 3(6) − 2(4) = 18 − 8 = 10.\n5. Check: 785636784 ÷ 8 = 98204598 and digit sum = 54.",
        distractors: [
          "Why A fails: Arithmetic slip (e.g., wrong x or y).",
          "Why C fails: Off by +2.",
          "Why D fails: Off by +4."
        ],
        tip: "Check 8 first to fix y=4. Then cancel 6+3=9 and 7+8+7+5=27, leaving 8+4+x = 12+x ≡ 0 (mod 9) → x = 6."
      },
      {
        id: "qa1-q6",
        difficulty: "Campus Placement",
        prompt: "Find the least 4-digit number which, when divided by 12, 15, and 18, leaves a remainder of 7 in each case, and is also exactly divisible by 11.",
        options: { A: "1087", B: "1987", C: "2167", D: "2347" },
        correct: "C",
        solution: "1. LCM(12, 15, 18) = 2² × 3² × 5 = 180 → N = 180k + 7.\n2. Divisible by 11: 180k + 7 ≡ 0 (mod 11). Since 180 ≡ 4 (mod 11), 4k + 7 ≡ 0 → 4k ≡ 4 → k ≡ 1 (mod 11).\n3. Values of k: 1, 12, 23, …\n   • k = 1 → 187 (3-digit, reject).\n   • k = 12 → 180(12) + 7 = 2167 (least 4-digit, accept!).\n4. Check: 2167−7 = 2160 (÷180=12), and |(2+6)−(1+7)| = 0 (divisible by 11).",
        distractors: [
          "Why A fails: 1087: |(1+8)−(0+7)| = 2 (not divisible by 11).",
          "Why B fails: 1987: |(1+8)−(9+7)| = 7 (not divisible by 11).",
          "Why D fails: 2347: |(2+4)−(3+7)| = 4 (not divisible by 11)."
        ],
        tip: "Test divisibility by 11 directly on the options: only 2167 gives |(2+6)−(1+7)| = 0 → done in 5 seconds!"
      }
    ],
    flashcards: [
      { front: "Unit Digit Cyclicity", back: "Cycle 1: 0,1,5,6 (same)\nCycle 2: 4 (4,6), 9 (9,1)\nCycle 4: 2,3,7,8 (r=0 ⇒ power 4!)" },
      { front: "Divisibility by 72 / 88", back: "Split into coprime factors: 72 = 8×9, 88 = 8×11.\nAlways solve the 8 rule FIRST to lock the units digit." },
      { front: "HCF & LCM of Fractions", back: "HCF(a/b, c/d) = HCF(a,c) / LCM(b,d).\nLCM(a/b, c/d) = LCM(a,c) / HCF(b,d)." },
      { front: "Negative Remainder Rule", back: "If N ≡ −r (mod d), positive remainder = d − r.\nNever report a negative remainder!" }
    ]
  },
  {
    id: 2,
    slug: "percentages",
    title: "Percentages",
    shortTitle: "Percentages",
    weight: "8% (6 Qs)",
    readTime: "9 min read",
    summary: "Fraction-to-percentage table, base-shift formulas, successive % change, constant-expenditure rule, exam mark gaps, and election invalid-vote logic.",
    objectives: [
      "Convert key fractions (1/2 through 1/12) to percentages effortlessly.",
      "Apply the Base-Shift formula (+x% vs. −x/(100+x)%) without reversing denominators.",
      "Solve successive changes and chained 'of the remaining' problems using multiplying fractions.",
      "Handle constant-expenditure, exam-score mark-gap, and election invalid-vote questions cleanly."
    ],
    sections: [
      {
        id: "percent-fractions",
        heading: "A. Core Definitions & Fraction-to-Percentage Table",
        html: `
          <ul class="rule-list">
            <li><code>x% of y = (x / 100) × y</code> &nbsp;|&nbsp; <code>Percentage Change = ((New − Old) / Old) × 100</code>.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fraction</th><th>1/2</th><th>1/3</th><th>1/4</th><th>1/5</th><th>1/6</th><th>1/7</th><th>1/8</th><th>1/9</th><th>1/11</th><th>1/12</th></tr></thead>
              <tbody>
                <tr><td><strong>Percent</strong></td><td>50%</td><td>33.33%</td><td>25%</td><td>20%</td><td>16.67%</td><td>14.28%</td><td>12.5%</td><td>11.11%</td><td>9.09%</td><td>8.33%</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "base-shift-successive",
        heading: "B. Base-Shift, Successive Change & Controlled Product",
        html: `
          <div class="formula-box">Base Shift:
If A is x% MORE than B  →  B is [x / (100 + x)] × 100% LESS than A.
If A is x% LESS than B  →  B is [x / (100 − x)] × 100% MORE than A.

Successive Percentage Change (+a%, then +b%):
Net change % = a + b + (a × b) / 100   (negative sign for decrease)
Multiplying form: Final = Initial × (1 + a/100) × (1 + b/100)

Controlled Product (Price × Consumption = Expenditure):
(New P / Old P) × (New Q / Old Q) = New E / Old E
If E unchanged &amp; Price +x%: reduce Q by [x / (100 + x)] × 100%</div>
        `
      }
    ],
    traps: [
      "<strong>Ignoring base shift:</strong> Assuming \"A is 25% more than B\" implies \"B is 25% less than A\" (it's <strong>20% less</strong>!).",
      "<strong>Linearly adding successive %:</strong> Treating sequential 20%, 25%, 30% spends as 75% instead of multiplying remaining fractions.",
      "<strong>Election base confusion:</strong> Mixing up <em>% of total voter list</em> vs. <em>% of votes polled</em> vs. <em>% of valid votes</em>.",
      "<strong>Exam mark-gap sign error:</strong> Subtracting a \"failed by\" score from passing marks instead of <strong>adding</strong> it."
    ],
    shortcuts: [
      "<strong>Multiplying fractions:</strong> For chained \"of the remaining\", chain <code>4/5 × 3/4 × 7/10 = 21/50</code>.",
      "<strong>Ratio step for clean %:</strong> If <code>+20% = +1/5</code>, write Old→New ratio directly.",
      "<strong>Exam mark-gap formula:</strong> <code>(p2 − p1)% of M = fail_gap + pass_surplus</code>."
    ],
    questions: [
      {
        id: "qa2-q1",
        difficulty: "Easy",
        prompt: "What is the value of 15% of 480 + 25% of 320?",
        options: { A: "142", B: "148", C: "152", D: "160" },
        correct: "C",
        solution: "1. 15% of 480 = (3/20) × 480 = 3 × 24 = 72.\n2. 25% of 320 = (1/4) × 320 = 80.\n3. Sum = 72 + 80 = 152.",
        distractors: [
          "Why A fails: Off by −10.",
          "Why B fails: Off by −4.",
          "Why D fails: Off by +8."
        ],
        tip: "Split 15% = 10% + 5%: 48 + 24 = 72. Add 1/4 of 320 (80) → 72 + 80 = 152."
      },
      {
        id: "qa2-q2",
        difficulty: "Easy",
        prompt: "If A's salary is 25% more than B's salary, by what percentage is B's salary less than A's salary?",
        options: { A: "16.67%", B: "20%", C: "25%", D: "30%" },
        correct: "B",
        solution: "1. Let B = 100 → A = 125.\n2. Difference = 25 on base A = 125.\n3. % less = (25/125) × 100 = (1/5) × 100 = 20%.",
        distractors: [
          "Why A fails: 16.67% corresponds to +20% (1/6).",
          "Why C fails: Symmetric base-shift trap (forgets denominator becomes 125).",
          "Why D fails: Overestimates difference."
        ],
        tip: "Base-shift rule: [25/(100+25)] × 100 = 20%. Or fraction step: +1/4 up → −1/5 (−20%) down."
      },
      {
        id: "qa2-q3",
        difficulty: "Medium",
        prompt: "The price of sugar increases by 20%. By what percentage should a household reduce its consumption so that the total expenditure on sugar increases by only 8%?",
        options: { A: "8%", B: "10%", C: "12%", D: "16.67%" },
        correct: "B",
        solution: "1. Initial P = 100, Q = 100 → E = 10,000.\n2. New P' = 120, desired E' = 10,800 (+8%).\n3. New Q' = 10,800 ÷ 120 = 90.\n4. Reduction = ((100 − 90)/100) × 100 = 10%.",
        distractors: [
          "Why A fails: Confuses expenditure change (8%) with consumption change.",
          "Why C fails: Subtracts 20% − 8% = 12% linearly (wrong!).",
          "Why D fails: 16.67% keeps expenditure constant (+0%), ignoring the allowed +8%."
        ],
        tip: "Multiplying factors: 1.20 × k = 1.08 → k = 1.08 / 1.20 = 0.90 → 10% reduction."
      },
      {
        id: "qa2-q4",
        difficulty: "Medium",
        prompt: "In an examination, a candidate scored 32% marks and failed by 16 marks. Another candidate scored 44% marks and obtained 32 marks more than the minimum passing marks. Find the maximum marks for the examination.",
        options: { A: "350", B: "400", C: "450", D: "500" },
        correct: "B",
        solution: "1. Passing marks P = 0.32M + 16 = 0.44M − 32.\n2. 0.44M − 0.32M = 16 + 32 → 0.12M = 48.\n3. M = 48 ÷ 0.12 = 400.\n4. Verify: 32% of 400 = 128 (+16=144); 44% of 400 = 176 (−32=144) ✓.",
        distractors: [
          "Why A fails: 12% of 350 = 42 ≠ 48.",
          "Why C fails: 12% of 450 = 54 ≠ 48.",
          "Why D fails: 12% of 500 = 60 ≠ 48."
        ],
        tip: "% gap = 44% − 32% = 12%; mark gap = 16 + 32 = 48. Since 12% = 48, 1% = 4 → 100% = 400."
      },
      {
        id: "qa2-q5",
        difficulty: "Campus Placement",
        prompt: "In an election between two candidates, 10% of the voters on the voter list did not cast their votes, and 60 votes were declared invalid. The winner secured 47% of the total voter list and won by 308 votes. Find the total number of voters on the voter list.",
        options: { A: "5,800", B: "6,200", C: "7,700", D: "9,200" },
        correct: "B",
        solution: "1. Let total voters = V. Polled = 0.90V; Valid = 0.90V − 60.\n2. Winner = 0.47V; Loser = (0.90V − 60) − 0.47V = 0.43V − 60.\n3. Margin = 0.47V − (0.43V − 60) = 0.04V + 60 = 308.\n4. 0.04V = 248 → V = 248 × 25 = 6,200.\n5. Check: Polled=5,580; Valid=5,520; Winner=2,914; Loser=2,606; Margin=308 ✓.",
        distractors: [
          "Why A fails: Arithmetic error on invalid-vote adjustment.",
          "Why C fails: Trap ignoring the 60 invalid votes (308 ÷ 0.04 = 7,700).",
          "Why D fails: Trap adding 60 instead of subtracting ((308+60) ÷ 0.04 = 9,200)."
        ],
        tip: "Subtract 60 from the margin right away: 4% of V = 308 − 60 = 248 → V = 248 × 25 = 6,200."
      },
      {
        id: "qa2-q6",
        difficulty: "Campus Placement",
        prompt: "A person spends 20% of his monthly income on rent. From the remaining amount, he spends 25% on food, and from the still remaining amount, he spends 30% on travel. If he is left with ₹21,000, what was his monthly income?",
        options: { A: "₹42,000", B: "₹48,000", C: "₹50,000", D: "₹84,000" },
        correct: "C",
        solution: "1. Remaining fractions: 80% = 4/5, 75% = 3/4, 70% = 7/10.\n2. Final remaining = I × (4/5) × (3/4) × (7/10) = (21/50)I.\n3. Set (21/50)I = 21,000 → I = 21,000 × (50/21) = ₹50,000.\n4. Verify: 50k → 40k → 30k → 21k ✓.",
        distractors: [
          "Why A fails: Divides 21,000 by 0.50 (wrong fraction).",
          "Why B fails: Arithmetic mistake.",
          "Why D fails: Linearly adds 20+25+30=75% and divides 21,000 by 0.25 = ₹84,000!"
        ],
        tip: "Chain remaining fractions: (4/5) × (3/4) × (7/10) = 21/50. 21 matches 21,000 → 1/50 = 1,000 → I = ₹50,000."
      }
    ],
    flashcards: [
      { front: "Base-Shift Rule", back: "+x% more ⇒ −x/(100+x) × 100% less.\n−x% less ⇒ +x/(100−x) × 100% more.\nExample: +25% up ⇒ −20% down." },
      { front: "Successive % Formula", back: "Net% = a + b + (a × b)/100.\nUse negative signs for decreases." },
      { front: "Exam Mark-Gap Shortcut", back: "(p2 − p1)% of Max Marks = fail_gap + pass_surplus." },
      { front: "Key Fractions to %", back: "1/6 = 16.67% | 1/7 = 14.28% | 1/8 = 12.5%\n1/9 = 11.11% | 1/11 = 9.09% | 1/12 = 8.33%." }
    ]
  },
  {
    id: 3,
    slug: "ratio-proportion-mixture",
    title: "Ratio, Proportion & Mixture/Alligation",
    shortTitle: "Ratio & Alligation",
    weight: "7% (6 Qs)",
    readTime: "9 min read",
    summary: "Ratio combination (Inverted-N), fourth/third/mean proportionals, Rule of Alligation, vessel-mixing with LCM, and repeated replacement.",
    objectives: [
      "Combine A : B and B : C cleanly using LCM / the Inverted-N shortcut.",
      "Compute fourth, third, and mean proportionals accurately.",
      "Apply Rule of Alligation (D − M) : (M − C) on cost prices and vessel fractions.",
      "Solve repeated-replacement problems and convert Milk:Total into Milk:Water."
    ],
    sections: [
      {
        id: "ratio-proportion",
        heading: "A. Ratio Combination & Proportionals",
        html: `
          <ul class="rule-list">
            <li><strong>Ratio Combination:</strong> Equalize the common term <code>B</code> using LCM (Inverted-N: <code>(a×b') : (b×b') : (b×c)</code>).</li>
            <li><strong>Proportion (<code>a : b :: c : d ⇔ a/b = c/d ⇔ ad = bc</code>):</strong>
              <ul>
                <li>Fourth proportional to <code>a, b, c</code>: <code>x = (b × c) / a</code>.</li>
                <li>Third proportional to <code>a, b</code>: <code>x = b² / a</code>.</li>
                <li>Mean proportional between <code>a</code> and <code>b</code>: <code>x = √(a × b)</code>.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "alligation-replacement",
        heading: "B. Rule of Alligation & Repeated Replacement",
        html: `
          <div class="formula-box">Rule of Alligation (cheaper C &lt; mean M &lt; dearer D):
(Quantity of C) / (Quantity of D) = (D − M) / (M − C)

Repeated Replacement (V = pure volume, x = drawn/replaced n times):
Final pure quantity = V × (1 − x / V)ⁿ
Fraction remaining  = (1 − x / V)ⁿ   ⇒   Milk : Water = num : (den − num)</div>
        `
      }
    ],
    traps: [
      "<strong>Reversing alligation ratio:</strong> Writing <code>(M − C) : (D − M)</code> instead of <strong><code>(D − M) : (M − C)</code></strong>.",
      "<strong>Mixing SP with CP:</strong> Always convert SP to CP (<code>CP = SP / (1 + Profit%)</code>) before alligation.",
      "<strong>Milk:Total vs. Milk:Water:</strong> If milk fraction is <code>64/125</code>, then <code>Milk : Water = 64 : (125 − 64) = 64 : 61</code>!",
      "<strong>Adding raw ratios:</strong> Never add vessel ratios without putting them over a common capacity / LCM denominator."
    ],
    shortcuts: [
      "<strong>Constant unit-shift:</strong> When both ratio terms shift by the same integer gap, equate that unit gap directly to the added constant!",
      "<strong>Clear fractions with LCM:</strong> Convert vessels to one-component fractions, multiply by LCM, then alligate clean integers.",
      "<strong>Simplify <code>x / V</code> first</strong> in repeated replacement (e.g., <code>16/80 = 1/5 → (4/5)³ = 64/125</code>)."
    ],
    questions: [
      {
        id: "qa3-q1",
        difficulty: "Easy",
        prompt: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
        options: { A: "2 : 4 : 5", B: "6 : 12 : 15", C: "8 : 12 : 15", D: "8 : 12 : 20" },
        correct: "C",
        solution: "1. Equalize common term B: LCM(3, 4) = 12.\n2. Scale A:B = (2×4):(3×4) = 8:12.\n3. Scale B:C = (4×3):(5×3) = 12:15.\n4. Combined: A : B : C = 8 : 12 : 15.",
        distractors: [
          "Why A fails: Unscaled concatenation.",
          "Why B fails: Scaled A by 3 instead of 4.",
          "Why D fails: Scaled C by 4 instead of 3."
        ],
        tip: "Inverted-N method: (2×4) : (3×4) : (3×5) = 8 : 12 : 15."
      },
      {
        id: "qa3-q2",
        difficulty: "Easy",
        prompt: "Find the fourth proportional to 6, 15, and 14.",
        options: { A: "28", B: "30", C: "35", D: "42" },
        correct: "C",
        solution: "1. 6 : 15 :: 14 : x → 6/15 = 14/x.\n2. x = (15 × 14) / 6 = 210 / 6 = 35.",
        distractors: [
          "Why A fails: Wrong ratio scaling.",
          "Why B fails: Arithmetic slip.",
          "Why D fails: 14 × 3 = 42 (uses 15/5 instead of 15/6)."
        ],
        tip: "Simplify first: 6/15 = 2/5. Since 14 = 2 × 7, x = 5 × 7 = 35."
      },
      {
        id: "qa3-q3",
        difficulty: "Medium",
        prompt: "The ratio of two numbers is 3 : 5. If 12 is added to each number, the new ratio becomes 5 : 7. Find the sum of the original two numbers.",
        options: { A: "32", B: "40", C: "48", D: "64" },
        correct: "C",
        solution: "1. (3x + 12)/(5x + 12) = 5/7 → 21x + 84 = 25x + 60 → 4x = 24 → x = 6.\n2. Original numbers: 18 and 30 → sum = 48.\n3. Verify: 30 : 42 = 5 : 7 ✓.",
        distractors: [
          "Why A fails: Uses x = 4.",
          "Why B fails: Uses x = 5.",
          "Why D fails: Uses x = 8."
        ],
        tip: "3:5 → 5:7 shifts BOTH terms by +2 units! So 2 units = 12 → 1 unit = 6 → sum = 8 units = 48."
      },
      {
        id: "qa3-q4",
        difficulty: "Medium",
        prompt: "In what ratio must rice costing ₹42 per kg be mixed with rice costing ₹54 per kg so that the resulting mixture is worth ₹46 per kg?",
        options: { A: "1 : 2", B: "2 : 1", C: "3 : 1", D: "1 : 3" },
        correct: "B",
        solution: "1. Cheaper C = 42, Dearer D = 54, Mean M = 46.\n2. Qty C : Qty D = (D − M) : (M − C) = (54 − 46) : (46 − 42) = 8 : 4 = 2 : 1.\n3. Check: (2×42 + 1×54)/3 = 138/3 = ₹46/kg ✓.",
        distractors: [
          "Why A fails: Reversed alligation ratio trap (1 : 2).",
          "Why C fails: Wrong mean distance.",
          "Why D fails: Both reversed and wrong."
        ],
        tip: "46 is closer to 42 (gap 4) than 54 (gap 8), so you need MORE of the cheaper rice → kills A and D immediately."
      },
      {
        id: "qa3-q5",
        difficulty: "Campus Placement",
        prompt: "A container holds 80 liters of pure milk. 16 liters of milk are drawn out and replaced with water. This process is repeated two more times (3 operations in total). What is the ratio of milk to water in the final mixture?",
        options: { A: "16 : 9", B: "64 : 61", C: "64 : 125", D: "61 : 64" },
        correct: "B",
        solution: "1. Fraction removed per step = 16/80 = 1/5 → remaining = 4/5.\n2. After n = 3 operations: Milk / Total = (4/5)³ = 64/125.\n3. Water parts = 125 − 64 = 61 → Milk : Water = 64 : 61.",
        distractors: [
          "Why A fails: Only n = 2 operations ((4/5)² = 16/25 → 16:9).",
          "Why C fails: Reports Milk : Total (64 : 125) instead of Milk : Water!",
          "Why D fails: Reverses ratio to Water : Milk (61 : 64)."
        ],
        tip: "Never compute liters for a ratio! (1 − 16/80)³ = (4/5)³ = 64/125 → 64 : (125 − 64) = 64 : 61."
      },
      {
        id: "qa3-q6",
        difficulty: "Campus Placement",
        prompt: "Two vessels A and B contain milk and water in the ratios 5 : 3 and 2 : 3 respectively. In what ratio must the mixtures from A and B be mixed to obtain a new mixture containing half milk and half water (1 : 1)?",
        options: { A: "4 : 5", B: "5 : 4", C: "3 : 2", D: "2 : 3" },
        correct: "A",
        solution: "1. Milk fractions: A = 5/8, B = 2/5, Target = 1/2.\n2. Common denominator LCM(8, 5, 2) = 40: A = 25/40, B = 16/40, Target = 20/40.\n3. Alligation on numerators (16 < 20 < 25): A : B = (20 − 16) : (25 − 20) = 4 : 5.\n4. Check: 4 L of A (2.5M, 1.5W) + 5 L of B (2M, 3W) = 4.5M : 4.5W (1:1) ✓.",
        distractors: [
          "Why B fails: Reversed vessel ratio (5 : 4).",
          "Why C fails: Arithmetic error on fractions.",
          "Why D fails: Arithmetic error."
        ],
        tip: "Multiply by LCM = 40 right away → (25, 16, 20) → cross-differences (20 − 16) : (25 − 20) = 4 : 5."
      }
    ],
    flashcards: [
      { front: "Rule of Alligation", back: "Cheaper C : Dearer D = (D − M) : (M − C).\nAlways convert SP to CP before mixing!" },
      { front: "Repeated Replacement", back: "Final Pure = V × (1 − x/V)ⁿ.\nMilk : Water = num : (den − num)." },
      { front: "Inverted-N Ratio Shortcut", back: "From a:b and b':c → (a×b') : (b×b') : (b×c)." },
      { front: "3 Proportionals", back: "Fourth: bc/a | Third: b²/a | Mean: √(ab)." }
    ]
  }
];
