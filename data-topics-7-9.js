window.VERBAL_TOPICS_7_9 = [
  {
    id: 7,
    slug: "para-jumbles",
    title: "Para-Jumbles (Sentence Rearrangement)",
    shortTitle: "Para-Jumbles",
    weight: "11% (6 Qs)",
    readTime: "9 min read",
    summary: "Identify independent opening sentences, lock mandatory-pair chains (pronoun, acronym, claim-evidence, cause-effect, contrast, chronology), and bridge S1–S6 frames.",
    objectives: [
      "Distinguish valid independent topic starters from sentences with dangling pronouns or connectors.",
      "Apply all 6 mandatory-pair anchors to construct chains before sorting the entire sequence.",
      "Identify closing sentences and validate S1–S6 fixed-frame transitions."
    ],
    sections: [
      {
        id: "opening-sentence",
        heading: "A. Identifying the Opening Sentence (Independent Topic Starter)",
        html: `
          <p>An opening sentence must be <strong>fully self-contained</strong>. Look for:</p>
          <ul class="rule-list">
            <li>Full noun introduction (not an abbreviation/acronym alone unless universally known and unmodified).</li>
            <li>Broad context, definition, historical background, or conventional belief.</li>
          </ul>
          <div class="callout callout-trap">
            <div class="callout-title">Never Open With</div>
            <ul>
              <li>Dangling pronouns or demonstratives: <code>he, she, they, it, this, these, that, those, such + noun</code> (unless the referent is defined inside the same sentence).</li>
              <li>Contrastive / continuation / conclusion connectors: <code>however, yet, but, nevertheless, moreover, furthermore, also, consequently, therefore, thus, as a result, finally</code>.</li>
              <li>Short acronyms before the full form appears elsewhere in the set.</li>
            </ul>
          </div>
        `
      },
      {
        id: "mandatory-pairs",
        heading: "B. The 6 Mandatory-Pair Anchors (Build Chains Before Ordering Everything)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Anchor Type</th><th>Signal / Clue</th><th>Direction</th></tr></thead>
              <tbody>
                <tr><td><strong>Pronoun – Antecedent</strong></td><td><code>this assumption</code>, <code>these results</code>, <code>such policies</code>, <code>they</code></td><td>Antecedent sentence → Pronoun sentence</td></tr>
                <tr><td><strong>Full Form – Acronym</strong></td><td><code>Artificial Intelligence (AI)</code> → <code>AI</code></td><td>Full form → Acronym</td></tr>
                <tr><td><strong>Claim – Evidence / Example</strong></td><td><code>For example</code>, <code>For instance</code>, <code>Supporting this view</code></td><td>General claim → Specific example/proof</td></tr>
                <tr><td><strong>Cause – Effect</strong></td><td><code>Consequently</code>, <code>Therefore</code>, <code>As a result</code>, <code>Thus</code></td><td>Cause/problem → Effect/result</td></tr>
                <tr><td><strong>Contrast / Pivot</strong></td><td><code>However</code>, <code>Yet</code>, <code>Instead</code>, <code>On the contrary</code></td><td>Baseline/benefit → Opposing view/drawback</td></tr>
                <tr><td><strong>Process / Chronology</strong></td><td><code>First → then → After... → Finally</code>; earlier year → later year</td><td>Sequential step / chronological order</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "closing-sentence",
        heading: "C. Identifying the Closing Sentence",
        html: `
          <ul class="rule-list">
            <li>Summary conclusions (<code>Ultimately</code>, <code>In conclusion</code>, <code>Therefore</code>, <code>As a result</code>).</li>
            <li>Future-looking implications, resolutions, or recommendations.</li>
            <li>Final chronological step (<code>Finally</code>).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Blindly Trusting the First Sentence Without Checking Referents:</strong> Starting with a sentence that sounds general (<em>\"By ordering parts strictly as needed...\"</em>) when it presupposes an earlier term (<code>just-in-time inventory</code>).",
      "<strong>Misplaced <code>However / Yet</code> Pivots:</strong> Placing <code>However</code> after a sentence that <em>agrees</em> with it instead of the sentence it <em>contradicts</em>.",
      "<strong>Effect Before Cause / Fix Before Problem:</strong> Placing <code>curbs this waste</code> or <code>alert fatigue</code> before the sentence defining the waste or the noisy alerts.",
      "<strong>Ignoring Subtle Singular/Plural Pronoun Matches:</strong> <code>this fragility</code> links only to a singular/uncountable drawback (<code>exposure to disruptions</code>), whereas <code>these results</code> links to plural findings.",
      "<strong>Broken S1–S6 Bridges:</strong> In fixed-frame para-jumbles, checking only internal pairs while forgetting that the <strong>first movable sentence</strong> must bridge from <code>S1</code> and the <strong>last</strong> must bridge into <code>S6</code>."
    ],
    shortcuts: [
      "<strong>Mandatory-Pair First (Fastest Elimination):</strong> Never try to sort all 4–5 sentences in your head at once. Find <strong>one ironclad adjacent pair</strong> (e.g., <code>Q-S</code> from <code>AI systems → These AI systems</code>), then immediately eliminate every option that splits or reverses that pair.",
      "<strong>Bad-Opener Kill:</strong> Scan only the <strong>first letter</strong> of each option; instantly cross out any option starting with a sentence containing <code>However</code>, <code>As a result</code>, <code>this/these</code>, or <code>Finally</code>.",
      "<strong>Two-Pass Option Validation:</strong> Once 1–2 options survive, read only the <strong>junction words</strong> (end of sentence X → start of sentence Y) to confirm smooth logical handoff."
    ],
    questions: [
      {
        id: "t7-q1",
        difficulty: "Easy",
        prompt: "Rearrange the following four sentences (P, Q, R, S) into a coherent paragraph:",
        items: [
          "P) After cooling for ten minutes, the mixture is strained through a fine cloth to remove solids.",
          "Q) First, fresh ginger roots are washed, peeled, and sliced into thin pieces.",
          "R) Finally, honey and lemon juice are stirred in before the tonic is served warm.",
          "S) These sliced pieces are then simmered in boiling water for about fifteen minutes."
        ],
        options: { A: "Q-S-P-R", B: "Q-P-S-R", C: "S-Q-P-R", D: "Q-S-R-P" },
        correct: "A",
        solution: "Apply process chronology and demonstrative-noun anchoring:\n1. Opening (Q): Explicitly begins with First and introduces sliced into thin pieces.\n2. Mandatory Pair (Q–S): S opens with These sliced pieces, directly referencing Q, and uses then to introduce simmering in boiling water (creating the mixture).\n3. Transition (S–P): P follows the boiling step (After cooling for ten minutes, the mixture is strained...).\n4. Closing (R): Explicitly concludes with Finally and serving the finished tonic. Thus, Q-S-P-R is the unique logical sequence.",
        distractors: [
          "Why B fails: Strains the mixture (P) before S even simmers the ginger in water, and leaves These sliced pieces disconnected from Q.",
          "Why C fails: Opens with dangling demonstrative These sliced pieces before introducing ginger slices.",
          "Why D fails: Places Finally (R) before the cooling/straining step (P)."
        ],
        tip: "Spot First (Q) at the start and Finally (R) at the end → instantly eliminates C and D. Pair sliced into thin pieces → These sliced pieces (Q-S) → eliminates B. Only A survives."
      },
      {
        id: "t7-q2",
        difficulty: "Easy",
        prompt: "Rearrange the following four sentences (P, Q, R, S) into a coherent paragraph:",
        items: [
          "P) For example, they automatically reroute shipments when port delays exceed six hours.",
          "Q) To handle this complexity, many retailers now deploy Artificial Intelligence (AI) systems.",
          "R) Global supply chains involve thousands of suppliers, warehouses, and transport carriers.",
          "S) These AI systems analyze live weather, customs, and traffic feeds in real time."
        ],
        options: { A: "Q-R-S-P", B: "R-S-Q-P", C: "R-Q-S-P", D: "R-Q-P-S" },
        correct: "C",
        solution: "Apply pronoun-antecedent, demonstrative, and claim-example anchoring:\n1. Opening (R): Broad, self-contained statement introducing thousands of suppliers, warehouses, and transport carriers.\n2. Mandatory Pair (R–Q): Q refers directly to this complexity from R and introduces Artificial Intelligence (AI) systems.\n3. Mandatory Pair (Q–S): S refers directly to These AI systems and explains their real-time analysis function.\n4. Closing (S–P): P begins with For example, using pronoun they (referring to These AI systems) to illustrate real-time feed analysis via automatic shipment rerouting. Thus, R-Q-S-P is uniquely coherent.",
        distractors: [
          "Why A fails: Opens with dangling reference this complexity before anything complex is introduced.",
          "Why B fails: Places These AI systems (S) before Q introduces AI systems.",
          "Why D fails: Places the example sentence (P, they automatically reroute...) before S introduces the specific analytical capability being exemplified, breaking the Q-S-P chain."
        ],
        tip: "Lock the two ironclad pairs R-Q (complexity) and Q-S (These AI systems) → R-Q-S must stay intact. Only C keeps R-Q-S together."
      },
      {
        id: "t7-q3",
        difficulty: "Medium",
        prompt: "Rearrange the following four sentences (P, Q, R, S) into a coherent paragraph:",
        items: [
          "P) Critics, however, challenge this assumption, arguing that fatigue steadily erodes decision quality.",
          "Q) Supporting this view, recent pilot programs across tech firms found that four-day teams matched five-day output.",
          "R) Traditional corporate culture has long equated long office hours with high employee commitment and output.",
          "S) Researchers attributed these results to fewer redundant meetings and deeper periods of uninterrupted focus."
        ],
        options: { A: "P-R-Q-S", B: "R-P-Q-S", C: "R-Q-P-S", D: "R-P-S-Q" },
        correct: "B",
        solution: "Apply contrast-pivot, view-support, and result-explanation anchoring:\n1. Opening (R): Establishes the traditional baseline assumption (long office hours = high commitment and output).\n2. Mandatory Pair (R–P): P uses however and this assumption to directly challenge R's belief.\n3. Mandatory Pair (P–Q): Q begins with Supporting this view (referring to P's critique) and presents pilot-program evidence.\n4. Mandatory Pair (Q–S): S explains these results, referring directly to the pilot findings in Q. Thus, R-P-Q-S is the only valid order.",
        distractors: [
          "Why A fails: Opens with contrastive however and dangling this assumption.",
          "Why C fails: Places Supporting this view (Q) directly after R, even though Q disproves R's assumption rather than supporting it.",
          "Why D fails: Mentions these results (S) before Q introduces any pilot results."
        ],
        tip: "Track the three explicit hooks: this assumption (R→P), this view (P→Q), these results (Q→S). Only B satisfies all three hooks."
      },
      {
        id: "t7-q4",
        difficulty: "Medium",
        prompt: "Given the fixed opening sentence (S1) and closing sentence (S6), arrange P, Q, R, and S between them:",
        items: [
          "S1: Cloud migration promises lower upfront infrastructure costs and elastic scaling for growing startups.",
          "P) Establishing budget alerts and tagging every resource by project owner immediately curbs this waste.",
          "Q) Yet these financial benefits vanish quickly if engineering teams lack disciplined cost monitoring.",
          "R) Without automated shutdown rules, test clusters often run idle over weekends and silently inflate monthly bills.",
          "S) As a result, many young firms see unexpected cloud expenses exceed their original on-premise budgets.",
          "S6: Ultimately, cloud governance matters just as much as technical architecture when scaling sustainably."
        ],
        options: { A: "R-Q-S-P", B: "Q-S-R-P", C: "Q-R-P-S", D: "Q-R-S-P" },
        correct: "D",
        solution: "Apply S1 bridging, cause-effect, and S6 bridging rules:\n1. S1 → Q: Q opens with Yet these financial benefits vanish quickly..., directly pivoting from S1's lower upfront infrastructure costs.\n2. Q → R: R specifies a concrete failure of cost monitoring (idle test clusters ... silently inflate monthly bills).\n3. R → S: S (As a result...) states the financial consequence of R's inflated bills (expenses exceed original budgets).\n4. S → P → S6: P addresses this waste with concrete governance actions (budget alerts, tagging), transitioning directly into S6 (Ultimately, cloud governance matters...). Thus, Q-R-S-P is exact.",
        distractors: [
          "Why A fails: Puts R right after S1 without the pivot Q, leaving Yet these financial benefits orphaned in the middle.",
          "Why B fails: Places As a result (S) before the cause (R, idle clusters inflating bills).",
          "Why C fails: Places the solution curbs this waste (P) before the full consequence (S), making As a result... exceed budgets nonsensical right after curbing waste."
        ],
        tip: "Match S1's costs → Q's these financial benefits (kills A), then pair cause R → effect S (R-S, kills B and C). Only D remains."
      },
      {
        id: "t7-q5",
        difficulty: "Campus Placement",
        prompt: "Rearrange the following five sentences (A, B, C, D, E) into a coherent paragraph:",
        items: [
          "A) This blind spot disappears only when teams pair automated alerts with clear ownership and threshold tuning.",
          "B) Modern observability platforms generate thousands of metrics per second across distributed services.",
          "C) Consequently, engineers suffer from alert fatigue and begin muting notifications altogether.",
          "D) However, firing an unprioritized alert for every minor spike creates overwhelming noise rather than clarity.",
          "E) When an authentic critical failure finally strikes, vital warning signals remain buried in the noise."
        ],
        options: { A: "B-D-C-E-A", B: "B-C-D-E-A", C: "D-B-C-E-A", D: "B-D-E-C-A" },
        correct: "A",
        solution: "Apply causal-chain and resolution anchoring:\n1. Opening (B): Introduces Modern observability platforms generating thousands of metrics per second.\n2. Pivot (B–D): D contrasts raw visibility with poor alerting (However, firing an unprioritized alert ... creates overwhelming noise).\n3. Consequence (D–C): C (Consequently...) traces the human effect of that noise (alert fatigue, muting notifications).\n4. Escalation (C–E): E shows what happens once notifications are muted (vital warning signals remain buried in the noise).\n5. Resolution (E–A): A refers to This blind spot (buried critical warnings in E) and presents the corrective measure. Thus, B-D-C-E-A is uniquely seamless.",
        distractors: [
          "Why B fails: Introduces alert fatigue (C) before D mentions firing unprioritized alerts.",
          "Why C fails: Opens with contrastive However (D) before any premise exists.",
          "Why D fails: States that signals are buried (E) before C explains why engineers muted notifications (Consequently)."
        ],
        tip: "Build the 3-step chain noise (D) → alert fatigue/muting (C) → buried signals (E). Only A keeps D-C-E intact and opens with B."
      },
      {
        id: "t7-q6",
        difficulty: "Campus Placement",
        prompt: "Rearrange the following five sentences (A, B, C, D, E) into a coherent paragraph:",
        items: [
          "A) Yet this efficiency comes at a hidden cost: thinner buffers leave factories dangerously exposed to sudden disruptions.",
          "B) For decades, global manufacturers embraced just-in-time (JIT) inventory to minimize warehouse expenses.",
          "C) As a result, many executives are now shifting toward a hybrid model that blends lean storage with strategic reserves.",
          "D) By ordering parts strictly as needed, companies freed up substantial working capital during stable economic periods.",
          "E) Recent semiconductor shortages vividly exposed this fragility, halting assembly lines for weeks worldwide."
        ],
        options: { A: "B-A-D-E-C", B: "B-D-E-A-C", C: "B-D-A-E-C", D: "D-B-A-E-C" },
        correct: "C",
        solution: "Apply concept-mechanism, contrast-pivot, evidence, and conclusion anchoring:\n1. Opening (B): Introduces just-in-time (JIT) inventory and its long-standing goal (minimize warehouse expenses).\n2. Mechanism & Benefit (B–D): D explains how JIT operates (ordering parts strictly as needed) and its payoff (freed up substantial working capital).\n3. Pivot to Drawback (D–A): A pivots via Yet this efficiency (referring to D's working-capital efficiency) to the hidden risk (dangerously exposed to sudden disruptions).\n4. Evidence (A–E): E links this fragility directly to A's exposure to disruptions, illustrating it with semiconductor shortages.\n5. Conclusion (E–C): C (As a result...) states the strategic shift responding to the fragility exposed in E. Thus, B-D-A-E-C is the exact, indisputable order.",
        distractors: [
          "Why A fails: Pivots to this efficiency comes at a hidden cost (A) before D explains the efficiency mechanism, and then places this fragility (E) right after a positive benefit (D).",
          "Why B fails: References this fragility (E) before A ever mentions thinner buffers or exposure to disruptions.",
          "Why D fails: Starts with By ordering parts strictly as needed without introducing JIT inventory (B) first."
        ],
        tip: "Lock A-E (dangerously exposed → this fragility). Only C and D contain A-E in order; kill D because B must introduce JIT before D. Only C survives."
      }
    ],
    flashcards: [
      { front: "Bad-Opener Words (Para-Jumbles)", back: "Pronouns (he, she, they, this, these, such)\nConnectors (however, yet, therefore, consequently, finally)\nUndefined acronyms." },
      { front: "Mandatory-Pair First Rule", back: "Find ONE ironclad pair (e.g., AI systems → These AI systems), then eliminate every option splitting or reversing it." },
      { front: "S1–S6 Fixed Frame Check", back: "Always verify BOTH bridges: S1 → first movable sentence AND last movable sentence → S6." }
    ]
  },
  {
    id: 8,
    slug: "reading-comprehension",
    title: "Reading Comprehension (Main Idea, Inference, Tone)",
    shortTitle: "Reading Comprehension",
    weight: "11% (6 Qs)",
    readTime: "10 min read",
    summary: "Master RC question types, tone spectrum vocabulary, extreme-language sweeps, and line-back proof rules across two full campus-placement passages.",
    objectives: [
      "Differentiate Main Idea, Inference, Tone, Detail, and Vocabulary-in-Context solving rules.",
      "Classify author tone accurately using the 5-tier Tone Spectrum.",
      "Eliminate extreme-language, too-narrow/too-broad, polarity-reversal, and real-world-true traps."
    ],
    sections: [
      {
        id: "rc-types",
        heading: "A. RC Question Types & Solving Rules",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Question Type</th><th>What It Actually Asks</th><th>Non-Negotiable Rule</th></tr></thead>
              <tbody>
                <tr><td><strong>Main Idea / Primary Purpose</strong></td><td>Why did the author write the <strong>entire passage</strong>?</td><td>Must synthesize <strong>all</strong> paragraphs/ideas; match the exact action verb (<em>explain, weigh, argue, critique, trace</em>).</td></tr>
                <tr><td><strong>Inference</strong></td><td>What <strong>must be true</strong> based strictly on what is written?</td><td>Every claim must be <strong>100% logically entailed</strong> by the text — zero outside knowledge leaps.</td></tr>
                <tr><td><strong>Tone / Attitude</strong></td><td>How does the author feel about the subject?</td><td>Watch adjectives/adverbs; separate <strong>what critics say</strong> from <strong>what the author believes</strong>.</td></tr>
                <tr><td><strong>Detail / Fact</strong></td><td>What does the passage explicitly state?</td><td>Verify exact qualifiers (<code>some, many, often, rarely, except, only</code>).</td></tr>
                <tr><td><strong>Vocabulary in Context</strong></td><td>What does word X mean in <em>this sentence</em>?</td><td>Substitute each option back into the line; ignore textbook definitions that break sentence logic.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "tone-spectrum",
        heading: "B. Tone Spectrum Quick Reference",
        html: `
          <ul class="rule-list">
            <li><strong>Neutral / Objective / Balanced:</strong> <em>analytical, balanced, informative, pragmatic, measured, matter-of-fact</em></li>
            <li><strong>Positive / Supportive:</strong> <em>laudatory, approving, optimistic, enthusiastic, appreciative</em></li>
            <li><strong>Mildly Critical / Questioning:</strong> <em>cautious, skeptical, guarded, constructively critical, ambivalent</em></li>
            <li><strong>Strongly Negative:</strong> <em>scathing, dismissive, acerbic, indignant, sardonic, caustic</em></li>
            <li><strong>Personal / Emotional:</strong> <em>nostalgic, reverent, poignant, dogmatic, polemical</em></li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Extreme-Language Trap:</strong> Options containing absolutes (<code>always, never, all, none, only, completely, unanimously, impossible, sole, permanently</code>) are almost always wrong unless the passage uses an equally absolute claim.",
      "<strong>Too-Narrow / Too-Broad Main Idea:</strong> Picking a true statement that covers only <em>one</em> example (e.g., anchoring) or extrapolates far beyond the passage's domain (e.g., <em>global complete history since the 1990s</em>).",
      "<strong>Polarity / Actor Reversal:</strong> Using exact words from the passage while attributing a critic's view to the author, or swapping cause and effect.",
      "<strong>Real-World-True but Unsupported Trap:</strong> Selecting a claim that sounds reasonable in real life (e.g., <em>\"governments should ban promotional pricing\"</em>) even though the passage never says or implies it.",
      "<strong>Extreme Tone Mismatch:</strong> Picking <code>scathing</code>, <code>dogmatic</code>, or <code>uncritically enthusiastic</code> for academic/analytical passages that weigh both sides calmly."
    ],
    shortcuts: [
      "<strong>Read the Structural Skeleton First:</strong> For any passage, pay extra attention to the <strong>first sentence</strong>, every pivot word (<code>however, yet, instead, rather than, at the same time</code>), and the <strong>final sentence</strong> — these hold 80% of Main Idea and Tone answers.",
      "<strong>Absolute-Word Sweep:</strong> Before deep-reading options on Inference or Main Idea items, flag <code>always, never, all, sole, cannot, unanimously, permanently</code> — cross out unless explicitly proven verbatim in the text.",
      "<strong>Line-Back Proof Rule (Inferences):</strong> Force yourself to point to the <strong>exact sentence</strong> that proves your chosen inference. If you have to say <em>\"well, probably...\"</em> using outside assumptions, discard the option.",
      "<strong>Adjective Audit for Tone:</strong> Underline the author's evaluative words (<code>nuanced, balanced, remarkably well, subtle safeguards, not by claiming</code>). Match the <strong>intensity</strong> — calm balanced prose never yields an extreme tone adjective."
    ],
    passages: [
      {
        id: "rc-p1",
        label: "Passage 1 (Use for Questions 1–3)",
        text: "Remote work initially gained traction during global disruptions as an emergency measure to maintain business continuity. Since then, however, survey data from large technology and consulting firms show a nuanced picture. Employees consistently report saving commute time and feeling greater autonomy over daily schedules, which improves short-term job satisfaction. At the same time, managers cite slower onboarding for junior hires, fewer spontaneous cross-team conversations, and gradual erosion of shared workplace culture. Rather than declaring remote work an unqualified triumph or a failed experiment, a growing number of organizations are adopting structured hybrid policies—designating specific in-office days for collaboration and mentoring while preserving remote days for focused individual tasks. This balanced approach suggests that the debate is shifting from where work happens to which tasks benefit most from physical proximity."
      },
      {
        id: "rc-p2",
        label: "Passage 2 (Use for Questions 4–6)",
        text: "For decades, standard economic models assumed that consumers behave as purely rational calculators who evaluate every purchase strictly by utility and cost. Behavioral economists have challenged this neat abstraction, not by claiming that people are hopelessly irrational, but by demonstrating that human judgment relies heavily on mental shortcuts known as heuristics. Under uncertainty or time pressure, these shortcuts work remarkably well—allowing us to make dozens of daily choices without paralyzing analysis. Yet the same heuristics produce predictable biases. For example, anchoring causes buyers to rely disproportionately on the very first price they see, even when that figure is arbitrary. Recognizing these patterns does not render human decision-making obsolete; instead, it allows policymakers and product designers to build subtle safeguards—such as transparent unit pricing and clear default options—that help people align everyday choices with their long-term interests without restricting their freedom to choose."
      }
    ],
    questions: [
      {
        id: "t8-q1",
        passageId: "rc-p1",
        difficulty: "Easy",
        prompt: "Based on Passage 1, what is the primary purpose of the author?",
        options: {
          A: "To prove that fully remote work always destroys company culture",
          B: "To explain why organizations are moving toward hybrid work by weighing the benefits and drawbacks of remote work",
          C: "To persuade managers to eliminate all in-office days to maximize employee autonomy",
          D: "To trace the complete history of remote work from the 1990s to the present"
        },
        correct: "B",
        solution: "Apply the full-passage synthesis and action-verb rule. Passage 1 presents (1) remote work's origin, (2) employee benefits (commute savings, autonomy), (3) managerial drawbacks (slower onboarding, cultural erosion), and (4) the shift toward structured hybrid policies matching tasks to location. Option B captures the entire arc accurately using the neutral explanatory verb explain.",
        distractors: [
          'Why A fails: Extreme word (always destroys) and stance reversal (the author explicitly rejects calling remote work "a failed experiment").',
          "Why C fails: Reversal and extreme (eliminate all in-office days); the passage highlights mentoring and collaboration benefits of in-office days.",
          'Why D fails: Out-of-scope fabrication (the passage never mentions the 1990s or a "complete history").'
        ],
        tip: "Cross out absolutes (always in A, all in C) and unmentioned facts (1990s in D). Only B survives."
      },
      {
        id: "t8-q2",
        passageId: "rc-p1",
        difficulty: "Easy",
        prompt: "Based on Passage 1, which option best describes the author's tone?",
        options: { A: "Scathing", B: "Nostalgic", C: "Balanced and analytical", D: "Dogmatic" },
        correct: "C",
        solution: "Apply the evaluative-adjective audit. The author explicitly describes the evidence as a nuanced picture, presents both positive employee findings and negative managerial concerns equally (At the same time), rejects extreme verdicts (Rather than declaring remote work an unqualified triumph or a failed experiment), and explicitly names the concluding model a balanced approach.",
        distractors: [
          "Why A fails: Scathing means harshly bitter/critical — directly contradicts the neutral presentation of remote work's benefits.",
          "Why B fails: Nostalgic means wistfully longing for the past; the author focuses pragmatically on future task-based models.",
          "Why D fails: Dogmatic means asserting rigid opinions without considering alternatives — the exact opposite of the passage's measured framing."
        ],
        tip: "Eliminate the three extreme/emotional adjectives (Scathing, Nostalgic, Dogmatic); nuanced dual-sided prose almost always pairs with Balanced and analytical."
      },
      {
        id: "t8-q3",
        passageId: "rc-p1",
        difficulty: "Medium",
        prompt: "Which of the following can be most reasonably inferred from Passage 1?",
        options: {
          A: "Junior hires generally benefit more from in-person interaction during onboarding than from working solely alone.",
          B: "All technology firms have permanently eliminated fully remote positions.",
          C: "Focused individual tasks cannot be completed accurately inside a physical office.",
          D: "Employees unanimously prefer hybrid schedules over both remote and office-only work."
        },
        correct: "A",
        solution: "Apply the line-back inference proof rule. Managers explicitly cite slower onboarding for junior hires under remote work, and firms respond by designating specific in-office days for collaboration and mentoring. Combining these two facts strictly supports the qualified inference (generally benefit more) that junior hires gain value from in-person mentoring/interaction during onboarding.",
        distractors: [
          "Why B fails: Extreme and unsupported (All, permanently eliminated); the passage says only a growing number of organizations.",
          "Why C fails: Extreme leap (cannot be completed); reserving remote days for focused tasks does not imply offices make accurate focus impossible.",
          "Why D fails: Extreme and unsupported (unanimously prefer); employee surveys only reported commute savings, autonomy, and short-term satisfaction — never unanimous preference for hybrid."
        ],
        tip: "Sweep for absolutes: All / permanently (B), cannot (C), unanimously (D) — all three fail immediately. Option A uses safe, qualified wording (generally)."
      },
      {
        id: "t8-q4",
        passageId: "rc-p2",
        difficulty: "Medium",
        prompt: "Based on Passage 2, which statement best captures the central idea of the passage?",
        options: {
          A: "Traditional economic models remain completely accurate because heuristics always guide consumers to optimal prices.",
          B: "Because consumers are hopelessly irrational, governments must ban promotional pricing to protect buyers.",
          C: "Human mental shortcuts are both useful and bias-prone, so understanding them enables smarter choice architecture without removing autonomy.",
          D: "Anchoring is the sole psychological bias that influences consumer purchasing decisions worldwide."
        },
        correct: "C",
        solution: "Apply the central-idea scope test across every part of Passage 2:\n- Opening: challenges purely rational models via heuristics.\n- Middle: heuristics work well under uncertainty/time pressure (useful), yet produce predictable biases like anchoring (bias-prone).\n- Closing: understanding these patterns enables subtle safeguards (smarter choice architecture) without restricting their freedom to choose (without removing autonomy). Option C covers the entire passage accurately and proportionately.",
        distractors: [
          "Why A fails: Direct reversal + extreme (completely accurate, always).",
          "Why B fails: Direct reversal (not by claiming that people are hopelessly irrational) + out-of-scope policy (ban promotional pricing).",
          "Why D fails: Too narrow (anchors on a single example) and extreme (sole)."
        ],
        tip: "Kill extremes (completely/always in A, sole in D) and reversal (hopelessly irrational in B). Option C matches all three structural blocks of the passage."
      },
      {
        id: "t8-q5",
        passageId: "rc-p2",
        difficulty: "Campus Placement",
        prompt: "Which of the following can be validly inferred from Passage 2 regarding heuristics?",
        options: {
          A: "Eliminating all heuristics from human thinking would significantly slow down routine daily decision-making.",
          B: "Consumers who are aware of anchoring can never be influenced by an initial price.",
          C: "Standard economic models correctly predicted that arbitrary starting prices distort final evaluations.",
          D: "Subtle safeguards like default options succeed primarily because they eliminate consumer freedom of choice."
        },
        correct: "A",
        solution: 'Apply strict logical entailment. The passage states that under uncertainty or time pressure, heuristics "work remarkably well—allowing us to make dozens of daily choices without paralyzing analysis." It directly follows that removing heuristics would reintroduce paralyzing analysis and significantly slow down routine daily choices.',
        distractors: [
          "Why B fails: Extreme and unsupported (can never be influenced); the passage recommends external safeguards (like unit pricing) precisely because awareness alone does not erase bias completely.",
          "Why C fails: Actor reversal — standard economic models assumed purely rational calculators evaluating strictly by utility and cost; behavioral economists, not standard models, identified anchoring.",
          'Why D fails: Direct contradiction — the final line explicitly states safeguards work "without restricting their freedom to choose."'
        ],
        tip: "Test negation against sentence 3: heuristics prevent paralyzing analysis in dozens of daily choices → no heuristics = slower daily choices (A ✓). Cross out B (never), C (wrong group), and D (contradicts final phrase)."
      },
      {
        id: "t8-q6",
        passageId: "rc-p2",
        difficulty: "Campus Placement",
        prompt: "How does the author characterize behavioral economists' stance toward traditional economic models in Passage 2?",
        options: {
          A: "Dismissively scornful, arguing that human beings are incapable of sound judgment",
          B: "Indifferent, presenting both frameworks without drawing any practical implication",
          C: "Uncritically enthusiastic, insisting that every consumer bias can be fully cured by unit pricing",
          D: "Constructively critical, rejecting the assumption of pure rationality while highlighting practical ways to aid decision-making"
        },
        correct: "D",
        solution: "Apply nuanced tone and stance matching. The author frames behavioral economics with deliberate balance: it challenges the neat abstraction of pure rationality (critical), refuses extreme dismissal (not by claiming that people are hopelessly irrational), and translates findings into practical subtle safeguards for policymakers and designers (constructive).",
        distractors: [
          "Why A fails: Overstates negativity (Dismissively scornful, incapable of sound judgment directly contradicts the text).",
          "Why B fails: False — the passage clearly moves beyond neutrality to endorse practical safeguards that align choices with long-term interests.",
          "Why C fails: Extreme and unsupported (Uncritically enthusiastic, every ... fully cured)."
        ],
        tip: "Look for the dual-word descriptor that captures both halves of the passage: challenged (critical) + subtle safeguards (constructive) → Constructively critical (D)."
      }
    ],
    flashcards: [
      { front: "RC Absolute-Word Red Flags", back: "always, never, all, none, only, completely, unanimously, impossible, sole, permanently → usually WRONG." },
      { front: "Line-Back Proof Rule", back: "Point to the exact sentence proving an inference. If you need 'well, probably...' with outside info, discard it." },
      { front: "80% of Main Idea & Tone lives in...", back: "1. First sentence\n2. Pivot words (however, yet, instead, rather than)\n3. Final sentence" }
    ]
  },
  {
    id: 9,
    slug: "fill-in-blanks-cloze-test",
    title: "Fill in the Blanks & Cloze Test",
    shortTitle: "Blanks & Cloze Test",
    weight: "11% (6 Qs)",
    readTime: "8 min read",
    summary: "Execute the 4-step Fill-in-the-Blanks protocol and 3-pass Cloze strategy using grammar filters, logical polarity, and formal collocations.",
    objectives: [
      "Apply grammar/structure filters, logical connector scans, and collocation precision to single and double blanks.",
      "Use the Tighter-Blank-First method on double-blank items.",
      "Navigate full cloze passages using the 3-Pass strategy (Global Read → Anchor First → End-to-End Check)."
    ],
    sections: [
      {
        id: "fib-protocol",
        heading: "A. The 4-Step Fill-in-the-Blanks Protocol",
        html: `
          <ol class="rule-list">
            <li><strong>Grammar &amp; Structure Filter:</strong> Lock down required part of speech (<code>noun, verb, adj, adv</code>), article sound (<code>a/an</code>), verb tense, and fixed preposition (<code>vulnerable to</code>, <code>deter from</code>, <code>comply with</code>).</li>
            <li><strong>Logical Connector Scan:</strong>
              <ul>
                <li><strong>Same-direction connectors</strong> (<code>and, since, because, therefore, similarly, indeed</code>) → matching polarity (<code>+ / +</code> or <code>− / −</code>).</li>
                <li><strong>Pivot/contrast connectors</strong> (<code>but, yet, although, despite, however, far from, rather than</code>) → opposite polarity (<code>+ / −</code> or <code>− / +</code>).</li>
              </ul>
            </li>
            <li><strong>Collocation &amp; Register Precision:</strong> Choose words that naturally pair together in formal English (<code>treat with caution</code>, <code>navigate workflows</code>, <code>stifle innovation</code>, <code>expedited patch cycle</code>, <code>does not guarantee</code>, <code>vulnerable to scams</code>).</li>
            <li><strong>Tighter-Blank-First (Double Blanks):</strong> Solve whichever blank has the narrower grammatical or logical constraint first to eliminate 2–3 pairs instantly, then validate the partner blank.</li>
          </ol>
        `
      },
      {
        id: "cloze-strategy",
        heading: "B. The 3-Pass Cloze Test Strategy",
        html: `
          <ol class="rule-list">
            <li><strong>Pass 1 (Global Read — 15–20 sec):</strong> Skim the entire paragraph end-to-end <strong>without choosing options</strong> to determine topic, tense anchor, and overall tone.</li>
            <li><strong>Pass 2 (Anchor First):</strong> Fill definite grammar/collocation blanks first; those locked words narrow the context for tougher vocabulary blanks.</li>
            <li><strong>Pass 3 (End-to-End Coherence Check):</strong> Read the completed passage aloud mentally to confirm smooth meaning, tense consistency, pronoun alignment, and zero contradictory pivots.</li>
          </ol>
        `
      }
    ],
    traps: [
      "<strong>Choosing a Grammatically Valid but Unidiomatic Word:</strong> Picking a dictionary synonym that violates standard collocation (e.g., <code>enforcing innovation</code> instead of <code>stifling innovation</code>, or <code>deter ... to experiment</code> instead of <code>empower ... to experiment</code>).",
      "<strong>Missing a Subtle Negation or Pivot:</strong> Overlooking <code>does not</code>, <code>without</code>, <code>far from</code>, or <code>yet</code> and accidentally inserting the <strong>antonym</strong> of the required meaning (e.g., picking <code>immune</code> instead of <code>vulnerable</code> after <em>Without structured training</em>).",
      "<strong>One-Blank Tunnel Vision (Double Blanks):</strong> Picking a pair solely because Blank 1 sounds great while overlooking a contradiction or grammatical mismatch in Blank 2 (e.g., <code>negligible / immediate</code>).",
      "<strong>Ignoring Article Phonetics in Cloze / Double Blanks:</strong> Overlooking <code>a</code> vs. <code>an</code> immediately preceding the blank (note: strong campus questions deliberately ensure all options fit the article phonetically, so always verify logic too).",
      "<strong>Local Reading in Cloze Tests:</strong> Solving a blank using only 3 neighboring words while ignoring a crucial clue one sentence earlier or later (e.g., <code>Yet</code> at the start of the sentence or threat nouns at the end)."
    ],
    shortcuts: [
      "<strong>Polarity Pairing (<code>+ / −</code>) on Double Blanks:</strong> For <code>Far from [1], X actually [2]</code>, immediately tag the blanks as <strong>opposite polarity</strong> (<code>− / +</code> or <code>+ / −</code>); for <code>Since [1], lead ordered [2] to prevent a breach</code>, tag aligned urgency (<code>severe / fast</code>).",
      "<strong>Preposition Mirror Check:</strong> Look directly after the blank in Cloze Tests: <code>______ to</code> + harmful nouns eliminates words that sound awkward or contradict the threat logic; <code>does not ______</code> + outcome pairs naturally with sufficiency verbs (<code>guarantee, ensure</code>).",
      "<strong>Predict-Before-Peek:</strong> Cover the options, insert your own simple word (e.g., <code>\"care\"</code>, <code>\"ensure\"</code>, <code>\"exposed\"</code>), and match the option closest in meaning and collocation."
    ],
    passages: [
      {
        id: "cloze-p1",
        label: "Cloze Passage (Use for Questions 5–6)",
        text: "Digital literacy is no longer a specialized skill reserved for software engineers; it has become a foundational requirement across nearly every industry. Yet access to devices alone does not <strong>(1)</strong> meaningful participation in the modern economy. Without structured training in evaluating online information, users remain <strong>(2)</strong> to misinformation, financial scams, and automated manipulation. Closing this divide therefore requires coordinated investment in both infrastructure and critical-thinking curricula."
      }
    ],
    questions: [
      {
        id: "t9-q1",
        difficulty: "Easy",
        prompt: 'Choose the word that best fills the blank: "Because the quarterly forecast relied on incomplete regional data, the CFO advised the board to treat the projection with ______."',
        options: { A: "complacency", B: "caution", C: "arrogance", D: "haste" },
        correct: "B",
        solution: "Apply the cause-and-effect clue (Because) and collocation rule. Incomplete regional data creates uncertainty and risk; logically, the CFO would advise treating the forecast carefully and skeptically. Caution means prudence and care in the face of uncertainty, and forms the exact standard English collocation treat with caution.",
        distractors: [
          "Why A fails: complacency means smug self-satisfaction without concern for risk — the opposite of scrutinizing flawed data.",
          "Why C fails: arrogance means excessive pride; advising a board to treat numbers with arrogance makes no logical sense.",
          "Why D fails: haste means reckless speed, contradicting careful evaluation of incomplete data."
        ],
        tip: 'Spot incomplete data → predict "care/wariness" → match immediately to caution.'
      },
      {
        id: "t9-q2",
        difficulty: "Easy",
        prompt: 'Choose the word that best fills the blank: "Effective documentation enables new engineers to ______ complex workflows rapidly and avoid costly deployment errors."',
        options: { A: "abandon", B: "fabricate", C: "navigate", D: "complicate" },
        correct: "C",
        solution: "Apply polarity matching and collocation precision. The subject Effective documentation produces two parallel positive (+) outcomes (rapidly and avoid costly deployment errors). The blank requires a positive/constructive infinitive verb meaning to move through or handle skillfully. Navigate matches both the polarity and the standard technical collocation navigate complex workflows.",
        distractors: [
          "Why A fails: abandon means to quit or desert (−), contradicting the goal of working effectively.",
          "Why B fails: fabricate means to invent falsely (−), nonsensical with documentation and error prevention.",
          "Why D fails: complicate means to make more difficult (−), directly opposing rapidly and avoid costly errors."
        ],
        tip: "Tag polarity: Effective documentation (+) → avoid costly errors (+). Eliminate the three negative verbs (abandon, fabricate, complicate). Only navigate survives."
      },
      {
        id: "t9-q3",
        difficulty: "Medium",
        prompt: 'Choose the pair of words that best completes the sentence: "Far from ______ innovation, clear engineering standards actually ______ teams to experiment safely without breaking core systems."',
        options: {
          A: "stifling / empower",
          B: "encouraging / prevent",
          C: "accelerating / hinder",
          D: "enforcing / deter"
        },
        correct: "A",
        solution: "Apply contrast-pivot (Far from ... actually) polarity matching, grammar check, and collocation precision:\n1. without breaking core systems and experiment safely prove Blank 2 must express positive enablement (+ → empower).\n2. Because Far from signals a strong contrast, Blank 1 must express the negative opposite of encouraging innovation (− → stifling, meaning suppressing or choking). Option A (stifling / empower) delivers exact polarity (− / +), exact grammar (empower teams to experiment), and idiomatic collocations (stifling innovation).",
        distractors: [
          "Why B fails: Polarity is inverted (+ / −), contradicting experiment safely without breaking core systems.",
          "Why C fails: Polarity is inverted (+ / −) and makes the sentence claim standards hinder safe experimentation.",
          "Why D fails: enforcing innovation is unidiomatic, and deter teams to experiment is ungrammatical (deter requires from + V-ing, not to + V1)."
        ],
        tip: "Lock Blank 2 first: ______ teams to experiment safely → requires empower (+, kills deter to immediately and kills inverted prevent/hinder). Only A survives."
      },
      {
        id: "t9-q4",
        difficulty: "Medium",
        prompt: 'Choose the pair of words that best completes the sentence: "Since the security audit uncovered ______ vulnerabilities across three payment APIs, the engineering lead ordered an ______ patch cycle to prevent a breach before launch."',
        options: {
          A: "trivial / optional",
          B: "critical / expedited",
          C: "negligible / immediate",
          D: "minor / indefinite"
        },
        correct: "B",
        solution: "Apply cause-and-effect (Since) and purposive cue (to prevent a breach before launch) logic. The urgent directive (ordered ... to prevent a breach before launch) establishes both high severity (Blank 1) and accelerated urgency (Blank 2).\n- critical = dangerously severe / high-priority (justifying breach prevention).\n- expedited = accelerated / fast-tracked (matching before launch). Notice all four Blank 2 options begin with vowel sounds (an), so selection relies strictly on logical precision.",
        distractors: [
          "Why A fails: trivial (unimportant) and optional (not mandatory) directly contradict an order issued to prevent a breach.",
          "Why C fails: Internal contradiction — negligible (too small to matter) cannot justify an immediate breach-prevention cycle.",
          "Why D fails: minor undercuts breach severity, and indefinite (having no fixed end date) contradicts the deadline before launch."
        ],
        tip: "Read to prevent a breach before launch → demands Severe + Fast = critical / expedited (B)."
      },
      {
        id: "t9-q5",
        passageId: "cloze-p1",
        difficulty: "Campus Placement",
        prompt: "Referring to the Cloze Passage above, choose the word that best fills Blank (1):",
        options: { A: "prohibit", B: "undermine", C: "guarantee", D: "eliminate" },
        correct: "C",
        solution: "Apply discourse-pivot (Yet) and sufficiency-logic analysis. Sentence 1 establishes that digital literacy is essential; Sentence 2 introduces the nuance via Yet that hardware access to devices alone is necessary but not sufficient to produce meaningful participation. The phrase does not ______ therefore requires a positive sufficiency verb meaning to ensure or make certain: guarantee.",
        distractors: [
          "Why A fails: prohibit (forbid) wrongly implies that having devices blocks participation.",
          "Why B fails: undermine (weaken) makes the sentence imply devices hurt participation, contradicting the passage's call to invest in infrastructure.",
          "Why D fails: eliminate (remove completely) is an illogical reversal of the passage's argument."
        ],
        tip: 'Read the collocation alone does not ______ — in academic prose, "X alone does not guarantee Y" rejects the assumption that X is sufficient. Cross out all three negative verbs (prohibit, undermine, eliminate).'
      },
      {
        id: "t9-q6",
        passageId: "cloze-p1",
        difficulty: "Campus Placement",
        prompt: "Referring to the Cloze Passage above, choose the word that best fills Blank (2):",
        options: { A: "immune", B: "indifferent", C: "accountable", D: "vulnerable" },
        correct: "D",
        solution: "Apply conditional-negation (Without structured training), threat-list context, and preposition collocation (______ to). The three nouns following the blank (misinformation, financial scams, automated manipulation) are all digital harms/threats. Lacking training leaves users exposed and susceptible to these threats. Vulnerable (paired strictly with to) expresses exact susceptibility to harm or deception.",
        distractors: [
          "Why A fails: immune means protected from or resistant to — the exact antonym trap (contradicting Without structured training).",
          "Why B fails: indifferent means uncaring or apathetic; failing to train users exposes them to being deceived/scammed rather than merely making them emotionally indifferent.",
          "Why C fails: accountable means legally or morally responsible; users lacking training are not described as responsible to misinformation or scams."
        ],
        tip: 'Spot Without [training] + to [3 threats] → must mean "exposed to harm" = vulnerable (D). Immediately eliminate antonym immune (A).'
      }
    ],
    flashcards: [
      { front: "Far from [1], X actually [2]", back: "STRONG contrast pivot → opposite polarity (− / + or + / −)." },
      { front: "3-Pass Cloze Strategy", back: "1. Global Read (15–20 sec, no picking)\n2. Anchor First (definite grammar/collocation blanks)\n3. End-to-End Coherence Check" },
      { front: "X alone does not ______ Y", back: "Pairs naturally with sufficiency verbs: guarantee, ensure." }
    ]
  }
];
