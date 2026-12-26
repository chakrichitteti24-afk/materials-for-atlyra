window.VERBAL_TOPICS_4_6 = [
  {
    id: 4,
    slug: "synonyms-antonyms-vocabulary",
    title: "Synonyms, Antonyms & Contextual Vocabulary",
    shortTitle: "Synonyms & Vocabulary",
    weight: "11% (6 Qs)",
    readTime: "9 min read",
    summary: "Decode unfamiliar words with Greek/Latin roots and prefixes, apply the 5 context-clue frameworks, and match exact semantic axes and polarity.",
    objectives: [
      "Decode unfamiliar vocabulary using high-yield prefixes, roots, and suffixes.",
      "Apply contrast/pivot, restatement, cause-effect, example, and tone/polarity clues.",
      "Avoid synonym-in-antonym disguises, false friends, off-axis antonyms, and secondary-meaning traps."
    ],
    sections: [
      {
        id: "morpheme-table",
        heading: "A. High-Yield Prefix, Root & Suffix Decoding Table",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Morpheme</th><th>Meaning</th><th>Example Words</th></tr></thead>
              <tbody>
                <tr><td><code>a- / an-</code></td><td>Without / not</td><td><code>apathetic</code>, <code>agnostic</code>, <code>anarchy</code>, <code>amorphous</code></td></tr>
                <tr><td><code>in- / im- / il- / ir-</code></td><td>Not / opposite</td><td><code>incredulous</code>, <code>immutable</code>, <code>illegible</code>, <code>irrevocable</code></td></tr>
                <tr><td><code>bene- / eu-</code></td><td>Good / well</td><td><code>benevolent</code>, <code>benign</code>, <code>eulogy</code>, <code>euphemism</code></td></tr>
                <tr><td><code>mal- / dys-</code></td><td>Bad / evil / faulty</td><td><code>malevolent</code>, <code>malicious</code>, <code>dysfunctional</code>, <code>malinger</code></td></tr>
                <tr><td><code>mis- / miso-</code></td><td>Hatred / wrong</td><td><code>misanthrope</code>, <code>misogynist</code>, <code>misnomer</code></td></tr>
                <tr><td><code>phil- / philo-</code></td><td>Love / fondness</td><td><code>philanthropist</code>, <code>bibliophile</code>, <code>philistine</code> (<em>ironic exception: hostile to arts</em>)</td></tr>
                <tr><td><code>luc- / lum-</code></td><td>Light / clear</td><td><code>lucid</code>, <code>elucidate</code>, <code>translucent</code>, <code>luminary</code></td></tr>
                <tr><td><code>cred-</code></td><td>Believe / trust</td><td><code>credible</code>, <code>credulous</code>, <code>incredulous</code>, <code>discredit</code></td></tr>
                <tr><td><code>loqu- / loc-</code></td><td>Speak</td><td><code>eloquent</code>, <code>loquacious</code>, <code>soliloquy</code>, <code>circumlocution</code></td></tr>
                <tr><td><code>ver-</code></td><td>True</td><td><code>verify</code>, <code>veracity</code>, <code>verisimilitude</code>, <code>aver</code></td></tr>
                <tr><td><code>chron-</code></td><td>Time</td><td><code>chronic</code>, <code>anachronism</code>, <code>chronological</code>, <code>synchronous</code></td></tr>
                <tr><td><code>pan- / omni-</code></td><td>All / every</td><td><code>panacea</code>, <code>pandemic</code>, <code>omnipotent</code>, <code>omniscient</code></td></tr>
                <tr><td><code>plac-</code></td><td>Calm / please</td><td><code>placate</code>, <code>implacable</code>, <code>complacent</code>, <code>placid</code></td></tr>
                <tr><td><code>pugn- / bell-</code></td><td>Fight / war</td><td><code>pugnacious</code>, <code>repugnant</code>, <code>belligerent</code>, <code>antebellum</code></td></tr>
                <tr><td><code>ten- / tain-</code></td><td>Hold / maintain</td><td><code>tenacious</code>, <code>tenable</code>, <code>untenable</code>, <code>abstain</code></td></tr>
                <tr><td><code>vac- / van-</code></td><td>Empty</td><td><code>vacuous</code>, <code>evacuate</code>, <code>vacate</code></td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "context-clues",
        heading: "B. The 5 Context-Clue Frameworks",
        html: `
          <ol class="rule-list">
            <li><strong>Contrast / Pivot Clue:</strong> Triggered by <code>although</code>, <code>though</code>, <code>despite</code>, <code>however</code>, <code>yet</code>, <code>whereas</code>, <code>while</code>, <code>instead of</code>, <code>rather than</code>. The blank carries the <strong>opposite</strong> tone or meaning of the anchored clause.</li>
            <li><strong>Definition / Restatement Clue:</strong> Triggered by commas, dashes (<code>—</code>), colons (<code>:</code>), <code>that is</code>, <code>i.e.</code>, <code>in other words</code>. The sentence directly defines the target word.</li>
            <li><strong>Cause-and-Effect Clue:</strong> Triggered by <code>because</code>, <code>since</code>, <code>therefore</code>, <code>consequently</code>, <code>thus</code>, <code>so...that</code>. Both halves align logically along the same directional polarity.</li>
            <li><strong>Example / Illustration Clue:</strong> Triggered by <code>such as</code>, <code>for instance</code>, <code>including</code>, <code>like</code>. Infer the broader category from the listed examples.</li>
            <li><strong>Tone / Polarity Check (<code>+</code>, <code>−</code>, <code>0</code>):</strong> Classify the blank and every option as <strong>Positive (+)</strong>, <strong>Negative (−)</strong>, or <strong>Neutral (0)</strong> before inspecting subtle nuance.</li>
          </ol>
        `
      },
      {
        id: "precision-matching",
        heading: "C. Precision Matching Rules",
        html: `
          <ul class="rule-list">
            <li><strong>Part-of-Speech Lock:</strong> A noun question demands a noun option; an adjective demands an adjective; a verb demands a verb.</li>
            <li><strong>Same-Axis Matching (Antonyms):</strong> An antonym must negate the <strong>exact semantic axis</strong> of the word (e.g., for <code>ephemeral</code> [duration], pick <code>perpetual</code> [duration], <strong>not</strong> <code>fragile</code> [strength] or <code>indifferent</code> [emotion]).</li>
            <li><strong>Connotation &amp; Intensity:</strong> Words with similar denotations differ in strength and tone (e.g., <code>frugal +</code> vs. <code>stingy −</code>; <code>confident +</code> vs. <code>arrogant −</code>; <code>perfunctory −</code> vs. <code>concise +</code>).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Synonym-in-Antonym Disguise:</strong> Choosing the exact synonym on an antonym question because your brain latches onto the familiar association (e.g., picking <code>transient</code> as the antonym of <code>ephemeral</code>).",
      "<strong>Look-Alike / False-Friend Words:</strong> Confusing <code>credulous</code> (gullible) with <code>credible</code> (believable), <code>complacent</code> (smugly self-satisfied) with <code>complaisant</code> (eager to please), <code>ingenuous</code> (naive/innocent) with <code>ingenious</code> (clever), or <code>mitigate</code> (lessen) with <code>militate</code> (work against).",
      "<strong>Weak/Off-Axis Antonyms:</strong> Picking <code>indifferent</code> as the opposite of <code>benevolent</code> (indifference is absence of feeling, whereas <code>malevolent</code> is the active opposite).",
      "<strong>Ignoring Contrast Pivots:</strong> Reading the general topic of a sentence while missing <code>Although</code>, <code>Rather than</code>, or <code>Despite</code>, causing you to pick the exact opposite polarity.",
      "<strong>Secondary-Meaning Traps:</strong> Campus questions often test a word's formal secondary meaning (<code>pedestrian</code> = dull/unimaginative; <code>arresting</code> = striking; <code>table</code> = postpone [BrE] / present [AmE]; <code>qualified</code> = limited/conditional)."
    ],
    shortcuts: [
      "<strong>Charge Elimination (<code>+ / −</code>):</strong> For any synonym, keep only options with the <strong>same charge</strong> as the target word; for any antonym, eliminate every option sharing the target's charge. This typically removes 2–3 options immediately.",
      "<strong>Root-First Guess:</strong> Break unfamiliar words into prefix + root (e.g., <code>bene + vol</code> → good will; <code>mal + vol</code> → bad will) before reading options to prevent distractor anchoring.",
      "<strong>Blank-First Prediction:</strong> In Contextual Vocabulary, cover the options, fill the blank with your own simple word (e.g., \"doubtful\" or \"careless\"), and match the option closest to your prediction.",
      "<strong>Axis Check on Surviving Antonyms:</strong> If two negative options survive against a positive word, ask <em>\"Which one flips the <strong>exact core dimension</strong>?\"</em> (e.g., time vs. time, honesty vs. dishonesty)."
    ],
    questions: [
      {
        id: "t4-q1",
        difficulty: "Easy",
        prompt: "Choose the word closest in meaning (synonym) to the word CANDID:",
        options: { A: "Frank", B: "Evasive", C: "Hostile", D: "Hesitant" },
        correct: "A",
        solution: "Apply core denotation and polarity matching. Candid (adjective) means truthful, open, and straightforward in expression (positive/neutral-direct polarity). Frank shares the exact meaning of being honest, direct, and unreserved.",
        distractors: [
          "Why B fails: Evasive means deliberately avoiding direct answers — the exact antonym of candid.",
          "Why C fails: Hostile means unfriendly or aggressive; being honest does not imply aggression.",
          "Why D fails: Hesitant means tentative or reluctant to act/speak — unrelated to truthfulness or openness."
        ],
        tip: 'Predict "honest/open" before reading options; match immediately to Frank and eliminate the negative word Hostile and antonym Evasive.'
      },
      {
        id: "t4-q2",
        difficulty: "Easy",
        prompt: "Choose the word opposite in meaning (antonym) to the word BENEVOLENT:",
        options: { A: "Generous", B: "Indifferent", C: "Malevolent", D: "Prudent" },
        correct: "C",
        solution: "Apply prefix/root analysis and exact-axis antonymy. Benevolent combines bene- (good/well) + vol (wish/will) → wishing good to others; kind and charitable (+). Its true opposite flips bene- (good) to mal- (bad/evil): Malevolent (mal- + vol → wishing harm or evil to others, −).",
        distractors: [
          "Why A fails: Generous is close in meaning (a positive synonym-adjacent word), not an antonym.",
          "Why B fails: Indifferent means uncaring or lacking interest (neutral 0, absence of emotion) — a weak-antonym trap rather than the active opposite of goodwill.",
          "Why D fails: Prudent means careful and wise in judgment (positive charge, unrelated semantic axis)."
        ],
        tip: "Spot the prefix mirror: bene- (good) ↔ mal- (evil) → Benevolent ↔ Malevolent."
      },
      {
        id: "t4-q3",
        difficulty: "Medium",
        prompt: "Choose the word closest in meaning (synonym) to the word MITIGATE:",
        options: { A: "Aggravate", B: "Fabricate", C: "Escalate", D: "Alleviate" },
        correct: "D",
        solution: "Apply denotation and polarity matching. Mitigate (verb) means to make less severe, intense, painful, or serious (often paired with risk, damage, or impact). Alleviate means to lessen severity, relieve, or make more bearable — an exact match in both meaning and action direction (downward/softening).",
        distractors: [
          "Why A fails: Aggravate means to make worse or more severe — an antonym.",
          "Why B fails: Fabricate means to invent falsely or manufacture — unrelated semantic field.",
          "Why C fails: Escalate means to increase rapidly in intensity or seriousness — also an antonym."
        ],
        tip: "Track the direction arrow: Mitigate = ↓ (reduce severity). Aggravate (↑) and Escalate (↑) point upward — kill both instantly. Between Fabricate and Alleviate, only Alleviate = ↓."
      },
      {
        id: "t4-q4",
        difficulty: "Medium",
        prompt: 'Choose the word that best fits the context: "Although the founder\'s initial pitch sounded ______ to skeptical investors, her live product demo quickly proved the architecture was rock-solid."',
        options: { A: "plausible", B: "dubious", C: "meticulous", D: "lucid" },
        correct: "B",
        solution: "Apply the contrast-pivot clue rule. The subordinating conjunction Although establishes an explicit contrast between the first clause (initial reaction of skeptical investors) and the second clause (proved the architecture was rock-solid, strongly +). Therefore, the blank requires a negative (−) adjective meaning doubtful, questionable, or hard to believe. Dubious fits both the contrast and the investor skepticism precisely.",
        distractors: [
          "Why A fails: plausible means seemingly believable or reasonable (+), which contradicts skeptical investors and breaks the Although contrast.",
          "Why C fails: meticulous means extremely careful and detail-oriented (+), failing the contrast.",
          "Why D fails: lucid means clear and easy to understand (+), also failing the contrast."
        ],
        tip: "Label polarity around Although: right side = rock-solid (+) → left blank MUST be −. Among the 4 options, only dubious is negative (−)."
      },
      {
        id: "t4-q5",
        difficulty: "Campus Placement",
        prompt: "Choose the word opposite in meaning (antonym) to the word EPHEMERAL:",
        options: { A: "Transient", B: "Fragile", C: "Perpetual", D: "Ambiguous" },
        correct: "C",
        solution: "Apply Greek root analysis and semantic-axis antonymy. Ephemeral derives from Greek ephemeros (lasting only a day) and means short-lived, fleeting, or temporary (semantic axis: duration). Its true opposite must express endless or lasting duration: Perpetual (never-ending, lasting indefinitely).",
        distractors: [
          "Why A fails: Transient means lasting only for a short time — the exact synonym trap.",
          "Why B fails: Fragile describes physical breakability, not time/duration (off-axis distractor).",
          "Why D fails: Ambiguous means unclear or open to multiple interpretations — completely unrelated axis."
        ],
        tip: "Lock onto the axis TIME/DURATION: ephemeral = very short time. Eliminate synonym Transient, and drop off-axis words Fragile (strength) and Ambiguous (clarity) → Perpetual."
      },
      {
        id: "t4-q6",
        difficulty: "Campus Placement",
        prompt: 'Choose the word that best fits the context: "Rather than delivering a ______ critique filled with vague complaints, the reviewer provided actionable benchmarks for every module."',
        options: { A: "perfunctory", B: "trenchant", C: "exhaustive", D: "salutary" },
        correct: "A",
        solution: "Apply the contrast-pivot (Rather than) and restatement cue (filled with vague complaints). The second clause describes a thorough, high-effort review (actionable benchmarks for every module). The blank must describe the opposite: a superficial, routine, minimal-effort critique matching vague complaints. Perfunctory means carried out with minimum effort, care, or genuine reflection — an exact contextual and tonal match.",
        distractors: [
          "Why B fails: trenchant means vigorous, incisive, and sharply effective — the exact opposite of vague complaints.",
          "Why C fails: exhaustive means thoroughly comprehensive — matches for every module, not vague complaints.",
          "Why D fails: salutary means beneficial or producing good effects — positive tone that breaks the Rather than contrast with actionable benchmarks."
        ],
        tip: 'Match the blank directly to the adjacent modifier phrase filled with vague complaints → requires a word meaning "half-hearted / superficial" (perfunctory). Eliminate the three positive/thorough words (trenchant, exhaustive, salutary).'
      }
    ],
    flashcards: [
      { front: "bene- / eu- vs. mal- / dys-", back: "bene- / eu- = good / well (benevolent, eulogy)\nmal- / dys- = bad / faulty (malevolent, dysfunctional)" },
      { front: "credulous vs. credible", back: "credulous = gullible (too ready to believe)\ncredible = believable / trustworthy" },
      { front: "mitigate vs. militate", back: "mitigate = lessen severity (↓)\nmilitate = work against / be a strong factor against" },
      { front: "ephemeral ↔ perpetual", back: "Axis: TIME / DURATION.\nephemeral = short-lived; perpetual = lasting indefinitely." }
    ]
  },
  {
    id: 5,
    slug: "idioms-phrases-one-word",
    title: "Idioms, Phrases & One-Word Substitutions",
    shortTitle: "Idioms & One-Word",
    weight: "11% (6 Qs)",
    readTime: "8 min read",
    summary: "Decode figurative idioms, particle-sensitive phrasal verbs, and high-frequency one-word substitutions grouped by Greek/Latin suffix and category.",
    objectives: [
      "Reject literal readings of idioms and track their core figurative metaphor.",
      "Distinguish high-frequency phrasal verbs by particle (call off vs. put off, turn down vs. turn up).",
      "Recall categorized one-word substitutions using etymological roots (-cide, -cracy, a-gnosis, pan-akos)."
    ],
    sections: [
      {
        id: "idiom-principles",
        heading: "A. Idiom & Phrasal Verb Decoding Principles",
        html: `
          <ol class="rule-list">
            <li><strong>Reject Literal Readings:</strong> Distractors in campus tests frequently paraphrase individual nouns/verbs inside the idiom (e.g., <code>burn</code>, <code>oil</code>, <code>devil</code>, <code>bullet</code>). Treat every idiom as a <strong>single figurative unit</strong>.</li>
            <li><strong>Track the Core Image / Metaphor:</strong> Connect the figurative phrase to its origin (e.g., <em>midnight oil</em> → oil lamp used to study/work late; <em>devil's advocate</em> → historical role testing a claim by arguing against it).</li>
            <li><strong>Phrasal Verb Particle Sensitivity:</strong> Changing the preposition completely alters the verb's meaning:
              <ul>
                <li><code>call off</code> = cancel | <code>put off</code> = postpone | <code>break off</code> = end abruptly | <code>cut off</code> = disconnect/sever.</li>
                <li><code>look up</code> = search for info | <code>look into</code> = investigate | <code>look up to</code> = admire | <code>look down on</code> = despise.</li>
                <li><code>give up</code> = quit | <code>give in</code> = yield/surrender | <code>give away</code> = donate/reveal accidentally.</li>
                <li><code>turn down</code> = reject / lower volume | <code>turn up</code> = arrive / appear | <code>put up with</code> = tolerate.</li>
              </ul>
            </li>
          </ol>
        `
      },
      {
        id: "idioms-table",
        heading: "B. High-Frequency Campus-Drive Idioms Table",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Idiom</th><th>Exact Meaning</th></tr></thead>
              <tbody>
                <tr><td><strong>Burn the midnight oil</strong></td><td>Work or study late into the night</td></tr>
                <tr><td><strong>Play devil's advocate</strong></td><td>Argue the opposing view to test an idea's strength</td></tr>
                <tr><td><strong>Bite the bullet</strong></td><td>Endure a painful/difficult task with courage</td></tr>
                <tr><td><strong>Cut corners</strong></td><td>Do something cheaply or carelessly, sacrificing quality</td></tr>
                <tr><td><strong>Blessing in disguise</strong></td><td>Apparent misfortune that later yields a good outcome</td></tr>
                <tr><td><strong>Beat around the bush</strong></td><td>Avoid addressing the main point directly</td></tr>
                <tr><td><strong>Hit the nail on the head</strong></td><td>Identify the exact cause or truth precisely</td></tr>
                <tr><td><strong>On thin ice</strong></td><td>In a risky or precarious position</td></tr>
                <tr><td><strong>Throw in the towel</strong></td><td>Admit defeat and give up</td></tr>
                <tr><td><strong>Read between the lines</strong></td><td>Infer hidden or unstated meaning</td></tr>
                <tr><td><strong>Cost an arm and a leg</strong></td><td>Be extraordinarily expensive</td></tr>
                <tr><td><strong>Once in a blue moon</strong></td><td>Happen very rarely</td></tr>
                <tr><td><strong>Ball is in your court</strong></td><td>It is your turn to decide or act</td></tr>
                <tr><td><strong>Spill the beans</strong></td><td>Reveal a secret prematurely</td></tr>
                <tr><td><strong>Break the ice</strong></td><td>Ease tension in a new social/professional setting</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "one-word-table",
        heading: "C. One-Word Substitutions by Suffix / Category",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Category</th><th>Suffix / Root</th><th>Key Terms</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Belief &amp; Attitude</strong></td>
                  <td><code>a-, mis-, phil-</code></td>
                  <td><strong>Agnostic</strong> (God unknowable), <strong>Atheist</strong> (no God exists), <strong>Altruist</strong> (selfless), <strong>Stoic</strong> (indifferent to pleasure/pain), <strong>Cynic</strong> (distrusts motives), <strong>Ascetic</strong> (self-denying), <strong>Iconoclast</strong> (attacks cherished beliefs), <strong>Misanthrope</strong> (hates humankind)</td>
                </tr>
                <tr>
                  <td><strong>Killing</strong></td>
                  <td><code>-cide</code></td>
                  <td><strong>Homicide</strong> (human), <strong>Regicide</strong> (king), <strong>Fratricide</strong> (brother), <strong>Infanticide</strong> (infant), <strong>Genocide</strong> (ethnic group)</td>
                </tr>
                <tr>
                  <td><strong>Governance</strong></td>
                  <td><code>-cracy / -archy</code></td>
                  <td><strong>Autocracy</strong> (one ruler), <strong>Oligarchy</strong> (few elites), <strong>Plutocracy</strong> (wealthy), <strong>Theocracy</strong> (religious leaders), <strong>Anarchy</strong> (no government)</td>
                </tr>
                <tr>
                  <td><strong>Speech &amp; Writing</strong></td>
                  <td>—</td>
                  <td><strong>Verbatim</strong> (word for word), <strong>Extempore / Impromptu</strong> (without preparation), <strong>Verbose</strong> (overly wordy), <strong>Laconic</strong> (using very few words), <strong>Soliloquy</strong> (speaking thoughts aloud alone), <strong>Epitaph</strong> (inscription on a tomb), <strong>Euphemism</strong> (mild substitute for harsh expression)</td>
                </tr>
                <tr>
                  <td><strong>Time, Remedies &amp; Knowledge</strong></td>
                  <td><code>pan-, chron-, poly-</code></td>
                  <td><strong>Panacea</strong> (cure-all), <strong>Anachronism</strong> (chronologically out of place), <strong>Polyglot</strong> (speaks many languages), <strong>Ubiquitous</strong> (found everywhere), <strong>Axiom</strong> (self-evident truth), <strong>Ephemeral</strong> (short-lived)</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    traps: [
      "<strong>Literal-Word Bait:</strong> Selecting an option that reuses or paraphrases the literal words in an idiom (e.g., assuming <em>devil's advocate</em> means defending evil, or <em>burn the midnight oil</em> means wasting fuel/resources).",
      "<strong>Call off vs. Put off:</strong> Confusing <em>cancel permanently</em> (<code>call off</code>) with <em>postpone to a later time</em> (<code>put off</code>).",
      "<strong>Look-Alike Belief Terms:</strong> Swapping <code>Agnostic</code> (unknowable) with <code>Atheist</code> (does not exist), or <code>Misanthrope</code> (hates humanity) with <code>Misogynist</code> (hates women).",
      "<strong>Overly Broad Near-Matches:</strong> Choosing <code>Anomaly</code> (any deviation) instead of <code>Anachronism</code> (specifically a historical/time mismatch), or <code>Antidote</code> (against one poison) instead of <code>Panacea</code> (for all problems/diseases).",
      "<strong>Double-Negative Phrasal Confusion:</strong> Confusing <code>turn down</code> (reject) with <code>turn out</code> (prove to be), or <code>bring up</code> (raise/mention) with <code>bring about</code> (cause to happen)."
    ],
    shortcuts: [
      "<strong>Literal-Trap Kill:</strong> In idiom questions, immediately discard any option containing a literal echo of the idiom's surface words (e.g., <code>resources/ignite</code> for <em>burn</em>, <code>unethical/profit</code> for <em>devil</em>).",
      "<strong>Check the Time Anchor on Phrasal Verbs:</strong> <code>until 4:00 p.m. / to next Tuesday</code> → postpone (<code>put off</code>); <code>altogether / due to safety failure</code> → cancel (<code>call off</code>).",
      "<strong>Etymology Split for One-Word Substitutions:</strong> Break the options into Greek/Latin parts: <code>a-gnosis</code> (no knowledge = unknowable), <code>a-theos</code> (no god), <code>pan-akos</code> (all-remedy), <code>ana-chronos</code> (against time), <code>poly-glotta</code> (many tongues).",
      "<strong>Narrowest Exact Fit:</strong> When two one-word options sound close, pick the one that accounts for <strong>every qualifier</strong> in the prompt (e.g., <em>all diseases</em> → <code>Panacea</code>, not <code>Antidote</code>; <em>historical period</em> → <code>Anachronism</code>, not <code>Anomaly</code>)."
    ],
    questions: [
      {
        id: "t5-q1",
        difficulty: "Easy",
        prompt: 'Choose the option that best expresses the meaning of the idiom "burn the midnight oil":',
        options: {
          A: "Waste company resources on unnecessary tasks",
          B: "Work or study late into the night",
          C: "Deliberately ignite a conflict at the last minute",
          D: "Exhaust a budget before the quarter ends"
        },
        correct: "B",
        solution: 'Apply figurative idiom meaning over literal interpretation. Historically, scholars and workers used oil lamps to continue working after dark. Hence, "burn the midnight oil" figuratively means to work or study intensely late into the night (e.g., preparing for an exam or product launch).',
        distractors: [
          "Why A fails: Literal trap connecting burning oil with wasting resources.",
          "Why C fails: Literal trap connecting burn with ignite and adding an unrelated idea of conflict.",
          "Why D fails: Financial-jargon trap conflating exhausting oil with exhausting a budget."
        ],
        tip: "Immediately kill all three literal echoes (Waste, ignite, Exhaust). Only B expresses the genuine figurative meaning."
      },
      {
        id: "t5-q2",
        difficulty: "Easy",
        prompt: 'Choose the one-word substitution for: "A supposed cure or remedy for all diseases or problems."',
        options: { A: "Placebo", B: "Antidote", C: "Panacea", D: "Analgesic" },
        correct: "C",
        solution: "Apply Greek root decoding and exact-scope matching. Panacea comes from Greek pan- (all) + akos (remedy/cure) — literally a cure-all for all diseases, difficulties, or problems.",
        distractors: [
          "Why A fails: Placebo is an inactive substance given for psychological effect, not a cure-all.",
          "Why B fails: Antidote neutralizes a specific poison or toxin, not all diseases or problems.",
          "Why D fails: Analgesic specifically relieves pain, not all diseases or problems."
        ],
        tip: "Spot the universal quantifier all in the prompt → match it directly to the prefix pan- (all) in Panacea."
      },
      {
        id: "t5-q3",
        difficulty: "Medium",
        prompt: 'Choose the phrasal verb that correctly completes the sentence: "Because two key speakers were delayed by fog, the organizers decided to ______ the keynote session until 4:00 p.m."',
        options: { A: "call off", B: "cut off", C: "brush off", D: "put off" },
        correct: "D",
        solution: "Apply phrasal verb particle precision and contextual clue analysis. The phrase until 4:00 p.m. establishes that the keynote session is not being cancelled permanently; it is being rescheduled/postponed to a later time the same day. The phrasal verb meaning to postpone or delay is put off.",
        distractors: [
          "Why A fails: call off means to cancel completely, which directly contradicts until 4:00 p.m..",
          "Why B fails: cut off means to disconnect, sever, or halt supply/communication.",
          "Why C fails: brush off means to dismiss casually or ignore rudely."
        ],
        tip: "until [later time] = postpone → always put off, never call off (cancel)."
      },
      {
        id: "t5-q4",
        difficulty: "Medium",
        prompt: 'Choose the option that best expresses the meaning of the idiom "play devil\'s advocate":',
        options: {
          A: "Argue against a consensus position solely to test its strength",
          B: "Sabotage a colleague's project for personal gain",
          C: "Refuse to make a decision until all risks disappear",
          D: "Defend an unethical practice in exchange for profit"
        },
        correct: "A",
        solution: 'Apply idiomatic origin and figurative meaning. Originating in historical debates where one participant was assigned to raise counterarguments against a claim, "play devil\'s advocate" means to intentionally adopt an opposing or critical stance — not necessarily out of personal belief — to expose flaws and strengthen the overall argument or plan.',
        distractors: [
          "Why B fails: Literal negative trap reading devil as malicious sabotage.",
          "Why C fails: Describes risk-aversion or paralysis by analysis, unrelated to arguing a counter-position.",
          "Why D fails: Literal negative trap associating devil + advocate with defending wrongdoing for money."
        ],
        tip: 'Eliminate options B and D for treating "devil" as morally evil/malicious. Between A and C, only A involves advocating a counterargument.'
      },
      {
        id: "t5-q5",
        difficulty: "Campus Placement",
        prompt: 'Choose the one-word substitution for: "A person who holds that the existence of God is unknown or inherently unknowable."',
        options: { A: "Atheist", B: "Ascetic", C: "Agnostic", D: "Altruist" },
        correct: "C",
        solution: "Apply Greek etymology and belief-vs-knowledge distinction. Agnostic derives from a- (not/without) + gnosis (knowledge) → one who claims that God's existence cannot be known or remains uncertain.",
        distractors: [
          "Why A fails: Atheist (a- + theos, no god) denotes someone who actively believes or holds that God does not exist — a classic campus trap confusing disbelief with unknowability.",
          "Why B fails: Ascetic describes someone practicing strict self-discipline and abstention from worldly pleasures.",
          "Why D fails: Altruist describes someone motivated by selfless concern for others' well-being."
        ],
        tip: "Match key words by root: unknown/unknowable (knowledge = gnosis) → A-gnostic; does not exist (god = theos) → A-theist."
      },
      {
        id: "t5-q6",
        difficulty: "Campus Placement",
        prompt: 'Choose the one-word substitution for: "A person, custom, or object placed in a historical period to which it does not belong."',
        options: { A: "Anomaly", B: "Euphemism", C: "Axiom", D: "Anachronism" },
        correct: "D",
        solution: "Apply Greek root analysis (ana- + chronos) and qualifier precision. Anachronism comes from ana- (against/wrong) + chronos (time) → specifically a chronological or historical misplacement (e.g., showing a smartphone in a 19th-century film).",
        distractors: [
          "Why A fails: Anomaly refers broadly to any deviation from the normal or expected pattern; it does not specifically denote misplacement in a historical period.",
          "Why B fails: Euphemism is a mild or polite phrase substituted for a harsh or blunt one (e.g., passed away instead of died).",
          "Why C fails: Axiom is a self-evident statement accepted as true without proof."
        ],
        tip: "Spot historical period (TIME) → jump straight to the chron (time) root in Ana-chron-ism."
      }
    ],
    flashcards: [
      { front: "call off vs. put off", back: "call off = CANCEL permanently.\nput off = POSTPONE to a later time." },
      { front: "Agnostic vs. Atheist", back: "Agnostic (a-gnosis) = God's existence is unknowable.\nAtheist (a-theos) = God does not exist." },
      { front: "Panacea vs. Antidote", back: "Panacea (pan-akos) = cure-all for ALL diseases/problems.\nAntidote = neutralizes a SPECIFIC poison." },
      { front: "Verbose vs. Laconic", back: "Verbose = overly wordy.\nLaconic = using very few words." }
    ]
  },
  {
    id: 6,
    slug: "active-passive-direct-indirect",
    title: "Active/Passive Voice & Direct/Indirect Speech",
    shortTitle: "Voice & Speech",
    weight: "11% (6 Qs)",
    readTime: "10 min read",
    summary: "Convert between Active/Passive voice without tense drift and master Direct/Indirect reported speech backshifts, SON pronoun rules, and interrogative conversions.",
    objectives: [
      "Apply the exact Active ↔ Passive formula across all convertible tenses, modals, infinitives, imperatives, and Who questions.",
      "Execute Direct ↔ Indirect speech reporting-verb tense gates, backshift tables, SON pronoun shifts, and time/place shifts.",
      "Handle universal truth exceptions and avoid told to / interrogative word-order traps."
    ],
    sections: [
      {
        id: "active-passive",
        heading: "A. Active ↔ Passive Voice Conversion Table",
        html: `
          <div class="formula-box">Core formula: Object of Active → Subject of Passive + <strong>be</strong> (in the exact active tense) + <strong>V3</strong> (past participle) + <strong>by</strong> + Agent (Active Subject)</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tense / Structure</th><th>Active Formula</th><th>Passive Formula</th></tr></thead>
              <tbody>
                <tr><td><strong>Simple Present</strong></td><td><code>S + V1(s/es) + O</code></td><td><code>O + is/am/are + V3 + by S</code></td></tr>
                <tr><td><strong>Present Continuous</strong></td><td><code>S + is/am/are + V-ing + O</code></td><td><code>O + is/am/are + being + V3 + by S</code></td></tr>
                <tr><td><strong>Present Perfect</strong></td><td><code>S + has/have + V3 + O</code></td><td><code>O + has/have + been + V3 + by S</code></td></tr>
                <tr><td><strong>Simple Past</strong></td><td><code>S + V2 + O</code></td><td><code>O + was/were + V3 + by S</code></td></tr>
                <tr><td><strong>Past Continuous</strong></td><td><code>S + was/were + V-ing + O</code></td><td><code>O + was/were + being + V3 + by S</code></td></tr>
                <tr><td><strong>Past Perfect</strong></td><td><code>S + had + V3 + O</code></td><td><code>O + had + been + V3 + by S</code></td></tr>
                <tr><td><strong>Simple Future</strong></td><td><code>S + will/shall + V1 + O</code></td><td><code>O + will/shall + be + V3 + by S</code></td></tr>
                <tr><td><strong>Future Perfect</strong></td><td><code>S + will/shall + have + V3 + O</code></td><td><code>O + will/shall + have + been + V3 + by S</code></td></tr>
                <tr><td><strong>Simple Modal</strong></td><td><code>S + modal + V1 + O</code></td><td><code>O + modal + be + V3 + by S</code></td></tr>
                <tr><td><strong>Modal Perfect</strong></td><td><code>S + modal + have + V3 + O</code></td><td><code>O + modal + have + been + V3 + by S</code></td></tr>
                <tr><td><strong>Infinitive</strong></td><td><code>to + V1</code></td><td><code>to + be + V3</code></td></tr>
                <tr><td><strong>Imperative (Command)</strong></td><td><code>V1 + O</code></td><td><code>Let + O + be + V3</code> (or <code>You are ordered/requested to + V1</code>)</td></tr>
                <tr><td><strong>Who Question</strong></td><td><code>Who + V + O?</code></td><td><code>By whom + aux + O + (be/been) + V3?</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">No Standard Passive Form</div>
            <p style="margin:0;">Present Perfect Continuous, Past Perfect Continuous, Future Continuous, Future Perfect Continuous, and <strong>intransitive verbs</strong> (verbs with no direct object: <code>arrive</code>, <code>sleep</code>, <code>die</code>, <code>happen</code>, <code>occur</code>, <code>laugh</code>).</p>
          </div>
        `
      },
      {
        id: "direct-indirect",
        heading: "B. Direct ↔ Indirect (Reported) Speech Conversion Rules",
        html: `
          <ol class="rule-list">
            <li><strong>Reporting Verb Tense Gate:</strong>
              <ul>
                <li><strong>Present / Future</strong> reporting verb (<code>says</code>, <code>will say</code>, <code>has said</code>) → <strong>DO NOT</strong> backshift the reported clause's tense.</li>
                <li><strong>Past</strong> reporting verb (<code>said</code>, <code>told</code>, <code>asked</code>) → <strong>DO</strong> backshift tense, time, and place words <strong>except</strong> for universal truths, scientific laws, and timeless habits.</li>
              </ul>
            </li>
            <li><strong>Tense Backshift Table (When Reporting Verb Is Past):</strong></li>
          </ol>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Direct Speech</th><th>Indirect Speech</th></tr></thead>
              <tbody>
                <tr><td>Simple Present (<code>V1</code>)</td><td>Simple Past (<code>V2</code>)</td></tr>
                <tr><td>Present Continuous (<code>is/am/are + V-ing</code>)</td><td>Past Continuous (<code>was/were + V-ing</code>)</td></tr>
                <tr><td>Present Perfect (<code>has/have + V3</code>)</td><td>Past Perfect (<code>had + V3</code>)</td></tr>
                <tr><td>Present Perfect Continuous (<code>has/have been + V-ing</code>)</td><td>Past Perfect Continuous (<code>had been + V-ing</code>)</td></tr>
                <tr><td>Simple Past (<code>V2</code>)</td><td>Past Perfect (<code>had + V3</code>)</td></tr>
                <tr><td>Past Continuous (<code>was/were + V-ing</code>)</td><td>Past Perfect Continuous (<code>had been + V-ing</code>)</td></tr>
                <tr><td>Past Perfect / Past Perfect Continuous</td><td>No change</td></tr>
                <tr><td><code>will / shall / can / may</code></td><td><code>would / should (or would) / could / might</code></td></tr>
                <tr><td><code>must</code> (temporary obligation)</td><td><code>had to</code> (unchanged for logical deduction/permanent rule)</td></tr>
              </tbody>
            </table>
          </div>
          <ol class="rule-list" start="3">
            <li><strong>Pronoun Shift (SON Rule):</strong>
              <ul>
                <li><strong>1st person</strong> (<code>I, me, my, we</code>) → changes to match the <strong>Subject</strong> of the reporting verb.</li>
                <li><strong>2nd person</strong> (<code>you, your</code>) → changes to match the <strong>Object</strong> of the reporting verb.</li>
                <li><strong>3rd person</strong> (<code>he, she, it, they</code>) → No change.</li>
              </ul>
            </li>
            <li><strong>Time &amp; Place Expression Shifts:</strong>
              <div class="formula-box">
now → then | today → that day | tonight → that night
yesterday → the previous day / the day before | tomorrow → the next day / the following day
last week/month → the previous week/month | next week/month → the following week/month
here → there | this → that | these → those | ago → before
              </div>
            </li>
            <li><strong>Sentence-Type Connectors &amp; Word Order:</strong>
              <ul>
                <li><strong>Statements:</strong> <code>said to</code> → <code>told</code> (<strong>never</strong> <code>told to</code>); connector = <code>that</code>.</li>
                <li><strong>Yes/No Questions:</strong> <code>asked / enquired</code>; connector = <code>if</code> or <code>whether</code>; convert to <strong>statement word order (<code>S + V</code>)</strong>; remove <code>?</code>.</li>
                <li><strong>Wh-Questions:</strong> <code>asked</code>; keep the <code>wh-</code> word (<strong>NO <code>that</code></strong>); drop <code>do/does/did</code>; use <strong>statement word order (<code>S + V</code>)</strong>; remove <code>?</code>.</li>
                <li><strong>Commands / Requests / Advice:</strong> <code>ordered / requested / advised / warned + object + to + V1</code> (negative: <code>not to + V1</code>).</li>
              </ul>
            </li>
          </ol>
        `
      }
    ],
    traps: [
      "<strong>Changing Tense During Voice Conversion:</strong> Voice conversion <strong>never</strong> changes tense (only adds the right <code>be</code> form: <code>is executing</code> → <code>is being executed</code>, <strong>not</strong> <code>was being executed</code> or <code>is executed</code>).",
      "<strong>Omitting <code>being</code> or <code>been</code>:</strong> Dropping <code>being</code> in Continuous passive or <code>been</code> in Perfect / Modal Perfect passive (<code>should have flagged</code> instead of <code>should have been flagged</code>).",
      "<strong>Keeping Question Word Order in Indirect Speech:</strong> Writing <em>\"asked why <strong>did he</strong> leave\"</em> or <em>\"asked why <strong>had he</strong> left\"</em> instead of declarative <em>\"asked why <strong>he had</strong> left\"</em>.",
      "<strong>Adding <code>to</code> After <code>told</code>:</strong> Writing <code>told to the class</code> (incorrect; <code>said to</code> → <code>told</code>, with <strong>no <code>to</code></strong>).",
      "<strong>Over-Backshifting Universal Truths:</strong> Changing <code>Water boils at 100°C</code> to <code>boiled</code> just because the reporting verb is <code>said</code>.",
      "<strong>Changing Modals' Meaning:</strong> Substituting <code>must</code> for <code>should</code> (or <code>could</code> for <code>would</code>) when converting modal passive sentences."
    ],
    shortcuts: [
      "<strong>Continuous = <code>being</code>; Perfect = <code>been</code>:</strong> In Active → Passive, spot <code>-ing</code> → require <code>being</code> (kills any option lacking it); spot <code>has/have/had</code> → require <code>been</code> (kills any option lacking it).",
      "<strong>Zero-Tense-Drift Check (Voice):</strong> Verify the active tense and the passive tense match 1-to-1; kill any option that shifts Present ↔ Past or Simple ↔ Perfect.",
      "<strong>3-Word Speech Filter (Indirect Questions):</strong> In reported questions, instantly kill options containing (1) <code>that</code> before a <code>wh-</code> word, (2) <code>aux + subject</code> inversion (<code>did he</code>, <code>had he</code>), or (3) <code>told to</code>.",
      "<strong>Split-Check Dual Clauses:</strong> In sentences mixing a universal truth with a personal promise/event, verify the fact stays in <strong>Simple Present</strong> while the event backshifts + shifts time/demonstrative words (<code>will → would</code>, <code>this → that</code>, <code>tomorrow → the next day</code>)."
    ],
    questions: [
      {
        id: "t6-q1",
        difficulty: "Easy",
        prompt: 'Choose the option that correctly converts the sentence into Passive Voice: "The QA team is executing the regression suite."',
        options: {
          A: "The regression suite is executed by the QA team.",
          B: "The regression suite is being executed by the QA team.",
          C: "The regression suite was being executed by the QA team.",
          D: "The regression suite has been executed by the QA team."
        },
        correct: "B",
        solution: "Apply the Present Continuous passive formula (is/am/are + being + V3).\n1. Object (the regression suite, singular) becomes the passive subject.\n2. Active verb is executing (Present Continuous) converts to is being executed — preserving the exact tense (Present) and aspect (Continuous).\n3. Active subject becomes the agent phrase by the QA team.",
        distractors: [
          "Why A fails: Drops being, converting Present Continuous into Simple Present passive (is executed).",
          "Why C fails: Shifts the tense from Present (is) to Past (was), violating the zero-tense-drift rule.",
          "Why D fails: Shifts the aspect from Continuous to Present Perfect (has been executed)."
        ],
        tip: "Active has is + -ing → Passive must have is + being + V3. Only B contains both is and being."
      },
      {
        id: "t6-q2",
        difficulty: "Easy",
        prompt: 'Choose the option that correctly converts the sentence into Indirect Speech: Priya said to me, "I have completed the migration today."',
        options: {
          A: "Priya told me that she has completed the migration today.",
          B: "Priya told me that she completed the migration that day.",
          C: "Priya told me that she had completed the migration that day.",
          D: "Priya said me that she had completed the migration the previous day."
        },
        correct: "C",
        solution: "Apply the Indirect Speech statement conversion rules (reporting verb said to is Past):\n1. said to me → told me; insert connector that.\n2. Pronoun I (1st person → subject Priya) → she.\n3. Tense backshift: Present Perfect (have completed) → Past Perfect (had completed).\n4. Time expression shift: today → that day. Option C executes all four conversions accurately.",
        distractors: [
          "Why A fails: Fails both tense backshift (has completed) and time expression shift (today).",
          "Why B fails: Incorrectly converts Present Perfect to Simple Past (completed) instead of Past Perfect (had completed).",
          "Why D fails: Omits to in said me (ungrammatical; must be said to me or told me) and changes today to the previous day (which corresponds to yesterday, not today)."
        ],
        tip: "Check the last two words first: today → that day (kills A and D). Then backshift have completed → had completed (kills B). Only C remains."
      },
      {
        id: "t6-q3",
        difficulty: "Medium",
        prompt: 'Choose the option that correctly converts the sentence into Passive Voice: "Who designed this encryption protocol?"',
        options: {
          A: "By whom was this encryption protocol designed?",
          B: "By whom this encryption protocol was designed?",
          C: "Who was this encryption protocol designed?",
          D: "By whom had this encryption protocol been designed?"
        },
        correct: "A",
        solution: "Apply the Who interrogative passive rule and Simple Past passive formula.\n1. Active subject Who converts to the prepositional agent phrase By whom.\n2. Simple Past active verb designed converts to was ... designed (singular auxiliary was agrees with this encryption protocol).\n3. Because the sentence remains an interrogative, the auxiliary was must precede the subject (was this encryption protocol designed?). Option A is grammatically exact.",
        distractors: [
          "Why B fails: Uses declarative statement word order (this encryption protocol was designed) instead of interrogative inversion.",
          "Why C fails: Leaves Who without its required preposition by (correct alternative would be Who was this encryption protocol designed by?).",
          "Why D fails: Shifts Simple Past (designed) to Past Perfect (had ... been designed), violating tense preservation."
        ],
        tip: "For Who + V2 + O?, lock in By whom + was/were + O + V3? — check By whom (kills C), was before subject (kills B), and Simple Past (kills D)."
      },
      {
        id: "t6-q4",
        difficulty: "Medium",
        prompt: 'Choose the option that correctly converts the sentence into Indirect Speech: The interviewer asked Rohan, "Why did you leave your previous role last month?"',
        options: {
          A: "The interviewer asked Rohan why did he leave his previous role the previous month.",
          B: "The interviewer asked Rohan why had he left his previous role last month.",
          C: "The interviewer asked Rohan why he left his previous role the previous month.",
          D: "The interviewer asked Rohan why he had left his previous role the previous month."
        },
        correct: "D",
        solution: "Apply all Wh-question Indirect Speech rules (reporting verb asked is Past):\n1. Keep the Wh-word why (do not add that).\n2. Drop auxiliary did and convert to declarative word order (S + V).\n3. Pronouns (you/your → object Rohan) → he/his.\n4. Backshift Simple Past (did ... leave) → Past Perfect (had left).\n5. Shift time expression last month → the previous month. Option D executes every conversion flawlessly.",
        distractors: [
          "Why A fails: Retains interrogative word order (did he leave) and fails to backshift.",
          "Why B fails: Retains interrogative word order (had he left) and fails to shift last month.",
          "Why C fails: Fixes word order and time expression, but fails to backshift Simple Past (left) to Past Perfect (had left)."
        ],
        tip: "Kill any option with an auxiliary before he (did he → A, had he → B). Between C and D, backshift Simple Past → had left (D)."
      },
      {
        id: "t6-q5",
        difficulty: "Campus Placement",
        prompt: 'Choose the option that correctly converts the sentence into Passive Voice: "The auditors should have flagged these discrepancies before the deadline."',
        options: {
          A: "These discrepancies should be flagged by the auditors before the deadline.",
          B: "These discrepancies must have been flagged by the auditors before the deadline.",
          C: "These discrepancies should have been flagged by the auditors before the deadline.",
          D: "These discrepancies should have flagged by the auditors before the deadline."
        },
        correct: "C",
        solution: "Apply the Modal Perfect passive formula: modal + have + V3 → modal + have + been + V3.\n1. Direct object These discrepancies becomes the passive subject.\n2. Preserve the exact modal should (do not alter obligation/criticism to certainty).\n3. Convert should have flagged to should have been flagged by inserting passive marker been.\n4. Retain by the auditors and the adjunct before the deadline.",
        distractors: [
          "Why A fails: Drops have been, changing Modal Perfect (past critique) into simple modal (present/future advice).",
          "Why B fails: Replaces should with must, changing the meaning from unfulfilled expectation to logical certainty/deduction.",
          "Why D fails: Omits passive marker been, producing an ungrammatical active participle (discrepancies should have flagged)."
        ],
        tip: "modal + have + V3 → preserve the exact modal (kills B) and require have + been + V3 (kills A and D). Only C survives."
      },
      {
        id: "t6-q6",
        difficulty: "Campus Placement",
        prompt: 'Choose the option that correctly converts the sentence into Indirect Speech: Dr. Meera said to the class, "Water boils at 100°C at sea level, and I will demonstrate this experiment tomorrow."',
        options: {
          A: "Dr. Meera told the class that water boiled at 100°C at sea level, and she would demonstrate that experiment the next day.",
          B: "Dr. Meera told the class that water boils at 100°C at sea level, and she would demonstrate that experiment the next day.",
          C: "Dr. Meera told the class that water boils at 100°C at sea level, and she will demonstrate this experiment the next day.",
          D: "Dr. Meera told to the class that water boils at 100°C at sea level, and she would demonstrate that experiment the next day."
        },
        correct: "B",
        solution: "Apply the Universal Truth exception alongside standard Indirect Speech backshift rules:\n1. Reporting verb: said to the class → told the class (never told to).\n2. Clause 1 (Water boils at 100°C at sea level) is a universal scientific fact → do NOT backshift; retain Simple Present boils.\n3. Clause 2 (I will demonstrate this experiment tomorrow) is a context-bound future statement → apply full shifts: I → she, will → would, this → that, tomorrow → the next day. Option B satisfies every single rule without exception.",
        distractors: [
          "Why A fails: Incorrectly backshifts the universal scientific law (boiled instead of boils).",
          "Why C fails: Keeps boils correctly, but fails to backshift will → would and this → that in the second clause.",
          "Why D fails: Inserts the ungrammatical preposition to after transitive verb told (told to the class)."
        ],
        tip: "Do three rapid checks: (1) Kill told to (D); (2) Scientific fact stays present boils (kills A); (3) Personal future shifts will → would and this → that (kills C). Only B remains."
      }
    ],
    flashcards: [
      { front: "Passive Shortcut: -ing & has/have/had", back: "Continuous (-ing) → MUST contain BEING.\nPerfect (has/have/had) → MUST contain BEEN.\nZero tense drift!" },
      { front: "SON Rule (Pronoun Shift)", back: "1st person → Subject of reporting verb\n2nd person → Object of reporting verb\n3rd person → No change" },
      { front: "Indirect Wh-Questions", back: "Keep wh- word (NO 'that').\nDrop do/does/did.\nUse statement order (S + V) — NO inversion." },
      { front: "said to → ?", back: "told (NEVER 'told to')." }
    ]
  }
];
