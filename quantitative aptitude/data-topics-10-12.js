window.QA_TOPICS_10_12 = [
  {
    id: 10,
    slug: "probability",
    title: "Probability",
    shortTitle: "Probability",
    weight: "7% (6 Qs)",
    readTime: "8 min read",
    summary: "Classical, complement (1−P(none)), addition (subtract overlap!), dependent/without-replacement draws, combinations ratio, and Bayes' Theorem.",
    objectives: [
      "Compute P(E), unions P(A∪B) without double-counting overlaps, and 'at least one' complements.",
      "Decrement both numerator and denominator for without-replacement draws (or use C(k,r)/C(N,r)).",
      "Multiply by permutation factor (e.g., 3! = 6) when sequentially drawing different items.",
      "Solve Bayes' Theorem rapidly using a concrete 1,000-item population table."
    ],
    sections: [
      {
        id: "prob-core",
        heading: "A. Core Probability & Bayes' Theorem Formulas",
        html: `
          <div class="formula-box">Classical:        P(E) = Favorable / Total   (0 ≤ P(E) ≤ 1)
Complement:       P(at least one) = 1 − P(none) = 1 − Π(1 − pᵢ)
Addition Rule:    P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
Independent:      P(A ∩ B) = P(A) × P(B)
Dependent (no r): P(A ∩ B) = P(A) × P(B | A)
Bayes' Theorem:   P(Mᵢ | D) = [P(Mᵢ) × P(D | Mᵢ)] / Σ[P(Mⱼ) × P(D | Mⱼ)]</div>
        `
      }
    ],
    traps: [
      "<strong>Double-counting overlap:</strong> Adding <code>P(A)+P(B)</code> without subtracting <code>P(A∩B)</code> (e.g., King of Hearts!).",
      "<strong>Replacement confusion:</strong> Forgetting to decrement both numerator and denominator without replacement.",
      "<strong>Missing permutation factor:</strong> In sequential draws for <em>different</em> items (1R, 1G, 1B), forgetting <code>× 3! = 6</code>.",
      "<strong>Bayes priors trap:</strong> Ignoring prior probabilities (60% vs. 40%) or reporting <code>P(M1|D)</code> instead of <code>P(M2|D)</code>."
    ],
    shortcuts: [
      "<strong>Use <code>C(k,r) / C(N,r)</code></strong> for unordered without-replacement draws so you never miss ordering multipliers.",
      "<strong>Bayes 1,000-item trick:</strong> Turn decimals into integer counts (600×2%=12, 400×5%=20 → 20/32 = 5/8)!",
      "<strong>Two-dice triangle:</strong> Sum counts peak at 7 (6 ways): <code>6→5, 7→6, 8→5</code>."
    ],
    questions: [
      {
        id: "qa10-q1",
        difficulty: "Easy",
        prompt: "Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the numbers on the top faces is 8?",
        options: { A: "1/9", B: "5/36", C: "1/6", D: "7/36" },
        correct: "B",
        solution: "1. Total = 6×6 = 36.\n2. Favorable: (2,6), (3,5), (4,4), (5,3), (6,2) = 5.\n3. P = 5/36.",
        distractors: [
          "Why A fails: 4/36 (misses one pair, e.g., (4,4)).",
          "Why C fails: 6/36 is sum = 7.",
          "Why D fails: 7/36 exceeds max possible (6/36)."
        ],
        tip: "Two-dice sum counts peak at 7 (6 ways): 6→5, 7→6, 8→5 → 5/36."
      },
      {
        id: "qa10-q2",
        difficulty: "Easy",
        prompt: "A single card is drawn at random from a standard well-shuffled deck of 52 playing cards. What is the probability that it is either a king or a heart?",
        options: { A: "1/4", B: "4/13", C: "17/52", D: "1/13" },
        correct: "B",
        solution: "1. P(K) = 4/52, P(H) = 13/52, P(K∩H) = 1/52 (King of Hearts).\n2. P(K∪H) = (4 + 13 − 1)/52 = 16/52 = 4/13.",
        distractors: [
          "Why A fails: 13/52 is hearts only.",
          "Why C fails: Trap forgetting to subtract King of Hearts overlap (17/52).",
          "Why D fails: 4/52 is kings only."
        ],
        tip: "Subtract the 1 overlap card (King of Hearts): 16/52 = 4/13."
      },
      {
        id: "qa10-q3",
        difficulty: "Medium",
        prompt: "A bag contains 5 red balls, 4 blue balls, and 3 green balls. Two balls are drawn at random without replacement. What is the probability that both balls are red?",
        options: { A: "5/33", B: "25/144", C: "5/36", D: "10/33" },
        correct: "A",
        solution: "1. Total = 12. P = (5/12) × (4/11) = 20/132 = 5/33.\n2. Verify via C: C(5,2)/C(12,2) = 10/66 = 5/33 ✓.",
        distractors: [
          "Why B fails: Replacement trap (5/12)² = 25/144.",
          "Why C fails: Doesn't decrement denominator (12→11).",
          "Why D fails: Doubles the correct answer."
        ],
        tip: "Cancel 4 into 12 early: (5/3) × (1/11) = 5/33."
      },
      {
        id: "qa10-q4",
        difficulty: "Medium",
        prompt: "The probability that A solves a problem is 2/3 and the probability that B solves the same problem is 3/4. If they attempt it independently, what is the probability that the problem is solved?",
        options: { A: "1/2", B: "5/6", C: "11/12", D: "1/12" },
        correct: "C",
        solution: "1. P(A fails) = 1/3; P(B fails) = 1/4.\n2. P(both fail) = (1/3)(1/4) = 1/12.\n3. P(solved) = 1 − 1/12 = 11/12.",
        distractors: [
          "Why A fails: P(both solve) = (2/3)(3/4) = 1/2.",
          "Why B fails: Wrong arithmetic.",
          "Why D fails: P(neither solves) = 1/12 (forgot 1 − )."
        ],
        tip: "Solved = 1 − P(both fail) = 1 − (1/3)(1/4) = 11/12."
      },
      {
        id: "qa10-q5",
        difficulty: "Campus Placement",
        prompt: "A box contains 4 red, 5 green, and 6 blue marbles. Three marbles are drawn at random without replacement. What is the probability that all three marbles are of different colors?",
        options: { A: "4/91", B: "12/91", C: "24/91", D: "4/15" },
        correct: "C",
        solution: "1. Total = 15 → C(15, 3) = (15×14×13)/6 = 455.\n2. Favorable = C(4,1)×C(5,1)×C(6,1) = 120.\n3. P = 120/455 = 24/91.",
        distractors: [
          "Why A fails: Sequential trap (4/15)(5/14)(6/13) = 4/91 (forgot × 3! = 6!).",
          "Why B fails: Multiplied by 3 instead of 3! = 6.",
          "Why D fails: Arithmetic error."
        ],
        tip: "Always use C(4,1)C(5,1)C(6,1) / C(15,3) = 120/455 = 24/91 so you never drop 3! = 6."
      },
      {
        id: "qa10-q6",
        difficulty: "Campus Placement",
        prompt: "A factory has two machines, M1 and M2. Machine M1 produces 60% of the total output and 2% of its items are defective. Machine M2 produces 40% of the total output and 5% of its items are defective. If an item selected at random is found to be defective, what is the probability that it was produced by Machine M2?",
        options: { A: "3/8", B: "2/5", C: "5/8", D: "5/7" },
        correct: "C",
        solution: "1. P(M1∩D) = 0.60×0.02 = 0.012; P(M2∩D) = 0.40×0.05 = 0.020.\n2. P(D) = 0.032.\n3. P(M2|D) = 0.020 / 0.032 = 20/32 = 5/8.",
        distractors: [
          "Why A fails: Reports P(M1|D) = 12/32 = 3/8 instead of M2.",
          "Why B fails: Reports prior P(M2) = 2/5.",
          "Why D fails: Ignores priors (5/(2+5) = 5/7)."
        ],
        tip: "Imagine 1,000 items: M1→12 def, M2→20 def. Share from M2 = 20/(12+20) = 5/8."
      }
    ],
    flashcards: [
      { front: "Bayes 1,000-Item Trick", back: "Convert priors & defect rates into integers out of 1,000, then take Target / Total Defectives." },
      { front: "At Least One Rule", back: "P(at least one) = 1 − Π(1 − pᵢ)." },
      { front: "Addition Rule", back: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\nAlways subtract overlap (e.g., King of Hearts)." },
      { front: "Sequential Distinct Draws", back: "Multiply single-order probability by k! — OR just use C(k₁,1)C(k₂,1)… / C(N,k)." }
    ]
  },
  {
    id: 11,
    slug: "ages-partnerships",
    title: "Ages & Partnerships",
    shortTitle: "Ages & Partnerships",
    weight: "7% (6 Qs)",
    readTime: "8 min read",
    summary: "Constant age-difference law, shifting sums by n×k, equal-step ratio shifts, and Capital × Time multi-segment partnership splits.",
    objectives: [
      "Shift sums of n people's ages correctly by ±(n × k) across k years.",
      "Use the equal-step ratio jump shortcut (Δu units = total elapsed years).",
      "Compute partnership profit ratios strictly using Σ(Capital × Active Months).",
      "Keep small ratio integers and simplify segment lengths (e.g., 4, 8, 12 → 1, 2, 3)."
    ],
    sections: [
      {
        id: "ages-partnerships-core",
        heading: "A. Core Age & Partnership Frameworks",
        html: `
          <ul class="rule-list">
            <li><strong>Ages:</strong>
              <ul>
                <li>Age <strong>difference</strong> between any two people stays <strong>constant</strong> forever.</li>
                <li>Moving <code>k</code> years forward/backward shifts the <strong>sum of n people</strong> by <strong><code>±(n × k)</code></strong>.</li>
                <li>Anchor every equation to <strong>one clear point in time</strong> (present or first ratio year).</li>
              </ul>
            </li>
            <li><strong>Partnerships:</strong>
              <div class="formula-box">Profit Ratio = Capital × Time   (mid-year changes: C₁T₁ + C₂T₂ + …)
Partner Share = (Partner's Ratio Units / Sum of All Units) × Total Profit</div>
            </li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Single-person sum shift:</strong> Adding/subtracting <code>k</code> once instead of <strong><code>2k</code></strong> for two people.",
      "<strong>Reference-year answer trap:</strong> Giving the age <em>6 years ago</em> or <em>present age</em> when asked for <em>6 years from now</em>.",
      "<strong>Ignoring time in partnerships:</strong> Dividing profit by capital alone when someone joins after <code>m</code> months (<code>Time = 12 − m</code>).",
      "<strong>Multiplying changed capital by 12 months</strong> instead of only the <strong>remaining</strong> months."
    ],
    shortcuts: [
      "<strong>Equal-step age ratio:</strong> If <code>a:b → c:d</code> has <code>c−a = d−b = Δu</code>, equate <code>Δu</code> directly to <code>past_gap + future_gap</code>.",
      "<strong>Small integer capitals &amp; month GCD:</strong> Replace <code>4, 8, 12</code> months by <code>1, 2, 3</code>!"
    ],
    questions: [
      {
        id: "qa11-q1",
        difficulty: "Easy",
        prompt: "The ratio of the present ages of A and B is 4 : 5. Five years from now, the sum of their ages will be 55 years. What is A's present age?",
        options: { A: "16 years", B: "20 years", C: "22.5 years", D: "25 years" },
        correct: "B",
        solution: "1. Present sum = 55 − (5 + 5) = 45.\n2. 4x + 5x = 45 → x = 5.\n3. A = 4 × 5 = 20 years.",
        distractors: [
          "Why A fails: Uses x = 4.",
          "Why C fails: Subtracts 5 only once (50 ÷ 9 × 4 ≈ 22.5).",
          "Why D fails: Reports B's present age (25)."
        ],
        tip: "Subtract 5 for EACH person (55 − 10 = 45). 4/(4+5) × 45 = 20."
      },
      {
        id: "qa11-q2",
        difficulty: "Easy",
        prompt: "A and B invest ₹24,000 and ₹36,000 respectively in a business for one full year. If the total profit at the end of the year is ₹25,000, what is B's share of the profit?",
        options: { A: "₹10,000", B: "₹12,500", C: "₹15,000", D: "₹18,000" },
        correct: "C",
        solution: "1. Equal time → A : B = 24,000 : 36,000 = 2 : 3 (5 parts).\n2. B's share = (3/5) × 25,000 = ₹15,000.",
        distractors: [
          "Why A fails: A's share (₹10,000).",
          "Why B fails: Equal 50/50 split.",
          "Why D fails: Arithmetic error."
        ],
        tip: "Ratio 2:3 → 3/5 of 25,000 = ₹15,000."
      },
      {
        id: "qa11-q3",
        difficulty: "Medium",
        prompt: "6 years ago, the ratio of the ages of Kunal and Sagar was 6 : 5. 4 years from now, the ratio of their ages will be 11 : 10. What is Sagar's present age?",
        options: { A: "14 years", B: "16 years", C: "18 years", D: "20 years" },
        correct: "B",
        solution: "1. 6 yrs ago: 6x, 5x → 4 yrs from now (+10 yrs): (6x+10)/(5x+10) = 11/10 → x = 2.\n2. Sagar's present age = 5(2) + 6 = 16 years.",
        distractors: [
          "Why A fails: Off by −2.",
          "Why C fails: Reports Kunal's present age (18).",
          "Why D fails: Reports Sagar's age 4 yrs from now (20)."
        ],
        tip: "Both shift +5 units (6→11, 5→10) over 6+4 = 10 yrs → 1 unit = 2 yrs → Sagar 6 yrs ago = 10 → present = 16."
      },
      {
        id: "qa11-q4",
        difficulty: "Medium",
        prompt: "A starts a business with ₹30,000. After 4 months, B joins him with ₹50,000. At the end of the year (12 months), if the total profit is ₹38,000, what is A's share of the profit?",
        options: { A: "₹14,250", B: "₹16,000", C: "₹18,000", D: "₹20,000" },
        correct: "C",
        solution: "1. A: 30,000 × 12 = 360k; B: 50,000 × 8 = 400k.\n2. Ratio A : B = 36 : 40 = 9 : 10 (19 parts).\n3. A's share = (9/19) × 38,000 = ₹18,000.",
        distractors: [
          "Why A fails: Ignores time (3/8 × 38,000 = ₹14,250).",
          "Why B fails: Arithmetic slip.",
          "Why D fails: B's share (₹20,000)."
        ],
        tip: "Drop zeros early: (3×12) : (5×8) = 36 : 40 = 9 : 10 → 9 × 2,000 = ₹18,000."
      },
      {
        id: "qa11-q5",
        difficulty: "Campus Placement",
        prompt: "A, B, and C enter into a partnership with initial capitals in the ratio 4 : 5 : 6. After 4 months, A increases his capital by 50%, and B withdraws 20% of his capital. If the total profit at the end of 1 year (12 months) is ₹94,000, what is B's share of the profit?",
        options: { A: "₹26,000", B: "₹31,333", C: "₹32,000", D: "₹36,000" },
        correct: "A",
        solution: "1. Segments: 4 mos & 8 mos (ratio 1 : 2 : 3 with C's 12 mos).\n2. A = 4(1) + 6(2) = 16; B = 5(1) + 4(2) = 13; C = 6(3) = 18.\n3. Sum = 47 parts → 1 part = 94,000 ÷ 47 = ₹2,000.\n4. B's share = 13 × 2,000 = ₹26,000.",
        distractors: [
          "Why B fails: Equal 1/3 split ignoring capitals/changes.",
          "Why C fails: A's share (₹32,000).",
          "Why D fails: C's share (₹36,000)."
        ],
        tip: "Replace months (4, 8, 12) with (1, 2, 3): A=16, B=13, C=18 → 13/47 × 94k = ₹26,000."
      },
      {
        id: "qa11-q6",
        difficulty: "Campus Placement",
        prompt: "The sum of the present ages of a father and his son is 60 years. Six years ago, the father's age was 5 times the age of the son. What will be the son's age 6 years from now?",
        options: { A: "14 years", B: "18 years", C: "20 years", D: "22 years" },
        correct: "C",
        solution: "1. f + s = 60; f − 6 = 5(s − 6) → 54 − s = 5s − 30 → 6s = 84 → s = 14 (present).\n2. Son's age 6 yrs from now = 14 + 6 = 20 years.",
        distractors: [
          "Why A fails: Trap reporting present age (14) instead of +6 yrs.",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Off by +2 yrs."
        ],
        tip: "Shift sum back 6 yrs: 60 − 12 = 48. Ratio 5:1 (6 parts) → son = 8. Add 12 (6 to present + 6 future) → 20."
      }
    ],
    flashcards: [
      { front: "Age Sum Shift Rule", back: "Moving k years shifts sum of n people by ±(n × k).\nAge difference between 2 people NEVER changes." },
      { front: "Equal-Step Ratio Jump", back: "If a:b → c:d has equal jump Δu, equate Δu = total elapsed years." },
      { front: "Partnership Profit Ratio", back: "Always Capital × Active Months.\nVarying capital: C₁T₁ + C₂T₂ + …" },
      { front: "Segment Month GCD", back: "Replace (4, 8, 12) months with (1, 2, 3) to simplify instantly!" }
    ]
  },
  {
    id: 12,
    slug: "linear-quadratic-equations",
    title: "Linear & Quadratic Equations (Algebra basics)",
    shortTitle: "Linear & Quadratic Eq.",
    weight: "7% (6 Qs)",
    readTime: "8 min read",
    summary: "Simultaneous linear consistency rules, quadratic formula & discriminant (D), Vieta's formulas (α+β, αβ), and x + 1/x reciprocal identities.",
    objectives: [
      "Solve 1-variable and 2-variable linear systems cleanly and check consistency conditions.",
      "Apply the quadratic formula and discriminant rules (D > 0, D = 0, D < 0) with a ≠ 0 checks.",
      "Compute α² + β² directly using Vieta's formulas without solving for roots.",
      "Transform x² − kx + 1 = 0 into x + 1/x = k to evaluate k² − 2 and k³ − 3k."
    ],
    sections: [
      {
        id: "linear-quadratic-core",
        heading: "A. Linear Systems, Quadratics & Vieta's Formulas",
        html: `
          <div class="formula-box">Linear System (a₁x + b₁y = c₁, a₂x + b₂y = c₂):
  Unique: a₁/a₂ ≠ b₁/b₂ | None: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Infinite: all equal

Quadratic (ax² + bx + c = 0, a ≠ 0):
  x = [−b ± √(b² − 4ac)] / (2a)   |   D = b² − 4ac
  D &gt; 0: 2 distinct real | D = 0: real &amp; equal | D &lt; 0: no real roots

Vieta's Formulas &amp; Core Identities:
  α + β = −b / a   |   αβ = c / a   |   α² + β² = (α + β)² − 2αβ
  If x + 1/x = k:   x² + 1/x² = k² − 2   |   x³ + 1/x³ = k³ − 3k</div>
        `
      }
    ],
    traps: [
      "<strong>Sign errors:</strong> Expanding <code>−(x − a)</code> or dropping the minus sign in <code>α + β = −b/a</code>.",
      "<strong>Forgetting to divide by <code>a</code></strong> in Vieta's formulas.",
      "<strong>Zero leading coefficient / dropped root:</strong> Dropping a second root when solving <code>D = 0</code> for <code>k</code>, or keeping <code>k = 0</code> (breaks quadratic).",
      "<strong>Adding +3k instead of subtracting −3k</strong> in <code>x³ + 1/x³ = k³ − 3k</code>."
    ],
    shortcuts: [
      "<strong>Factor directly:</strong> For <code>x² − Sx + P = 0</code>, spot integers summing to <code>S</code> and multiplying to <code>P</code>.",
      "<strong>Divide by x:</strong> In <code>x² − kx + 1 = 0</code>, get <code>x + 1/x = k</code> instantly.",
      "<strong>Cross-check (x, y)</strong> in the unused second equation to catch sign slips."
    ],
    questions: [
      {
        id: "qa12-q1",
        difficulty: "Easy",
        prompt: "If 3(2x − 4) + 5 = 2(x + 7) − 1, what is the value of x?",
        options: { A: "3", B: "4", C: "5", D: "6" },
        correct: "C",
        solution: "1. LHS = 6x − 7; RHS = 2x + 13.\n2. 4x = 20 → x = 5.\n3. Verify: 3(6)+5 = 23 and 2(12)−1 = 23 ✓.",
        distractors: [
          "Why A fails: LHS=11, RHS=19.",
          "Why B fails: LHS=17, RHS=21.",
          "Why D fails: LHS=29, RHS=25."
        ],
        tip: "Plug options directly to verify x = 5 in seconds."
      },
      {
        id: "qa12-q2",
        difficulty: "Easy",
        prompt: "Find the roots of the quadratic equation x² − 9x + 20 = 0.",
        options: { A: "−4, −5", B: "4, 5", C: "2, 10", D: "−4, 5" },
        correct: "B",
        solution: "1. Factors of +20 summing to −9: −4 and −5.\n2. (x − 4)(x − 5) = 0 → x = 4, 5.",
        distractors: [
          "Why A fails: Negative roots give +9x, not −9x.",
          "Why C fails: 2 + 10 = 12 ≠ 9.",
          "Why D fails: Product (−4)(5) = −20 ≠ +20."
        ],
        tip: "Since b < 0 and c > 0, BOTH roots must be positive (kills A, D), and 2+10 ≠ 9 kills C."
      },
      {
        id: "qa12-q3",
        difficulty: "Medium",
        prompt: "Given the simultaneous equations 3x + 2y = 19 and 5x − 3y = 19, find the value of (x² − y²).",
        options: { A: "19", B: "21", C: "25", D: "29" },
        correct: "B",
        solution: "1. 9x + 6y = 57 and 10x − 6y = 38 → add: 19x = 95 → x = 5.\n2. Sub in Eq 1: 15 + 2y = 19 → y = 2.\n3. x² − y² = 25 − 4 = 21.",
        distractors: [
          "Why A fails: Equals the RHS constant 19.",
          "Why C fails: x² only (forgot −y²).",
          "Why D fails: Trap computing x² + y² = 25 + 4 = 29!"
        ],
        tip: "Equate RHS: 3x + 2y = 5x − 3y → 2x = 5y → smallest integers x = 5, y = 2!"
      },
      {
        id: "qa12-q4",
        difficulty: "Medium",
        prompt: "If α and β are the roots of the quadratic equation 2x² − 7x + 3 = 0, find the value of (α² + β²).",
        options: { A: "25/4", B: "37/4", C: "43/4", D: "49/4" },
        correct: "B",
        solution: "1. α+β = 7/2, αβ = 3/2.\n2. α² + β² = (7/2)² − 2(3/2) = 49/4 − 12/4 = 37/4.",
        distractors: [
          "Why A fails: Computes (α − β)² = 25/4.",
          "Why C fails: Subtracts only 1αβ instead of 2αβ.",
          "Why D fails: Forgets −2αβ (gives (α+β)² = 49/4)."
        ],
        tip: "Vieta: (α+β)² − 2αβ = 49/4 − 3 = 37/4."
      },
      {
        id: "qa12-q5",
        difficulty: "Campus Placement",
        prompt: "What is the sum of all possible values of k for which the quadratic equation kx² + (2k + 4)x + 9 = 0 has real and equal roots?",
        options: { A: "3", B: "4", C: "5", D: "6" },
        correct: "C",
        solution: "1. D = (2k+4)² − 36k = 0 → 4k² − 20k + 16 = 0 → k² − 5k + 4 = 0.\n2. (k−1)(k−4) = 0 → k = 1, 4 (both ≠ 0, valid!).\n3. Sum = 1 + 4 = 5.",
        distractors: [
          "Why A fails: 4 − 1 = 3.",
          "Why B fails: Reports only the larger root k = 4 (drops k = 1!).",
          "Why D fails: Arithmetic error."
        ],
        tip: "Once simplified to k² − 5k + 4 = 0, Vieta gives sum directly as −(−5)/1 = 5 (confirm c ≠ 0 so k ≠ 0)."
      },
      {
        id: "qa12-q6",
        difficulty: "Campus Placement",
        prompt: "If x² − 5x + 1 = 0 (where x ≠ 0), what is the value of x³ + 1/x³?",
        options: { A: "110", B: "115", C: "125", D: "140" },
        correct: "A",
        solution: "1. Divide by x: x + 1/x = 5.\n2. x³ + 1/x³ = k³ − 3k = 5³ − 3(5) = 125 − 15 = 110.",
        distractors: [
          "Why B fails: 125 − 10 (wrong coefficient).",
          "Why C fails: Reports k³ = 125 (forgets −3k).",
          "Why D fails: Trap adding +15 instead of subtracting −15."
        ],
        tip: "x + 1/x = k ⇒ x³ + 1/x³ = k³ − 3k = 125 − 15 = 110."
      }
    ],
    flashcards: [
      { front: "Vieta's Formulas", back: "Sum α+β = −b/a | Product αβ = c/a.\nα²+β² = (α+β)² − 2αβ." },
      { front: "Reciprocal Identities", back: "If x + 1/x = k:\nx² + 1/x² = k² − 2\nx³ + 1/x³ = k³ − 3k." },
      { front: "Discriminant D = b²−4ac", back: "D > 0: 2 distinct real roots\nD = 0: real & equal (check a ≠ 0!)\nD < 0: no real roots." },
      { front: "Linear System Consistency", back: "Unique: a₁/a₂ ≠ b₁/b₂\nNone: a₁/a₂ = b₁/b₂ ≠ c₁/c₂\nInfinite: all 3 ratios equal." }
    ]
  }
];
