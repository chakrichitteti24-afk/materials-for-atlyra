window.LR_TOPICS_4_6 = [
  {
    id: 4,
    slug: "direction-sense",
    title: "Direction Sense",
    shortTitle: "Direction Sense",
    weight: "9% (6 Qs)",
    readTime: "9 min read",
    summary: "Origin coordinate tracking, left/right rotation tables, sunrise/sunset shadow rules, Pythagorean triples, relative vectors, and rotated-compass formulas.",
    objectives: [
      "Track position using (x, y) coordinates and compute Euclidean displacement with Pythagoras.",
      "Apply compass bearings (N=0°, E=90°, S=180°, W=270°) and cancel CW/CCW turns.",
      "Solve morning/evening shadow problems instantly by locking shadow direction first.",
      "Convert defective/rotated compass clues cleanly without falling for reverse reference traps."
    ],
    sections: [
      {
        id: "coordinates-bearings",
        heading: "A. Coordinate System, Displacement & Turn Table",
        html: `
          <ul class="rule-list">
            <li>Set starting point as Origin <code>(0, 0)</code>: <strong>N</strong> = <code>+y (0°)</code> | <strong>S</strong> = <code>−y (180°)</code> | <strong>E</strong> = <code>+x (90°)</code> | <strong>W</strong> = <code>−x (270°)</code> | <strong>NE</strong> = <code>45°</code> | <strong>SE</strong> = <code>135°</code> | <strong>SW</strong> = <code>225°</code> | <strong>NW</strong> = <code>315°</code>.</li>
            <li><strong>Shortest distance from origin:</strong> <code>d = √(x² + y²)</code>.</li>
            <li><strong>Relative vector from Reference A to Target B:</strong> <code>(Δx, Δy) = (x_B − x_A, y_B − y_A)</code>.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Current Facing</th><th>Right Turn (+90° CW)</th><th>Left Turn (−90° CCW)</th><th>Opposite (180°)</th></tr></thead>
              <tbody>
                <tr><td>North</td><td>East</td><td>West</td><td>South</td></tr>
                <tr><td>East</td><td>South</td><td>North</td><td>West</td></tr>
                <tr><td>South</td><td>West</td><td>East</td><td>North</td></tr>
                <tr><td>West</td><td>North</td><td>South</td><td>East</td></tr>
                <tr><td>North-East</td><td>South-East</td><td>North-West</td><td>South-West</td></tr>
                <tr><td>South-East</td><td>South-West</td><td>North-East</td><td>North-West</td></tr>
              </tbody>
            </table>
          </div>
          <div class="formula-box">Angular Turn Formula:   Final Bearing = (Start Bearing + ΣCW − ΣCCW) mod 360°</div>
        `
      },
      {
        id: "shadow-rules",
        heading: "B. Sunrise, Sunset & Noon Shadow Rules",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time of Day</th><th>Sun Position</th><th>Shadow Points</th><th>Facing North</th><th>Facing South</th><th>Facing East / West</th></tr></thead>
              <tbody>
                <tr><td><strong>Morning (after sunrise)</strong></td><td>East</td><td><strong>WEST</strong></td><td>Shadow to <strong>Left</strong></td><td>Shadow to <strong>Right</strong></td><td>Behind (E) / In Front (W)</td></tr>
                <tr><td><strong>Evening (before sunset)</strong></td><td>West</td><td><strong>EAST</strong></td><td>Shadow to <strong>Right</strong></td><td>Shadow to <strong>Left</strong></td><td>In Front (E) / Behind (W)</td></tr>
                <tr><td><strong>12:00 Noon</strong></td><td>Overhead</td><td>None</td><td colspan="3">Zero-length / no directional shadow</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Remember:</em> Write <code>Shadow Direction = [W or E]</code> <strong>first</strong>, then match it to the body side (left/right) to lock facing direction in 5 seconds.</p>
        `
      },
      {
        id: "pythagorean-triples",
        heading: "C. Pythagorean Triples & Rotated Compass Rule",
        html: `
          <ul class="rule-list">
            <li><strong>Campus Drive Favorite Triples:</strong> <code>(3, 4, 5)</code> and multiples <code>(6, 8, 10)</code>, <code>(9, 12, 15)</code>, <code>(12, 16, 20)</code>.</li>
            <li>Also know: <code>(5, 12, 13)</code>, <code>(8, 15, 17)</code>, <code>(7, 24, 25)</code>, and isosceles right triangle <code>(a, a, a√2)</code>.</li>
            <li><strong>Rotated Compass Formula:</strong> Compute the constant shift <code>δ = (label − true) mod 360°</code>, verify on clue #2, then apply <code>true = (label − δ) mod 360°</code>.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Reverse reference point:</strong> Confusing <em>\"final with respect to start\"</em> (<code>final − start</code>) with <em>\"start with respect to final\"</em> (gives the exact opposite direction!).",
      "<strong>Mixing up morning vs. evening shadows:</strong> Forgetting shadows flip both when switching North↔South AND when switching sunrise↔sunset.",
      "<strong>Total distance vs. shortest distance:</strong> Summing path lengths (<code>9 + 12 = 21</code>) instead of Euclidean displacement (<code>√(9² + 12²) = 15</code>).",
      "<strong>Rotated compass trap:</strong> Answering with the <em>relabeled</em> direction instead of the <em>true</em> compass direction (or vice versa).",
      "<strong>Two-person start-point confusion:</strong> Measuring distance from Mover A's start instead of Person B's actual position."
    ],
    shortcuts: [
      "<strong>Net-axis cancellation:</strong> Sum <code>Δy = N − S</code> and <code>Δx = E − W</code> separately. Only use Pythagoras if both are non-zero.",
      "<strong>Turn cancellation:</strong> Every <code>Right + Left</code> cancels (<code>0°</code>), and every <code>4 right turns = 0°</code>.",
      "<strong>Shadow 5-sec lock:</strong> Write <code>Shadow = [W or E]</code> first; if it falls to a <em>side</em>, neither person faces East or West.",
      "<strong>Scale triples:</strong> Spot <code>(9, 12) = 3×(3, 4) → 15</code> or <code>(8, 6) = 2×(4, 3) → 10</code> without squaring!"
    ],
    questions: [
      {
        id: "lr4-q1",
        difficulty: "Easy",
        prompt: "A boy walks 10 m North, turns right and walks 8 m, turns right again and walks 10 m, and finally turns left and walks 5 m. In which direction is he facing now, and how far is he from his starting point?",
        options: { A: "East, 13 m", B: "West, 13 m", C: "East, 3 m", D: "South, 13 m" },
        correct: "A",
        solution: "1. Start at (0, 0):\n   • 10 m North → (0, +10), facing North.\n   • Turn right (East), 8 m → (+8, +10), facing East.\n   • Turn right (South), 10 m → (+8, 0), facing South.\n   • Turn left (East), 5 m → (+13, 0), facing East.\n2. Final facing direction: East.\n3. Shortest distance from (0, 0) to (+13, 0): √(13² + 0²) = 13 m.",
        distractors: [
          "Why B fails: Incorrectly treats left from South as West instead of East.",
          "Why C fails: Subtracts 8 − 5 = 3 instead of adding both Eastward legs (8 + 5 = 13).",
          "Why D fails: Ignores the final left turn from South to East."
        ],
        tip: "One Right + Left cancels (R, R, L → net one Right from North = East). North 10 m and South 10 m cancel completely (Δy = 0), leaving 8 + 5 = 13 m East."
      },
      {
        id: "lr4-q2",
        difficulty: "Easy",
        prompt: "One morning, shortly after sunrise, Rohan and Priya were standing facing each other. Priya's shadow fell exactly to Rohan's right. Which direction was Rohan facing?",
        options: { A: "North", B: "South", C: "East", D: "West" },
        correct: "B",
        solution: "1. Time is morning → Sun is in the East → ALL shadows point West.\n2. Priya's shadow (West) falls to Rohan's right → West = Rohan's right.\n3. Test facing directions:\n   • Facing North → right is East (✗)\n   • Facing South → right is West (✓)\n   • Facing East/West → shadow is behind/front (✗)\n4. Cross-check Priya: facing North, West is to her left, matching Rohan's right. Thus Rohan faces South.",
        distractors: [
          "Why A fails: Facing North puts East on the right, not West (Priya faces North, not Rohan).",
          "Why C fails: Facing East puts the shadow behind you, not to a side.",
          "Why D fails: Facing West puts the shadow in front of you, not to a side."
        ],
        tip: "Since the shadow fell to a side (right), eliminate C and D immediately. Morning + right = South."
      },
      {
        id: "lr4-q3",
        difficulty: "Medium",
        prompt: "A delivery rider starts from a warehouse and drives 6 km West, turns left and drives 8 km, turns right and drives 3 km, and finally turns right again and drives 20 km. What is the shortest distance between her final position and the warehouse, and in which direction is her final position with respect to the warehouse?",
        options: { A: "15 km, North-West", B: "15 km, South-East", C: "21 km, North-West", D: "17 km, North-West" },
        correct: "A",
        solution: "1. Warehouse at (0, 0):\n   • 6 km West → (−6, 0), facing West.\n   • Turn left (South), 8 km → (−6, −8), facing South.\n   • Turn right (West), 3 km → (−9, −8), facing West.\n   • Turn right (North), 20 km → (−9, +12), facing North.\n2. Net displacement: Δx = −9 km (West), Δy = +12 km (North).\n3. Distance: d = √((−9)² + 12²) = √(81 + 144) = √225 = 15 km.\n4. Direction of (−9, +12) from (0, 0): West + North = North-West.",
        distractors: [
          "Why B fails: Reverse-reference-point trap (warehouse from rider instead of rider from warehouse).",
          "Why C fails: Adds Δx + Δy = 9 + 12 = 21 instead of Pythagoras.",
          "Why D fails: Wrong arithmetic/triple."
        ],
        tip: "Spot the scaled (3, 4, 5) triple: (9, 12) = 3 × (3, 4) → hypotenuse 3 × 5 = 15 km (kills C, D). Check final − start = (−9, +12) = North-West."
      },
      {
        id: "lr4-q4",
        difficulty: "Medium",
        prompt: "A guard is facing North-West. He turns 90° clockwise, then 135° counter-clockwise, then 225° clockwise, and finally 45° counter-clockwise. Which direction is he facing now?",
        options: { A: "North-East", B: "East", C: "South-East", D: "South" },
        correct: "B",
        solution: "1. Start bearing: NW = 315°.\n2. Total CW = 90° + 225° = 315°. Total CCW = 135° + 45° = 180°.\n3. Net turn = +315° − 180° = +135° CW.\n4. Final bearing = (315° + 135°) mod 360° = 450° mod 360° = 90° = East.\n5. Step verification: NW(315°) → +90° NE(45°) → −135° W(270°) → +225° SE(135°) → −45° E(90°).",
        distractors: [
          "Why A fails: Off by −45° (sign error on final turn).",
          "Why C fails: Off by +45°.",
          "Why D fails: Off by +90°."
        ],
        tip: "Cancel 90° from 135° right away: (+90° − 135°) = −45°, plus −45° = −90°, plus +225° = +135° CW. NW(315°) + 135° = 90° = East."
      },
      {
        id: "lr4-q5",
        difficulty: "Campus Placement",
        prompt: "One evening, shortly before sunset, Amit and Kabir were standing 10 m apart in an open field facing each other. Amit's shadow fell directly to Amit's left. Keeping Kabir stationary at his spot, Amit walks 4 m straight forward (toward Kabir), turns left and walks 8 m, and finally turns right and walks 12 m. What is the shortest distance between Amit's final position and Kabir's spot, and in which direction is Amit with respect to Kabir?",
        options: { A: "10 m, South-East", B: "10 m, North-West", C: "14 m, South-East", D: "8√5 m, South-East" },
        correct: "A",
        solution: "1. Evening → Sun West → ALL shadows point East. Amit's shadow falls to Amit's left → East = Amit's left → Amit starts facing South.\n2. Kabir is 10 m in front of Amit → Kabir = (0, −10), Amit starts = (0, 0).\n3. Trace Amit:\n   • 4 m forward (South) → (0, −4), facing South.\n   • Turn left (East), 8 m → (+8, −4), facing East.\n   • Turn right (South), 12 m → (+8, −16), facing South.\n4. Vector from Kabir (0, −10) to Amit (+8, −16): Δx = +8 m (East), Δy = −6 m (South).\n5. Distance = √(8² + (−6)²) = √100 = 10 m; Direction = South-East.",
        distractors: [
          "Why B fails: Reverses reference point (Kabir from Amit instead of Amit from Kabir).",
          "Why C fails: Adds 8 + 6 = 14 instead of Pythagoras.",
          "Why D fails: Trap measuring distance from Amit's start (0, 0): √(8² + 16²) = 8√5 m."
        ],
        tip: "Spot (8, 6) = 2 × (4, 3) → hypotenuse = 10 m. Option D (8√5 m) is the Amit-start trap and B reverses the reference point."
      },
      {
        id: "lr4-q6",
        difficulty: "Campus Placement",
        prompt: "On a defective compass, South-East is labeled North, and North-East is labeled West, with all other directions rotated uniformly in the same manner. A courier starts at Point X, drives 10 km toward the labeled West, then turns right (90° clockwise) and drives another 10 km. What is the shortest distance between Point X and the courier's final position, and in which true compass direction is the final position with respect to Point X?",
        options: { A: "10√2 km, East", B: "10√2 km, North-West", C: "20 km, East", D: "10√2 km, South-East" },
        correct: "A",
        solution: "1. Rotation rule (label − true mod 360°):\n   • Clue 1: True SE(135°) → labeled N(0°) ⇒ δ = −135° (true = (label + 135°) mod 360°).\n   • Verify Clue 2: True NE(45°) − 135° = −90° ≡ 270° = West (✓).\n2. Convert legs into TRUE directions:\n   • Leg 1: labeled West(270°) → true (270° + 135°) mod 360° = 45° (True NE), 10 km → (+10/√2, +10/√2).\n   • Leg 2: +90° CW → true 135° (True SE), 10 km → (+10/√2, −10/√2).\n3. Total displacement: Δx = 20/√2 = 10√2 km East, Δy = 0.\n4. Distance = 10√2 km; True direction = East.",
        distractors: [
          "Why B fails: Trap converting True East (90°) back into its relabeled name (90° − 135° ≡ 315° = NW).",
          "Why C fails: Sums 10 + 10 = 20 instead of right-triangle hypotenuse.",
          "Why D fails: Reports the final leg direction (SE) instead of net displacement (East)."
        ],
        tip: "Two perpendicular equal legs of 10 km always give hypotenuse 10√2 km pointing along the angle bisector: bisector of NE(45°) and SE(135°) = East(90°)."
      }
    ],
    flashcards: [
      { front: "Morning vs. Evening Shadow", back: "Morning (Sun East) → Shadow WEST (N=Left, S=Right).\nEvening (Sun West) → Shadow EAST (N=Right, S=Left).\nNoon → No shadow." },
      { front: "Favorite Pythagorean Triples", back: "(3,4,5) & multiples (6,8,10), (9,12,15), (12,16,20).\n(5,12,13), (8,15,17), (7,24,25), and (a, a, a√2)." },
      { front: "Turn Cancellation Rule", back: "Final = (Start + ΣCW − ΣCCW) mod 360°.\nRight + Left = 0°; 4 Right turns = 0°." },
      { front: "Rotated Compass Formula", back: "δ = (label − true) mod 360°.\nApply true = (label − δ) mod 360° before tracing legs." }
    ]
  },
  {
    id: 5,
    slug: "seating-arrangement",
    title: "Seating Arrangement",
    shortTitle: "Seating Arrangement",
    weight: "9% (6 Qs)",
    readTime: "10 min read",
    summary: "Linear North/South rows, parallel facing rows, circular In/Out modular sign rules, forced-direction deductions, and exact positional wording.",
    objectives: [
      "Assign Left/Right accurately for North-facing, South-facing, and parallel rows.",
      "Use modular circular indexing with Target = (pos + dir × side × k) mod N for mixed In/Out circles.",
      "Apply exact wording rules for 'second to the right', 'between', 'who', 'and/but', and 'neither...nor'.",
      "Spot forced-direction blocks immediately and cap parallel drafts at 2 cases."
    ],
    sections: [
      {
        id: "linear-parallel",
        heading: "A. Linear & Parallel Row Conventions",
        html: `
          <ul class="rule-list">
            <li>Number seats <code>1, 2, 3, …, N</code> from viewer's left to viewer's right.</li>
            <li><strong>Facing North:</strong> Person's Right = <code>+1</code> (toward right end); Person's Left = <code>−1</code> (toward left end).</li>
            <li><strong>Facing South:</strong> Person's Right = <code>−1</code> (toward left end); Person's Left = <code>+1</code> (toward right end).</li>
            <li><strong>Parallel Rows (Row 1 facing South opposite Row 2 facing North):</strong>
              <ul>
                <li>Align both rows on shared column indices <code>1 … K</code>.</li>
                <li><code>"Faces"</code> means exact same column index (<code>col_R1 = col_R2</code>).</li>
                <li><code>"Diagonally opposite"</code> means opposite ends across rows (<code>col 1 ↔ col K</code>).</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "circular-conventions",
        heading: "B. Circular Arrangement Formula (Seats 0 … N−1 Clockwise)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Facing Direction</th><th>Left</th><th>Right</th><th>Opposite Seat (even N)</th></tr></thead>
              <tbody>
                <tr><td><strong>Facing Center (In)</strong></td><td>Clockwise (<code>+1 mod N</code>)</td><td>Counter-Clockwise (<code>−1 mod N</code>)</td><td><code>(pos + N/2) mod N</code></td></tr>
                <tr><td><strong>Facing Away (Out)</strong></td><td>Counter-Clockwise (<code>−1 mod N</code>)</td><td>Clockwise (<code>+1 mod N</code>)</td><td><code>(pos + N/2) mod N</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="formula-box">Quick Formula:   Target = (pos + dir × side × k) mod N
where dir = +1 (In) / −1 (Out),   side = +1 (Left) / −1 (Right),   k = ordinal step (1, 2, …)</div>
          <p><em>Easy trick:</em> Always fix the first definite person at seat <code>0</code> by rotational symmetry — never duplicate rotated copies of the same circle.</p>
        `
      },
      {
        id: "positional-wording",
        heading: "C. Exact Positional Wording Rules",
        html: `
          <ul class="rule-list">
            <li><strong>"A sits second to the right of B"</strong> → <strong>1 seat</strong> sits strictly between B and A (<code>|pos(A) − pos(B)| = 2</code>).</li>
            <li><strong>"A sits between B and C"</strong> → strictly adjacent trio (<code>B−A−C</code> or <code>C−A−B</code>) unless <em>"somewhere between"</em> is stated.</li>
            <li><strong>"Immediate neighbor of A"</strong> → seats at <code>pos(A) ± 1</code> (<code>mod N</code> for circles).</li>
            <li><strong>Pronoun binding:</strong> <code>"who"</code> binds to the <strong>nearest preceding person</strong>; <code>"and / but"</code> binds to the <strong>first (main subject) person</strong>; <code>"neither…nor"</code> binds to the subject immediately before it.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Flipping Left/Right for Facing-Out or Facing-South:</strong> Treating South/Out seats with North/In orientation.",
      "<strong>Miscounting \"between\" vs. \"to the left/right of\":</strong> Thinking \"2nd to the right\" means 2 seats in between (it means <strong>1 seat</strong> in between).",
      "<strong>Forgetting forced-direction deductions:</strong> Missing that when one side of seat X is occupied, a clue like <em>\"Y sits immediately left of X\"</em> uniquely forces which way X faces.",
      "<strong>Misreading \"who\" vs. \"and\":</strong> <em>\"A sits left of B, who faces Out\"</em> → <strong>B</strong> faces Out; <em>\"A sits left of B and faces Out\"</em> → <strong>A</strong> faces Out."
    ],
    shortcuts: [
      "<strong>Anchor on definite clues first</strong> (extreme ends, fixed seat numbers, explicit facing directions, opposite pairs) before negative or relative clues.",
      "<strong>Rotational symmetry:</strong> Fix the first person at seat <code>0</code> in every circular table.",
      "<strong>Count-off check:</strong> Test only In vs. Out for a relative clue with 2 open positions — occupied seats kill one branch on the spot.",
      "<strong>Case-splitting cap:</strong> Never keep more than 2 parallel drafts; kill a branch the instant a single clue contradicts it."
    ],
    questions: [
      {
        id: "lr5-q1",
        difficulty: "Easy",
        prompt: "Six friends — A, B, C, D, E, and F — sit in a straight row facing North (positions 1 to 6, left to right). Who sits second from the left?",
        items: [
          "1. A sits at one of the extreme ends.",
          "2. B sits third to the right of A.",
          "3. C sits immediately to the left of B.",
          "4. D sits at the other extreme end.",
          "5. E sits immediately between B and D."
        ],
        options: { A: "C", B: "F", C: "E", D: "B" },
        correct: "B",
        solution: "1. Clues 1–2 (A at end, B = A + 3): A = 6 fails (seat 9 doesn't exist), so A = 1, B = 4.\n2. Clue 3: C = 4 − 1 = 3.\n3. Clue 4: D = 6.\n4. Clue 5: E = 5 (between B=4 and D=6).\n5. Remaining seat 2 goes to F.\n6. Verified row (1→6): A, F, C, B, E, D → second from left (pos 2) is F.",
        distractors: [
          "Why A fails: C is at position 3.",
          "Why C fails: E is at position 5.",
          "Why D fails: B is at position 4."
        ],
        tip: "Once A=1 and B=4, seats 3 (C), 5 (E), and 6 (D) fill instantly, leaving only seat 2 for F without any case splitting."
      },
      {
        id: "lr5-q2",
        difficulty: "Easy",
        prompt: "Six people — P, Q, R, S, T, and U — sit around a circular table facing the center, equally spaced. Who sits immediately to the left of P?",
        items: [
          "1. P sits directly opposite S.",
          "2. Q sits immediately to the right of P.",
          "3. R sits immediately to the left of S.",
          "4. T does not sit adjacent to S."
        ],
        options: { A: "U", B: "Q", C: "T", D: "R" },
        correct: "C",
        solution: "1. Label seats 0–5 CCW so facing center: Right = +1, Left = −1. Fix P = 0.\n2. Clue 1: S = 3 (opposite P).\n3. Clue 2: Q = (0 + 1) mod 6 = 1.\n4. Clue 3: R = (3 − 1) mod 6 = 2.\n5. Remaining seats 4, 5 for T, U. Clue 4 (T not adjacent to S at 3) rules out seat 4 → T = 5, U = 4.\n6. Immediately left of P(0) is (0 − 1) mod 6 = 5 → T.",
        distractors: [
          "Why A fails: U sits at seat 4 (adjacent to S), not next to P.",
          "Why B fails: Q sits immediately to the RIGHT of P (left/right flip trap).",
          "Why D fails: R sits at seat 2 (next to Q and S)."
        ],
        tip: "Seats 1(Q), 2(R), 3(S), and 4 (neighbor of S) are all ineligible for T, forcing T = 5 — directly to P's left."
      },
      {
        id: "lr5-q3",
        difficulty: "Medium",
        prompt: "Eight people sit in two parallel rows of four facing each other. Row 1 (A, B, C, D) faces South, and Row 2 (P, Q, R, S) faces North. Who faces D?",
        items: [
          "1. A faces R, and R sits second to the right of Q.",
          "2. B sits at an extreme end.",
          "3. P sits at the extreme right end of Row 2.",
          "4. C faces P."
        ],
        options: { A: "Q", B: "S", C: "R", D: "P" },
        correct: "B",
        solution: "1. Index both rows 1–4 left-to-right (Row 2 North: Right=+1; Row 1 South: Right=−1).\n2. Clue 3: P = 4 (Row 2). Clue 4: C = 4 (Row 1).\n3. Clue 1 (R = Q + 2 in Row 2 with P=4): only valid pair is Q = 1, R = 3 → remaining S = 2.\n4. Clue 1 (A faces R): A = 3 (Row 1).\n5. Remaining in Row 1: seats 1, 2 for B, D. Clue 2 (B at end) → B = 1, D = 2.\n6. Grid (1→4): Row 1 (South): B, D, A, C | Row 2 (North): Q, S, R, P.\n7. Facing D (col 2) is S (col 2).",
        distractors: [
          "Why A fails: Q faces B (col 1).",
          "Why C fails: R faces A (col 3).",
          "Why D fails: P faces C (col 4)."
        ],
        tip: "Q and R (+2 apart) with P at 4 lock Row 2 (Q, S, R, P) instantly. Row 1 ends (B=1, C=4) and A=3 leave only col 2 (S) facing D."
      },
      {
        id: "lr5-q4",
        difficulty: "Medium",
        prompt: "Six friends — A, B, C, D, E, and F — sit around a circular table. Some face the center (In) and some face away (Out). Who sits second to the left of D, and which direction does D face?",
        items: [
          "1. A faces the center and sits second to the left of E.",
          "2. B sits immediately to the left of A, and faces the same direction as A.",
          "3. C sits immediately to the left of B, and F sits directly opposite C.",
          "4. F faces away from the center.",
          "5. E sits second to the right of C.",
          "6. F sits second to the right of D."
        ],
        options: { A: "B, away from the center", B: "F, away from the center", C: "B, toward the center", D: "F, toward the center" },
        correct: "A",
        solution: "1. Label seats 0–5 CW (In: Left=+1 CW, Right=−1 CCW; Out: Left=−1 CCW, Right=+1 CW).\n2. Fix A = 0 (In). Clue 2: B = 1 (In). Clue 3: C = 2, F = 5. Clue 4: F = 5 (Out).\n3. Remaining seats 3, 4 for D, E. Clue 1 (A=0 is 2nd left of E): E cannot be 3 (distance 3), so E = 4, D = 3. Moving E(4)→A(0) is +2 CW = Left → E = In.\n4. Clue 5 (E=4 is 2nd right of C=2 → +2 CW = Right): C = Out.\n5. Clue 6 (F=5 is 2nd right of D=3 → +2 CW = Right): D = Out.\n6. Ring (0→5 CW): A(I), B(I), C(O), D(O), E(I), F(O).\n7. 2nd left of D=3 (Out → Left=−1 CCW): (3−2) mod 6 = 1 → B, facing away (Out).",
        distractors: [
          "Why B fails: F is 2nd to the RIGHT of D, not left.",
          "Why C fails: Wrong facing direction for D (In instead of Out).",
          "Why D fails: Both seat (F) and direction (In) are wrong."
        ],
        tip: "Clue 6 (F at 5 is 2nd right of D at 3) immediately forces D = Out (CW = Right). Two steps CCW from 3 lands straight on B(1), locking in A."
      },
      {
        id: "lr5-q5",
        difficulty: "Campus Placement",
        prompt: "Seven people — P, Q, R, S, T, U, and V — sit in a straight row (1 to 7, left to right). Some face North and some face South. How many people face South, and who sits third to the right of R?",
        items: [
          "1. P sits at the extreme left end and faces North.",
          "2. V sits at the extreme right end and faces South.",
          "3. S sits third to the right of P and faces South.",
          "4. R sits immediately to the right of S.",
          "5. Q sits immediately to the left of R and faces the same direction as S.",
          "6. T sits second to the right of R, and U sits immediately to the right of T.",
          "7. U faces the opposite direction to V."
        ],
        options: { A: "3, U", B: "4, U", C: "3, V", D: "2, T" },
        correct: "A",
        solution: "1. P=1(N), V=7(S), S=1+3=4(S).\n2. Clue 4 (R imm right of S(4, S) → South right = −1): R = 3.\n3. Clue 5 (Q imm left of R=3): if R faced S, left would be 4 (occupied by S!) → forced R = North, Q = 2 (same as S → South).\n4. Clue 6 (T 2nd right of R(3, N)): T = 5. U imm right of T=5: if T faced S, right would be 4 (occupied by S!) → forced T = North, U = 6.\n5. Clue 7 (U opposite V(S)): U = 6 (North).\n6. Verified row (1→7): P(N), Q(S), R(N), S(S), T(N), U(N), V(S).\n7. South-facers: Q, S, V = 3. Third right of R(3, N): 3+3 = 6 → U.",
        distractors: [
          "Why B fails: Miscounts South-facers as 4 (forgets R or T is forced North).",
          "Why C fails: Counts 4th right of R (V at 7) instead of 3rd (U at 6).",
          "Why D fails: Both count and person are wrong."
        ],
        tip: "Spot the two forced-direction blocks against S(4): both R(3) and T(5) have S blocking their South-facing step, forcing both R and T to face North!"
      },
      {
        id: "lr5-q6",
        difficulty: "Campus Placement",
        prompt: "Eight people — A, B, C, D, E, F, G, and H — sit around a circular table. Some face the center (In) and some face away (Out). Who sits third to the left of H?",
        items: [
          "1. A faces the center and sits directly opposite E, who faces away from the center.",
          "2. B sits immediately to the left of A.",
          "3. C sits immediately to the left of B.",
          "4. G sits directly opposite C and faces away from the center; H sits immediately to the right of G.",
          "5. F sits directly opposite B.",
          "6. E sits second to the right of C.",
          "7. F sits second to the left of D.",
          "8. H sits second to the left of F, and B sits second to the right of H."
        ],
        options: { A: "C", B: "E", C: "D", D: "B" },
        correct: "B",
        solution: "1. Seats 0–7 CW (In: L=+1, R=−1; Out: L=−1, R=+1).\n2. Fix A=0(I), E=4(O). B imm left of A(0, I) → B=1.\n3. C imm left of B=1 (seat 0 occupied by A → forced B=1(I)), so C=2.\n4. G opp C(2)=6(O); H imm right of G(6, O)=+1 → H=7.\n5. F opp B(1)=5; remaining seat D=3.\n6. Directions: C=O (E=4 is 2nd right of C=2), D=I (F=5 is 2nd left of D=3), F=I (H=7 is 2nd left of F=5), H=O (B=1 is 2nd right of H=7 → (7+2) mod 8 = 1, +2 CW = Right).\n7. Ring (0→7 CW): A(I), B(I), C(O), D(I), E(O), F(I), G(O), H(O).\n8. 3rd left of H=7 (Out → Left=−1 CCW): (7−3) mod 8 = 4 → E.",
        distractors: [
          "Why A fails: Trap stepping RIGHT (+3 CW → (7+3) mod 8 = 2 = C) instead of LEFT.",
          "Why C fails: Off by one position from E.",
          "Why D fails: 2nd right of H instead of 3rd left."
        ],
        tip: "You only need H's seat (7) and Clue 8b (B at 1 is 2nd right of H at 7 → +2 CW = Right → H = Out). Step 3 CCW from 7 → E(4)."
      }
    ],
    flashcards: [
      { front: "Circular Formula (0…N−1 CW)", back: "Target = (pos + dir × side × k) mod N.\ndir: +1 In / −1 Out | side: +1 Left / −1 Right." },
      { front: "'2nd to the right' Gap", back: "Means 1 seat strictly between (|Δpos| = 2), NOT 2 seats between!" },
      { front: "'who' vs. 'and/but'", back: "'who' binds to the NEAREST preceding person.\n'and/but' binds to the FIRST (main subject) person." },
      { front: "Forced-Direction Rule", back: "If seat X has one adjacent seat already occupied, a clue placing Y 'left/right of X' uniquely forces X's facing direction." }
    ]
  },
  {
    id: 6,
    slug: "puzzles",
    title: "Puzzles",
    shortTitle: "Puzzles",
    weight: "9% (6 Qs)",
    readTime: "9 min read",
    summary: "Floor/box stacks, Mon–Sun schedules with holiday slots, attribute-matching matrices, arithmetic gap rules, and macro-block collapsing.",
    objectives: [
      "Set up bottom-to-top floor/box grids (1 at bottom, N at top) and scheduling grids cleanly.",
      "Translate gap clues ('m between' → |pos(X) − pos(Y)| = m + 1) accurately without off-by-one slips.",
      "Glue adjacent clues into rigid macro-blocks and track holidays as explicit entities (HOL).",
      "Eliminate negative clues row-by-row and run a complete checklist audit before selecting."
    ],
    sections: [
      {
        id: "puzzle-taxonomy",
        heading: "A. Puzzle Taxonomy & Grid Setup",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Puzzle Type</th><th>How to Set Up the Grid</th><th>Critical Rule</th></tr></thead>
              <tbody>
                <tr><td><strong>Floor / Box Stack</strong></td><td>Vertical numbered grid (<code>1</code> at bottom to <code>N</code> at top).</td><td>Never assume "above" means <em>immediately</em> above unless stated.</td></tr>
                <tr><td><strong>Scheduling (Days / Months)</strong></td><td>Ordered row/column (<code>Mon = 1 … Sun = 7</code>).</td><td>Track rest-day/holiday slots explicitly as <code>HOL</code> so counts stay exact!</td></tr>
                <tr><td><strong>Distribution / Matching</strong></td><td>Matrix with primary anchor column (Person/Slot) + parallel attribute columns.</td><td>Use <code>✓</code> for confirmed links and <code>✗</code> for explicit negative constraints.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "gap-rules",
        heading: "B. Core Arithmetic Gap Rules",
        html: `
          <div class="formula-box">"X is placed k positions above Y"      →  pos(X) = pos(Y) + k   (k − 1 slots strictly between)
"Exactly m items sit between X and Y"  →  |pos(X) − pos(Y)| = m + 1
"X is placed immediately above Y"      →  pos(X) = pos(Y) + 1   (glued block [Y, X])</div>
          <ul class="rule-list">
            <li><strong>Multi-Variable Deduction Discipline:</strong>
              <ul>
                <li>Exhaust every <strong>positive/block clue</strong> first to collapse permutations.</li>
                <li>Propagate <strong>negative constraints</strong> (<code>"neither X nor Y"</code>) onto remaining empty slots.</li>
                <li>Always keep <code>HOL</code> (holiday/vacant day) as an explicit row so calendar-day gaps never shift.</li>
              </ul>
            </li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Counting floor 1 as top instead of bottom</strong> (or reversing box stack indexing).",
      "<strong>Treating \"between\" as requiring order:</strong> \"Two boxes between S and P\" allows <em>both</em> S below P and P below S until another clue fixes order.",
      "<strong>Forgetting the holiday counts as a day gap:</strong> In a Mon–Sun schedule with a holiday, \"two calendar days between A and B\" may include the holiday unless \"two <em>workshops</em> between\" is stated.",
      "<strong>Confusing \"above\" with \"immediately above\"</strong> (or \"before\" with \"immediately before\")."
    ],
    shortcuts: [
      "<strong>Macro-blocks:</strong> Glue adjacent clues into rigid blocks (e.g., <code>[Data, Sec, DevOps, UX]</code> is a 4-day block; inside a 5-day window it can only sit at <code>[1..4]</code> or <code>[2..5]</code>).",
      "<strong>Most constrained slot first:</strong> Start with even/odd floors, end positions, or entities appearing in the most clues.",
      "<strong>Final checklist audit:</strong> Tick off every numbered clue once your table is full before clicking an option."
    ],
    questions: [
      {
        id: "lr6-q1",
        difficulty: "Easy",
        prompt: "Six boxes — P, Q, R, S, T, and U — are stacked vertically from bottom (position 1) to top (position 6). Which box is at position 3 from the bottom?",
        items: [
          "1. Box R is at the topmost position.",
          "2. Box P is placed immediately below Box U.",
          "3. Exactly two boxes are placed between Box S and Box P.",
          "4. Box Q is placed immediately above Box S.",
          "5. Box T is placed below Box P."
        ],
        options: { A: "Q", B: "T", C: "P", D: "U" },
        correct: "B",
        solution: "1. Clue 1: 6 = R.\n2. Clue 2 ([P, U] block, P ≤ 4) & Clue 3 (|S − P| = 3) inside 1..5:\n   • Case 1: P=4, S=1 → U=5 (valid!).\n   • Case 2: P=1, S=4 → Q=5, breaks Clue 5 (T < P = 1 impossible!). Eliminated.\n3. In Case 1: Q = S+1 = 2; remaining slot 3 holds T (T=3 < P=4 ✓).\n4. Stack (1→6): S, Q, T, P, U, R → position 3 is T.",
        distractors: [
          "Why A fails: Q is at position 2.",
          "Why C fails: P is at position 4.",
          "Why D fails: U is at position 5."
        ],
        tip: "Glue [P, U] and [S, Q] as two 2-box blocks with R at 6. Since T < P, P must sit above S (P=4, U=5, S=1, Q=2), dropping T into slot 3."
      },
      {
        id: "lr6-q2",
        difficulty: "Easy",
        prompt: "Five seminars — AI, Cloud, Data, Security, and Web — are held from Monday to Friday (one per day). On which day is Security scheduled?",
        items: [
          "1. AI is scheduled on Wednesday.",
          "2. Cloud is scheduled immediately after AI.",
          "3. Web is scheduled on Friday.",
          "4. Data is scheduled before Security."
        ],
        options: { A: "Monday", B: "Tuesday", C: "Thursday", D: "Friday" },
        correct: "B",
        solution: "1. Clues 1–3: Wed = AI, Thu = Cloud, Fri = Web.\n2. Open days: Monday and Tuesday for Data and Security.\n3. Clue 4 (Data before Security): Mon = Data, Tue = Security.\n4. Schedule: Mon: Data | Tue: Security | Wed: AI | Thu: Cloud | Fri: Web → Tuesday.",
        distractors: [
          "Why A fails: Monday is Data (before Security).",
          "Why C fails: Thursday is Cloud.",
          "Why D fails: Friday is Web."
        ],
        tip: "Wed, Thu, and Fri lock immediately; 'before' puts Data on Mon and Security on Tue in one step."
      },
      {
        id: "lr6-q3",
        difficulty: "Medium",
        prompt: "Seven persons — A, B, C, D, E, F, and G — live in a seven-story building numbered 1 (bottom) to 7 (top). Who lives on floor 3?",
        items: [
          "1. A lives on floor 4.",
          "2. Exactly two persons live between C and G.",
          "3. B lives immediately above G.",
          "4. D lives on an odd-numbered floor above A.",
          "5. E lives immediately below C.",
          "6. F lives on an odd-numbered floor below A.",
          "7. C lives on an even-numbered floor."
        ],
        options: { A: "C", B: "E", C: "F", D: "G" },
        correct: "C",
        solution: "1. 4 = A; D ∈ {5, 7}; F ∈ {1, 3}.\n2. Clue 5 ([E, C] block) + Clue 7 (C even, ≠ 4): C ∈ {2, 6}.\n   • If C=6 → E=5 → G=3 → B=4 collides with A=4 (impossible!).\n   • Therefore C=2, E=1.\n3. Clue 2 (|2−G|=3): G=5. Clue 3: B=6. Remaining odd >4: D=7. Remaining odd <4: F=3.\n4. Building (1→7): E, C, F, A, G, B, D → floor 3 is F.",
        distractors: [
          "Why A fails: C is on floor 2.",
          "Why B fails: E is on floor 1.",
          "Why D fails: G is on floor 5."
        ],
        tip: "C even and ≠ 4 leaves only 2 or 6. Testing C=6 instantly breaks B=4 (taken by A), forcing C=2, E=1, and F=3."
      },
      {
        id: "lr6-q4",
        difficulty: "Medium",
        prompt: "Five students — K, L, M, N, and O — each study a distinct major (CS, ECE, ME, CE, IT) and come from a distinct city (Delhi, Mumbai, Pune, Chennai, Kochi). Which major does O study, and which city is O from?",
        items: [
          "1. K studies CS and is from Pune.",
          "2. The student from Delhi studies ECE.",
          "3. L is not from Mumbai, Chennai, or Kochi.",
          "4. M is from Kochi and does not study CE or IT.",
          "5. N does not study IT and is not from Chennai."
        ],
        options: { A: "CE, Mumbai", B: "IT, Chennai", C: "ME, Chennai", D: "IT, Mumbai" },
        correct: "B",
        solution: "1. Clue 1: K = CS / Pune.\n2. Clue 3 (L not Mumbai, Chennai, Kochi; Pune taken): L = Delhi → Clue 2 gives ECE.\n3. Clue 4 (M = Kochi, not CE or IT; CS, ECE taken): M = ME / Kochi.\n4. Remaining {N, O}, majors {CE, IT}, cities {Mumbai, Chennai}.\n5. Clue 5 (N not IT, not Chennai): N = CE / Mumbai, O = IT / Chennai.",
        distractors: [
          "Why A fails: CE/Mumbai belongs to N, not O.",
          "Why C fails: ME belongs to M (Kochi).",
          "Why D fails: Mumbai belongs to N, not O."
        ],
        tip: "K takes CS/Pune, leaving L only Delhi(ECE). From Clue 5, N cannot be IT or Chennai, leaving BOTH IT and Chennai strictly to O."
      },
      {
        id: "lr6-q5",
        difficulty: "Campus Placement",
        prompt: "Six employees — A, B, C, D, E, and F — live on floors 1 (bottom) to 6 (top) and work in six distinct departments (HR, IT, Finance, Legal, Ops, Sales). Who lives on floor 4, and which department does that person work in?",
        items: [
          "1. A works in IT and lives on an odd-numbered floor above floor 1.",
          "2. D works in Finance and lives on an even-numbered floor immediately above B.",
          "3. B works in Ops, and E works in HR.",
          "4. Exactly two people live between E and B, with E living below B.",
          "5. F works in Legal and lives immediately above A.",
          "6. C works in Sales."
        ],
        options: { A: "A, IT", B: "F, Legal", C: "E, HR", D: "B, Ops" },
        correct: "B",
        solution: "1. Combine Clues 2 & 4: B − E = 3 gives (1,4), (2,5), (3,6). D = B+1 even forces B odd ≤ 5 → only (E, B) = (2, 5), D = 6.\n2. Assign depts: 2 = E(HR), 5 = B(Ops), 6 = D(Finance).\n3. Remaining {1, 3, 4}. Clue 1 (A odd > 1, 5 taken): 3 = A(IT).\n4. Clue 5 (F = A+1): 4 = F(Legal). Remaining 1 = C(Sales).\n5. Building (1→6): C(Sales), E(HR), A(IT), F(Legal), B(Ops), D(Finance) → floor 4 is F, Legal.",
        distractors: [
          "Why A fails: A(IT) lives on floor 3.",
          "Why C fails: E(HR) lives on floor 2.",
          "Why D fails: B(Ops) lives on floor 5."
        ],
        tip: "B = D−1 (odd) and B = E+3 (≥4) force B=5 immediately (E=2, D=6). Then A (odd >1) = 3, pushing F (Legal) onto floor 4."
      },
      {
        id: "lr6-q6",
        difficulty: "Campus Placement",
        prompt: "Six workshops — AI, Cloud, Data, DevOps, Security, and UX — are conducted across a seven-day week (Monday to Sunday), one per day, with exactly one day as a holiday (no workshop). Which day is the holiday, and which workshop is held on Saturday?",
        items: [
          "1. AI is conducted on Tuesday, and Cloud is conducted on the day immediately before AI.",
          "2. Security is conducted two calendar days before UX.",
          "3. DevOps is conducted on the day immediately before UX.",
          "4. Data is conducted on the day immediately before Security.",
          "5. The holiday falls strictly before Security."
        ],
        options: { A: "Wednesday, DevOps", B: "Sunday, DevOps", C: "Wednesday, Security", D: "Thursday, UX" },
        correct: "A",
        solution: "1. Number days Mon=1 … Sun=7. Clue 1: 1(Mon)=Cloud, 2(Tue)=AI.\n2. Clues 2–4 relative to Security (S): Data = S−1, Security = S, DevOps = S+1, UX = S+2 → rigid 4-day block [Data, Security, DevOps, UX].\n3. Inside {3, 4, 5, 6, 7}, two placements exist:\n   • Case 1: Block on {3,4,5,6} → Security=4, Holiday=7(Sun). Breaks Clue 5 (Holiday < Security: 7 > 4). Eliminated.\n   • Case 2: Block on {4,5,6,7} → Security=5, Holiday=3(Wed) (3 < 5 ✓).\n4. Week: Mon:Cloud | Tue:AI | Wed:Holiday | Thu:Data | Fri:Security | Sat:DevOps | Sun:UX.\n5. Answer: Wednesday, DevOps.",
        distractors: [
          "Why B fails: Sunday as Holiday violates Clue 5 (Holiday strictly before Security).",
          "Why C fails: Security is on Friday, not Saturday.",
          "Why D fails: Holiday cannot be Thursday (leaves non-contiguous gap)."
        ],
        tip: "Glue [Data, Security, DevOps, UX] into a 4-day block inside Wed–Sun. Clue 5 kills Holiday=Sun, shifting the block to Thu–Sun → Holiday=Wed, Sat=DevOps."
      }
    ],
    flashcards: [
      { front: "Arithmetic Gap Rule", back: "'k positions above' ⇒ pos(X) = pos(Y) + k.\n'm items between' ⇒ |pos(X) − pos(Y)| = m + 1." },
      { front: "Holiday Slot Rule", back: "Always track a holiday/vacant day as an explicit entity (HOL) so calendar gaps don't shift." },
      { front: "Macro-Block Shortcut", back: "Glue consecutive clues into a single rigid block (e.g., [Data, Sec, DevOps, UX]) to kill invalid placements instantly." },
      { front: "Order Trap on 'Between'", back: "'Two boxes between S and P' allows BOTH S below P and P below S until another clue fixes order." }
    ]
  }
];
