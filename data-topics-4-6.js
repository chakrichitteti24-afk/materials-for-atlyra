window.VERBAL_TOPICS_4_6 = [
  {
    id: 4,
    slug: "synonyms-antonyms-vocabulary",
    title: "Synonyms, Antonyms & Contextual Vocabulary",
    shortTitle: "Synonyms & Vocabulary",
    weight: "11% (6 Qs)",
    readTime: "9 min read",
    summary: "Decode unfamiliar words fast with roots, 5 context clues, and +/- tone checks.",
    objectives: [
      "Break hard words into prefixes, roots, and suffixes.",
      "Use 5 quick context clues to predict the blank before reading options.",
      "Dodge synonym-for-antonym, false-friend, and off-axis traps."
    ],
    sections: [
      {
        id: "morpheme-table",
        heading: "A. High-Yield Prefixes & Roots",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Root / Prefix</th><th>Meaning</th><th>Examples</th></tr></thead>
              <tbody>
                <tr><td><code>a- / an-</code></td><td>Without / not</td><td><code>apathetic</code>, <code>agnostic</code>, <code>anarchy</code>, <code>amorphous</code></td></tr>
                <tr><td><code>in- / im- / il- / ir-</code></td><td>Not / opposite</td><td><code>incredulous</code>, <code>immutable</code>, <code>illegible</code>, <code>irrevocable</code></td></tr>
                <tr><td><code>bene- / eu-</code></td><td>Good / well</td><td><code>benevolent</code>, <code>benign</code>, <code>eulogy</code>, <code>euphemism</code></td></tr>
                <tr><td><code>mal- / dys-</code></td><td>Bad / faulty</td><td><code>malevolent</code>, <code>malicious</code>, <code>dysfunctional</code>, <code>malinger</code></td></tr>
                <tr><td><code>mis- / miso-</code></td><td>Hatred / wrong</td><td><code>misanthrope</code>, <code>misogynist</code>, <code>misnomer</code></td></tr>
                <tr><td><code>phil- / philo-</code></td><td>Love / fondness</td><td><code>philanthropist</code>, <code>bibliophile</code> (<em>exception: <code>philistine</code> = anti-arts</em>)</td></tr>
                <tr><td><code>luc- / lum-</code></td><td>Light / clear</td><td><code>lucid</code>, <code>elucidate</code>, <code>translucent</code>, <code>luminary</code></td></tr>
                <tr><td><code>cred-</code></td><td>Believe / trust</td><td><code>credible</code>, <code>credulous</code>, <code>incredulous</code>, <code>discredit</code></td></tr>
                <tr><td><code>loqu- / loc-</code></td><td>Speak</td><td><code>eloquent</code>, <code>loquacious</code>, <code>soliloquy</code>, <code>circumlocution</code></td></tr>
                <tr><td><code>ver-</code></td><td>True</td><td><code>verify</code>, <code>veracity</code>, <code>verisimilitude</code>, <code>aver</code></td></tr>
                <tr><td><code>chron-</code></td><td>Time</td><td><code>chronic</code>, <code>anachronism</code>, <code>chronological</code>, <code>synchronous</code></td></tr>
                <tr><td><code>pan- / omni-</code></td><td>All / every</td><td><code>panacea</code>, <code>pandemic</code>, <code>omnipotent</code>, <code>omniscient</code></td></tr>
                <tr><td><code>plac-</code></td><td>Calm / please</td><td><code>placate</code>, <code>implacable</code>, <code>complacent</code>, <code>placid</code></td></tr>
                <tr><td><code>pugn- / bell-</code></td><td>Fight / war</td><td><code>pugnacious</code>, <code>repugnant</code>, <code>belligerent</code>, <code>antebellum</code></td></tr>
                <tr><td><code>ten- / tain-</code></td><td>Hold / keep</td><td><code>tenacious</code>, <code>tenable</code>, <code>untenable</code>, <code>abstain</code></td></tr>
                <tr><td><code>vac- / van-</code></td><td>Empty</td><td><code>vacuous</code>, <code>evacuate</code>, <code>vacate</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">Easy trick: Prefix mirror</div>
            <p style="margin:0;">Spot <code>bene-</code> (good) vs. <code>mal-</code> (bad) or <code>a-/in-</code> (not) to flip meaning in 1 second—even on words you have never seen.</p>
          </div>
        `
      },
      {
        id: "context-clues",
        heading: "B. The 5 Context Clues",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Clue Type</th><th>Signal Words</th><th>What to Do</th></tr></thead>
              <tbody>
                <tr><td><strong>Contrast / Pivot</strong></td><td><code>although</code>, <code>despite</code>, <code>however</code>, <code>yet</code>, <code>whereas</code>, <code>rather than</code></td><td>Pick the <strong>opposite</strong> tone/meaning of the other half.</td></tr>
                <tr><td><strong>Definition / Restatement</strong></td><td>commas, <code>—</code>, <code>:</code>, <code>that is</code>, <code>i.e.</code>, <code>in other words</code></td><td>Read the meaning directly stated next to the blank.</td></tr>
                <tr><td><strong>Cause &amp; Effect</strong></td><td><code>because</code>, <code>since</code>, <code>therefore</code>, <code>thus</code>, <code>so...that</code></td><td>Keep both halves pointing the <strong>same</strong> direction.</td></tr>
                <tr><td><strong>Example / List</strong></td><td><code>such as</code>, <code>for instance</code>, <code>including</code>, <code>like</code></td><td>Name the shared category of the examples.</td></tr>
                <tr><td><strong>Tone / Polarity</strong></td><td>any emotional/evaluative word</td><td>Tag blank and options <code>+</code>, <code>−</code>, or <code>0</code> first.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">Remember: Predict first</div>
            <p style="margin:0;">Cover the options, drop in a simple word of your own (like "doubtful" or "careless"), then match the closest option.</p>
          </div>
        `
      },
      {
        id: "precision-matching",
        heading: "C. 3 Quick Matching Rules",
        html: `
          <ul class="rule-list">
            <li><strong>Match part of speech:</strong> Noun needs noun, verb needs verb, adjective needs adjective.</li>
            <li><strong>Match the exact axis (antonyms):</strong> Flip the <em>same</em> trait—<code>ephemeral</code> (short time) ↔ <code>perpetual</code> (long time), not <code>fragile</code> (strength).</li>
            <li><strong>Check tone &amp; strength:</strong> Same idea can feel good or bad—<code>frugal (+)</code> vs. <code>stingy (−)</code>, <code>confident (+)</code> vs. <code>arrogant (−)</code>.</li>
          </ul>
          <p style="margin:0.5rem 0 0;"><strong>Easy trick:</strong> If two options fit the idea, pick the one matching the sentence's exact <code>+</code>/<code>−</code> feeling and intensity.</p>
        `
      }
    ],
    traps: [
      "<strong>Synonym-in-antonym trap:</strong> Double-check whether the prompt asks for SAME or OPPOSITE before picking a familiar partner like <code>transient</code> for <code>ephemeral</code>.",
      "<strong>Look-alike false friends:</strong> Don't mix up <code>credulous</code>/<code>credible</code>, <code>complacent</code>/<code>complaisant</code>, <code>ingenuous</code>/<code>ingenious</code>, or <code>mitigate</code>/<code>militate</code>.",
      "<strong>Weak off-axis antonyms:</strong> Pick the active opposite on the same axis (<code>malevolent</code> for <code>benevolent</code>, not neutral <code>indifferent</code>).",
      "<strong>Missed contrast pivots:</strong> Spot words like <code>Although</code>, <code>Despite</code>, and <code>Rather than</code> so you flip the polarity instead of copying it.",
      "<strong>Secondary meanings:</strong> Watch for formal second meanings like <code>pedestrian</code> (dull), <code>arresting</code> (striking), or <code>qualified</code> (limited)."
    ],
    shortcuts: [
      "<strong>Charge filter (+ / −):</strong> Keep same-sign options for synonyms and opposite-sign options for antonyms to cut 2–3 choices instantly.",
      "<strong>Root-first guess:</strong> Split hard words into prefix + root (<code>bene + vol</code> = good will) before looking at distractors.",
      "<strong>Blank-first prediction:</strong> Fill the blank with your own plain English word first, then match the option closest to it.",
      "<strong>Exact-axis tie-breaker:</strong> Between two surviving antonyms, pick the one that flips the core dimension (time vs. time, honesty vs. dishonesty)."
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
    summary: "Read idioms figuratively, watch phrasal verb prepositions, and crack one-word clues with roots.",
    objectives: [
      "Spot and reject literal-word traps in idiom questions.",
      "Tell similar phrasal verbs apart by their particle (e.g., call off vs. put off).",
      "Use roots like -cide, -cracy, pan-, and a-gnosis for one-word substitutions."
    ],
    sections: [
      {
        id: "idiom-principles",
        heading: "A. Idioms & Phrasal Verbs Made Simple",
        html: `
          <ul class="rule-list">
            <li><strong>Never read literally:</strong> Ignore options echoing words like <code>burn</code>, <code>oil</code>, or <code>devil</code>—treat the whole phrase as one image.</li>
            <li><strong>Picture the origin:</strong> <em>Midnight oil</em> = late-night lamp (study late); <em>devil's advocate</em> = arguing against an idea to test it.</li>
            <li><strong>Tiny word, big shift:</strong> Changing the preposition changes the whole verb meaning.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Verb Group</th><th>Quick Meanings</th></tr></thead>
              <tbody>
                <tr><td><code>call / put / break / cut</code></td><td><code>call off</code> = cancel · <code>put off</code> = postpone · <code>break off</code> = end abruptly · <code>cut off</code> = disconnect</td></tr>
                <tr><td><code>look</code></td><td><code>look up</code> = search info · <code>look into</code> = investigate · <code>look up to</code> = admire · <code>look down on</code> = despise</td></tr>
                <tr><td><code>give</code></td><td><code>give up</code> = quit · <code>give in</code> = surrender · <code>give away</code> = donate / leak a secret</td></tr>
                <tr><td><code>turn / put</code></td><td><code>turn down</code> = reject · <code>turn up</code> = arrive · <code>put up with</code> = tolerate</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">Easy trick: Time clue</div>
            <p style="margin:0;">See <code>until 4 p.m.</code> or <code>to next week</code>? Always <code>put off</code> (postpone). Cancelled completely? <code>call off</code>.</p>
          </div>
        `
      },
      {
        id: "idioms-table",
        heading: "B. Top 15 Exam Idioms",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Idiom</th><th>Plain Meaning</th></tr></thead>
              <tbody>
                <tr><td><strong>Burn the midnight oil</strong></td><td>Work or study late into the night</td></tr>
                <tr><td><strong>Play devil's advocate</strong></td><td>Argue the other side to test an idea</td></tr>
                <tr><td><strong>Bite the bullet</strong></td><td>Face a tough task with courage</td></tr>
                <tr><td><strong>Cut corners</strong></td><td>Do something cheaply/carelessly</td></tr>
                <tr><td><strong>Blessing in disguise</strong></td><td>Bad event that turns out good later</td></tr>
                <tr><td><strong>Beat around the bush</strong></td><td>Avoid the main point</td></tr>
                <tr><td><strong>Hit the nail on the head</strong></td><td>State the exact truth or cause</td></tr>
                <tr><td><strong>On thin ice</strong></td><td>In a risky situation</td></tr>
                <tr><td><strong>Throw in the towel</strong></td><td>Give up / admit defeat</td></tr>
                <tr><td><strong>Read between the lines</strong></td><td>Spot the hidden meaning</td></tr>
                <tr><td><strong>Cost an arm and a leg</strong></td><td>Be very expensive</td></tr>
                <tr><td><strong>Once in a blue moon</strong></td><td>Happen very rarely</td></tr>
                <tr><td><strong>Ball is in your court</strong></td><td>Your turn to act or decide</td></tr>
                <tr><td><strong>Spill the beans</strong></td><td>Reveal a secret too early</td></tr>
                <tr><td><strong>Break the ice</strong></td><td>Ease tension in a new group</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "one-word-table",
        heading: "C. One-Word Substitutions by Group",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Category</th><th>Key Root</th><th>Must-Know Words</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Belief &amp; Attitude</strong></td>
                  <td><code>a-, mis-, phil-</code></td>
                  <td><strong>Agnostic</strong> (God unknowable) · <strong>Atheist</strong> (no God) · <strong>Altruist</strong> (selfless) · <strong>Stoic</strong> (calm in pain/pleasure) · <strong>Cynic</strong> (distrusts motives) · <strong>Ascetic</strong> (self-denying) · <strong>Iconoclast</strong> (attacks traditions) · <strong>Misanthrope</strong> (hates people)</td>
                </tr>
                <tr>
                  <td><strong>Killing</strong></td>
                  <td><code>-cide</code></td>
                  <td><strong>Homicide</strong> (human) · <strong>Regicide</strong> (king) · <strong>Fratricide</strong> (brother) · <strong>Infanticide</strong> (infant) · <strong>Genocide</strong> (ethnic group)</td>
                </tr>
                <tr>
                  <td><strong>Rule / Gov</strong></td>
                  <td><code>-cracy / -archy</code></td>
                  <td><strong>Autocracy</strong> (one) · <strong>Oligarchy</strong> (few elites) · <strong>Plutocracy</strong> (rich) · <strong>Theocracy</strong> (religious) · <strong>Anarchy</strong> (no ruler)</td>
                </tr>
                <tr>
                  <td><strong>Speech &amp; Writing</strong></td>
                  <td>—</td>
                  <td><strong>Verbatim</strong> (word-for-word) · <strong>Extempore</strong> (unprepared) · <strong>Verbose</strong> (wordy) · <strong>Laconic</strong> (brief) · <strong>Soliloquy</strong> (speaking alone) · <strong>Epitaph</strong> (tomb inscription) · <strong>Euphemism</strong> (polite substitute)</td>
                </tr>
                <tr>
                  <td><strong>Time &amp; Remedies</strong></td>
                  <td><code>pan-, chron-, poly-</code></td>
                  <td><strong>Panacea</strong> (cure-all) · <strong>Anachronism</strong> (wrong time period) · <strong>Polyglot</strong> (many languages) · <strong>Ubiquitous</strong> (everywhere) · <strong>Axiom</strong> (self-evident truth) · <strong>Ephemeral</strong> (short-lived)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">Remember: Root pairs</div>
            <p style="margin:0;"><code>a-gnosis</code> (no knowledge) = <strong>Agnostic</strong> · <code>a-theos</code> (no god) = <strong>Atheist</strong> · <code>pan-akos</code> (all-cure) = <strong>Panacea</strong> · <code>ana-chronos</code> (wrong time) = <strong>Anachronism</strong>.</p>
          </div>
        `
      }
    ],
    traps: [
      "<strong>Literal-word bait:</strong> Reject options that reuse surface words like <em>waste oil</em> for <em>burn the midnight oil</em> or <em>evil</em> for <em>devil's advocate</em>.",
      "<strong>Call off vs. put off:</strong> <code>call off</code> means cancel permanently, while <code>put off</code> only postpones to later.",
      "<strong>Look-alike belief words:</strong> Don't swap <code>Agnostic</code> (unknowable) with <code>Atheist</code> (no God), or <code>Misanthrope</code> (people) with <code>Misogynist</code> (women).",
      "<strong>Too-broad near matches:</strong> Pick the exact fit—<code>Anachronism</code> (wrong time period) over <code>Anomaly</code>, and <code>Panacea</code> (all problems) over <code>Antidote</code> (one poison).",
      "<strong>Particle mix-ups:</strong> Watch tiny preposition shifts like <code>turn down</code> (reject) vs. <code>turn out</code> (prove to be), or <code>bring up</code> (mention) vs. <code>bring about</code> (cause)."
    ],
    shortcuts: [
      "<strong>Kill literal echoes first:</strong> In idiom questions, cross out any option containing a literal echo of the idiom's words.",
      "<strong>Check the time anchor:</strong> A later time (<code>until 4 p.m.</code>) always calls for <code>put off</code>; permanent cancellation calls for <code>call off</code>.",
      "<strong>Split the Greek/Latin root:</strong> Break unfamiliar one-word options apart (<code>pan-</code> = all, <code>chron-</code> = time, <code>poly-</code> = many) to spot the answer fast.",
      "<strong>Match every prompt word:</strong> Between two close options, pick the narrower one that covers every qualifier (e.g., <em>all diseases</em> → <code>Panacea</code>)."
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
    summary: "Convert voice with zero tense drift and master reported speech backshifts, SON pronouns, and word order.",
    objectives: [
      "Apply Active ↔ Passive formulas without changing tense or dropping being/been.",
      "Use reported speech backshifts, the SON pronoun rule, and time/place shifts.",
      "Keep universal truths present and avoid told to / question-order traps."
    ],
    sections: [
      {
        id: "active-passive",
        heading: "A. Active ↔ Passive Voice Table",
        html: `
          <div class="formula-box">Object → Subject + <strong>be</strong> (same tense) + <strong>V3</strong> + <strong>by</strong> + Agent</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tense / Form</th><th>Active</th><th>Passive</th></tr></thead>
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
                <tr><td><strong>Imperative</strong></td><td><code>V1 + O</code></td><td><code>Let + O + be + V3</code></td></tr>
                <tr><td><strong>Who Question</strong></td><td><code>Who + V + O?</code></td><td><code>By whom + aux + O + (be/been) + V3?</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">Easy trick: No tense drift</div>
            <p style="margin:0;">Spot <code>-ing</code> → passive <strong>must</strong> have <code>being</code>. Spot <code>has/have/had</code> → passive <strong>must</strong> have <code>been</code>. No passive exists for Perfect Continuous tenses, Future Continuous, or intransitive verbs (<code>arrive</code>, <code>sleep</code>, <code>die</code>, <code>happen</code>, <code>laugh</code>).</p>
          </div>
        `
      },
      {
        id: "direct-indirect",
        heading: "B. Direct ↔ Indirect Speech Rules",
        html: `
          <ul class="rule-list">
            <li><strong>Present / Future reporting verb</strong> (<code>says</code>, <code>will say</code>) → <strong>no</strong> tense shift.</li>
            <li><strong>Past reporting verb</strong> (<code>said</code>, <code>told</code>, <code>asked</code>) → shift tense, time, and place back (<strong>except</strong> universal truths &amp; timeless facts).</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Direct Speech</th><th>Indirect Speech (after Past Verb)</th></tr></thead>
              <tbody>
                <tr><td>Simple Present (<code>V1</code>)</td><td>Simple Past (<code>V2</code>)</td></tr>
                <tr><td>Present Continuous (<code>is/am/are + V-ing</code>)</td><td>Past Continuous (<code>was/were + V-ing</code>)</td></tr>
                <tr><td>Present Perfect (<code>has/have + V3</code>)</td><td>Past Perfect (<code>had + V3</code>)</td></tr>
                <tr><td>Present Perfect Continuous</td><td>Past Perfect Continuous (<code>had been + V-ing</code>)</td></tr>
                <tr><td>Simple Past (<code>V2</code>)</td><td>Past Perfect (<code>had + V3</code>)</td></tr>
                <tr><td>Past Continuous (<code>was/were + V-ing</code>)</td><td>Past Perfect Continuous (<code>had been + V-ing</code>)</td></tr>
                <tr><td>Past Perfect / Past Perf. Continuous</td><td>No change</td></tr>
                <tr><td><code>will / shall / can / may</code></td><td><code>would / should (or would) / could / might</code></td></tr>
                <tr><td><code>must</code> (temporary rule)</td><td><code>had to</code> (same for permanent truth/deduction)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>SON Pronoun Rule</th><th>Matches</th><th>Time &amp; Place Shifts</th></tr></thead>
              <tbody>
                <tr><td><strong>1st</strong> (<code>I, me, my, we</code>)</td><td><strong>S</strong>ubject of reporting verb</td><td><code>now → then</code> · <code>today → that day</code> · <code>tonight → that night</code></td></tr>
                <tr><td><strong>2nd</strong> (<code>you, your</code>)</td><td><strong>O</strong>bject of reporting verb</td><td><code>yesterday → the previous day</code> · <code>tomorrow → the next day</code></td></tr>
                <tr><td><strong>3rd</strong> (<code>he, she, it, they</code>)</td><td><strong>N</strong>o change</td><td><code>last/next → previous/following</code> · <code>here → there</code> · <code>this/these → that/those</code> · <code>ago → before</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Sentence Type</th><th>Connector</th><th>Key Rule</th></tr></thead>
              <tbody>
                <tr><td><strong>Statement</strong></td><td><code>that</code></td><td><code>said to</code> → <code>told</code> (never <code>told to</code>).</td></tr>
                <tr><td><strong>Yes/No Question</strong></td><td><code>if / whether</code></td><td>Use statement order (<code>S + V</code>); drop <code>?</code>.</td></tr>
                <tr><td><strong>Wh-Question</strong></td><td>the <code>wh-</code> word (no <code>that</code>)</td><td>Drop <code>do/does/did</code>; use statement order (<code>S + V</code>); drop <code>?</code>.</td></tr>
                <tr><td><strong>Command / Request</strong></td><td><code>to + V1</code> / <code>not to + V1</code></td><td><code>ordered / requested / advised / warned + object</code>.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-note">
            <div class="callout-title">Remember: Statement order</div>
            <p style="margin:0;">In indirect questions, the subject always comes <strong>before</strong> the verb: <em>"why <strong>he had</strong> left"</em>, never <em>"why <strong>had he</strong> left"</em>.</p>
          </div>
        `
      }
    ],
    traps: [
      "<strong>Tense drift in voice:</strong> Never change Present to Past or Simple to Perfect—only add the matching <code>be</code> form.",
      "<strong>Missing <code>being</code> or <code>been</code>:</strong> Continuous passive needs <code>being</code>, and Perfect / Modal Perfect passive needs <code>been</code>.",
      "<strong>Question order in indirect speech:</strong> Always flip to statement order (<code>why he had left</code>), never <code>why did he leave</code> or <code>why had he left</code>.",
      "<strong><code>told to</code> error:</strong> <code>said to</code> becomes <code>told</code> with no preposition after it.",
      "<strong>Shifting universal truths:</strong> Keep scientific facts in Simple Present (<code>water boils</code>, never <code>water boiled</code>).",
      "<strong>Swapping modals:</strong> Keep the original modal (<code>should</code> stays <code>should</code>, not <code>must</code>) when converting to passive."
    ],
    shortcuts: [
      "<strong><code>-ing</code> = <code>being</code>; <code>has/have/had</code> = <code>been</code>:</strong> Scan options for the required passive marker to eliminate wrong choices immediately.",
      "<strong>Zero-tense-drift check:</strong> Confirm active and passive share the exact same tense and aspect before reading the rest of the sentence.",
      "<strong>3-word indirect filter:</strong> Instantly cross out options with <code>that + wh-word</code>, <code>aux + subject</code> inversion, or <code>told to</code>.",
      "<strong>Split-check mixed sentences:</strong> Keep the universal truth in Simple Present while shifting the personal event and time words back."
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
