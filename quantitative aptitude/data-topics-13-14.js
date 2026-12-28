window.QA_TOPICS_13_14 = [
  {
    id: 13,
    slug: "mensuration",
    title: "Mensuration (2D & 3D Area/Volume)",
    shortTitle: "Mensuration (2D & 3D)",
    weight: "7% (6 Qs)",
    readTime: "9 min read",
    summary: "2D rectangles/outer paths/circles (r=7 anchor), 3D cubes/cylinders/cones/spheres, melting-recasting conservation, and r²h volume scaling.",
    objectives: [
      "Compute rectangle, uniform outer path 2w(l+b+2w), and circle (r=7→C=44→A=154) metrics rapidly.",
      "Apply exact CSA, TSA, and Volume formulas for cubes, cylinders, cones, and spheres.",
      "Cancel π and 1/3 immediately in melting/recasting volume-conservation problems.",
      "Compute % change in cylinder volume by squaring the radius factor (r² × h)."
    ],
    sections: [
      {
        id: "mensuration-2d-3d",
        heading: "A. 2D Shapes & 3D Solids Formula Reference",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Shape / Solid</th><th>Key Formulas (π = 22/7 when r is a multiple of 7)</th></tr></thead>
              <tbody>
                <tr><td><strong>Rectangle (l, b)</strong></td><td>Area = <code>l × b</code> &nbsp;|&nbsp; Perimeter = <code>2(l + b)</code></td></tr>
                <tr><td><strong>Uniform Outer Path (w)</strong></td><td>Path Area = <code>(l+2w)(b+2w) − lb = 2w(l + b + 2w)</code></td></tr>
                <tr><td><strong>Circle (r)</strong></td><td>C = <code>2πr</code> &nbsp;|&nbsp; Area = <code>πr²</code> &nbsp;|&nbsp; <em>Anchor: r=7 → C=44, A=154</em></td></tr>
                <tr><td><strong>Cube (a)</strong></td><td>Vol = <code>a³</code> &nbsp;|&nbsp; TSA = <code>6a²</code> &nbsp;|&nbsp; LSA = <code>4a²</code></td></tr>
                <tr><td><strong>Cylinder (r, h)</strong></td><td>Vol = <code>πr²h</code> &nbsp;|&nbsp; CSA = <code>2πrh</code> &nbsp;|&nbsp; TSA = <code>2πr(r + h)</code></td></tr>
                <tr><td><strong>Cone (r, h, l=√(r²+h²))</strong></td><td>Vol = <code>(1/3)πr²h</code> &nbsp;|&nbsp; CSA = <code>πrl</code></td></tr>
                <tr><td><strong>Sphere (R)</strong></td><td>Vol = <code>(4/3)πR³</code> &nbsp;|&nbsp; TSA = <code>4πR²</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="formula-box">Conservation &amp; Scaling Laws:
Melting / Recasting:  n × V_small = V_large   (keep π symbolic — cancels out!)
Cylinder Scaling:     Volume scales by f_r² × f_h</div>
        `
      }
    ],
    traps: [
      "<strong>Adding path width <code>w</code> once</strong> instead of <code>2w</code> to both length and breadth.",
      "<strong>CSA vs. TSA:</strong> Reporting <code>2πrh</code> or adding only 1 base when asked for <strong>TSA = 2πr(r + h)</strong>.",
      "<strong>Dropping 1/3 or 4/3</strong> in cone/sphere volumes during melting/recasting.",
      "<strong>Linear radius trap:</strong> Treating radius % change linearly instead of <strong>squaring it (<code>r²</code>)</strong>."
    ],
    shortcuts: [
      "<strong>Circle anchor:</strong> <code>r = 7 ↔ C = 44 ↔ A = 154</code>; scaling r by k scales C by k and A by k².",
      "<strong>Cancel π &amp; 1/3 together:</strong> Sphere→cones gives <code>n = (4R³) / (r²h)</code> instantly!",
      "<strong>Direct decimal % scaling:</strong> <code>1.2 × 1.2 × 0.8 = 1.152 → +15.2%</code>."
    ],
    questions: [
      {
        id: "qa13-q1",
        difficulty: "Easy",
        prompt: "Find the area of a circle whose circumference is 44 cm. (Take π = 22/7).",
        options: { A: "88 cm²", B: "132 cm²", C: "154 cm²", D: "616 cm²" },
        correct: "C",
        solution: "1. 2×(22/7)×r = 44 → r = 7 cm.\n2. Area = (22/7)×7×7 = 154 cm².",
        distractors: [
          "Why A fails: 2 × 44 = 88 (wrong formula).",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Trap using diameter (14 cm) as radius (4 × 154 = 616)."
        ],
        tip: "Anchor recall: r = 7 ↔ C = 44 ↔ A = 154."
      },
      {
        id: "qa13-q2",
        difficulty: "Easy",
        prompt: "A cube has a total surface area of 150 cm². What is its volume?",
        options: { A: "100 cm³", B: "125 cm³", C: "150 cm³", D: "216 cm³" },
        correct: "B",
        solution: "1. 6a² = 150 → a² = 25 → a = 5 cm.\n2. Volume = 5³ = 125 cm³.",
        distractors: [
          "Why A fails: Not a perfect cube.",
          "Why C fails: Not a perfect cube (repeats TSA).",
          "Why D fails: 6³ = 216 (would give TSA = 216)."
        ],
        tip: "Only B (125=5³) and D (216=6³) are perfect cubes. Check 6×5² = 150 → done!"
      },
      {
        id: "qa13-q3",
        difficulty: "Medium",
        prompt: "A rectangular lawn measures 30 m by 20 m. A uniform path of width 2 m is constructed outside and all around the lawn. What is the area of the path?",
        options: { A: "104 m²", B: "184 m²", C: "200 m²", D: "216 m²" },
        correct: "D",
        solution: "1. Inner area = 30 × 20 = 600 m².\n2. Outer dims = (30+4) × (20+4) = 34 × 24 = 816 m².\n3. Path = 816 − 600 = 216 m².",
        distractors: [
          "Why A fails: Adds w once instead of 2w.",
          "Why B fails: Puts the path INSIDE instead of outside.",
          "Why C fails: Omits the four 2×2 corner squares."
        ],
        tip: "Outer path formula: 2w(l+b+2w) = 2(2)(30+20+4) = 4×54 = 216 m²."
      },
      {
        id: "qa13-q4",
        difficulty: "Medium",
        prompt: "A solid right circular cylinder has base radius 7 cm and height 10 cm. Find its total surface area. (Take π = 22/7).",
        options: { A: "440 cm²", B: "594 cm²", C: "748 cm²", D: "1,540 cm²" },
        correct: "C",
        solution: "1. TSA = 2πr(r + h) = 2 × (22/7) × 7 × (7 + 10) = 44 × 17 = 748 cm².\n2. Check: CSA (440) + 2 bases (2×154=308) = 748 cm² ✓.",
        distractors: [
          "Why A fails: CSA only (440).",
          "Why B fails: Includes only one base (440 + 154 = 594).",
          "Why D fails: Reports Volume (1,540)."
        ],
        tip: "2 bases (308) + CSA (440) = 748 cm²."
      },
      {
        id: "qa13-q5",
        difficulty: "Campus Placement",
        prompt: "A solid metallic sphere of radius 6 cm is melted and recast into smaller solid cones, each of base radius 2 cm and height 4 cm. How many complete cones can be formed?",
        options: { A: "18", B: "27", C: "36", D: "54" },
        correct: "D",
        solution: "1. V_sphere = (4/3)π(6³) = 288π.\n2. V_cone = (1/3)π(2²)(4) = (16/3)π.\n3. n = 288π ÷ (16/3)π = (288 × 3) ÷ 16 = 18 × 3 = 54 cones.",
        distractors: [
          "Why A fails: Forgets the ÷(1/3) factor (gives 18).",
          "Why B fails: Wrong factor cancellation.",
          "Why C fails: Arithmetic slip."
        ],
        tip: "Cancel π and 1/3 together: n = (4 × R³) / (r² × h) = (4 × 216) / (4 × 4) = 216 / 4 = 54!"
      },
      {
        id: "qa13-q6",
        difficulty: "Campus Placement",
        prompt: "If the radius of a right circular cylinder is increased by 20% and its height is decreased by 20%, what is the net percentage change in its volume?",
        options: { A: "0% (no change)", B: "4% decrease", C: "15.2% increase", D: "20% increase" },
        correct: "C",
        solution: "1. V ∝ r²h → V'/V = (1.20)² × 0.80 = 1.44 × 0.80 = 1.152.\n2. Net change = (1.152 − 1) × 100 = +15.2% increase.",
        distractors: [
          "Why A fails: Treats r linearly (+20% and −20% = 0%).",
          "Why B fails: Treats r linearly (+20% and −20% = −4% trap!).",
          "Why D fails: Ignores height decrease."
        ],
        tip: "Successive % twice for r² (+20, +20 → +44%), then with −20%: 44 − 20 − 8.8 = +15.2%."
      }
    ],
    flashcards: [
      { front: "Circle Anchor (π = 22/7)", back: "r = 7 ↔ C = 44 ↔ A = 154.\nRadius ×k ⇒ C ×k, Area ×k²." },
      { front: "Outer Border Path", back: "2w(l + b + 2w).\nAlways add 2w (NOT w) to both l and b!" },
      { front: "Sphere → Cones Recasting", back: "Cancel π & 1/3: n = (4R³) / (r²h)." },
      { front: "Cylinder Volume % Change", back: "V' / V = f_r² × f_h.\n(1.20² × 0.80 = 1.152 ⇒ +15.2%.)" }
    ]
  },
  {
    id: 14,
    slug: "data-interpretation",
    title: "Data Interpretation (Tables, Bar/Pie basics)",
    shortTitle: "Data Interpretation",
    weight: "7% (6 Qs)",
    readTime: "8 min read",
    summary: "Table growth/ratio shortcuts, pie-chart angle conversion (1% = 3.6°), percentage points vs. relative % change, and pie rebasing after budget changes.",
    objectives: [
      "Pre-sum table rows and columns once before solving multi-question datasets.",
      "Convert pie-chart % ↔ degrees effortlessly using 1% = 3.6° (25% = 90°, 10% = 36°).",
      "Distinguish percentage points (pp) from relative % growth in share.",
      "Rebase pie angles to the NEW total whenever segment budgets change asymmetrically."
    ],
    sections: [
      {
        id: "di-formulas",
        heading: "A. Core DI Formulas & Pie-Chart Conversions",
        html: `
          <div class="formula-box">Percentage Growth / Change:   [(New − Old) / Old] × 100
Share of Total:               (Category Value / Total Value) × 100%
Pie Angle ↔ Percentage:       Angle = % × 3.6°   |   % = (Angle / 360°) × 100%
Quick Anchors:                1% = 3.6°  |  5% = 18°  |  10% = 36°  |  15% = 54°  |  25% = 90°</div>
          <ul class="rule-list">
            <li><strong>Percentage Points vs. Relative % Change:</strong> Moving from <code>16%</code> to <code>20%</code> is <strong>+4 percentage points</strong> (absolute gap), but <code>[(20−16)/16]×100 = +25%</code> (relative % increase!).</li>
            <li><strong>Rebasing After Budget Changes:</strong> Compute the <strong>new total first</strong>, then <code>New Angle = (New Segment / New Total) × 360°</code>.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Wrong base denominator:</strong> Dividing by the <em>new</em> value instead of the <em>old (base)</em> value in % increase.",
      "<strong>pp vs. relative %:</strong> Confusing <code>4 pp</code> with <code>+25%</code> relative growth.",
      "<strong>Scaling old pie angle directly:</strong> Multiplying old <code>90°</code> by <code>1.20</code> without rebasing to the larger total pie!",
      "<strong>Computing categories separately</strong> instead of subtracting percentages first (<code>(35% − 15%) × Total</code>)."
    ],
    shortcuts: [
      "<strong>Pre-sum rows &amp; columns once</strong> for any table dataset.",
      "<strong>Subtract % before multiplying:</strong> <code>20% of 720 = 720 ÷ 5 = 144</code>.",
      "<strong>Pie deltas only:</strong> Compute only the rupee increases (<code>+36, +54</code>) to get <code>New Total = 720 + 90 = 810</code> immediately."
    ],
    passages: [
      {
        id: "qa14-revenue-table",
        label: "Dataset 1 — Annual Revenue Table (₹ Crores)",
        text: `
          <div class="table-wrap" style="margin:0;">
            <table>
              <thead><tr><th>Division</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
              <tbody>
                <tr><td><strong>Cloud</strong></td><td>120</td><td>150</td><td>180</td></tr>
                <tr><td><strong>FinTech</strong></td><td>80</td><td>100</td><td>140</td></tr>
                <tr><td><strong>Retail</strong></td><td>200</td><td>180</td><td>220</td></tr>
                <tr><td><strong>Logistics</strong></td><td>100</td><td>120</td><td>160</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "qa14-budget-pie",
        label: "Dataset 2 — Annual Budget Distribution (Total = ₹720 Lakhs)",
        text: `<p style="margin:0;"><strong>Salaries:</strong> 35% &nbsp;|&nbsp; <strong>R&amp;D:</strong> 25% &nbsp;|&nbsp; <strong>Marketing:</strong> 20% &nbsp;|&nbsp; <strong>Operations:</strong> 15% &nbsp;|&nbsp; <strong>Miscellaneous:</strong> 5%</p>`
      }
    ],
    questions: [
      {
        id: "qa14-q1",
        difficulty: "Easy",
        passageId: "qa14-revenue-table",
        prompt: "What is the percentage increase in Cloud division's revenue from 2023 to 2024?",
        options: { A: "20%", B: "25%", C: "30%", D: "33.33%" },
        correct: "B",
        solution: "1. Cloud 2023 (base) = 120; 2024 = 150 → increase = 30.\n2. % increase = (30 / 120) × 100 = 25%.",
        distractors: [
          "Why A fails: Divides by 2024 value (30/150 = 20%).",
          "Why C fails: Reports raw rupee increase (30) instead of %.",
          "Why D fails: Uses wrong fraction (1/3)."
        ],
        tip: "Always divide by the OLD base (120): 30/120 = 1/4 = 25%."
      },
      {
        id: "qa14-q2",
        difficulty: "Easy",
        passageId: "qa14-budget-pie",
        prompt: "What is the central angle (in degrees) of the sector representing R&D?",
        options: { A: "72°", B: "80°", C: "90°", D: "108°" },
        correct: "C",
        solution: "1. Sum check = 35+25+20+15+5 = 100%.\n2. Angle = (25/100) × 360° = 90°.",
        distractors: [
          "Why A fails: 20% (Marketing = 72°).",
          "Why B fails: Arithmetic slip.",
          "Why D fails: 30% (108°)."
        ],
        tip: "₹720 Lakhs is distractor info for angle calculation — 25% is always a quarter-circle (90°)."
      },
      {
        id: "qa14-q3",
        difficulty: "Medium",
        passageId: "qa14-revenue-table",
        prompt: "What is the ratio of the combined 3-year revenue of Cloud and FinTech to the combined 3-year revenue of Retail and Logistics?",
        options: { A: "11 : 14", B: "14 : 11", C: "7 : 9", D: "9 : 11" },
        correct: "A",
        solution: "1. Cloud = 450, FinTech = 320 → sum = 770.\n2. Retail = 600, Logistics = 380 → sum = 980.\n3. Ratio = 770 : 980 = 77 : 98 = 11 : 14 (÷70).",
        distractors: [
          "Why B fails: Reversed ratio (Retail+Logistics : Cloud+FinTech).",
          "Why C fails: Wrong simplification.",
          "Why D fails: Wrong simplification."
        ],
        tip: "770 < 980 immediately kills B. Divide both by 70 → 11 : 14."
      },
      {
        id: "qa14-q4",
        difficulty: "Medium",
        passageId: "qa14-budget-pie",
        prompt: "How much more is spent on Salaries than on Operations?",
        options: { A: "₹108 Lakhs", B: "₹120 Lakhs", C: "₹144 Lakhs", D: "₹180 Lakhs" },
        correct: "C",
        solution: "1. % difference = 35% − 15% = 20%.\n2. 20% of ₹720 Lakhs = 720 ÷ 5 = ₹144 Lakhs.\n3. Check: 252 − 108 = 144 ✓.",
        distractors: [
          "Why A fails: Reports Operations spending (₹108 Lakhs).",
          "Why B fails: Arithmetic slip.",
          "Why D fails: Reports R&D spending (₹180 Lakhs)."
        ],
        tip: "Subtract percentages BEFORE multiplying: (35% − 15%) = 20% of 720 = 144."
      },
      {
        id: "qa14-q5",
        difficulty: "Campus Placement",
        passageId: "qa14-revenue-table",
        prompt: "What is the percentage increase in FinTech's share of total company revenue (relative % growth in share, not percentage points) from 2023 to 2025?",
        options: { A: "4%", B: "20%", C: "25%", D: "75%" },
        correct: "C",
        solution: "1. 2023 Total = 500 → FinTech share = 80/500 = 16%.\n2. 2025 Total = 700 → FinTech share = 140/700 = 20%.\n3. Relative % growth = (20 − 16)/16 × 100 = 4/16 × 100 = 25%.",
        distractors: [
          "Why A fails: Reports percentage points (+4 pp) instead of relative %.",
          "Why B fails: Divides by 20 instead of base 16 (4/20 = 20%).",
          "Why D fails: Raw revenue growth (140−80)/80 = 75% instead of share growth!"
        ],
        tip: "Share moved 16% → 20%: base is 16, gap is 4 → 4/16 = 25%."
      },
      {
        id: "qa14-q6",
        difficulty: "Campus Placement",
        passageId: "qa14-budget-pie",
        prompt: "Suppose the budget for R&D is increased by 20%, the budget for Operations is increased by 50%, and all other allocations remain unchanged. What are the new total annual budget and R&D's new central angle in the updated pie chart?",
        options: { A: "₹810 Lakhs, 96°", B: "₹810 Lakhs, 108°", C: "₹792 Lakhs, 96°", D: "₹810 Lakhs, 90°" },
        correct: "A",
        solution: "1. Original: R&D = 25% of 720 = ₹180L; Ops = 15% of 720 = ₹108L.\n2. Increases: R&D +20% = +₹36L (→ ₹216L); Ops +50% = +₹54L (→ ₹162L).\n3. New Total = 720 + 36 + 54 = ₹810 Lakhs.\n4. New R&D angle = (216 / 810) × 360° = (4/15) × 360° = 96°.",
        distractors: [
          "Why B fails: Scales old 90° × 1.20 = 108° WITHOUT rebasing to ₹810L!",
          "Why C fails: Only adds R&D delta (+36+36 = 792).",
          "Why D fails: Keeps old angle (90°) unchanged."
        ],
        tip: "Add only the deltas (+36 + 54 = +90) → New Total = 810. Then (216/810)×360° = 96°."
      }
    ],
    flashcards: [
      { front: "Pie Angle Rule", back: "Angle = % × 3.6°.\n1%=3.6°, 5%=18°, 10%=36°, 15%=54°, 25%=90°." },
      { front: "pp vs. Relative % Growth", back: "16% → 20% = +4 percentage points,\nbut [(20−16)/16]×100 = +25% relative growth." },
      { front: "Pie Rebasing Rule", back: "Compute New Total FIRST (add deltas),\nthen New Angle = (New Segment / New Total) × 360°." },
      { front: "Fast Difference Shortcut", back: "Subtract percentages FIRST, then multiply by Total once." }
    ]
  }
];
