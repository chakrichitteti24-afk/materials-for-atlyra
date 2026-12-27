window.LR_TOPICS_10_11 = [
  {
    id: 10,
    slug: "data-sufficiency",
    title: "Data Sufficiency",
    shortTitle: "Data Sufficiency",
    weight: "9% (6 Qs)",
    readTime: "8 min read",
    summary: "4-option & 5-option DS decision template, strict Value vs. Yes/No sufficiency standards, Golden Isolation Rule, and two-counterexample kill shots.",
    objectives: [
      "Evaluate Statement I and Statement II in total isolation (zero carryover contamination).",
      "Distinguish Value DS (unique single answer) from Yes/No DS (always YES or always NO = sufficient!).",
      "Use two valid counterexamples to disprove sufficiency instantly without over-solving.",
      "Eliminate options quickly with the DS decision matrix (A / B / C / D)."
    ],
    sections: [
      {
        id: "ds-template",
        heading: "A. Standard Decision Template (4-Option Format)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Option</th><th>Meaning</th></tr></thead>
              <tbody>
                <tr><td><strong>A</strong></td><td>Statement I alone is sufficient, but Statement II alone is not.</td></tr>
                <tr><td><strong>B</strong></td><td>Statement II alone is sufficient, but Statement I alone is not.</td></tr>
                <tr><td><strong>C</strong></td><td>Both statements I and II together are necessary and sufficient, but neither alone is sufficient.</td></tr>
                <tr><td><strong>D</strong></td><td>Neither Statement I nor Statement II is sufficient, even when combined.</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>5-option campus drive note:</em> Some exams add a fifth option — <em>"Either Statement I alone or Statement II alone is sufficient"</em> — when BOTH statements independently yield the answer.</p>
        `
      },
      {
        id: "ds-standards-isolation",
        heading: "B. Strict Sufficiency Standards & Golden Isolation Rule",
        html: `
          <ul class="rule-list">
            <li><strong>Value DS (<em>"What is X?"</em>):</strong> Sufficient iff the data forces <strong>one unique value</strong> (not <code>±4</code>, not a range, not two valid seatings).</li>
            <li><strong>Yes/No DS (<em>"Is X &gt; 5?"</em>):</strong>
              <ul>
                <li>Always <strong>YES</strong> → <strong>SUFFICIENT ✓</strong></li>
                <li>Always <strong>NO</strong> → <strong>SUFFICIENT ✓</strong> (a definite "NO" is completely sufficient!)</li>
                <li>Sometimes YES, sometimes NO → <strong>NOT sufficient ✗</strong></li>
              </ul>
            </li>
          </ul>
          <div class="formula-box">Independence Protocol (Golden Isolation Rule):
1. Read Statement I ONLY — completely erase Statement II from memory.
2. Read Statement II ONLY — completely erase Statement I from memory.
3. ONLY if BOTH fail individually, combine I + II and test together.</div>
        `
      }
    ],
    traps: [
      "<strong>Carryover contamination:</strong> Accidentally carrying an assumption from Statement I while evaluating Statement II independently.",
      "<strong>Rejecting a definite \"NO\" in Yes/No DS:</strong> Thinking a statement isn't sufficient because it doesn't give a single number, even when every allowed value answers <strong>\"NO\"</strong>.",
      "<strong>Missing hidden gender / sign / negative-value cases:</strong> <code>x² = 16</code> allows <code>−4</code> as well as <code>+4</code>; <em>\"Q is father of R\"</em> leaves R's gender undetermined (nephew vs. niece).",
      "<strong>Solving unnecessarily:</strong> Computing exact roots or full rankings when two valid counterexamples already prove insufficiency."
    ],
    shortcuts: [
      "<strong>Two-counterexample kill shot:</strong> To disprove sufficiency, find just <em>two</em> valid cases giving different answers (e.g., <code>+4</code> and <code>−4</code>, or middle seat <code>C</code> vs. <code>D</code>). Stop immediately!",
      "<strong>Matrix elimination:</strong> If I alone = ✓ → kill B, C, D immediately. If I alone = ✗ → kill A immediately and test II alone. If both = ✗ → combine for C vs. D."
    ],
    questions: [
      {
        id: "lr10-q1",
        difficulty: "Easy",
        prompt: "What is the value of the integer x?",
        items: [
          "Statement I: x² = 16 and x > 0.",
          "Statement II: |x| = 4."
        ],
        options: {
          A: "Statement I alone is sufficient, but Statement II alone is not.",
          B: "Statement II alone is sufficient, but Statement I alone is not.",
          C: "Both statements I and II together are necessary and sufficient, but neither alone is sufficient.",
          D: "Neither Statement I nor Statement II is sufficient, even when combined."
        },
        correct: "A",
        solution: "1. Statement I alone: x² = 16 gives ±4, and x > 0 eliminates −4 → unique value x = 4 (SUFFICIENT ✓).\n2. Statement II alone: |x| = 4 gives two valid integers x = +4 or x = −4 (NOT sufficient ✗).\n3. Therefore, Option A holds.",
        distractors: [
          "Why B fails: |x| = 4 allows both +4 and −4.",
          "Why C fails: Statement I alone is already sufficient.",
          "Why D fails: Statement I uniquely pins x = 4."
        ],
        tip: "Always test negative solutions on even powers (x²) and absolute values (|x|). I restricts sign → pass; II allows ±4 → fail."
      },
      {
        id: "lr10-q2",
        difficulty: "Easy",
        prompt: "How is R related to P?",
        items: [
          "Statement I: P is the brother of Q, and Q is the father of R.",
          "Statement II: R is the only daughter of P's sister."
        ],
        options: {
          A: "Statement I alone is sufficient, but Statement II alone is not.",
          B: "Statement II alone is sufficient, but Statement I alone is not.",
          C: "Both statements I and II together are necessary and sufficient, but neither alone is sufficient.",
          D: "Neither Statement I nor Statement II is sufficient, even when combined."
        },
        correct: "B",
        solution: "1. Statement I alone: P[+] — Q[+] | R[?]. R's gender is NOT specified → could be nephew or niece (NOT sufficient ✗).\n2. Statement II alone: P's sister[−] has only daughter R[−]. Regardless of P's gender, R is unambiguously P's niece (SUFFICIENT ✓).\n3. Therefore, Option B holds.",
        distractors: [
          "Why A fails: Missing gender of R leaves nephew vs. niece unresolved.",
          "Why C fails: Statement II alone is already sufficient.",
          "Why D fails: Statement II explicitly fixes R as female (niece)."
        ],
        tip: "In Blood Relations DS, check the gender of the subject (R) first — missing gender kills Statement I in 2 seconds."
      },
      {
        id: "lr10-q3",
        difficulty: "Medium",
        prompt: "What is the shortest distance between Town X and Town Z?",
        items: [
          "Statement I: Town Y is 9 km East of Town X.",
          "Statement II: Town Z is 12 km North of Town Y."
        ],
        options: {
          A: "Statement I alone is sufficient, but Statement II alone is not.",
          B: "Statement II alone is sufficient, but Statement I alone is not.",
          C: "Both statements I and II together are necessary and sufficient, but neither alone is sufficient.",
          D: "Neither Statement I nor Statement II is sufficient, even when combined."
        },
        correct: "C",
        solution: "1. Statement I alone: X=(0,0), Y=(9,0); zero info on Z (NOT sufficient ✗).\n2. Statement II alone: Z is 12 km N of Y; zero info on X (NOT sufficient ✗).\n3. Combined I + II: X=(0,0), Y=(9,0), Z=(9,12) → XZ = √(9² + 12²) = 15 km (unique! SUFFICIENT ✓).\n4. Therefore, Option C holds.",
        distractors: [
          "Why A fails: Missing location of Z.",
          "Why B fails: Missing location of X.",
          "Why D fails: Combined perpendicular legs uniquely fix XZ = 15 km."
        ],
        tip: "Neither statement links both X and Z alone (kills A, B). Combined they share bridge Y on perpendicular axes (3-4-5 triple ×3 = 15 km)."
      },
      {
        id: "lr10-q4",
        difficulty: "Medium",
        prompt: "Five friends — A, B, C, D, and E — sit in a straight row facing North (positions 1 to 5, left to right). Who sits in the exact middle (position 3)?",
        items: [
          "Statement I: A sits at position 1, and B sits immediately next to C.",
          "Statement II: D sits immediately to the right of E."
        ],
        options: {
          A: "Statement I alone is sufficient, but Statement II alone is not.",
          B: "Statement II alone is sufficient, but Statement I alone is not.",
          C: "Both statements I and II together are necessary and sufficient, but neither alone is sufficient.",
          D: "Neither Statement I nor Statement II is sufficient, even when combined."
        },
        correct: "D",
        solution: "1. Statement I alone: A=1, [B,C] adjacent, D/E free → NOT sufficient (✗).\n2. Statement II alone: [E,D] block, A/B/C free → NOT sufficient (✗).\n3. Combined I + II: Four valid arrangements exist:\n   • A, B, C, E, D → pos 3 = C\n   • A, C, B, E, D → pos 3 = B\n   • A, E, D, B, C → pos 3 = D\n   • A, E, D, C, B → pos 3 = D\n   Pos 3 can be B, C, or D → NOT sufficient (✗).\n4. Therefore, Option D holds.",
        distractors: [
          "Why A fails: D and E are unconstrained.",
          "Why B fails: A, B, and C are unconstrained.",
          "Why C fails: Swapping the two 2-seat blocks changes the middle person."
        ],
        tip: "Swap the two rigid 2-seat blocks: A,B,C,E,D gives middle C; A,E,D,B,C gives middle D. Two counterexamples immediately lock D."
      },
      {
        id: "lr10-q5",
        difficulty: "Campus Placement",
        prompt: "Is the integer n strictly greater than 5?",
        items: [
          "Statement I: n² < 36.",
          "Statement II: n > 3."
        ],
        options: {
          A: "Statement I alone is sufficient, but Statement II alone is not.",
          B: "Statement II alone is sufficient, but Statement I alone is not.",
          C: "Both statements I and II together are necessary and sufficient, but neither alone is sufficient.",
          D: "Neither Statement I nor Statement II is sufficient, even when combined."
        },
        correct: "A",
        solution: "1. Yes/No DS: either definite YES or definite NO is sufficient!\n2. Statement I alone: n² < 36 ⇒ −6 < n < 6 ⇒ n ∈ {−5, …, 5}. Maximum possible n is 5, which is NOT strictly > 5 → definite \"NO\" for ALL valid n (SUFFICIENT ✓).\n3. Statement II alone: n > 3 allows n = 4 (NO) and n = 7 (YES) → NOT sufficient (✗).\n4. Therefore, Option A holds.",
        distractors: [
          "Why B fails: Allows both NO (n=4) and YES (n=7).",
          "Why C fails: Statement I alone already guarantees a definite NO.",
          "Why D fails: Mistakenly rejects a definite NO as insufficient."
        ],
        tip: "Never reject a Yes/No statement just because it gives a set of values! Check the upper bound: n ≤ 5 < 6 → ALWAYS NO → sufficient."
      },
      {
        id: "lr10-q6",
        difficulty: "Campus Placement",
        prompt: "Among five boxes A, B, C, D, and E of distinct weights, which box is the heaviest?",
        items: [
          "Statement I: A is heavier than B and C, while D is heavier than A.",
          "Statement II: E is lighter than C, and D is not the lightest."
        ],
        options: {
          A: "Statement I alone is sufficient, but Statement II alone is not.",
          B: "Statement II alone is sufficient, but Statement I alone is not.",
          C: "Both statements I and II together are necessary and sufficient, but neither alone is sufficient.",
          D: "Neither Statement I nor Statement II is sufficient, even when combined."
        },
        correct: "C",
        solution: "1. Statement I alone: D > A > {B, C}; E is unconstrained (could beat D!) → NOT sufficient (✗).\n2. Statement II alone: C > E, D not lightest; no upper bound linking A, B, C, D → NOT sufficient (✗).\n3. Combined I + II: D > A > C > E and D > A > B → D is strictly heavier than ALL four other boxes (unique answer D; relative order of B, C, E irrelevant!) → SUFFICIENT (✓).\n4. Therefore, Option C holds.",
        distractors: [
          "Why A fails: Box E could be heavier than D.",
          "Why B fails: Does not relate D to A, B, C.",
          "Why D fails: Mistakenly assumes a complete linear ranking is needed."
        ],
        tip: "You don't need a full ranking of all 5 boxes — just confirm D beats every other letter directly or transitively (D > A > {B,C} and C > E covers all four)."
      }
    ],
    flashcards: [
      { front: "Definite 'NO' in Yes/No DS", back: "Always YES → SUFFICIENT ✓\nAlways NO → SUFFICIENT ✓\nSometimes YES / Sometimes NO → NOT sufficient ✗." },
      { front: "Golden Isolation Rule", back: "Test I alone (erase II), then II alone (erase I), and ONLY combine if both fail individually." },
      { front: "Two-Counterexample Kill Shot", back: "To prove insufficiency, show just 2 valid cases giving different answers (e.g., x = +4 and x = −4) and stop!" },
      { front: "Hidden Traps in DS", back: "Check negative roots (x², |x|), unspecified gender (nephew vs. niece), and unconstrained extra variables." }
    ]
  },
  {
    id: 11,
    slug: "critical-reasoning",
    title: "Statement & Assumptions / Conclusions / Courses of Action",
    shortTitle: "Statements & Critical Logic",
    weight: "10% (6 Qs)",
    readTime: "8 min read",
    summary: "The Negation Test for unstated assumptions, strict entailment for conclusions (no outside guesses!), and the Relevant–Practical–Proportional triad for courses of action.",
    objectives: [
      "Identify truly implicit assumptions using the gold-standard Negation Test.",
      "Distinguish valid logical conclusions from plausible real-world guesses or 'eligible vs. received' swaps.",
      "Evaluate courses of action strictly with the Relevant + Practical + Proportional triad.",
      "Flag extreme qualifiers (only, all, every, always, never, permanently, automatically, no other) instantly."
    ],
    sections: [
      {
        id: "assumptions-conclusions",
        heading: "A. Statement & Assumptions vs. Statement & Conclusions",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Sub-Type</th><th>Core Definition</th><th>Gold-Standard Test</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Assumptions</strong><br/><em>(Unstated Premise)</em></td>
                  <td>A hidden belief the speaker/author takes for granted so the statement makes sense.</td>
                  <td><strong>Negation Test:</strong> Negate the candidate assumption. If the statement becomes pointless/contradictory → <strong>IMPLICIT ✓</strong>. If it still makes sense → <strong>NOT implicit ✗</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Conclusions</strong><br/><em>(Strict Deduction)</em></td>
                  <td>A fact that follows <strong>100% strictly</strong> from the given statement alone — zero outside knowledge.</td>
                  <td><strong>Never conflate:</strong> Eligible vs. already received · Correlation vs. causation · Majority vs. all · Reduced vs. eliminated.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><em>Ad/Notice rule:</em> Advertisements, notices, and public appeals always assume the target audience notices the appeal, values the stated benefit, and can respond positively (NOT that competitors fail!).</p>
        `
      },
      {
        id: "courses-of-action",
        heading: "B. Statement & Courses of Action (Practical Problem-Solving)",
        html: `
          <ul class="rule-list">
            <li>A valid course of action must pass <strong>ALL 3</strong> checks:
              <ol>
                <li><strong>Directly relevant</strong> to solving or mitigating the stated problem / root cause.</li>
                <li><strong>Practical &amp; feasible</strong> with realistic resources and authority.</li>
                <li><strong>Proportional</strong> — must NOT be extreme or create a bigger new problem (e.g., banning an entire industry or firing all junior staff).</li>
              </ol>
            </li>
            <li>Multiple independent, complementary actions can <strong>both/all follow together</strong>.</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Extreme-qualifier trap:</strong> Words like <code>only, all, every, always, never, permanently, completely, no other, automatically</code> almost always invalidate options unless explicitly enforced by the prompt.",
      "<strong>Restatement vs. assumption:</strong> A sentence copied almost verbatim isn't an <em>unstated</em> assumption.",
      "<strong>Treating \"plausible in real life\" as \"follows\":</strong> In Conclusions, reject any claim requiring external world facts not printed in the prompt.",
      "<strong>Punitive overreaction in Courses of Action:</strong> Shutting down an entire system/city or firing innocent staff to fix a localized issue is always invalid."
    ],
    shortcuts: [
      "<strong>Scan for extreme words first</strong> (<code>only, all, no other, permanently, automatically</code>) — flags invalid options instantly across all three sub-types.",
      "<strong>Match action → exact stated cause:</strong> Underline every root cause; a valid action maps cleanly 1-to-1 without collateral damage.",
      "<strong>1-second Negation Test:</strong> Negate the core verb/benefit (e.g., <em>\"People do NOT care about UV protection\"</em> breaks a sunscreen ad → implicit!)."
    ],
    questions: [
      {
        id: "lr11-q1",
        difficulty: "Easy",
        prompt: "Decide which of the given assumptions is/are implicit in the statement.",
        items: [
          "Statement: \"Use ABC brand sunscreen daily to protect your skin from harmful UV rays.\" — An advertisement.",
          "Assumption I: People are concerned about protecting their skin from harmful UV rays.",
          "Assumption II: No other sunscreen brand protects skin from UV rays."
        ],
        options: {
          A: "Only Assumption I is implicit",
          B: "Only Assumption II is implicit",
          C: "Both Assumptions I and II are implicit",
          D: "Neither Assumption I nor Assumption II is implicit"
        },
        correct: "A",
        solution: "1. Negation Test on I: \"People are NOT concerned about UV protection\" → makes the ad's sole hook pointless → statement collapses → I is IMPLICIT (✓).\n2. Negation Test on II: \"Other brands also protect from UV\" → does NOT break the ad; extreme phrase \"No other\" → II is NOT implicit (✗).\n3. Therefore, Only Assumption I is implicit.",
        distractors: [
          "Why B fails: Accepts extreme exclusivity claim \"No other\" and misses core benefit assumption.",
          "Why C fails: Competitors working doesn't contradict an ad.",
          "Why D fails: Fails the Negation Test on I."
        ],
        tip: "Ads always assume readers value the advertised benefit (I ✓) and never assume competitors don't work unless explicitly claimed (II ✗)."
      },
      {
        id: "lr11-q2",
        difficulty: "Easy",
        prompt: "Decide which of the given conclusions logically follow(s) from the statement.",
        items: [
          "Statement: \"All employees who have completed 5 or more years at TechNova are eligible for the annual stock-option bonus. Rahul has completed 6 years at TechNova.\"",
          "Conclusion I: Rahul has already received the annual stock-option bonus.",
          "Conclusion II: Rahul is eligible for the annual stock-option bonus."
        ],
        options: {
          A: "Only Conclusion I follows",
          B: "Only Conclusion II follows",
          C: "Both Conclusions I and II follow",
          D: "Neither Conclusion I nor Conclusion II follows"
        },
        correct: "B",
        solution: "1. Rule: Tenure ≥ 5 yrs ⇒ Eligible for bonus. Fact: Rahul = 6 yrs.\n2. Conclusion I (already received): conflates eligibility with disbursement → NOT guaranteed (✗).\n3. Conclusion II (eligible): since 6 ≥ 5, strictly follows (✓).\n4. Therefore, Only Conclusion II follows.",
        distractors: [
          "Why A fails: Swaps 'eligible' with 'already received'.",
          "Why C fails: Disbursement may require applying, vesting, or waiting for payout.",
          "Why D fails: Rejects a direct deduction from 6 ≥ 5."
        ],
        tip: "Never equate 'eligible' with 'already received'. Eliminate I immediately and lock B."
      },
      {
        id: "lr11-q3",
        difficulty: "Medium",
        prompt: "Decide which of the given courses of action logically follow(s) for the stated problem.",
        items: [
          "Statement: \"A sudden surge in dengue cases has been reported across three municipal wards due to stagnant rainwater collected in open drains and construction sites.\"",
          "Course of Action I: Municipal authorities should immediately clear stagnant water from open drains, conduct fogging, and enforce drainage compliance at construction sites in the affected wards.",
          "Course of Action II: Health officials should issue a public awareness advisory urging residents to eliminate standing water around homes and seek early testing for fever symptoms."
        ],
        options: {
          A: "Only I follows",
          B: "Only II follows",
          C: "Both I and II follow",
          D: "Neither I nor II follows"
        },
        correct: "C",
        solution: "1. Problem: dengue surge in 3 wards. Root cause: stagnant rainwater.\n2. Action I: directly removes breeding source + fogging + compliance scoped to affected wards → relevant, practical, proportional (✓).\n3. Action II: complements I via household prevention & early testing → low-cost, practical, proportional (✓).\n4. Both actions work together cleanly → Both I and II follow.",
        distractors: [
          "Why A fails: Public awareness advisory (II) is also practical and complementary.",
          "Why B fails: Clears neither open drains nor construction sites (I).",
          "Why D fails: Both pass all 3 tests."
        ],
        tip: "Check the triad — relevant, practical, proportional — on both actions. Neither is extreme or mutually exclusive, so both follow (C)."
      },
      {
        id: "lr11-q4",
        difficulty: "Medium",
        prompt: "Decide which of the given assumptions is/are implicit in the statement.",
        items: [
          "Statement: \"The university library has added a quiet digital-reading zone equipped with 100 tablets exclusively for exam preparation.\"",
          "Assumption I: Physical textbooks in the library will be permanently removed next semester.",
          "Assumption II: Every student at the university already owns a personal tablet."
        ],
        options: {
          A: "Only Assumption I is implicit",
          B: "Only Assumption II is implicit",
          C: "Both Assumptions I and II are implicit",
          D: "Neither Assumption I nor Assumption II is implicit"
        },
        correct: "D",
        solution: "1. Test I (\"permanently removed next semester\"): adding a digital zone complements books — extreme unsupported extrapolation → NOT implicit (✗).\n2. Test II (\"Every student already owns a personal tablet\"): Negation Test — even if few/no students owned tablets, adding 100 shared tablets still makes total sense (actually weakens the need if everyone already owned one!) → NOT implicit (✗).\n3. Therefore, Neither I nor II is implicit.",
        distractors: [
          "Why A fails: Accepts extreme extrapolation 'permanently removed'.",
          "Why B fails: Inverted logic + extreme quantifier 'Every'.",
          "Why C fails: Both fail the Negation Test."
        ],
        tip: "Both options trigger red-flag extreme words ('permanently', 'Every'), and neither is required for the statement to make sense → D."
      },
      {
        id: "lr11-q5",
        difficulty: "Campus Placement",
        prompt: "Decide which of the given conclusions logically follow(s) from the statement.",
        items: [
          "Statement: \"A national survey found that employees working in hybrid mode reported 22% higher job satisfaction than fully on-site employees, though overall productivity levels showed no statistically significant difference between the two groups.\"",
          "Conclusion I: Hybrid work automatically increases employee productivity compared to fully on-site work.",
          "Conclusion II: Higher job satisfaction among hybrid employees does not, by itself, guarantee higher overall productivity."
        ],
        options: {
          A: "Only Conclusion I follows",
          B: "Only Conclusion II follows",
          C: "Both Conclusions I and II follow",
          D: "Neither Conclusion I nor Conclusion II follows"
        },
        correct: "B",
        solution: "1. Finding 1: +22% higher job satisfaction for hybrid. Finding 2: NO statistically significant productivity difference.\n2. Conclusion I: directly contradicts Finding 2 + extreme causal word \"automatically\" → FALSE (✗).\n3. Conclusion II: faithfully captures the exact juxtaposition of higher satisfaction and flat productivity → TRUE (✓).\n4. Therefore, Only Conclusion II follows.",
        distractors: [
          "Why A fails: Contradicts the stated survey finding on productivity.",
          "Why C fails: Cannot accept I alongside Finding 2.",
          "Why D fails: Rejects the direct summary in II."
        ],
        tip: "Reject I immediately on both contradiction and extreme word 'automatically'. II directly summarizes +22% satisfaction vs. no productivity gain."
      },
      {
        id: "lr11-q6",
        difficulty: "Campus Placement",
        prompt: "Decide which of the given courses of action logically follow(s) for the stated problem.",
        items: [
          "Statement: \"Over the past year, a mid-sized software firm lost 30% of its senior engineers, primarily citing below-market compensation and lack of clear career-progression paths during exit interviews.\"",
          "Course of Action I: Immediately terminate all junior engineers to redirect their entire payroll budget into raising senior engineer salaries.",
          "Course of Action II: Benchmark senior-engineer salaries against market rates and adjust compensation where feasible.",
          "Course of Action III: Define transparent, milestone-based promotion tracks and technical leadership roles for senior engineers."
        ],
        options: {
          A: "Only II follows",
          B: "Only I and II follow",
          C: "Both II and III follow",
          D: "All I, II, and III follow"
        },
        correct: "C",
        solution: "1. Underline two stated root causes: (1) below-market compensation, (2) lack of clear career-progression paths.\n2. Action I (terminate all junior engineers): extreme, destructive, disproportionate — destroys talent pipeline & delivery → INVALID (✗).\n3. Action II (benchmark & adjust salaries): directly addresses Cause 1 practically → VALID (✓).\n4. Action III (transparent promotion tracks & leadership roles): directly addresses Cause 2 → VALID (✓).\n5. Therefore, Both II and III follow.",
        distractors: [
          "Why A fails: Leaves Cause 2 (career progression) completely unaddressed.",
          "Why B fails: Action I is a destructive punitive overreaction.",
          "Why D fails: Same fatal flaw accepting Action I."
        ],
        tip: "Action I fails 'do not create a bigger problem' immediately (kills B, D). Two root causes → compensation (II) + progression (III) → C."
      }
    ],
    flashcards: [
      { front: "Negation Test (Assumptions)", back: "Negate the candidate assumption.\nIf the statement collapses / turns pointless → IMPLICIT ✓.\nIf it still makes sense → NOT implicit ✗." },
      { front: "Courses of Action Triad", back: "1) Directly Relevant (maps to root cause)\n2) Practical & Feasible\n3) Proportional (no destructive overreaction)." },
      { front: "Extreme-Word Red Flags", back: "only, all, every, always, never, permanently, completely, no other, automatically → almost always FALSE!" },
      { front: "Eligible vs. Received", back: "Strict conclusions NEVER equate 'eligible for X' with 'already received X', or correlation with causation." }
    ]
  }
];
