window.QA_TOPICS_4_6 = [
  {
    id: 4,
    slug: "averages",
    title: "Averages",
    shortTitle: "Averages",
    weight: "7% (6 Qs)",
    readTime: "8 min read",
    summary: "AP middle-term rule, inclusion/exclusion/replacement deviation shortcuts, weighted-average alligation, batting averages, and overlapping middle terms.",
    objectives: [
      "Use the middle-term rule for consecutive / arithmetic progression averages.",
      "Apply inclusion A+(n+1)d, exclusion A−(n−1)d, and replacement +nd shortcuts.",
      "Solve two-group weighted averages rapidly via alligation.",
      "Handle batting-average and overlapping-middle-term questions without falling for old-average traps."
    ],
    sections: [
      {
        id: "averages-formulas",
        heading: "A. Core Averages, AP & Shift Formulas",
        html: `
          <div class="formula-box">Basic:          Average = Sum / Count   ⇔   Sum = Average × Count
Consecutive/AP: Average = (First + Last) / 2 = exact middle term (odd count)
Inclusion:      New member's value   = A + (n + 1) × d
Exclusion:      Leaving member's val = A − (n − 1) × d
Replacement:    New member's value   = Replaced + (n × d)
Weighted Avg:   Combined = (n₁A₁ + n₂A₂) / (n₁ + n₂)
Overlap Middle: (Sum of first k + Sum of last k) − Sum of all n   (2k = n + 1)</div>
        `
      },
      {
        id: "batting-deviation",
        heading: "B. Deviation & Batting-Average Shortcuts",
        html: `
          <ul class="rule-list">
            <li><strong>Deviation / Equalization Method:</strong> Track only the surplus/deficit created by the average shift (<code>±n×d</code> or <code>±(n+1)×d</code>) instead of multiplying huge totals.</li>
            <li><strong>Two-Group Alligation:</strong> <code>n₁ : n₂ = (A₂ − A_comb) : (A_comb − A₁)</code>.</li>
            <li><strong>Batting Average</strong> (k-th inning increases average by <code>d</code>):
              <ul>
                <li><code>Old Average = Score − k × d</code></li>
                <li><code>New Average = Score − (k − 1) × d</code></li>
              </ul>
            </li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Inclusion multiplier error:</strong> Multiplying average change <code>d</code> by <code>n</code> instead of <strong><code>n + 1</code></strong>.",
      "<strong>Old vs. New batting average:</strong> Reporting the old average when the question asks for the <strong>new average</strong> (or vice versa).",
      "<strong>Weighted alligation swap:</strong> Swapping the counts of the two subgroups (e.g., reporting boys instead of girls).",
      "<strong>Overlapping average slip:</strong> Forgetting to subtract the overlapping term from the total before dividing by <code>n − 1</code>."
    ],
    shortcuts: [
      "<strong>Deviation method:</strong> Removing a term with net deviation <code>+30</code> drops the remaining 10 terms' average by <code>30 ÷ 10 = 3</code>.",
      "<strong>Odd AP count:</strong> Average = exact middle term; step ±2 (for odd/even) to reach min/max in 2 seconds."
    ],
    questions: [
      {
        id: "qa4-q1",
        difficulty: "Easy",
        prompt: "The average of five consecutive odd numbers is 27. What is the largest of these numbers?",
        options: { A: "29", B: "31", C: "33", D: "35" },
        correct: "B",
        solution: "1. Numbers: x−4, x−2, x, x+2, x+4 → average = x = 27.\n2. Five numbers: 23, 25, 27, 29, 31.\n3. Largest = 27 + 4 = 31.",
        distractors: [
          "Why A fails: 29 is the 4th number (second largest).",
          "Why C fails: Off by +2.",
          "Why D fails: Off by +4."
        ],
        tip: "For an odd count of consecutive numbers, the average IS the middle term (27). Step +2 twice: 27 → 29 → 31."
      },
      {
        id: "qa4-q2",
        difficulty: "Easy",
        prompt: "The average weight of 12 students is 50 kg. When the teacher's weight is included, the average increases by 2 kg. What is the teacher's weight?",
        options: { A: "72 kg", B: "74 kg", C: "76 kg", D: "78 kg" },
        correct: "C",
        solution: "1. Old sum = 12 × 50 = 600 kg. New count = 13, new avg = 52 → new sum = 13 × 52 = 676 kg.\n2. Teacher = 676 − 600 = 76 kg.",
        distractors: [
          "Why A fails: Off by −4.",
          "Why B fails: Classic trap multiplying 12 × 2 instead of 13 × 2 (50 + 24 = 74).",
          "Why D fails: Uses 14 × 2 instead of 13 × 2."
        ],
        tip: "Inclusion formula: 50 + (13 × 2) = 50 + 26 = 76 kg."
      },
      {
        id: "qa4-q3",
        difficulty: "Medium",
        prompt: "The average weight of 8 men increases by 2.5 kg when a new man replaces one of them weighing 65 kg. What is the weight of the new man?",
        options: { A: "75 kg", B: "80 kg", C: "85 kg", D: "90 kg" },
        correct: "C",
        solution: "1. Total count stays constant at 8.\n2. Net weight gain = 8 × 2.5 = +20 kg.\n3. New weight = 65 + 20 = 85 kg.",
        distractors: [
          "Why A fails: Uses +10 instead of +20.",
          "Why B fails: Uses +15 instead of +20.",
          "Why D fails: Uses +25 instead of +20."
        ],
        tip: "Replacement formula: New = Replaced + (n × Δavg) = 65 + (8 × 2.5) = 85 kg."
      },
      {
        id: "qa4-q4",
        difficulty: "Medium",
        prompt: "The average score of 40 students in a test is 68. If the average score of the boys is 64 and the average score of the girls is 74, find the number of girls in the class.",
        options: { A: "14", B: "16", C: "20", D: "24" },
        correct: "B",
        solution: "1. 64(40 − g) + 74g = 40 × 68 = 2,720.\n2. 2,560 + 10g = 2,720 → 10g = 160 → g = 16.\n3. Verify: 24(64) + 16(74) = 1536 + 1184 = 2720 ✓.",
        distractors: [
          "Why A fails: Wrong ratio split.",
          "Why C fails: Assumes 50/50 split (which would give mean 69, not 68).",
          "Why D fails: Trap reporting the number of BOYS (24) instead of girls!"
        ],
        tip: "Alligation: Boys : Girls = (74 − 68) : (68 − 64) = 6 : 4 = 3 : 2 → Girls = (2/5) × 40 = 16."
      },
      {
        id: "qa4-q5",
        difficulty: "Campus Placement",
        prompt: "A batsman has a certain average for 11 innings. In the 12th inning, he scores 90 runs, thereby increasing his average by 5 runs. What is his new average after the 12th inning?",
        options: { A: "30", B: "35", C: "40", D: "45" },
        correct: "B",
        solution: "1. Let old avg = A → (11A + 90) / 12 = A + 5.\n2. 11A + 90 = 12A + 60 → A = 30 (old avg).\n3. New average = A + 5 = 35.\n4. Verify: 11(30) + 90 = 420 → 420 ÷ 12 = 35 ✓.",
        distractors: [
          "Why A fails: Classic old-average trap (30 instead of 35).",
          "Why C fails: Off by +5.",
          "Why D fails: Off by +10."
        ],
        tip: "Extra runs given to prior 11 innings = 11 × 5 = 55 → batsman keeps 90 − 55 = 35 for the new average!"
      },
      {
        id: "qa4-q6",
        difficulty: "Campus Placement",
        prompt: "The average of 11 numbers is 50. The average of the first 6 numbers is 48, and the average of the last 6 numbers is 57. If the 6th number is excluded, what is the average of the remaining 10 numbers?",
        options: { A: "45", B: "47", C: "48", D: "53" },
        correct: "B",
        solution: "1. Total sum = 11 × 50 = 550.\n2. First 6 = 288; Last 6 = 342 → combined = 630.\n3. 6th number = 630 − 550 = 80.\n4. Remaining 10 sum = 550 − 80 = 470 → avg = 470 ÷ 10 = 47.",
        distractors: [
          "Why A fails: Arithmetic error.",
          "Why C fails: Copies first-6 average directly.",
          "Why D fails: Adds +3 instead of subtracting −3 (50 + 3 = 53)."
        ],
        tip: "Deviation from 50: 6×(−2) + 6×(+7) = −12 + 42 = +30 (6th number surplus). Removing +30 drops remaining 10 by 30÷10 = 3 → 47."
      }
    ],
    flashcards: [
      { front: "Inclusion vs. Replacement", back: "Inclusion (joins): New = A + (n+1)×d.\nReplacement (same n): New = Replaced + n×d." },
      { front: "Batting Average Shortcut", back: "Old Avg = Score − k×d.\nNew Avg = Score − (k−1)×d." },
      { front: "Overlapping Middle Term", back: "Middle = (First k + Last k) − Total Sum.\nSubtract it before dividing by (n−1)!" },
      { front: "Two-Group Alligation", back: "n₁ : n₂ = (A₂ − A_comb) : (A_comb − A₁)." }
    ]
  },
  {
    id: 5,
    slug: "profit-loss-discount",
    title: "Profit, Loss & Discount",
    shortTitle: "Profit, Loss & Discount",
    weight: "7% (6 Qs)",
    readTime: "9 min read",
    summary: "CP/SP/MP links, markup-discount-profit formula, successive discounts, equal-SP (±x%) guaranteed loss, and dishonest-dealer false weights.",
    objectives: [
      "Keep Profit/Loss % strictly anchored on CP and Discount % strictly on MP.",
      "Use m − d − md/100 and CP/MP = (100−d)/(100+p) for instant markup-discount links.",
      "Compute net loss (x²/100)% on total CP for equal-SP ±x% transactions.",
      "Multiply gain factors cleanly for dishonest-dealer markup + false-weight problems."
    ],
    sections: [
      {
        id: "pld-core",
        heading: "A. Core Profit, Loss & Discount Formulas",
        html: `
          <div class="formula-box">Profit = SP − CP   |   Profit% = (Profit / CP) × 100   |   SP = CP × (1 + P%/100)
Loss   = CP − SP   |   Loss%   = (Loss / CP) × 100     |   SP = CP × (1 − L%/100)
Discount = MP − SP |   Disc%   = (Discount / MP) × 100 |   SP = MP × (1 − D%/100)</div>
          <ul class="rule-list">
            <li><strong>Markup–Discount–Profit Link</strong> (markup <code>m%</code> on CP, discount <code>d%</code> on MP):
              <ul>
                <li><code>Net Profit/Loss% = m − d − (m × d) / 100</code></li>
                <li><code>CP / MP = (100 − Discount%) / (100 + Profit%)</code></li>
              </ul>
            </li>
            <li><strong>Successive Discounts (d1%, d2%):</strong> <code>Equivalent Disc% = d1 + d2 − (d1 × d2) / 100</code>.</li>
          </ul>
        `
      },
      {
        id: "equal-sp-false-weight",
        heading: "B. Equal SP (±x%) & Dishonest Dealer (False Weight)",
        html: `
          <ul class="rule-list">
            <li><strong>Two Articles Sold at Equal SP</strong> (one at <code>+x%</code>, other at <code>−x%</code>):
              <ul>
                <li><strong>ALWAYS</strong> produces a net loss of <strong><code>(x² / 100)%</code> on total CP</strong>!</li>
                <li>Loss in rupees = <code>Total SP / (10000/x² − 1)</code> (e.g., for x=10%, Loss = Total SP ÷ 99).</li>
              </ul>
            </li>
            <li><strong>False Weight (Dishonest Dealer):</strong>
              <div class="formula-box">SP / CP = (Claimed Weight / Actual Weight) × (Marked-up Factor)
Pure false-weight profit% = [(Claimed − Actual) / Actual] × 100</div>
            </li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Profit% on SP:</strong> Dividing profit by SP instead of <strong>CP</strong>.",
      "<strong>Discount on CP:</strong> Applying discount % to CP instead of <strong>MP</strong>.",
      "<strong>Adding successive discounts linearly:</strong> Treating 20% + 10% as 30% instead of <strong>28%</strong>.",
      "<strong>Equal SP \"no profit, no loss\" myth:</strong> Equal SP at ±x% is ALWAYS a loss of <code>(x²/100)%</code> on <strong>total CP</strong> (never SP!).",
      "<strong>False-weight denominator:</strong> Dividing by Claimed Weight instead of <strong>Actual Weight</strong>."
    ],
    shortcuts: [
      "<strong>Multiply dealer factors:</strong> <code>(SP_factor) × (Claimed / Actual) − 1</code> → ×100 = net profit%.",
      "<strong>Shifted CP/SP problems:</strong> Think in units of 100 (<code>100 → 120; 90 × 1.30 = 117 → gap 3 units</code>).",
      "<strong>Kill \"No profit, no loss\"</strong> instantly whenever two items share the same SP at equal gain/loss %."
    ],
    questions: [
      {
        id: "qa5-q1",
        difficulty: "Easy",
        prompt: "An article is bought for ₹800 and sold for ₹920. What is the profit percentage?",
        options: { A: "12%", B: "13.04%", C: "15%", D: "18%" },
        correct: "C",
        solution: "1. Profit = 920 − 800 = ₹120.\n2. Profit% = (120 / 800) × 100 = 15%.",
        distractors: [
          "Why A fails: Off by −3%.",
          "Why B fails: Trap dividing by SP = 920 instead of CP = 800 (120/920 ≈ 13.04%).",
          "Why D fails: Off by +3%."
        ],
        tip: "10% of 800 = 80; 5% = 40; 80 + 40 = 120 → profit is 15%."
      },
      {
        id: "qa5-q2",
        difficulty: "Easy",
        prompt: "A shopkeeper offers two successive discounts of 20% and 10% on an item marked at ₹1,500. What is the final selling price?",
        options: { A: "₹1,050", B: "₹1,080", C: "₹1,100", D: "₹1,120" },
        correct: "B",
        solution: "1. After 20% off: 1,500 − 300 = ₹1,200.\n2. After 10% off: 1,200 − 120 = ₹1,080.\n3. Verify: 20+10−2 = 28% off → 1,500 × 0.72 = ₹1,080 ✓.",
        distractors: [
          "Why A fails: Flat 30% discount trap (1,500 × 0.70 = ₹1,050).",
          "Why C fails: Arithmetic slip.",
          "Why D fails: Arithmetic slip."
        ],
        tip: "Multiply directly: 1,500 × 0.8 × 0.9 = 1,500 × 0.72 = ₹1,080."
      },
      {
        id: "qa5-q3",
        difficulty: "Medium",
        prompt: "A trader marks his goods 40% above the cost price and allows a discount of 15% on the marked price. What is his net profit percentage?",
        options: { A: "19%", B: "21%", C: "25%", D: "29%" },
        correct: "A",
        solution: "1. CP = 100 → MP = 140.\n2. Discount = 15% of 140 = 21 → SP = 140 − 21 = 119.\n3. Net profit% = 19%.",
        distractors: [
          "Why B fails: Arithmetic mistake.",
          "Why C fails: Trap subtracting 40 − 15 = 25% (ignores cross-term md/100 = 6).",
          "Why D fails: Overestimates net margin."
        ],
        tip: "Net% = m − d − (m×d)/100 = 40 − 15 − (40×15)/100 = 25 − 6 = 19%."
      },
      {
        id: "qa5-q4",
        difficulty: "Medium",
        prompt: "A man sells two watches for ₹1,980 each. On one he gains 10% and on the other he loses 10%. What is his overall profit or loss in rupees?",
        options: { A: "No profit, no loss", B: "Loss of ₹39.60", C: "Loss of ₹40", D: "Profit of ₹40" },
        correct: "C",
        solution: "1. CP₁ = 1,980 ÷ 1.10 = ₹1,800; CP₂ = 1,980 ÷ 0.90 = ₹2,200.\n2. Total CP = ₹4,000; Total SP = ₹3,960.\n3. Net Loss = 4,000 − 3,960 = ₹40 (1% of Total CP).",
        distractors: [
          "Why A fails: Classic equal-SP ±x% myth!",
          "Why B fails: Trap taking 1% of Total SP (₹3,960) instead of Total CP.",
          "Why D fails: Wrong sign (it is always a loss, never a profit)."
        ],
        tip: "Loss% = 1% ⇒ Total SP = 99% of Total CP ⇒ Loss = 3,960 ÷ 99 = ₹40."
      },
      {
        id: "qa5-q5",
        difficulty: "Campus Placement",
        prompt: "A dishonest dealer marks up the price of rice by 12% above its actual cost price and also uses a false weight of 800 g instead of 1 kg (1,000 g). What is his actual overall profit percentage?",
        options: { A: "32%", B: "35%", C: "37%", D: "40%" },
        correct: "D",
        solution: "1. Assume CP = ₹1/g. Outlay for 800 g = ₹800.\n2. Revenue for 1,000 g marked up 12% = ₹1,120.\n3. Profit = 1,120 − 800 = ₹320 → Profit% = (320/800) × 100 = 40%.",
        distractors: [
          "Why A fails: Adds 12% + 20% = 32% (wrong base & wrong operation).",
          "Why B fails: Arithmetic slip.",
          "Why C fails: Adds 12% + 25% = 37% instead of multiplying factors."
        ],
        tip: "Multiply both factors: 1.12 × (1000/800) = 1.12 × 1.25 = 1.40 → +40% profit."
      },
      {
        id: "qa5-q6",
        difficulty: "Campus Placement",
        prompt: "A shopkeeper sells an article at a profit of 20%. If he had bought it for 10% less and sold it for ₹18 less, he would have gained 30%. What is the original cost price of the article?",
        options: { A: "₹500", B: "₹550", C: "₹600", D: "₹650" },
        correct: "C",
        solution: "1. Let CP = C → SP₁ = 1.20C.\n2. New CP₂ = 0.90C, SP₂ = 1.20C − 18 = 0.90C × 1.30 = 1.17C.\n3. 0.03C = 18 → C = ₹600.\n4. Check: 600→720; 540→702 (profit 162/540 = 30%) ✓.",
        distractors: [
          "Why A fails: 3% of 500 = 15 ≠ 18.",
          "Why B fails: 3% of 550 = 16.5 ≠ 18.",
          "Why D fails: 3% of 650 = 19.5 ≠ 18."
        ],
        tip: "Units of 100: 100→120; 90×1.30=117. Gap 3 units = ₹18 → 1 unit = ₹6 → 100 units = ₹600."
      }
    ],
    flashcards: [
      { front: "Markup + Discount Net%", back: "Net Profit/Loss% = m − d − (m × d)/100.\nCP / MP = (100 − d%) / (100 + p%)." },
      { front: "Equal SP (±x% Gain & Loss)", back: "ALWAYS a net loss of (x² / 100)% on Total CP.\nFor x=10%: Loss = Total SP ÷ 99." },
      { front: "Dishonest Dealer Shortcut", back: "SP / CP = (Markup Factor) × (Claimed / Actual).\nSubtract 1 and multiply by 100." },
      { front: "Successive Discounts", back: "Single equivalent = d1 + d2 − (d1×d2)/100.\n20% & 10% = 28%, NOT 30%." }
    ]
  },
  {
    id: 6,
    slug: "simple-compound-interest",
    title: "Simple & Compound Interest",
    shortTitle: "SI & CI",
    weight: "7% (6 Qs)",
    readTime: "9 min read",
    summary: "SI/CI core formulas, half-yearly & quarterly compounding, 2-year/3-year CI − SI shortcuts, and equal annual CI installments.",
    objectives: [
      "Convert months cleanly to fractional years (e.g., 4 months = 1/3 yr, NOT 0.4 yr).",
      "Adjust rate r = R/k and periods n = T×k for non-annual compounding.",
      "Apply 2-year and 3-year CI − SI difference formulas directly.",
      "Solve equal annual CI installment repayments via present value sums and divisibility checks."
    ],
    sections: [
      {
        id: "si-ci-formulas",
        heading: "A. Simple & Compound Interest Core Formulas",
        html: `
          <div class="formula-box">Simple Interest:      SI = (P × R × T) / 100   |   A = P + SI   (months/12 for T!)
Compound Interest:    A  = P × (1 + R/100)ᵀ    |   CI = A − P
Non-Annual (k/year):  r  = R / k,   n = T × k
  • Half-yearly (k=2): r = R/2,  n = 2T   |   Quarterly (k=4): r = R/4,  n = 4T</div>
        `
      },
      {
        id: "ci-si-diff-installments",
        heading: "B. CI − SI Differences & Equal Annual Installments",
        html: `
          <div class="formula-box">2-Year CI − SI:  P × (R / 100)²
3-Year CI − SI:  P × (R / 100)² × (3 + R / 100)
Equal Annual CI Installments (n equal payments X at R%):
  P = X / (1 + R/100) + X / (1 + R/100)² + … + X / (1 + R/100)ⁿ</div>
          <p><em>Easy anchors:</em> 2-yr CI% at 10% = <code>21%</code>, at 5% = <code>10.25%</code>. 3-yr CI% at 10% = <code>33.1%</code> (diff = <code>3.1%</code>), at 5% = <code>15.7625%</code> (<code>9261/8000</code>).</p>
        `
      }
    ],
    traps: [
      "<strong>Amount vs. CI:</strong> Reporting <code>A</code> instead of <strong><code>CI = A − P</code></strong>.",
      "<strong>Month-to-year decimal error:</strong> Writing 3 yrs 4 mos as <code>3.4</code> instead of <strong><code>3 + 4/12 = 10/3</code></strong>.",
      "<strong>Forgetting k-scaling:</strong> Not halving R and doubling T for half-yearly compounding.",
      "<strong>Installment division trap:</strong> Dividing <code>P(1+R/100)ⁿ</code> by <code>n</code> (ignores interest saved on earlier installments)."
    ],
    shortcuts: [
      "<strong>2-yr CI − SI intuition:</strong> The gap is simply <em>1 year's interest on the 1st year's SI</em>.",
      "<strong>Divisibility check on installments:</strong> For <code>4% (25→26)</code> over 2 yrs, each installment is often a multiple of <code>26² = 676</code>!"
    ],
    questions: [
      {
        id: "qa6-q1",
        difficulty: "Easy",
        prompt: "Find the simple interest on ₹4,500 at 8% per annum for 3 years 4 months.",
        options: { A: "₹1,080", B: "₹1,200", C: "₹1,224", D: "₹1,320" },
        correct: "B",
        solution: "1. T = 3 + 4/12 = 10/3 years.\n2. SI = (4,500 × 8 × 10) / (100 × 3) = 15 × 8 × 10 = ₹1,200.",
        distractors: [
          "Why A fails: Only calculates 3 years (ignores 4 months).",
          "Why C fails: Trap writing 3 yrs 4 mos as 3.4 years!",
          "Why D fails: Off by +120 (extra 4 months)."
        ],
        tip: "Annual SI = 8% of 4,500 = ₹360. 3 yrs = ₹1,080; 4 mos (1/3 yr) = ₹120 → ₹1,200."
      },
      {
        id: "qa6-q2",
        difficulty: "Easy",
        prompt: "Find the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually.",
        options: { A: "₹2,000", B: "₹2,100", C: "₹2,200", D: "₹12,100" },
        correct: "B",
        solution: "1. A = 10,000 × (11/10)² = ₹12,100.\n2. CI = 12,100 − 10,000 = ₹2,100.",
        distractors: [
          "Why A fails: Simple Interest trap (₹2,000).",
          "Why C fails: Arithmetic slip.",
          "Why D fails: Amount (A) trap instead of CI = A − P."
        ],
        tip: "Effective 2-yr CI% at 10% = 10 + 10 + 1 = 21% → 21% of 10,000 = ₹2,100."
      },
      {
        id: "qa6-q3",
        difficulty: "Medium",
        prompt: "The difference between compound interest (compounded annually) and simple interest on a certain sum of money for 2 years at 5% per annum is ₹45. Find the principal sum.",
        options: { A: "₹15,000", B: "₹16,000", C: "₹18,000", D: "₹20,000" },
        correct: "C",
        solution: "1. CI − SI = P × (5/100)² = P / 400.\n2. P / 400 = 45 → P = 45 × 400 = ₹18,000.",
        distractors: [
          "Why A fails: 15,000 / 400 = ₹37.50.",
          "Why B fails: 16,000 / 400 = ₹40.",
          "Why D fails: 20,000 / 400 = ₹50."
        ],
        tip: "₹45 is 5% of Year-1 SI → Year-1 SI = 45 × 20 = ₹900, which is 5% of P → P = ₹18,000."
      },
      {
        id: "qa6-q4",
        difficulty: "Medium",
        prompt: "Find the compound interest on ₹8,000 at 10% per annum for 1.5 years, compounded half-yearly.",
        options: { A: "₹1,200", B: "₹1,240", C: "₹1,261", D: "₹9,261" },
        correct: "C",
        solution: "1. Half-yearly (k=2): r = 5%, n = 3.\n2. A = 8,000 × (21/20)³ = 8,000 × (9,261/8,000) = ₹9,261.\n3. CI = 9,261 − 8,000 = ₹1,261.",
        distractors: [
          "Why A fails: Simple Interest trap (8,000 × 0.15 = ₹1,200).",
          "Why B fails: Misses the 3rd-period compounding term (₹21).",
          "Why D fails: Amount trap (₹9,261 instead of CI)."
        ],
        tip: "P = 8,000 = 20³ cancels cleanly with (21/20)³ → 9,261 − 8,000 = ₹1,261."
      },
      {
        id: "qa6-q5",
        difficulty: "Campus Placement",
        prompt: "The difference between compound interest (compounded annually) and simple interest on a sum of money for 3 years at 10% per annum is ₹248. What is the sum?",
        options: { A: "₹7,200", B: "₹8,000", C: "₹8,200", D: "₹9,000" },
        correct: "B",
        solution: "1. 3-yr CI − SI = P × (0.1)² × (3 + 0.1) = 0.031P = (31/1000)P.\n2. P = (248 × 1,000) ÷ 31 = 8 × 1,000 = ₹8,000.",
        distractors: [
          "Why A fails: 3.1% of 7,200 = ₹223.20.",
          "Why C fails: 3.1% of 8,200 = ₹254.20.",
          "Why D fails: 3.1% of 9,000 = ₹279."
        ],
        tip: "Memorize 10% for 3 yrs: CI% − SI% = 33.1% − 30% = 3.1%. 248 ÷ 0.031 = ₹8,000."
      },
      {
        id: "qa6-q6",
        difficulty: "Campus Placement",
        prompt: "A loan of ₹2,550 is to be repaid in two equal annual installments. If the rate of interest is 4% per annum compounded annually, find the value of each installment.",
        options: { A: "₹1,325", B: "₹1,350", C: "₹1,352", D: "₹1,378" },
        correct: "C",
        solution: "1. Factor = 1 + 4/100 = 26/25.\n2. 2,550 = (25/26)X + (625/676)X = [(650 + 625)/676]X = (1,275/676)X.\n3. X = (2,550 × 676) ÷ 1,275 = 2 × 676 = ₹1,352.\n4. Balance check: Yr1 2550×1.04−1352=1300; Yr2 1300×1.04−1352=0 ✓.",
        distractors: [
          "Why A fails: Not divisible by 26² = 676.",
          "Why B fails: Not divisible by 676.",
          "Why D fails: Wrong factor multiplication."
        ],
        tip: "For 4% (25→26), each installment is a multiple of 26² = 676 when loan splits cleanly. Only ₹1,352 (2 × 676) is divisible by 676!"
      }
    ],
    flashcards: [
      { front: "2-Yr & 3-Yr CI − SI", back: "2 yr: P(R/100)²\n3 yr: P(R/100)²(3 + R/100)." },
      { front: "10% & 5% Anchors", back: "10%: 2yr=21%, 3yr=33.1% (diff 3.1%).\n5%: 2yr=10.25%, 3yr=15.7625% (9261/8000)." },
      { front: "Half-Yearly / Quarterly", back: "Half-yearly: r = R/2, n = 2T.\nQuarterly: r = R/4, n = 4T." },
      { front: "Equal Installment Check", back: "P = Σ X/(1+R/100)ⁱ.\nFor 4% (25→26), check multiples of 26² = 676!" }
    ]
  }
];
