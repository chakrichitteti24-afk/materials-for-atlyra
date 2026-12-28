window.QA_TOPICS_7_9 = [
  {
    id: 7,
    slug: "time-work-pipes",
    title: "Time, Work & Pipes/Cisterns",
    shortTitle: "Time, Work & Pipes",
    weight: "7% (6 Qs)",
    readTime: "9 min read",
    summary: "LCM efficiency method, MDH chain rule, Ghost-Work (leaving before completion), alternate-turn fill/empty pipes, and Men/Women equivalence.",
    objectives: [
      "Set Total Work = LCM of individual times and sum positive (inlet) / negative (outlet) rates.",
      "Apply the MDH chain rule (M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂ cleanly.",
      "Use Ghost Work (add r×d) for workers leaving d days before completion.",
      "Reserve the final inlet fill step in alternate-turn pipe problems."
    ],
    sections: [
      {
        id: "tw-lcm-mdh",
        heading: "A. LCM Efficiency Method & MDH Chain Rule",
        html: `
          <div class="formula-box">Total Work = LCM of individual completion times
Rate (Efficiency) = Total Work / Time   (Inlet: +, Outlet/Leak: −)
Combined Time = Total Work / (Sum of Rates)
Two workers (a, b):   Both = (a×b)/(a+b)   |   Fill(a) &amp; Empty(b) = (a×b)/(b−a)
MDH Chain Rule:       (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂</div>
        `
      },
      {
        id: "tw-special",
        heading: "B. Ghost Work, Alternate Turns & Group Equivalence",
        html: `
          <ul class="rule-list">
            <li><strong>Leaving Before Completion ("Ghost Work"):</strong> If someone with rate <code>r</code> leaves <code>d</code> days before completion, add <code>r × d</code> to Total Work and divide by the sum of ALL rates: <code>(LCM + Σrᵢdᵢ) / Σrᵢ</code>.</li>
            <li><strong>Alternate Turns (Fill + Empty):</strong> Reserve the final inlet fill step (<code>+A</code>) before dividing by net cycle gain (<code>A − B</code>): <code>[(Capacity − A) / (A − B)] × 2 + 1</code>.</li>
            <li><strong>Group Equivalence (Men &amp; Women):</strong> Equate <code>D₁(m₁M + w₁W) = D₂(m₂M + w₂W)</code> to get ratio <code>M : W</code>, then substitute back.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Averaging individual times:</strong> 12 and 18 days together is <strong>7.2 days</strong>, never 15 days!",
      "<strong>Naive cycle division:</strong> Dividing total tank capacity directly by 2-hour net gain forgets the tank finishes permanently on the inlet's turn.",
      "<strong>\"After start\" vs. \"Before completion\":</strong> Leaving <em>k days after start</em> subtracts their work; leaving <em>k days before end</em> adds ghost work.",
      "<strong>Placing W in the numerator</strong> instead of the denominator in the MDH formula."
    ],
    shortcuts: [
      "<strong>Two-worker/pipe shortcuts:</strong> <code>ab/(a+b)</code> together; <code>ab/(b−a)</code> fill-and-empty.",
      "<strong>\"Twice as much work\":</strong> Set <code>W₁ = 1, W₂ = 2</code> in MDH denominator."
    ],
    questions: [
      {
        id: "qa7-q1",
        difficulty: "Easy",
        prompt: "A can complete a piece of work in 12 days and B can complete the same work in 18 days. In how many days will they complete the work working together?",
        options: { A: "6 days", B: "7.2 days", C: "7.5 days", D: "15 days" },
        correct: "B",
        solution: "1. LCM(12, 18) = 36 units → A = 3 u/d, B = 2 u/d.\n2. Combined = 5 u/d → Time = 36 ÷ 5 = 7.2 days.",
        distractors: [
          "Why A fails: Would be 12 & 12 days.",
          "Why C fails: Off by +0.3 days.",
          "Why D fails: Trap averaging (12 + 18)/2 = 15!"
        ],
        tip: "Two-worker formula: (12 × 18) / (12 + 18) = 216 / 30 = 7.2 days."
      },
      {
        id: "qa7-q2",
        difficulty: "Easy",
        prompt: "Pipe A can fill a tank in 15 hours, and an outlet Pipe B can empty the full tank in 20 hours. If both pipes are opened simultaneously when the tank is empty, in how many hours will the tank be completely filled?",
        options: { A: "30 hours", B: "45 hours", C: "50 hours", D: "60 hours" },
        correct: "D",
        solution: "1. LCM(15, 20) = 60 units → A = +4 u/h, B = −3 u/h.\n2. Net = +1 u/h → Time = 60 ÷ 1 = 60 hours.",
        distractors: [
          "Why A fails: Arithmetic error.",
          "Why B fails: Arithmetic error.",
          "Why C fails: Arithmetic error."
        ],
        tip: "Fill-and-empty formula: (15 × 20) / (20 − 15) = 300 / 5 = 60 hours."
      },
      {
        id: "qa7-q3",
        difficulty: "Medium",
        prompt: "A, B, and C can finish a job in 12, 15, and 20 days respectively. All three start working together, but A leaves 4 days before completion and B leaves 1 day before completion. In how many total days is the work finished?",
        options: { A: "5 days", B: "6 days", C: "7 days", D: "8 days" },
        correct: "C",
        solution: "1. LCM(12,15,20) = 60 → A=5, B=4, C=3 u/d.\n2. 5(T−4) + 4(T−1) + 3T = 60 → 12T − 24 = 60 → 12T = 84 → T = 7 days.\n3. Verify: 3(5) + 6(4) + 7(3) = 15 + 24 + 21 = 60 ✓.",
        distractors: [
          "Why A fails: 60 ÷ 12 = 5 ignores A and B leaving.",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Off by +1 day."
        ],
        tip: "Ghost work: (60 + 4×5 + 1×4) ÷ (5+4+3) = 84 ÷ 12 = 7 days."
      },
      {
        id: "qa7-q4",
        difficulty: "Medium",
        prompt: "If 15 workers working 6 hours a day can build a wall in 10 days, how many workers are needed to build a wall twice as long in 9 days working 8 hours a day?",
        options: { A: "20", B: "24", C: "25", D: "30" },
        correct: "C",
        solution: "1. (15 × 10 × 6) / 1 = (M₂ × 9 × 8) / 2.\n2. 900 = 36 × M₂ → M₂ = 25 workers.",
        distractors: [
          "Why A fails: Off by −5.",
          "Why B fails: Off by −1.",
          "Why D fails: Doesn't account for extra hours/day."
        ],
        tip: "Scale cleanly: M₂ = 15 × (10/9) × (6/8) × 2 = 25."
      },
      {
        id: "qa7-q5",
        difficulty: "Campus Placement",
        prompt: "Pipe A can fill an empty tank in 12 hours, and an outlet Pipe B can empty the full tank in 18 hours. If the pipes are opened alternately for 1 hour each, starting with Pipe A in the first hour, in how many hours will the tank be completely filled?",
        options: { A: "66 hours", B: "67 hours", C: "71 hours", D: "72 hours" },
        correct: "B",
        solution: "1. LCM(12, 18) = 36 → A = +3 u/h, B = −2 u/h.\n2. Net 2-hr cycle gain = +1 unit.\n3. Reserve final A-step (+3): target = 36 − 3 = 33 units → 33 cycles = 66 hrs.\n4. Hour 67: Pipe A adds 3 → 36 units (full!) → 67 hours.",
        distractors: [
          "Why A fails: Level is only 33/36 at 66 hrs.",
          "Why C fails: Wrong reserve calculation.",
          "Why D fails: Naive-cycle trap (36 × 2 = 72 hrs)."
        ],
        tip: "Formula: [(36 − 3) / 1] × 2 + 1 = 66 + 1 = 67 hours."
      },
      {
        id: "qa7-q6",
        difficulty: "Campus Placement",
        prompt: "4 men and 6 women can complete a piece of work in 8 days, while 3 men and 7 women can complete the same work in 10 days. In how many days can 10 women complete the same work?",
        options: { A: "32 days", B: "36 days", C: "40 days", D: "44 days" },
        correct: "C",
        solution: "1. 8(4M + 6W) = 10(3M + 7W) → 32M + 48W = 30M + 70W → 2M = 22W → M = 11W.\n2. Total work = 10 × (33W + 7W) = 400 woman-days.\n3. Time for 10 women = 400 ÷ 10 = 40 days.",
        distractors: [
          "Why A fails: Arithmetic error on ratio.",
          "Why B fails: Arithmetic error.",
          "Why D fails: Off by +4 days."
        ],
        tip: "(32−30)M = (70−48)W → M = 11W. Cleaner line: (33+7) = 40W in 10 days → 40×10÷10 = 40 days."
      }
    ],
    flashcards: [
      { front: "Two-Pipe Shortcuts", back: "Both filling: (a×b)/(a+b).\nFill(a) & Empty(b): (a×b)/(b−a)." },
      { front: "Ghost-Work Formula", back: "Leaves d days BEFORE end:\nTotal Time = (LCM + Σrᵢdᵢ) / Σrᵢ." },
      { front: "Alternate Fill/Empty Pipe", back: "[(Capacity − InletStep) / NetCycle] × 2 + 1." },
      { front: "MDH Chain Rule", back: "(M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂.\nWork W always goes in the DENOMINATOR." }
    ]
  },
  {
    id: 8,
    slug: "time-speed-distance",
    title: "Time, Speed & Distance (Trains, Boats & Streams)",
    shortTitle: "TSD, Trains & Boats",
    weight: "7% (6 Qs)",
    readTime: "9 min read",
    summary: "km/h ↔ m/s anchors, harmonic-mean average speed, train crossing rules, early/late arrival formula, and downstream/upstream boat equations.",
    objectives: [
      "Convert km/h ↔ m/s instantly using 5/18, 18/5, and memorized anchor pairs.",
      "Use harmonic mean 2ab/(a+b) for equal-distance average speed.",
      "Apply relative speed and combined lengths for trains crossing poles, platforms, or each other.",
      "Solve early/late arrival and boats-and-streams problems cleanly."
    ],
    sections: [
      {
        id: "tsd-core",
        heading: "A. Core Equation, Unit Conversion & Average Speed",
        html: `
          <div class="formula-box">D = S × T   |   km/h → m/s: × (5/18)   |   m/s → km/h: × (18/5)
Key Pairs:  18↔5  |  36↔10  |  54↔15  |  72↔20  |  90↔25  |  108↔30
Average Speed (general):          Total Distance / Total Time
Average Speed (equal distances):  2ab / (a + b)   (always &lt; (a+b)/2!)</div>
        `
      },
      {
        id: "trains-boats",
        heading: "B. Relative Speed, Trains, Early/Late & Boats",
        html: `
          <ul class="rule-list">
            <li><strong>Relative Speed:</strong> Opposite directions = <code>S₁ + S₂</code>; Same direction = <code>|S₁ − S₂|</code>.</li>
            <li><strong>Trains:</strong> Pole/man → <code>D = L_train</code> | Platform/bridge → <code>D = L_train + L_plat</code> | Two trains → <code>D = L₁ + L₂</code>.</li>
            <li><strong>Two Platforms Shortcut:</strong> <code>Speed = (P₂ − P₁) / (t₂ − t₁)</code> (cancels train length!).</li>
            <li><strong>Early / Late Arrival:</strong> <code>Distance = [(S₁ × S₂) / |S₁ − S₂|] × Δt</code> (<code>Δt</code> in hours!).</li>
            <li><strong>Boats &amp; Streams:</strong> <code>D_s = B + S</code>, <code>U_s = B − S</code> ⇒ <code>B = (D_s + U_s)/2</code>, <code>S = (D_s − U_s)/2</code>.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Forgetting unit conversion</strong> (mixing km/h with meters and seconds).",
      "<strong>Arithmetic mean trap:</strong> Using <code>(a+b)/2</code> instead of <strong><code>2ab/(a+b)</code></strong> for equal distances.",
      "<strong>Missing lengths:</strong> Forgetting to add platform length or both train lengths.",
      "<strong>Early/late subtraction:</strong> Subtracting instead of <strong>adding</strong> (10 min late vs. 5 min early → <code>Δt = 15 min</code>).",
      "<strong>Boat vs. stream swap</strong> or forgetting to divide by 2."
    ],
    shortcuts: [
      "<strong>Add first in km/h</strong> (e.g., <code>50 + 58 = 108 km/h = 30 m/s</code>) before converting.",
      "<strong>Cancel train length:</strong> Extra distance ÷ extra time = exact train speed in m/s!"
    ],
    questions: [
      {
        id: "qa8-q1",
        difficulty: "Easy",
        prompt: "A train 150 m long is running at a speed of 54 km/h. How many seconds will it take to pass an electric pole?",
        options: { A: "8 s", B: "10 s", C: "12 s", D: "15 s" },
        correct: "B",
        solution: "1. 54 km/h × (5/18) = 15 m/s.\n2. Time = 150 ÷ 15 = 10 s.",
        distractors: [
          "Why A fails: Arithmetic slip.",
          "Why C fails: Arithmetic slip.",
          "Why D fails: Confuses speed (15) with time."
        ],
        tip: "Anchor pair: 54 km/h = 15 m/s → 150 ÷ 15 = 10 s."
      },
      {
        id: "qa8-q2",
        difficulty: "Easy",
        prompt: "A car travels from City A to City B at 40 km/h and returns along the same route at 60 km/h. What is the average speed of the car for the entire journey?",
        options: { A: "45 km/h", B: "48 km/h", C: "50 km/h", D: "52 km/h" },
        correct: "B",
        solution: "1. Equal distances → Harmonic mean = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = 48 km/h.\n2. Verify (d=120): 240 ÷ (3 + 2) = 48 km/h ✓.",
        distractors: [
          "Why A fails: Underestimates speed.",
          "Why C fails: Arithmetic mean trap (40+60)/2 = 50!",
          "Why D fails: Greater than arithmetic mean (impossible)."
        ],
        tip: "Harmonic mean for unequal speeds is ALWAYS strictly below (a+b)/2 = 50 (kills C and D immediately)."
      },
      {
        id: "qa8-q3",
        difficulty: "Medium",
        prompt: "Two trains of lengths 140 m and 160 m are running towards each other on parallel tracks at speeds of 50 km/h and 58 km/h respectively. In how many seconds will they completely cross each other?",
        options: { A: "8 s", B: "10 s", C: "12 s", D: "15 s" },
        correct: "B",
        solution: "1. Opposite direction → S_rel = 50 + 58 = 108 km/h = 108 × 5/18 = 30 m/s.\n2. Distance = 140 + 160 = 300 m.\n3. Time = 300 ÷ 30 = 10 s.",
        distractors: [
          "Why A fails: Wrong conversion/sum.",
          "Why C fails: Arithmetic error.",
          "Why D fails: Arithmetic error."
        ],
        tip: "Add first in km/h (108 = 6×18 → 30 m/s) instead of converting awkward fractions separately."
      },
      {
        id: "qa8-q4",
        difficulty: "Medium",
        prompt: "A boatman can row 18 km downstream in 2 hours and returns the same distance upstream in 3 hours. What are the speed of the boat in still water and the speed of the stream, respectively?",
        options: { A: "6.5 km/h, 2.5 km/h", B: "7.5 km/h, 1.5 km/h", C: "8 km/h, 1 km/h", D: "9 km/h, 3 km/h" },
        correct: "B",
        solution: "1. D_s = 18/2 = 9 km/h; U_s = 18/3 = 6 km/h.\n2. B = (9 + 6)/2 = 7.5 km/h; S = (9 − 6)/2 = 1.5 km/h.",
        distractors: [
          "Why A fails: 6.5 − 2.5 = 4 ≠ 6.",
          "Why C fails: 8 − 1 = 7 ≠ 6.",
          "Why D fails: 9 + 3 = 12 ≠ 9."
        ],
        tip: "Check sum/difference of options: only B gives 7.5+1.5 = 9 and 7.5−1.5 = 6."
      },
      {
        id: "qa8-q5",
        difficulty: "Campus Placement",
        prompt: "If a student walks to school at 4 km/h, he reaches 10 minutes late. If he walks at 5 km/h, he reaches 5 minutes early. What is the distance between his home and school?",
        options: { A: "3.5 km", B: "4 km", C: "5 km", D: "6 km" },
        correct: "C",
        solution: "1. Δt = 10 + 5 = 15 min = 1/4 hr.\n2. d/4 − d/5 = 1/4 → d/20 = 1/4 → d = 5 km.\n3. Check: 5/4 hr (75 min) vs 5/5 hr (60 min) → gap 15 min ✓.",
        distractors: [
          "Why A fails: Wrong Δt.",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Arithmetic slip."
        ],
        tip: "d = [S₁×S₂ / |S₁−S₂|] × Δt = [(4×5)/1] × (1/4) = 5 km."
      },
      {
        id: "qa8-q6",
        difficulty: "Campus Placement",
        prompt: "A train crosses a 120 m long platform in 15 seconds and a 240 m long platform in 21 seconds. What are the length of the train and its speed in km/h, respectively?",
        options: { A: "150 m, 60 km/h", B: "160 m, 72 km/h", C: "180 m, 72 km/h", D: "180 m, 64 km/h" },
        correct: "C",
        solution: "1. L + 120 = 15v; L + 240 = 21v.\n2. Subtract: 120 = 6v → v = 20 m/s = 20 × 18/5 = 72 km/h.\n3. Substitute: L = 15(20) − 120 = 180 m.",
        distractors: [
          "Why A fails: Wrong speed (60 instead of 72 km/h).",
          "Why B fails: Wrong length (160 instead of 180 m).",
          "Why D fails: Wrong km/h conversion."
        ],
        tip: "Extra 120 m takes extra 6 s → v = 20 m/s = 72 km/h (kills A, D). Then 15×20 − 120 = 180 m."
      }
    ],
    flashcards: [
      { front: "km/h ↔ m/s Anchor Pairs", back: "18↔5 · 36↔10 · 54↔15 · 72↔20 · 90↔25 · 108↔30.\n(Multiply by 5/18 or 18/5.)" },
      { front: "Equal-Distance Avg Speed", back: "2ab / (a + b).\nAlways strictly LESS than (a + b)/2." },
      { front: "Two-Platform Train Shortcut", back: "Speed = (P₂ − P₁) / (t₂ − t₁).\nCancels unknown train length immediately!" },
      { front: "Early / Late Arrival", back: "Distance = [S₁×S₂ / |S₁−S₂|] × Δt (hours).\nLate + Early ⇒ ADD times." }
    ]
  },
  {
    id: 9,
    slug: "permutations-combinations",
    title: "Permutations & Combinations",
    shortTitle: "Permutations & Comb.",
    weight: "7% (6 Qs)",
    readTime: "8 min read",
    summary: "Fundamental counting (AND/OR), P(n,r) vs. C(n,r), repeated-letter arrangements, Bundle vs. Gap methods, and leading-zero even-digit cases.",
    objectives: [
      "Distinguish order-matters permutations P(n,r) from order-free combinations C(n,r).",
      "Handle repeated letters (n! / p!q!) and circular arrangements ((n−1)!).",
      "Apply Bundle Method ('always together') and Gap Method ('no two adjacent') correctly.",
      "Split leading-zero digit problems into units=0 vs. units≠0 (or use complements)."
    ],
    sections: [
      {
        id: "pnc-core",
        heading: "A. Counting Principle, Permutations & Combinations",
        html: `
          <div class="formula-box">AND (sequential) = ×   |   OR (mutually exclusive) = +
Permutations (order matters):  P(n, r) = n! / (n − r)!
With repeats p, q, …:          n! / (p! × q! × …)
Circular (n distinct):         (n − 1)!
Combinations (no order):       C(n, r) = n! / [r! × (n − r)!]   |   C(n,r) = C(n, n−r)
Factorials: 1!=1 | 2!=2 | 3!=6 | 4!=24 | 5!=120 | 6!=720 | 7!=5,040</div>
        `
      },
      {
        id: "pnc-techniques",
        heading: "B. Bundle, Gap & Leading-Zero Techniques",
        html: `
          <ul class="rule-list">
            <li><strong>Bundle / Tie Method (<em>"always together"</em>):</strong> Treat restricted items as <strong>1 block</strong>, arrange all units, then multiply by internal permutations (<code>k!</code>) of the block.</li>
            <li><strong>Gap Method (<em>"no two together"</em>):</strong> First arrange unrestricted <code>m</code> items (<code>m!</code>), creating <code>(m + 1)</code> gaps; place <code>k</code> restricted items in <code>P(m + 1, k)</code> ways.</li>
            <li><strong>Leading-Zero Rule:</strong> For r-digit numbers with <code>0</code> available and parity/divisibility on the last digit, split into <code>units = 0</code> vs. <code>units ≠ 0</code> (or count odd numbers and subtract from total!).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>P instead of C:</strong> Using <code>P(n,r)</code> for committees/teams where roles are identical.",
      "<strong>Forgetting internal <code>k!</code></strong> in the Bundle Method.",
      "<strong>\"All k never together\" vs. \"No two adjacent\":</strong> <code>Total − Bundle</code> does NOT prevent 2 girls from sitting side-by-side — use the <strong>Gap Method</strong>!",
      "<strong>Leading-zero trap:</strong> Counting numbers starting with <code>0</code> as valid 3-digit numbers."
    ],
    shortcuts: [
      "<strong>Symmetry cancel:</strong> <code>C(15, 13) = C(15, 2) = 15×14/2 = 105</code>.",
      "<strong>\"At least\" complement:</strong> Count whichever side has fewer cases (<code>Total − unwanted</code>).",
      "<strong>0 is even!</strong> Count 3-digit <em>odd</em> numbers in 1 case, then subtract from total."
    ],
    questions: [
      {
        id: "qa9-q1",
        difficulty: "Easy",
        prompt: "In how many ways can a committee of 3 members be selected from a group of 7 people?",
        options: { A: "21", B: "35", C: "70", D: "210" },
        correct: "B",
        solution: "1. Order does not matter → C(7, 3) = (7 × 6 × 5) / (3 × 2 × 1) = 7 × 5 = 35.",
        distractors: [
          "Why A fails: 7 × 3 = 21.",
          "Why C fails: Missing division by 2.",
          "Why D fails: Permutation trap P(7, 3) = 210 (forgets ÷ 3!)."
        ],
        tip: "Committees = Combinations. Divide 7×6×5 by 3! = 6 → 35."
      },
      {
        id: "qa9-q2",
        difficulty: "Easy",
        prompt: "In how many distinct ways can the letters of the word LEVEL be arranged?",
        options: { A: "24", B: "30", C: "60", D: "120" },
        correct: "B",
        solution: "1. n = 5 letters; L repeats 2 times, E repeats 2 times.\n2. Ways = 5! / (2! × 2!) = 120 / 4 = 30.",
        distractors: [
          "Why A fails: Uses 4! = 24.",
          "Why C fails: Divides by only one 2! (misses second repeated letter).",
          "Why D fails: Misses all repeats (5! = 120)."
        ],
        tip: "Cancel 4 against 2!×2! immediately: 5 × 3 × 2 = 30."
      },
      {
        id: "qa9-q3",
        difficulty: "Medium",
        prompt: "In how many ways can the letters of the word MONDAY be arranged so that the vowels are always together?",
        options: { A: "120", B: "240", C: "480", D: "720" },
        correct: "B",
        solution: "1. Vowels O, A bundled as [OA] + 4 consonants M, N, D, Y = 5 units → 5! = 120.\n2. Internal vowel swaps: 2! = 2.\n3. Total = 120 × 2 = 240.",
        distractors: [
          "Why A fails: Forgets internal vowel swap (×2!).",
          "Why C fails: 720 − 240 = 480 (vowels NOT together).",
          "Why D fails: Total unrestricted 6! = 720."
        ],
        tip: "Bundle rule: 5! × 2! = 240."
      },
      {
        id: "qa9-q4",
        difficulty: "Medium",
        prompt: "From 5 men and 4 women, in how many ways can a committee of 4 people be formed such that it contains at least 2 women?",
        options: { A: "60", B: "80", C: "81", D: "85" },
        correct: "C",
        solution: "1. Cases: (2W,2M) = C(4,2)C(5,2) = 6×10 = 60 | (3W,1M) = 4×5 = 20 | (4W,0M) = 1×1 = 1.\n2. Total = 60 + 20 + 1 = 81.\n3. Complement check: C(9,4) − C(5,4) − C(4,1)C(5,3) = 126 − 5 − 40 = 81 ✓.",
        distractors: [
          "Why A fails: Counts 'exactly 2 women' (60) only.",
          "Why B fails: Forgets the all-women case C(4,4) = 1.",
          "Why D fails: Arithmetic slip."
        ],
        tip: "Complement check: 126 − (5 + 40) = 81."
      },
      {
        id: "qa9-q5",
        difficulty: "Campus Placement",
        prompt: "How many 3-digit even numbers can be formed using the digits 0, 1, 2, 3, 4, 5 if repetition of digits is not allowed?",
        options: { A: "48", B: "50", C: "52", D: "60" },
        correct: "C",
        solution: "1. Case 1 (units = 0): 5 × 4 × 1 = 20.\n2. Case 2 (units = 2 or 4): hundreds ≠ 0, units (4 choices); tens ≠ hundreds, units (4 choices) → 4 × 4 × 2 = 32.\n3. Total = 20 + 32 = 52.",
        distractors: [
          "Why A fails: 48 is the number of 3-digit ODD numbers!",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Doesn't exclude leading zero properly (5×4×3 = 60)."
        ],
        tip: "Count odd numbers first (1 case since 0 is even!): 4×4×3 = 48. Total = 5×5×4 = 100 → Even = 100 − 48 = 52!"
      },
      {
        id: "qa9-q6",
        difficulty: "Campus Placement",
        prompt: "In how many ways can 5 boys and 3 girls be seated in a row such that no two girls sit adjacent to each other?",
        options: { A: "2,400", B: "7,200", C: "14,400", D: "36,000" },
        correct: "C",
        solution: "1. Arrange 5 boys: 5! = 120 → creates 6 gaps (_ B _ B _ B _ B _ B _).\n2. Place 3 distinct girls into 3 of 6 gaps: P(6, 3) = 6 × 5 × 4 = 120.\n3. Total = 120 × 120 = 14,400.",
        distractors: [
          "Why A fails: Uses C(6,3) = 20 instead of P(6,3) = 120 (forgets girl order).",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Trap 8! − 6!×3! = 36,000 (only blocks ALL 3 together, allows 2 adjacent!)."
        ],
        tip: "Gap Method for 'no two adjacent': 5! × P(6, 3) = 120 × 120 = 14,400."
      }
    ],
    flashcards: [
      { front: "Bundle vs. Gap Method", back: "Always together (Bundle): (m+1)! × k!\nNo two adjacent (Gap): m! × P(m+1, k)." },
      { front: "Repeated-Element Permutations", back: "n! / (p! × q! × …)\nLEVEL → 5!/(2!×2!) = 30." },
      { front: "3-Digit Even with 0", back: "Count ODD in 1 case, subtract from Total!\nOR split units=0 vs. units≠0." },
      { front: "Factorials up to 7!", back: "1!=1, 2!=2, 3!=6, 4!=24, 5!=120, 6!=720, 7!=5,040." }
    ]
  }
];
