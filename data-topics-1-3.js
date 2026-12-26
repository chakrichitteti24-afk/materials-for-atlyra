window.VERBAL_TOPICS_1_3 = [
  {
    id: 1,
    slug: "subject-verb-agreement-tenses",
    title: "Subject-Verb Agreement & Tenses",
    shortTitle: "SVA & Tenses",
    weight: "11% (6 Qs)",
    readTime: "10 min read",
    summary: "Master core concord rules, intervening phrases, proximity rules, indefinite pronouns, quantifiers, all 12 active tenses, conditionals, and mandative subjunctive.",
    objectives: [
      "Apply core concord, intervening-phrase ignoring, and Rule of Proximity for accurate Subject-Verb Agreement.",
      "Classify indefinite pronouns, quantifiers, relative pronoun antecedents, collective nouns, and -s nouns.",
      "Recall all 12 active tense formulas and align verbs to explicit time-anchor cues.",
      "Execute future time-clause rules, Type 0–3 conditionals, mandative subjunctive, and unreal present triggers."
    ],
    sections: [
      {
        id: "sva-rules",
        heading: "A. Subject-Verb Agreement (SVA) Rules",
        html: `
          <ol class="rule-list">
            <li><strong>Core Concord Rule:</strong> A singular subject takes a singular verb (<code>is</code>, <code>was</code>, <code>has</code>, <code>works</code>); a plural subject takes a plural verb (<code>are</code>, <code>were</code>, <code>have</code>, <code>work</code>).</li>
            <li><strong>Intervening Phrases (Ignore for Agreement):</strong> Prepositional phrases (<code>of</code>, <code>in</code>, <code>with</code>) and additive connectors (<code>along with</code>, <code>as well as</code>, <code>together with</code>, <code>in addition to</code>, <code>accompanied by</code>, <code>except</code>, <code>besides</code>, <code>unlike</code>, <code>rather than</code>) do <strong>not</strong> make a singular subject plural. The verb agrees strictly with the <strong>first (head) subject</strong>.
              <div class="example-line"><span class="badge-correct">CORRECT</span> The CEO, along with her directors, <strong>attends</strong> the summit.</div>
            </li>
            <li><strong>Rule of Proximity:</strong> With <code>or</code>, <code>nor</code>, <code>either...or</code>, <code>neither...nor</code>, and <code>not only...but also</code>, the verb agrees with the subject <strong>closer</strong> to the verb.
              <div class="example-line"><span class="badge-correct">CORRECT</span> Neither the lead nor the <strong>analysts were</strong> notified.</div>
              <div class="example-line"><span class="badge-correct">CORRECT</span> Neither the analysts nor the <strong>lead was</strong> notified.</div>
            </li>
            <li><strong>Indefinite Pronouns:</strong></li>
          </ol>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Category</th><th>Words</th><th>Verb</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Always Singular</strong></td>
                  <td><code>each</code>, <code>every</code>, <code>one</code>, <code>either</code>, <code>neither</code>, <code>anyone</code>, <code>anybody</code>, <code>anything</code>, <code>everyone</code>, <code>everybody</code>, <code>everything</code>, <code>someone</code>, <code>somebody</code>, <code>something</code>, <code>no one</code>, <code>nobody</code>, <code>nothing</code>, <code>many a + singular noun</code></td>
                  <td>Singular</td>
                </tr>
                <tr>
                  <td><strong>Always Plural</strong></td>
                  <td><code>both</code>, <code>few</code>, <code>many</code>, <code>several</code>, <code>others</code></td>
                  <td>Plural</td>
                </tr>
                <tr>
                  <td><strong>Context-Dependent</strong></td>
                  <td><code>some</code>, <code>all</code>, <code>most</code>, <code>any</code>, <code>none</code>, <code>half</code>, <code>majority</code>, fractions/percentages</td>
                  <td>Matches the noun in the <code>of</code> phrase (countable plural → plural; uncountable/singular → singular)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ol class="rule-list" start="5">
            <li><strong>Quantifiers:</strong>
              <ul>
                <li><strong>A number of</strong> + plural noun + <strong>plural verb</strong> (means "several/many").</li>
                <li><strong>The number of</strong> + plural noun + <strong>singular verb</strong> (refers to one numerical count).</li>
                <li><strong>More than one</strong> + singular noun + <strong>singular verb</strong> (<em>More than one issue was reported.</em>).</li>
                <li>Amounts, distances, periods, and weights treated as a single total take a <strong>singular verb</strong> (<em>Five kilometers is a short jog.</em>).</li>
              </ul>
            </li>
            <li><strong>Relative Pronoun Antecedent (<code>who / which / that</code>):</strong>
              <ul>
                <li><code>One of the</code> + plural noun + <code>who/that</code> → <strong>plural verb</strong> (antecedent is the plural noun).</li>
                <li><code>The only one of the</code> + plural noun + <code>who/that</code> → <strong>singular verb</strong> (antecedent is <em>the only one</em>).</li>
              </ul>
            </li>
            <li><strong>Collective &amp; -s Nouns:</strong>
              <ul>
                <li>Collective nouns (<code>team</code>, <code>committee</code>, <code>jury</code>, <code>board</code>, <code>family</code>) take a <strong>singular</strong> verb when acting as one unit, and a <strong>plural</strong> verb when members act individually.</li>
                <li>Academic subjects, diseases, and uncountable nouns ending in <code>-s</code> (<code>mathematics</code>, <code>economics</code>, <code>physics</code>, <code>news</code>, <code>measles</code>, <code>ethics</code>, <code>politics</code>) take a <strong>singular verb</strong> when naming the field or concept.</li>
                <li>Paired-part nouns (<code>scissors</code>, <code>trousers</code>, <code>spectacles</code>, <code>tweezers</code>) take a <strong>plural verb</strong> unless preceded by <code>a pair of</code> (then <strong>singular</strong>).</li>
              </ul>
            </li>
          </ol>
        `
      },
      {
        id: "tenses-framework",
        heading: "B. The 12 Tenses Framework (Active Voice)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tense</th><th>Formula</th><th>Primary Usage &amp; Trigger Words</th></tr></thead>
              <tbody>
                <tr><td><strong>Simple Present</strong></td><td><code>S + V1 (s/es)</code></td><td>Habits, universal truths, schedules (<code>always</code>, <code>usually</code>, <code>consistently</code>, <code>every day</code>)</td></tr>
                <tr><td><strong>Present Continuous</strong></td><td><code>S + is/am/are + V-ing</code></td><td>Action happening now or temporary trend (<code>right now</code>, <code>at present</code>, <code>currently</code>)</td></tr>
                <tr><td><strong>Present Perfect</strong></td><td><code>S + has/have + V3</code></td><td>Past action with present relevance or continuing state (<code>already</code>, <code>yet</code>, <code>just</code>, <code>ever</code>, <code>never</code>, <code>since</code>, <code>for</code>)</td></tr>
                <tr><td><strong>Present Perfect Continuous</strong></td><td><code>S + has/have + been + V-ing</code></td><td>Action started in the past and still ongoing (<code>since + point</code>, <code>for + duration</code>)</td></tr>
                <tr><td><strong>Simple Past</strong></td><td><code>S + V2</code></td><td>Completed action at a definite past time (<code>yesterday</code>, <code>ago</code>, <code>last week</code>, <code>in 2021</code>)</td></tr>
                <tr><td><strong>Past Continuous</strong></td><td><code>S + was/were + V-ing</code></td><td>Ongoing past action, often interrupted by Simple Past (<code>while</code>, <code>as</code>)</td></tr>
                <tr><td><strong>Past Perfect</strong></td><td><code>S + had + V3</code></td><td>Earlier of <strong>two</strong> past actions (<code>before</code>, <code>after</code>, <code>by the time</code>, <code>already</code>, <code>until</code>)</td></tr>
                <tr><td><strong>Past Perfect Continuous</strong></td><td><code>S + had + been + V-ing</code></td><td>Ongoing action continuing up to a past moment (<code>for two hours before...</code>)</td></tr>
                <tr><td><strong>Simple Future</strong></td><td><code>S + will/shall + V1</code></td><td>Decisions, predictions, future facts (<code>tomorrow</code>, <code>soon</code>, <code>next month</code>)</td></tr>
                <tr><td><strong>Future Continuous</strong></td><td><code>S + will + be + V-ing</code></td><td>Action in progress at a specific future time (<code>at 5 p.m. tomorrow</code>)</td></tr>
                <tr><td><strong>Future Perfect</strong></td><td><code>S + will + have + V3</code></td><td>Action <strong>completed before</strong> a specific future time (<code>by tomorrow</code>, <code>by the time + V1</code>)</td></tr>
                <tr><td><strong>Future Perfect Continuous</strong></td><td><code>S + will + have + been + V-ing</code></td><td>Duration continuing up to a future milestone (<code>by June</code>, <code>for five years</code>)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "sequence-conditionals",
        heading: "C. Sequence of Tenses, Conditionals & Subjunctive",
        html: `
          <ol class="rule-list">
            <li><strong>No <code>will/would</code> in Future Time Clauses:</strong> After <code>when</code>, <code>before</code>, <code>after</code>, <code>until</code>, <code>as soon as</code>, <code>by the time</code>, and <code>unless</code> (when referring to the future), use <strong>Simple Present</strong>, not <code>will</code>.
              <div class="example-line"><span class="badge-correct">CORRECT</span> By the time the team <strong>arrives</strong>, the meeting <strong>will have started</strong>.</div>
            </li>
            <li><strong>Conditionals:</strong>
              <div class="formula-box">
Type 0 (Facts):                 If + V1, V1
Type 1 (Real Future):           If + V1, will + V1
Type 2 (Unreal Present/Future): If + V2 (were for all subjects), would + V1
Type 3 (Unreal Past):           If + had + V3, would have + V3
              </div>
            </li>
            <li><strong>Mandative Subjunctive:</strong> After verbs/adjectives of urgency, demand, or requirement (<code>insist</code>, <code>demand</code>, <code>recommend</code>, <code>suggest</code>, <code>require</code>, <code>imperative</code>, <code>essential</code>) + <code>that</code>, use the <strong>base form of the verb</strong> (<code>V1</code>, no <code>-s</code>, <code>be</code> instead of <code>is/are</code>).
              <div class="example-line"><span class="badge-correct">CORRECT</span> It is essential that every applicant <strong>submit</strong> the ID proof before noon.</div>
            </li>
            <li><strong>Unreal Present Triggers:</strong> <code>It is high time / It is time + subject + V2</code> (<em>It is high time we <strong>upgraded</strong> the server.</em>).</li>
          </ol>
        `
      }
    ],
    traps: [
      "<strong>Proximity Illusion:</strong> Letting a plural noun inside a prepositional phrase control the verb (<em>\"The quality of the raw materials <strong>is</strong> poor\"</em>, not <em>are</em>).",
      "<strong>Inverted Structures:</strong> In sentences starting with <code>There/Here</code> or a prepositional phrase, the true subject comes <strong>after</strong> the verb (<em>\"Along the corridor stand three marble pillars\"</em>).",
      "<strong>Finished Past Time + Present Perfect:</strong> Pairing <code>has/have + V3</code> with definite past markers like <code>yesterday</code>, <code>last year</code>, <code>in 2020</code>, or <code>two days ago</code> (always requires Simple Past).",
      "<strong>Since vs. For:</strong> Using <code>since</code> with durations (<em>\"since three hours\"</em> — wrong; use <code>for</code>) or <code>for</code> with starting points (<em>\"for Monday\"</em> — wrong; use <code>since</code>).",
      "<strong>Stative Verbs in Continuous Form:</strong> Verbs of perception, possession, or mental state (<code>know</code>, <code>own</code>, <code>believe</code>, <code>resemble</code>, <code>contain</code>, <code>belong</code>) do not take <code>-ing</code> in their primary meanings.",
      "<strong>Double <code>will</code> / Double <code>had</code>:</strong> Using <code>will</code> in both clauses of a future sentence or <code>had + V3</code> for a single isolated past event with no second past reference point."
    ],
    shortcuts: [
      "<strong>Bracket-and-Cross Check:</strong> Mentally bracket everything between the subject and the verb starting with <code>of</code>, <code>with</code>, <code>along with</code>, <code>as well as</code>, or <code>who/which</code> (unless the verb belongs inside the relative clause). Match the verb directly to the unbracketed noun.",
      "<strong>2-vs-2 Option Split:</strong> When options split evenly between two singular and two plural verbs, settle number <strong>first</strong> to eliminate 50% in under 3 seconds, then check tense.",
      "<strong>Time-Anchor Scan:</strong> Underline explicit time markers (<code>right now</code>, <code>yesterday</code>, <code>since</code>, <code>by the time</code>, <code>consistently</code>) before reading options; match the tense formula strictly to the anchor.",
      "<strong>Relative Clause Flip:</strong> For <code>one of the [plural] who...</code>, ask <em>\"Does the sentence say <strong>the only one</strong>?\"</em> If no → plural verb; if yes → singular verb."
    ],
    questions: [
      {
        id: "t1-q1",
        difficulty: "Easy",
        prompt: 'Choose the option that correctly completes the sentence: "The manager, along with her two assistants, ______ reviewing the quarterly audit report right now."',
        options: { A: "are", B: "were", C: "is", D: "have been" },
        correct: "C",
        solution: "Apply the additive connector rule and present continuous tense rule. The subject of the sentence is the singular noun The manager. The intervening phrase along with her two assistants is additive and does not compound the subject into a plural. Therefore, a singular verb is required. Next, the time cue right now signals an action in progress at the present moment, requiring Present Continuous (is + V-ing). Option C (is) satisfies both singular agreement and present continuous tense.",
        distractors: [
          "Why A fails: are is plural; it mistakenly agrees with assistants inside the additive phrase.",
          "Why B fails: were is both plural and past continuous, clashing with singular The manager and present cue right now.",
          "Why D fails: have been is plural and forms Present Perfect Continuous, which normally requires a duration cue (e.g., for two hours, since morning) rather than right now."
        ],
        tip: 'Cross out "along with her two assistants". You are left with "The manager ______ reviewing ... right now" — only is fits.'
      },
      {
        id: "t1-q2",
        difficulty: "Easy",
        prompt: 'Choose the option that correctly completes the sentence: "Each of the newly hired interns ______ required to complete the safety orientation before Friday."',
        options: { A: "is", B: "are", C: "were", D: "have" },
        correct: "A",
        solution: "Apply the indefinite pronoun agreement rule. When each acts as the subject (followed by of + plural noun), it is universally singular because it refers to members taken one at a time. The structure ______ required to complete requires a singular passive auxiliary in the present tense (consistent with the upcoming deadline before Friday). Option A (is) correctly forms the singular present passive is required.",
        distractors: [
          "Why B fails: are is plural; it wrongly agrees with the object of the preposition (interns) instead of the singular subject Each.",
          "Why C fails: were is plural and past tense, failing both number concord and the future-oriented deadline context.",
          "Why D fails: have is plural and cannot form a passive structure without been (have required is active and ungrammatical without an object)."
        ],
        tip: 'Whenever a clause starts with Each of, ignore the of ... phrase and instantly substitute He/She: "She is required..."'
      },
      {
        id: "t1-q3",
        difficulty: "Medium",
        prompt: 'Choose the option that correctly completes the sentence: "Neither the project lead nor the junior developers ______ aware of the API deprecation until the client sent the escalation email yesterday."',
        options: { A: "was", B: "is", C: "are", D: "were" },
        correct: "D",
        solution: "Apply the Rule of Proximity and past tense consistency. With the correlative pair neither...nor, the verb agrees with the subject closer to the verb: the junior developers (plural). Therefore, a plural verb is mandatory. Next, the subordinate clause until the client sent the escalation email yesterday anchors the entire event in the past (Simple Past). Option D (were) correctly matches both plural number and past tense.",
        distractors: [
          "Why A fails: was is singular; it incorrectly agrees with the farther subject the project lead.",
          "Why B fails: is is both singular and present tense, failing number concord and tense consistency.",
          "Why C fails: are is plural, but it is present tense and contradicts sent ... yesterday."
        ],
        tip: "Match the verb to the noun right after nor (developers = plural → eliminates A, B). Then spot yesterday (past → eliminates C)."
      },
      {
        id: "t1-q4",
        difficulty: "Medium",
        prompt: 'Choose the option that correctly completes the sentence: "Rohan is one of the few analysts who consistently ______ anomalies before they reach the executive dashboard."',
        options: { A: "detects", B: "detect", C: "detecting", D: "has detected" },
        correct: "B",
        solution: "Apply the relative pronoun antecedent rule and Simple Present habitual rule. In the construction one of the [plural noun] who..., the relative pronoun who refers to the plural noun immediately preceding it (the few analysts), not to one or Rohan (because the sentence does not say the only one). Therefore, the verb inside the who clause must be plural. Additionally, the adverb consistently signals a repeated, habitual action, requiring Simple Present tense. Option B (detect) is plural Simple Present and is correct.",
        distractors: [
          "Why A fails: detects is singular Simple Present; this is the classic trap of agreeing with Rohan/one instead of analysts.",
          "Why C fails: detecting is a present participle (non-finite verb) and cannot function as the main verb of the clause without an auxiliary (are detecting).",
          "Why D fails: has detected is singular (fails number concord) and uses Present Perfect, which does not fit the ongoing habitual adverb consistently."
        ],
        tip: 'Rewrite the who clause with its antecedent: "Analysts consistently detect anomalies." Since the only is absent, always choose the plural verb.'
      },
      {
        id: "t1-q5",
        difficulty: "Campus Placement",
        prompt: 'Choose the option that correctly completes the sentence: "While a number of regional branches ______ expanding their headcount right now, the number of compliance violations ______ steadily since January."',
        options: { A: "are / has risen", B: "is / has risen", C: "are / have risen", D: "is / have risen" },
        correct: "A",
        solution: "Apply the a number of vs. the number of rule together with present continuous and present perfect tense cues.\n1. First blank: a number of regional branches means several regional branches (plural subject). Combined with right now, it takes the plural present continuous auxiliary are (are expanding).\n2. Second blank: the number of compliance violations refers to one single numerical count (singular subject). Combined with since January (action/trend continuing from a past starting point to the present), it requires singular Present Perfect: has risen. Option A (are / has risen) satisfies all four checks (number + tense for both blanks).",
        distractors: [
          "Why B fails: Uses singular is for the plural subject a number of regional branches.",
          "Why C fails: Uses plural have risen for the singular subject the number of compliance violations.",
          "Why D fails: Inverts both agreement rules (is for plural a number of; have for singular the number of)."
        ],
        tip: 'Memorize "A = Many (Plural); The = Total (Singular)." Plugging Many and Total into the sentence immediately yields "Many ... are; Total ... has."'
      },
      {
        id: "t1-q6",
        difficulty: "Campus Placement",
        prompt: 'Choose the option that correctly completes the sentence: "By the time the migration team ______ the legacy database tomorrow morning, the backup servers ______ over 40 terabytes of archived logs."',
        options: { A: "will retire / will archive", B: "retired / had archived", C: "retires / will archive", D: "retires / will have archived" },
        correct: "D",
        solution: "Apply the Future Time-Clause rule, collective noun concord, and Future Perfect formula.\n1. First blank: By the time introduces a subordinate time clause referring to a future milestone (tomorrow morning). Standard English forbids will inside future time clauses and uses Simple Present instead. Because the migration team acts as a single coordinated unit, it takes the singular verb retires.\n2. Second blank: The main clause expresses an action that will already be completed prior to that future milestone, which requires Future Perfect (will + have + V3): will have archived. Option D satisfies every structural, agreement, and tense requirement.",
        distractors: [
          "Why A fails: Violates the time-clause rule by inserting will retire after By the time, and fails to express prior completion in the main clause (will archive instead of will have archived).",
          "Why B fails: Uses past tenses (retired / had archived), which directly contradict the explicit future time marker tomorrow morning.",
          "Why C fails: Gets the first verb right (retires), but Simple Future (will archive) wrongly implies archiving occurs at/after the retirement rather than being finished before it."
        ],
        tip: "Spot By the time + future marker → instantly eliminate any option with will in the first blank (A), any past tense (B), and any option lacking will have + V3 in the second blank (C)."
      }
    ],
    flashcards: [
      { front: "a number of vs. the number of", back: "A number of + plural noun = PLURAL verb (Many).\nThe number of + plural noun = SINGULAR verb (Total)." },
      { front: "one of the [plural] who... vs. the only one of the [plural] who...", back: "one of the [plural] who → PLURAL verb.\nthe only one of the [plural] who → SINGULAR verb." },
      { front: "No will in Future Time Clauses", back: "After when, before, after, until, as soon as, by the time, unless → use Simple Present, NOT will." },
      { front: "Mandative Subjunctive", back: "After insist, demand, recommend, suggest, require, imperative, essential + that → base verb V1 (no -s, use be)." }
    ]
  },
  {
    id: 2,
    slug: "prepositions-articles",
    title: "Prepositions & Articles",
    shortTitle: "Prepositions & Articles",
    weight: "11% (6 Qs)",
    readTime: "9 min read",
    summary: "Master time/place/direction prepositions, high-frequency corporate fixed prepositions, zero-preposition transitive verbs, and sound-driven article rules.",
    objectives: [
      "Differentiate prepositions of time, place, and direction accurately (at/on/in, since/for, by/until, between/among).",
      "Recall campus-drive fixed preposition pairings and zero-preposition transitive verbs.",
      "Apply phonetic sound rules for a/an, specificity rules for the, and Zero Article (Ø) omissions."
    ],
    sections: [
      {
        id: "prep-time-place",
        heading: "A. Prepositions of Time, Place & Direction",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Preposition</th><th>Time</th><th>Place / Position</th></tr></thead>
              <tbody>
                <tr><td><code>at</code></td><td>Exact clock times &amp; specific points (<code>at 2:00 a.m.</code>, <code>at noon</code>, <code>at night</code>)</td><td>Specific points/addresses (<code>at the desk</code>, <code>at Gate 4</code>, <code>at 12 MG Road</code>)</td></tr>
                <tr><td><code>on</code></td><td>Days, dates, day+date (<code>on Monday</code>, <code>on July 4</code>, <code>on New Year's Day</code>)</td><td>Surfaces, lines, screens, floors (<code>on the table</code>, <code>on the 3rd floor</code>)</td></tr>
                <tr><td><code>in</code></td><td>Months, years, seasons, centuries, long periods (<code>in May</code>, <code>in 2026</code>, <code>in summer</code>)</td><td>Enclosed spaces, cities, countries (<code>in the room</code>, <code>in Bengaluru</code>, <code>in India</code>)</td></tr>
                <tr><td><code>since / for</code></td><td><code>since</code> = starting point (<code>since 2020</code>, <code>since Monday</code>); <code>for</code> = duration (<code>for 3 hours</code>)</td><td>—</td></tr>
                <tr><td><code>by / until</code></td><td><code>by</code> = deadline/completion point (<code>by Friday</code>); <code>until</code> = continuation up to a point (<code>wait until 5 p.m.</code>)</td><td><code>by</code> = beside/next to</td></tr>
                <tr><td><code>during</code></td><td>Within a named event/period (<code>during the audit</code>, <code>during summer</code>) — <strong>never</strong> with counted durations after <code>last</code></td><td>—</td></tr>
                <tr><td><code>between / among</code></td><td>Between two specific points</td><td><code>between</code> = two entities (or distinct pairwise relationships among multiple items); <code>among</code> = collective group of 3+</td></tr>
                <tr><td><code>beside / besides</code></td><td>—</td><td><code>beside</code> = next to; <code>besides</code> = in addition to</td></tr>
                <tr><td><code>in / into</code></td><td>—</td><td><code>in</code> = static location inside; <code>into</code> = motion entering from outside to inside</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "fixed-preps",
        heading: "B. High-Frequency Fixed Prepositions (Campus-Drive Core List)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fixed Pairing</th><th>Example</th></tr></thead>
              <tbody>
                <tr><td><code>abide by / comply with / adhere to</code></td><td>abide <strong>by</strong> rules; comply <strong>with</strong> norms; adhere <strong>to</strong> policy</td></tr>
                <tr><td><code>abstain / refrain / barred / prohibited / exempt from</code></td><td>barred <strong>from</strong> bidding; exempt <strong>from</strong> tax</td></tr>
                <tr><td><code>averse / conducive / prone / vulnerable / indifferent / prior / superior / inferior / senior to</code></td><td>averse <strong>to</strong> taking risks; superior <strong>to</strong> the old model</td></tr>
                <tr><td><code>accused / guilty / convicted / capable / deprived / fond of</code></td><td>capable <strong>of</strong> scaling; deprived <strong>of</strong> access</td></tr>
                <tr><td><code>insist / rely / depend / congratulate / focus on</code></td><td>insist <strong>on</strong> verifying; congratulate her <strong>on</strong> the win</td></tr>
                <tr><td><code>agree with (person) / agree to (proposal) / agree on (topic/terms)</code></td><td>agree <strong>with</strong> the lead <strong>on</strong> the scope</td></tr>
                <tr><td><code>different from</code> (standard)</td><td>different <strong>from</strong> the legacy design</td></tr>
                <tr><td><code>die of (disease/hunger) / die from (injury/external cause)</code></td><td>die <strong>of</strong> pneumonia; die <strong>from</strong> blood loss</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "zero-prep-verbs",
        heading: "C. Zero-Preposition Transitive Verbs (Never Add a Preposition)",
        html: `
          <p>Do <strong>not</strong> insert a preposition directly after these verbs in active use:</p>
          <div class="formula-box">
discuss (NOT discuss about) | emphasize (NOT emphasize on) | order (NOT order for)
resemble (NOT resemble to/with) | comprise (NOT comprise of; note: "be comprised of" is passive, "consist of" takes of)
enter [physical place] (NOT enter into the room; figurative "enter into an agreement" is valid)
marry (NOT marry with) | attack (NOT attack on) | await (NOT await for)
return (NOT return back) | reach (NOT reach at/to)
          </div>
        `
      },
      {
        id: "articles-framework",
        heading: "D. Articles Framework (a, an, the, Ø Zero Article)",
        html: `
          <ol class="rule-list">
            <li><strong>Indefinite Articles (<code>a</code> vs. <code>an</code>) — Governed by SOUND, Not Spelling:</strong>
              <ul>
                <li>Use <code>a</code> before a <strong>consonant sound</strong>, including silent vowel glides <code>/j/</code> ("yoo") and <code>/w/</code> ("wuh"): <code>a university</code>, <code>a European</code>, <code>a unique idea</code>, <code>a unanimous vote</code>, <code>a one-way street</code>, <code>a useful tool</code>.</li>
                <li>Use <code>an</code> before a <strong>vowel sound</strong>, including silent <code>h</code> and vowel-sounded abbreviations: <code>an hour</code>, <code>an honest mistake</code>, <code>an heir</code>, <code>an MBA</code> (<code>/ɛm/</code>), <code>an FIR</code> (<code>/ɛf/</code>), <code>an X-ray</code> (<code>/ɛks/</code>), <code>an SQL error</code> (when pronounced "ess-cue-ell").</li>
              </ul>
            </li>
            <li><strong>Definite Article (<code>the</code>) — Used For:</strong>
              <ul>
                <li>Specific nouns already mentioned or defined by a following modifier (<code>the advice offered by the mentor</code>, <code>the compliance division of APAC</code>).</li>
                <li>Superlatives and ordinals (<code>the rarest quality</code>, <code>the first release</code>).</li>
                <li>Unique geographical/natural entities: oceans, seas, rivers, canals, deserts, mountain <strong>ranges</strong> (<code>the Himalayas</code>, <strong>not</strong> <code>the Mount Everest</code>), island <strong>groups</strong> (<code>the Maldives</code>).</li>
                <li>Country names containing plural nouns or political terms (<code>the United States</code>, <code>the Netherlands</code>, <code>the Philippines</code>, <code>the United Kingdom</code>).</li>
                <li><code>the + adjective</code> to denote an entire class (<code>the elderly</code>, <code>the unemployed</code>).</li>
                <li>Parallel comparatives (<code>the faster the query, the better the UX</code>).</li>
                <li>Musical instruments (<code>play the piano</code>).</li>
              </ul>
            </li>
            <li><strong>Zero Article (<code>Ø</code>) — Omit Articles Before:</strong>
              <ul>
                <li>Plural countable nouns and uncountable/abstract nouns used in a <strong>general</strong> sense (<code>Honesty matters.</code>, <code>Servers require cooling.</code>).</li>
                <li>Proper names of people, cities, continents, most single countries (<code>India</code>, <code>Japan</code>), languages (<code>English</code>), academic subjects (<code>physics</code>), sports (<code>cricket</code>), and meals (<code>dinner</code>).</li>
              </ul>
            </li>
          </ol>
        `
      }
    ],
    traps: [
      "<strong>Spelling-Driven Article Choice:</strong> Writing <code>a MBA</code>, <code>a hour</code>, <code>an unique</code>, or <code>an European</code> based on the first letter instead of pronunciation.",
      "<strong>Redundant Preposition After Transitive Verbs:</strong> <code>discussed about</code>, <code>ordered for</code>, <code>emphasized on</code>, <code>resembles with</code>, <code>entered into the hall</code>.",
      "<strong>Swapped Compliance Pairings:</strong> Writing <code>comply to/comply by</code> (must be <code>comply with</code>) or <code>abide with</code> (must be <code>abide by</code>).",
      "<strong>To + Base Verb vs. To + Gerund:</strong> In prepositional expressions (<code>averse to</code>, <code>look forward to</code>, <code>accustomed to</code>, <code>object to</code>, <code>committed to</code>, <code>dedicated to</code>), <code>to</code> is a <strong>preposition</strong> and takes a <strong>gerund (<code>V-ing</code>)</strong>, not <code>V1</code>.",
      "<strong>Unmodified vs. Modified Abstract Nouns:</strong> General abstract nouns take no article (<em>\"Honesty is praised\"</em>), but once defined by a clause or <code>of</code> phrase, they <strong>require <code>the</code></strong> (<em>\"<strong>The</strong> honesty she showed was praised\"</em>).",
      "<strong>Superlative Without <code>the</code>:</strong> Using <code>a</code> or zero article before a superlative (<code>a rarest quality</code> — wrong; must be <code>the rarest quality</code>)."
    ],
    shortcuts: [
      "<strong>Phonetic Read-Aloud Test:</strong> Silently pronounce the word immediately after <code>a/an</code>. If it starts with a \"y\" (yoo) or \"w\" (wuh) sound, eliminate <code>an</code>. If an acronym starts with an \"e/a/i/o\" vowel sound (em, ef, es, en, ex, ar, el), eliminate <code>a</code>.",
      "<strong>Definition Test for Redundancy:</strong> Replace <code>discuss</code> with \"talk about\". <em>\"Talk about about the budget\"</em> instantly exposes <code>about</code> as redundant.",
      "<strong>Specificity Stress Test:</strong> Ask <em>\"Which exact one?\"</em> right after a noun. If the sentence immediately answers that question (via a <code>that/who/of</code> phrase or past participle like <code>offered by...</code>), lock in <code>the</code>.",
      "<strong>Duration vs. Point Check:</strong> Countable time length (<code>three hours</code>, <code>two years</code>) after <code>last</code> or in a present perfect clause → <code>for</code>. Calendar/clock anchor (<code>January</code>, <code>9 a.m.</code>) → <code>since</code> (with perfect tense), <code>at</code> (clock), <code>on</code> (day/date), <code>in</code> (month/year)."
    ],
    questions: [
      {
        id: "t2-q1",
        difficulty: "Easy",
        prompt: 'Choose the option that correctly completes the sentence: "She graduated with ______ MBA in finance and joined ______ European consulting firm last month."',
        options: { A: "a / an", B: "an / a", C: "an / an", D: "a / a" },
        correct: "B",
        solution: "Apply the phonetic sound rule for indefinite articles (a/an). Article selection depends on the initial sound of the word immediately following the article, not its first written letter.\n1. MBA is pronounced /ɛm biː eɪ/, beginning with the vowel sound /ɛ/ (\"em\"), so it requires an.\n2. European is pronounced /ˌjʊərəˈpiːən/, beginning with the consonant glide sound /j/ (\"yoo\"), so it requires a. Option B (an / a) is the only option matching both phonetic sounds.",
        distractors: [
          "Why A fails: Reverses both rules — uses consonant article a before vowel sound /ɛ/ and vowel article an before consonant sound /j/.",
          "Why C fails: Incorrectly uses an before European, misled by the written letter E.",
          "Why D fails: Incorrectly uses a before MBA, misled by the written consonant M."
        ],
        tip: 'Say the first syllable aloud: "em" (vowel sound → an), "yoo" (consonant sound → a).'
      },
      {
        id: "t2-q2",
        difficulty: "Easy",
        prompt: 'Choose the option that correctly completes the sentence: "The server maintenance window is scheduled ______ 2:00 a.m. ______ Sunday, and the outage is expected to last ______ three hours."',
        options: { A: "at / on / for", B: "on / at / since", C: "at / in / for", D: "in / on / during" },
        correct: "A",
        solution: "Apply the prepositions of time framework:\n1. Exact clock time (2:00 a.m.) takes at.\n2. Specific day of the week (Sunday) takes on.\n3. Counted duration following last (three hours) takes for. Option A (at / on / for) matches all three rules exactly.",
        distractors: [
          "Why B fails: Swaps on and at, and wrongly uses since (which marks a starting point, not a duration).",
          "Why C fails: Wrongly uses in for a specific day (in is reserved for months, years, seasons, and centuries).",
          "Why D fails: Wrongly uses in for an exact clock time, and during cannot follow last to express a quantified duration (during precedes named events/periods like during the weekend)."
        ],
        tip: "Memorize the pyramid from narrowest to widest: at (exact time) → on (day/date) → in (month/year); and for = how long."
      },
      {
        id: "t2-q3",
        difficulty: "Medium",
        prompt: 'Choose the option that correctly completes the sentence: "The committee discussed ______ the revised budget for an hour and insisted ______ receiving an itemized breakdown before approving it."',
        options: { A: "about / on", B: "on / for", C: "— (no preposition) / on", D: "— (no preposition) / to" },
        correct: "C",
        solution: "Apply the zero-preposition transitive verb rule and fixed preposition pairing.\n1. discuss is a transitive verb meaning to talk about; it takes its direct object (the revised budget) with no preposition. Inserting about or on is redundant and ungrammatical in standard formal English.\n2. insist takes the fixed preposition on before a noun or gerund (insisted on receiving). Option C (— (no preposition) / on) satisfies both rules.",
        distractors: [
          "Why A fails: discussed about is a classic redundancy error.",
          "Why B fails: discussed on is ungrammatical, and insist for is an incorrect preposition pairing.",
          "Why D fails: Gets the zero preposition right, but insisted to receiving uses the wrong preposition (even in infinitive constructions, insist does not take to + V-ing)."
        ],
        tip: 'Expand discussed mentally to "talked about" — adding about gives "talked about about", instantly eliminating A. Then pair insist + on + -ing to eliminate B and D.'
      },
      {
        id: "t2-q4",
        difficulty: "Medium",
        prompt: 'Choose the option that correctly completes the sentence: "______ honesty is widely praised in corporate leadership, yet it remains ______ rarest quality during ______ crisis."',
        options: {
          A: "The / a / the",
          B: "An / the / — (no article)",
          C: "— (no article) / a / — (no article)",
          D: "— (no article) / the / a"
        },
        correct: "D",
        solution: "Apply the zero article, superlative, and non-specific singular countable noun rules:\n1. honesty is an abstract uncountable noun used in a general sense (not limited to a specific person or event) → requires no article (—).\n2. rarest quality uses a superlative adjective (rarest), which uniquely identifies a single extreme degree → requires the.\n3. crisis is a singular countable noun referring to any unspecified crisis in general → requires the indefinite article a. Option D (— / the / a) is exact on all three blanks.",
        distractors: [
          "Why A fails: Misapplies The to a general abstract noun (honesty), omits the before the superlative rarest (using a), and uses the crisis with no prior referent.",
          "Why B fails: Uncountable noun honesty cannot take An; singular countable noun crisis cannot stand bare without a determiner.",
          "Why C fails: Fails to use the before the superlative rarest and omits the required article before singular countable crisis."
        ],
        tip: "Lock onto the superlative rarest first — it must take the (eliminates A and C). Then reject An honesty because honesty is uncountable (eliminates B). Only D remains."
      },
      {
        id: "t2-q5",
        difficulty: "Campus Placement",
        prompt: 'Choose the option that correctly completes the sentence: "Although the team was averse ______ cutting corners, the vendor was barred ______ bidding on future tenders because it failed to comply ______ data-privacy norms."',
        options: { A: "from / from / to", B: "to / from / with", C: "to / to / by", D: "with / against / with" },
        correct: "B",
        solution: "Apply the fixed preposition pairings rule across three high-frequency corporate idioms:\n1. averse to (+ noun/gerund cutting): expresses strong dislike or reluctance.\n2. barred from (+ noun/gerund bidding): expresses prohibition/exclusion from an activity.\n3. comply with (+ noun norms): expresses conformity to rules/standards. Option B (to / from / with) gets every fixed pairing right.",
        distractors: [
          "Why A fails: averse from and comply to are both unidiomatic/incorrect pairings.",
          "Why C fails: barred to is wrong (must be from), and comply by confuses comply with with abide by.",
          "Why D fails: averse with and barred against are both incorrect preposition pairings."
        ],
        tip: "Spot the classic placement trap comply by (C) — abide takes by, comply takes with. Then verify averse to (+ -ing) and barred from (+ -ing) to confirm B."
      },
      {
        id: "t2-q6",
        difficulty: "Campus Placement",
        prompt: 'Choose the option that correctly completes the sentence: "______ honesty she demonstrated during the audit earned her ______ unanimous endorsement from the board to lead ______ compliance division of the APAC region."',
        options: {
          A: "The / a / the",
          B: "— (no article) / an / the",
          C: "The / an / a",
          D: "An / a / — (no article)"
        },
        correct: "A",
        solution: "Apply the defined abstract noun, phonetic indefinite article, and specified singular noun rules:\n1. Unlike general honesty, honesty she demonstrated during the audit is made specific by the defining clause she demonstrated during the audit → requires The.\n2. unanimous is pronounced /juːˈnænɪməs/, starting with the consonant sound /j/ (\"yoo\") → requires a.\n3. compliance division of the APAC region is uniquely specified by the modifying of phrase → requires the. Option A (The / a / the) is indisputably correct.",
        distractors: [
          "Why B fails: Uses zero article despite the specifying clause she demonstrated..., and wrongly pairs an with the consonant /j/ sound of unanimous.",
          "Why C fails: Wrongly uses an before unanimous, and uses non-specific a for a uniquely named regional division (of the APAC region).",
          "Why D fails: Wrongly places An before the uncountable noun honesty and leaves the singular countable specified noun compliance division without an article."
        ],
        tip: 'Contrast general vs. specific: "Honesty matters" (Ø) vs. "The honesty she showed" (The). Immediately eliminate an unanimous (consonant "yoo" sound) to drop B and C, and drop D for An honesty.'
      }
    ],
    flashcards: [
      { front: "abide / comply / adhere", back: "abide BY rules\ncomply WITH norms\nadhere TO policy" },
      { front: "an MBA vs. a European", back: "MBA = /ɛm/ (vowel sound) → an MBA.\nEuropean = /jʊə/ (consonant 'yoo' sound) → a European." },
      { front: "Zero-Preposition Transitive Verbs", back: "discuss, emphasize, order, resemble, comprise, enter (place), marry, attack, await, return, reach." },
      { front: "agree with / agree to / agree on", back: "agree WITH (person)\nagree TO (proposal)\nagree ON (topic/terms)" }
    ]
  },
  {
    id: 3,
    slug: "error-spotting-sentence-correction",
    title: "Error Spotting & Sentence Correction",
    shortTitle: "Error Spotting",
    weight: "11% (6 Qs)",
    readTime: "10 min read",
    summary: "Run an 8-point error audit checklist covering correlative conjunctions, dangling/misplaced modifiers, logical comparisons, redundancy kill-list, and confused word pairs.",
    objectives: [
      "Execute the 8-Point Error Audit Checklist systematically on any sentence.",
      "Spot wrong correlative conjunction pairings and broken parallelism immediately.",
      "Fix dangling modifiers, faulty comparisons (that of / those of), and double comparatives.",
      "Eliminate high-frequency redundancies and distinguish confused word pairs."
    ],
    sections: [
      {
        id: "audit-checklist",
        heading: "A. The 8-Point Error Audit Checklist (Scan in Order)",
        html: `
          <ol class="rule-list">
            <li><strong>Subject-Verb Agreement</strong> (head subject vs. modifiers, <code>neither...nor</code>, <code>one of the...who</code>).</li>
            <li><strong>Tense &amp; Sequence</strong> (time cues, <code>by the time</code>, Past Perfect for earlier of two past events, conditionals).</li>
            <li><strong>Pronouns &amp; Antecedents</strong> (number match, case: <code>who</code> subject vs. <code>whom</code> object, no ambiguous <code>it/they</code>).</li>
            <li><strong>Modifiers</strong> (dangling introductory participles, misplaced adverbs like <code>only</code>, squinting modifiers).</li>
            <li><strong>Parallelism</strong> (items in lists, comparisons, and correlative pairs must share the exact same grammatical form).</li>
            <li><strong>Logical Comparisons</strong> (compare apples to apples using <code>that of / those of</code>; <code>fewer</code> for countable vs. <code>less</code> for uncountable; <code>-er</code> for 2 vs. <code>-est</code> for 3+).</li>
            <li><strong>Correlative Conjunctions &amp; Idioms</strong> (exact fixed pairs below).</li>
            <li><strong>Redundancy &amp; Conciseness</strong> (eliminate repeated meanings and wordy filler clauses).</li>
          </ol>
        `
      },
      {
        id: "correlative-pairs",
        heading: "B. Exact Correlative Conjunction Pairings",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Correct Pair</th><th>Common Wrong Pairing to Eliminate</th></tr></thead>
              <tbody>
                <tr><td><code>either ... or</code></td><td><code>either ... nor</code></td></tr>
                <tr><td><code>neither ... nor</code></td><td><code>neither ... or</code></td></tr>
                <tr><td><code>not only ... but also</code></td><td><code>not only ... but</code> (missing parallelism/balance)</td></tr>
                <tr><td><code>both ... and</code></td><td><code>both ... as well as</code> / <code>both ... along with</code></td></tr>
                <tr><td><code>no sooner ... than</code></td><td><code>no sooner ... when</code> / <code>no sooner ... then</code></td></tr>
                <tr><td><code>hardly / scarcely / barely ... when</code></td><td><code>hardly / scarcely / barely ... than</code></td></tr>
                <tr><td><code>between ... and</code></td><td><code>between ... to</code></td></tr>
                <tr><td><code>from ... to</code></td><td><code>from ... and</code></td></tr>
                <tr><td><code>although / though ... yet</code> (or comma)</td><td><code>although / though ... but</code></td></tr>
                <tr><td><code>lest ... should</code></td><td><code>lest ... should not</code> (double negative!)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "modifier-comparison",
        heading: "C. Modifier & Comparison Rules",
        html: `
          <ul class="rule-list">
            <li><strong>Dangling Modifier:</strong> An introductory participial phrase (<code>Reviewing the logs, ...</code>, <code>Having finished the report, ...</code>) must be immediately followed by the person/thing performing that action.</li>
            <li><strong>Misplaced Modifier:</strong> Place limiting modifiers (<code>only</code>, <code>just</code>, <code>merely</code>, <code>almost</code>) directly before the word they modify.</li>
            <li><strong>Faulty Comparison:</strong> Never compare an attribute (<em>the latency of System A</em>) to an entity (<em>System B</em>). Insert <code>that of</code> (singular) or <code>those of</code> (plural): <em>"The latency of System A is lower than <strong>that of</strong> System B."</em></li>
            <li><strong>Double Comparatives / Superlatives:</strong> Never pair <code>more/most</code> with <code>-er/-est</code> (<code>more faster</code>, <code>most easiest</code>).</li>
            <li><strong>Excluding Self in Comparisons:</strong> Use <code>other/else</code> when comparing a member against its own group (<em>"faster than <strong>any other</strong> tool in the suite"</em>).</li>
          </ul>
        `
      },
      {
        id: "redundancy-kill-list",
        heading: "D. High-Frequency Redundancy Kill-List",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Redundant (Eliminate)</th><th>Concise &amp; Correct</th></tr></thead>
              <tbody>
                <tr><td><code>The reason (why) ... is because</code></td><td><code>The reason ... is that</code></td></tr>
                <tr><td><code>return back / revert back</code></td><td><code>return / revert / reply</code></td></tr>
                <tr><td><code>repeat again</code></td><td><code>repeat</code></td></tr>
                <tr><td><code>past history / future plans</code></td><td><code>history / plans</code></td></tr>
                <tr><td><code>final outcome / end result</code></td><td><code>outcome / result</code></td></tr>
                <tr><td><code>consensus of opinion</code></td><td><code>consensus</code></td></tr>
                <tr><td><code>free gift / mutual agreement</code></td><td><code>gift / agreement</code></td></tr>
                <tr><td><code>equally as good</code></td><td><code>as good / equally good</code></td></tr>
                <tr><td><code>suppose if</code></td><td><code>suppose / if</code></td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "confused-pairs",
        heading: "E. Frequently Confused Word Pairs",
        html: `
          <ul class="rule-list">
            <li><code>affect</code> (verb: influence) vs. <code>effect</code> (noun: result; verb: bring about).</li>
            <li><code>ensure</code> (make certain) vs. <code>insure</code> (financial protection) vs. <code>assure</code> (reassure a person).</li>
            <li><code>principle</code> (rule/belief) vs. <code>principal</code> (main/head of school/capital sum).</li>
            <li><code>its</code> (possessive) vs. <code>it's</code> (contraction of <em>it is / it has</em>).</li>
            <li><code>farther</code> (physical distance) vs. <code>further</code> (figurative/additional extent).</li>
            <li><code>fewer</code> (countable plural nouns) vs. <code>less</code> (uncountable nouns).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Passive-Voice Dangling Modifiers:</strong> Keeping the passive clause after an active introductory <code>-ing</code> phrase (<em>\"Running the script, errors were found\"</em> — errors cannot run scripts).",
      "<strong>Inverted Pairings:</strong> Mixing <code>Hardly... than</code> with <code>No sooner... when</code> (remember: <code>Hardly</code> takes <code>when</code>, <code>No sooner</code> takes <code>than</code>).",
      "<strong>Asymmetric <code>Not only... but also</code>:</strong> Placing a preposition or <code>to</code> on one side of the correlative pair but not the other (<em>\"not only to upload ... but also scheduling\"</em>).",
      "<strong>Double <code>because</code> Logic:</strong> Using <code>The reason is because</code> (redundant because <code>reason</code> already expresses causation; must be <code>The reason is that</code>).",
      "<strong>Silent Missing <code>that of</code>:</strong> Reading a comparison too fast and missing that a noun's <em>metric</em> (salary, latency, population) is being compared directly to a <em>thing</em> (city, system, company).",
      "<strong>Inverted Word Order After Negative Adverbs:</strong> Forgetting subject-auxiliary inversion after sentence-initial <code>Hardly</code>, <code>Scarcely</code>, <code>Never</code>, <code>Seldom</code>, <code>Not only</code>, or <code>No sooner</code> (<em>\"No sooner <strong>had he left</strong> than...\"</em>, not <em>\"No sooner he had left\"</em>)."
    ],
    shortcuts: [
      "<strong>Introductory Comma Test:</strong> Whenever a sentence opens with an <code>-ing</code> or <code>-ed</code> phrase followed by a comma, ask <em>\"WHO is doing that action?\"</em> The very first noun after the comma must answer that question — if not, eliminate immediately.",
      "<strong>2-Second Correlative Scan:</strong> Spot <code>Hardly/No sooner/Neither/Both/Not only</code> → jump straight to the partner word (<code>when/than/nor/and/but also</code>) and confirm exact match and identical word type on both sides.",
      "<strong>Mirror Test for Comparisons:</strong> Cover the middle words (<code>is higher than</code>) and read the noun phrase on the left directly beside the noun phrase on the right. If they aren't the same <strong>category</strong> (metric vs. metric, city vs. city), <code>that of/those of</code> is missing.",
      "<strong>Conciseness Tie-Breaker:</strong> When two Sentence Correction options are both grammatically valid, eliminate the one containing redundancies (<code>reason... because</code>, <code>revert back</code>, <code>being that</code>), wordy noun strings, or unnecessary passive voice."
    ],
    questions: [
      {
        id: "t3-q1",
        difficulty: "Easy",
        prompt: 'Identify the segment that contains a grammatical error: "(A) Despite the tight deadline, / (B) the redesigned checkout page / (C) performed more faster than / (D) the previous version."',
        options: {
          A: "Despite the tight deadline,",
          B: "the redesigned checkout page",
          C: "performed more faster than",
          D: "the previous version."
        },
        correct: "C",
        solution: "Apply the double comparative rule. Monosyllabic adverbs/adjectives such as fast form their comparative degree by adding -er (faster), never by combining more with -er. The phrase more faster is a double comparative error and must be corrected to faster.",
        distractors: [
          "Why A is correct: Despite properly takes a noun phrase (the tight deadline) with no of (despite of would be wrong).",
          "Why B is correct: the redesigned checkout page is a properly formed singular subject noun phrase.",
          "Why D is correct: the previous version completes a valid like-with-like comparison against the redesigned checkout page."
        ],
        tip: "Immediately scan for more + -er or most + -est constructions (more faster, more better, most tallest) — always an instant error."
      },
      {
        id: "t3-q2",
        difficulty: "Easy",
        prompt: 'Identify the segment that contains a grammatical error: "(A) Hardly had the keynote speaker / (B) stepped onto the stage / (C) than the auditorium lights / (D) flickered and went out."',
        options: {
          A: "Hardly had the keynote speaker",
          B: "stepped onto the stage",
          C: "than the auditorium lights",
          D: "flickered and went out."
        },
        correct: "C",
        solution: "Apply the correlative conjunction pairing rule. Hardly (like scarcely and barely) always pairs with when, never than (which pairs exclusively with comparative no sooner). Segment C must be corrected to when the auditorium lights.",
        distractors: [
          "Why A is correct: Sentence-initial negative adverb Hardly properly triggers subject-auxiliary inversion (Hardly had the keynote speaker).",
          "Why B is correct: Past participle stepped correctly completes the Past Perfect had ... stepped, and onto accurately expresses movement onto a surface.",
          "Why D is correct: Simple Past verbs flickered and went out correctly express the second (subsequent) past action after Past Perfect."
        ],
        tip: "Pair Hardly/Scarcely → when and No sooner → than (mnemonic: No soon-er ends in comparative -er, so it takes than)."
      },
      {
        id: "t3-q3",
        difficulty: "Medium",
        prompt: 'Choose the best option to replace the underlined portion of the sentence: "The new onboarding portal allows hires not only to upload their documents but also scheduling their orientation sessions."',
        options: {
          A: "not only to upload their documents but also scheduling their orientation sessions",
          B: "not only to upload their documents but also to schedule their orientation sessions",
          C: "to not only upload their documents but also scheduling their orientation sessions",
          D: "not only uploading their documents but also to schedule their orientation sessions"
        },
        correct: "B",
        solution: "Apply the parallelism rule for correlative conjunctions. The grammatical structures immediately following not only and but also must be identical in form. Because allows [object] governs a to-infinitive (to upload), the second branch must also be a to-infinitive (to schedule). Option B maintains exact symmetry (to upload / to schedule) and proper correlative placement.",
        distractors: [
          "Why A fails: Mixes an infinitive (to upload) with a gerund (scheduling), breaking parallelism.",
          "Why C fails: Still breaks parallelism (upload vs. scheduling) and splits the infinitive to not only.",
          "Why D fails: Mixes a gerund (uploading) with an infinitive (to schedule) and violates the idiom allow someone to do something (allows hires uploading is ungrammatical)."
        ],
        tip: "Compare only the first word after not only and the first word after but also: to vs. scheduling (A ✗), to vs. to (B ✓), upload vs. scheduling (C ✗), uploading vs. to (D ✗)."
      },
      {
        id: "t3-q4",
        difficulty: "Medium",
        prompt: 'Choose the best option to replace the entire sentence: "Reviewing the transaction logs carefully, several unauthorized login attempts were detected by the security analyst."',
        options: {
          A: "Reviewing the transaction logs carefully, several unauthorized login attempts were detected by the security analyst.",
          B: "Having carefully reviewed the transaction logs, several unauthorized login attempts were detected by the security analyst.",
          C: "Careful review of the transaction logs, the security analyst detected several unauthorized login attempts.",
          D: "Reviewing the transaction logs carefully, the security analyst detected several unauthorized login attempts."
        },
        correct: "D",
        solution: "Apply the dangling modifier rule. An introductory participial phrase (Reviewing the transaction logs carefully,) must modify the very first noun/pronoun immediately after the comma, which must logically be the doer of the action. Because several unauthorized login attempts cannot review logs, the original sentence has a dangling modifier. Converting the main clause to active voice places the security analyst right after the comma. Option D fixes the modifier error cleanly and concisely.",
        distractors: [
          "Why A fails: Retains the dangling modifier (login attempts cannot review logs).",
          "Why B fails: Replaces the present participle with a perfect participle (Having carefully reviewed), but still leaves several unauthorized login attempts as the modified subject — still dangling.",
          "Why C fails: Drops the participle and turns the opening phrase into a detached noun phrase fragment (Careful review of the transaction logs,) with no linking preposition (it would require After a careful review...)."
        ],
        tip: 'Ask "WHO was reviewing the logs?" → the security analyst. Eliminate every option that does not place the security analyst immediately after the comma (eliminates A and B), then check that the opening phrase is grammatically complete (eliminates fragment C).'
      },
      {
        id: "t3-q5",
        difficulty: "Campus Placement",
        prompt: 'Identify the segment that contains a grammatical error: "(A) The latency of the updated / (B) microservices architecture is significantly / (C) lower than the monolithic / (D) system deployed last year."',
        options: {
          A: "The latency of the updated",
          B: "microservices architecture is significantly",
          C: "lower than the monolithic",
          D: "system deployed last year."
        },
        correct: "C",
        solution: "Apply the logical (like-with-like) comparison rule. The subject being compared is The latency (a performance metric), not the architecture itself. However, lower than the monolithic system illogically compares a metric (latency) directly to a system (monolithic system). Because latency is singular, the demonstrative pronoun phrase that of must be inserted inside Segment C: lower than that of the monolithic.",
        distractors: [
          "Why A is correct: The latency of the updated cleanly introduces the singular metric and begins modifying microservices architecture.",
          "Why B is correct: is properly agrees with singular head subject The latency (not plural-looking microservices), and significantly accurately modifies the comparative adjective lower.",
          "Why D is correct: system deployed last year correctly completes the noun phrase with a reduced relative clause ([which was] deployed last year)."
        ],
        tip: "Apply the Mirror Test around than: left side = The latency, right side = the monolithic system. Latency ≠ system → insert that of right after than (Segment C)."
      },
      {
        id: "t3-q6",
        difficulty: "Campus Placement",
        prompt: 'Choose the best option to replace the entire sentence: "The reason the release was delayed is because neither the frontend lead nor the backend engineer were able to replicate the crash."',
        options: {
          A: "The reason the release was delayed is that neither the frontend lead nor the backend engineer was able to replicate the crash.",
          B: "The reason the release was delayed is because neither the frontend lead nor the backend engineer were able to replicate the crash.",
          C: "The reason why the release was delayed is because neither the frontend lead nor the backend engineer was able to replicate the crash.",
          D: "The reason the release was delayed is that neither the frontend lead nor the backend engineer were able to replicate the crash."
        },
        correct: "A",
        solution: "Apply both the redundancy rule (reason ... is that) and the Rule of Proximity (neither...nor).\n1. Redundancy: The reason ... is because repeats the concept of causation twice (reason + because). Standard formal English requires The reason ... is that.\n2. SVA (Rule of Proximity): With neither the frontend lead nor the backend engineer, the verb must agree with the nearer subject, the backend engineer (singular) → requires was, not were. Option A corrects both errors cleanly.",
        distractors: [
          "Why B fails: Keeps the redundant reason ... is because and uses plural were instead of singular was.",
          "Why C fails: Fixes SVA (was), but compounds redundancy with reason why ... is because.",
          "Why D fails: Fixes the connector (reason ... is that), but leaves the SVA error (were instead of singular was)."
        ],
        tip: "Do two instant kills: (1) Kill any reason ... because (eliminates B and C); (2) Check the noun after nor (backend engineer = singular → kill were, eliminates D). Only A survives."
      }
    ],
    flashcards: [
      { front: "Hardly / Scarcely vs. No sooner", back: "Hardly / Scarcely / Barely → WHEN\nNo sooner → THAN\nBoth trigger inversion when sentence-initial (had he left)." },
      { front: "The reason ... is ___", back: "ALWAYS 'that', NEVER 'because' (double causation redundancy)." },
      { front: "Mirror Test for Comparisons", back: "Compare apples to apples: metric vs. metric.\nUse 'that of' (singular) or 'those of' (plural)." },
      { front: "ensure / insure / assure", back: "ensure = make certain\ninsure = financial protection\nassure = reassure a person" }
    ]
  }
];
