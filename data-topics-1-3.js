window.VERBAL_TOPICS_1_3 = [
  {
    id: 1,
    slug: "subject-verb-agreement-tenses",
    title: "Subject-Verb Agreement & Tenses",
    shortTitle: "SVA & Tenses",
    weight: "11% (6 Qs)",
    readTime: "10 min read",
    summary: "Quick rules for subject-verb matching, all 12 active tenses, conditionals, and wish/demand verbs.",
    objectives: [
      "Match verbs to the real subject — ignore extra words in between.",
      "Pick the right verb for indefinite pronouns, quantifiers, and collective nouns.",
      "Use time-clue words to pick the right tense out of all 12 active tenses.",
      "Apply future time-clause, conditional (Type 0–3), and subjunctive rules."
    ],
    sections: [
      {
        id: "sva-rules",
        heading: "A. Subject-Verb Agreement (SVA) — Quick Rules",
        html: `
          <ul class="rule-list">
            <li><strong>Basic Rule:</strong> One subject → singular verb (<code>is, was, has, works</code>). Many subjects → plural verb (<code>are, were, have, work</code>).</li>
            <li><strong>Ignore Middle Words:</strong> Phrases with <code>of</code>, <code>in</code>, <code>with</code>, <code>along with</code>, <code>as well as</code>, <code>together with</code>, <code>in addition to</code>, <code>accompanied by</code>, <code>except</code>, <code>besides</code>, <code>unlike</code>, or <code>rather than</code> do <strong>not</strong> change the subject. Match the <strong>first noun</strong>.
              <div class="example-line"><span class="badge-correct">CORRECT</span> The CEO, along with her directors, <strong>attends</strong> the summit.</div>
              <div class="example-line"><em>Easy trick:</em> Cover the phrase between commas and read the sentence straight through.</div>
            </li>
            <li><strong>Rule of Proximity (Nearest Noun):</strong> With <code>or</code>, <code>nor</code>, <code>either...or</code>, <code>neither...nor</code>, and <code>not only...but also</code>, match the noun <strong>closest to the verb</strong>.
              <div class="example-line"><span class="badge-correct">CORRECT</span> Neither the lead nor the <strong>analysts were</strong> notified.</div>
              <div class="example-line"><span class="badge-correct">CORRECT</span> Neither the analysts nor the <strong>lead was</strong> notified.</div>
            </li>
            <li><strong>Indefinite Pronouns:</strong> Use this quick chart.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Group</th><th>Words</th><th>Verb</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Always Singular</strong></td>
                  <td><code>each</code>, <code>every</code>, <code>one</code>, <code>either</code>, <code>neither</code>, <code>any-/every-/some-/no-</code> + <code>one/body/thing</code>, <code>many a + singular noun</code></td>
                  <td>Singular</td>
                </tr>
                <tr>
                  <td><strong>Always Plural</strong></td>
                  <td><code>both</code>, <code>few</code>, <code>many</code>, <code>several</code>, <code>others</code></td>
                  <td>Plural</td>
                </tr>
                <tr>
                  <td><strong>Check the <code>of</code> noun</strong></td>
                  <td><code>some</code>, <code>all</code>, <code>most</code>, <code>any</code>, <code>none</code>, <code>half</code>, <code>majority</code>, fractions/percentages</td>
                  <td>Matches noun after <code>of</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><em>Easy trick:</em> After <code>each of / one of</code>, replace the subject with <strong>he/she</strong> — the verb matches instantly.</p>
          <ul class="rule-list">
            <li><strong>Quantifiers:</strong>
              <ul>
                <li><strong>A number of</strong> + plural noun → <strong>plural verb</strong>. <em>(Remember: A = Many.)</em></li>
                <li><strong>The number of</strong> + plural noun → <strong>singular verb</strong>. <em>(Remember: The = Total count.)</em></li>
                <li><strong>More than one</strong> + singular noun → <strong>singular verb</strong> (<em>More than one issue was reported.</em>).</li>
                <li>Totals of money, distance, time, or weight → <strong>singular verb</strong> (<em>Five kilometers is a short jog.</em>).</li>
              </ul>
            </li>
            <li><strong><code>who / which / that</code> Clauses:</strong>
              <ul>
                <li><code>One of the</code> + plural noun + <code>who/that</code> → <strong>plural verb</strong> (talks about the group).</li>
                <li><code>The only one of the</code> + plural noun + <code>who/that</code> → <strong>singular verb</strong> (talks about just one).</li>
              </ul>
            </li>
            <li><strong>Collective &amp; <code>-s</code> Nouns:</strong>
              <ul>
                <li>Group nouns (<code>team, committee, jury, board, family</code>): <strong>singular</strong> when acting together; <strong>plural</strong> when acting separately.</li>
                <li>Subjects/diseases/uncountables ending in <code>-s</code> (<code>mathematics, economics, physics, news, measles, ethics, politics</code>): <strong>singular</strong>.</li>
                <li>Two-part items (<code>scissors, trousers, spectacles, tweezers</code>): <strong>plural</strong>; with <code>a pair of</code> → <strong>singular</strong>.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "tenses-framework",
        heading: "B. All 12 Active Tenses at a Glance",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tense</th><th>Formula</th><th>When to Use + Clue Words</th></tr></thead>
              <tbody>
                <tr><td><strong>Simple Present</strong></td><td><code>S + V1 (s/es)</code></td><td>Habits, facts, schedules (<code>always, usually, consistently, every day</code>)</td></tr>
                <tr><td><strong>Present Continuous</strong></td><td><code>S + is/am/are + V-ing</code></td><td>Happening right now (<code>right now, at present, currently</code>)</td></tr>
                <tr><td><strong>Present Perfect</strong></td><td><code>S + has/have + V3</code></td><td>Past action linked to now (<code>already, yet, just, ever, never, since, for</code>)</td></tr>
                <tr><td><strong>Present Perfect Cont.</strong></td><td><code>S + has/have + been + V-ing</code></td><td>Started earlier, still going (<code>since + point, for + duration</code>)</td></tr>
                <tr><td><strong>Simple Past</strong></td><td><code>S + V2</code></td><td>Finished at a known past time (<code>yesterday, ago, last week, in 2021</code>)</td></tr>
                <tr><td><strong>Past Continuous</strong></td><td><code>S + was/were + V-ing</code></td><td>Ongoing past action, often cut off (<code>while, as</code>)</td></tr>
                <tr><td><strong>Past Perfect</strong></td><td><code>S + had + V3</code></td><td>First of <strong>two</strong> past actions (<code>before, after, by the time, already, until</code>)</td></tr>
                <tr><td><strong>Past Perfect Cont.</strong></td><td><code>S + had + been + V-ing</code></td><td>Ongoing action before a past moment (<code>for two hours before...</code>)</td></tr>
                <tr><td><strong>Simple Future</strong></td><td><code>S + will/shall + V1</code></td><td>Plans, predictions, facts (<code>tomorrow, soon, next month</code>)</td></tr>
                <tr><td><strong>Future Continuous</strong></td><td><code>S + will + be + V-ing</code></td><td>In progress at a future time (<code>at 5 p.m. tomorrow</code>)</td></tr>
                <tr><td><strong>Future Perfect</strong></td><td><code>S + will + have + V3</code></td><td><strong>Done before</strong> a future time (<code>by tomorrow, by the time + V1</code>)</td></tr>
                <tr><td><strong>Future Perfect Cont.</strong></td><td><code>S + will + have + been + V-ing</code></td><td>Duration up to a future point (<code>by June, for five years</code>)</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Remember:</em> Spot <strong><code>by + future time</code></strong>? Think <strong>Future Perfect</strong> (<code>will have + V3</code>).</p>
        `
      },
      {
        id: "sequence-conditionals",
        heading: "C. Time Clauses, Conditionals & Subjunctive",
        html: `
          <ul class="rule-list">
            <li><strong>No <code>will</code> in Future Time Clauses:</strong> After <code>when, before, after, until, as soon as, by the time, unless</code>, use <strong>Simple Present</strong> instead of <code>will</code>.
              <div class="example-line"><span class="badge-correct">CORRECT</span> By the time the team <strong>arrives</strong>, the meeting <strong>will have started</strong>.</div>
            </li>
            <li><strong>Conditionals (<code>If</code>-clauses):</strong>
              <div class="formula-box">
Type 0 (Facts):          If + V1, V1
Type 1 (Real Future):    If + V1, will + V1
Type 2 (Unreal Now):     If + V2 (use "were"), would + V1
Type 3 (Unreal Past):    If + had + V3, would have + V3
              </div>
              <div class="example-line"><em>Easy trick:</em> Never put <code>will</code> or <code>would</code> in the <code>if</code> part.</div>
            </li>
            <li><strong>Demand / Urgency Verbs (Subjunctive):</strong> After <code>insist, demand, recommend, suggest, require, imperative, essential</code> + <code>that</code>, use the <strong>base verb <code>V1</code></strong> (no <code>-s</code>; use <code>be</code> instead of <code>is/are</code>).
              <div class="example-line"><span class="badge-correct">CORRECT</span> It is essential that every applicant <strong>submit</strong> the ID proof before noon.</div>
            </li>
            <li><strong>"It is (high) time":</strong> Always follow with <strong><code>subject + V2</code></strong> (<em>It is high time we <strong>upgraded</strong> the server.</em>).</li>
          </ul>
        `
      }
    ],
    traps: [
      "<strong>Nearby Plural Trap:</strong> Never let a plural noun inside an <code>of</code> phrase control the verb (<em>\"The quality of the materials <strong>is</strong> poor\"</em>).",
      "<strong>Inverted Sentences:</strong> After <code>There/Here</code> or a leading place phrase, look <strong>after</strong> the verb for the real subject.",
      "<strong>Past Date + Present Perfect:</strong> Never pair <code>has/have + V3</code> with finished past words like <code>yesterday</code>, <code>last year</code>, or <code>ago</code> — use Simple Past.",
      "<strong>Since vs. For:</strong> Use <code>since</code> for a starting point (<em>since Monday</em>) and <code>for</code> for a time length (<em>for three hours</em>).",
      "<strong>No <code>-ing</code> on State Verbs:</strong> Verbs like <code>know, own, believe, resemble, contain, belong</code> rarely take continuous <code>-ing</code>.",
      "<strong>Double <code>will</code> / Extra <code>had</code>:</strong> Never use <code>will</code> in both halves of a future sentence, or <code>had + V3</code> when there is only one past event."
    ],
    shortcuts: [
      "<strong>Bracket Test:</strong> Cross out extra phrases starting with <code>of, with, along with, as well as</code> and match the verb to what's left.",
      "<strong>2-vs-2 Split:</strong> When options have two singular and two plural verbs, decide singular vs. plural first to cut half the choices fast.",
      "<strong>Underline Time Clues:</strong> Circle words like <code>right now, yesterday, since, by the time, consistently</code> before reading the options.",
      "<strong>The \"Only One\" Check:</strong> For <code>one of the [plural] who...</code>, use plural unless you see the words <strong>the only</strong>."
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
    summary: "Quick guide to time/place prepositions, fixed pairs, zero-preposition verbs, and sound-based a/an/the rules.",
    objectives: [
      "Pick the right time/place preposition fast (at/on/in, since/for, by/until, between/among).",
      "Memorize high-frequency fixed prepositions and verbs that take NO preposition.",
      "Choose a/an by sound (not spelling), use 'the' for specific nouns, and drop unnecessary articles."
    ],
    sections: [
      {
        id: "prep-time-place",
        heading: "A. Time, Place & Direction Prepositions",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Word</th><th>Time</th><th>Place / Use</th></tr></thead>
              <tbody>
                <tr><td><code>at</code></td><td>Exact times (<code>at 2:00 a.m., at noon, at night</code>)</td><td>Exact points (<code>at the desk, at Gate 4</code>)</td></tr>
                <tr><td><code>on</code></td><td>Days &amp; dates (<code>on Monday, on July 4</code>)</td><td>Surfaces &amp; floors (<code>on the table, on the 3rd floor</code>)</td></tr>
                <tr><td><code>in</code></td><td>Months, years, seasons (<code>in May, in 2026, in summer</code>)</td><td>Inside areas, cities, countries (<code>in the room, in India</code>)</td></tr>
                <tr><td><code>since / for</code></td><td><code>since</code> = start point; <code>for</code> = length of time</td><td>—</td></tr>
                <tr><td><code>by / until</code></td><td><code>by</code> = deadline; <code>until</code> = keeps going up to</td><td><code>by</code> = next to</td></tr>
                <tr><td><code>during</code></td><td>Inside a named event (<code>during the audit</code>)</td><td>Never use with counted time after <code>last</code></td></tr>
                <tr><td><code>between / among</code></td><td>Two specific points</td><td><code>between</code> = 2 (or pairwise); <code>among</code> = group of 3+</td></tr>
                <tr><td><code>beside / besides</code></td><td>—</td><td><code>beside</code> = next to; <code>besides</code> = in addition to</td></tr>
                <tr><td><code>in / into</code></td><td>—</td><td><code>in</code> = already inside; <code>into</code> = moving inside</td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Remember:</em> Narrow → wide pyramid: <strong>at</strong> (clock) → <strong>on</strong> (day/date) → <strong>in</strong> (month/year).</p>
        `
      },
      {
        id: "fixed-preps",
        heading: "B. Must-Know Fixed Prepositions",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fixed Pair</th><th>Quick Example</th></tr></thead>
              <tbody>
                <tr><td><code>abide by / comply with / adhere to</code></td><td>abide <strong>by</strong> rules; comply <strong>with</strong> norms; adhere <strong>to</strong> policy</td></tr>
                <tr><td><code>abstain / refrain / barred / prohibited / exempt from</code></td><td>barred <strong>from</strong> bidding; exempt <strong>from</strong> tax</td></tr>
                <tr><td><code>averse / conducive / prone / vulnerable / indifferent / prior / superior / inferior / senior to</code></td><td>averse <strong>to</strong> risks; superior <strong>to</strong> the old model</td></tr>
                <tr><td><code>accused / guilty / convicted / capable / deprived / fond of</code></td><td>capable <strong>of</strong> scaling; deprived <strong>of</strong> access</td></tr>
                <tr><td><code>insist / rely / depend / congratulate / focus on</code></td><td>insist <strong>on</strong> verifying; congratulate her <strong>on</strong> the win</td></tr>
                <tr><td><code>agree with / to / on</code></td><td><code>with</code> person · <code>to</code> proposal · <code>on</code> topic/terms</td></tr>
                <tr><td><code>different from</code></td><td>different <strong>from</strong> the legacy design</td></tr>
                <tr><td><code>die of / die from</code></td><td><code>of</code> disease/hunger · <code>from</code> injury/external cause</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "zero-prep-verbs",
        heading: "C. Verbs That Take NO Preposition",
        html: `
          <p>Never add a preposition right after these verbs in active voice:</p>
          <div class="formula-box">
discuss (not about) | emphasize (not on) | order (not for)
resemble (not to/with) | comprise (not of; "consist of" is OK)
enter [a place] (not into; "enter into a deal" is OK)
marry (not with) | attack (not on) | await (not for)
return (not back) | reach (not at/to)
          </div>
          <p><em>Easy trick:</em> <code>discuss</code> already means "talk about" — so <em>discuss about</em> says "about" twice.</p>
        `
      },
      {
        id: "articles-framework",
        heading: "D. Articles Made Simple (a, an, the, Ø)",
        html: `
          <ul class="rule-list">
            <li><strong><code>a</code> vs. <code>an</code> — Trust the SOUND, Not the Letter:</strong>
              <ul>
                <li><code>a</code> before a <strong>consonant sound</strong> (including "yoo" and "wuh"): <code>a university, a European, a unique idea, a unanimous vote, a one-way street</code>.</li>
                <li><code>an</code> before a <strong>vowel sound</strong> (including silent <code>h</code> and letter names): <code>an hour, an honest mistake, an heir, an MBA (/em/), an FIR (/ef/), an X-ray (/eks/)</code>.</li>
              </ul>
            </li>
            <li><strong>Use <code>the</code> For:</strong>
              <ul>
                <li>A specific noun already named or defined (<code>the advice offered by the mentor</code>, <code>the compliance division of APAC</code>).</li>
                <li>Superlatives &amp; ordinals (<code>the rarest quality, the first release</code>).</li>
                <li>Oceans, rivers, deserts, mountain <strong>ranges</strong> (<code>the Himalayas</code>, not <code>the Mt. Everest</code>), island <strong>groups</strong> (<code>the Maldives</code>).</li>
                <li>Countries with plural/political names (<code>the US, the UK, the Netherlands, the Philippines</code>).</li>
                <li>Groups (<code>the elderly, the unemployed</code>), parallel comparatives (<code>the faster..., the better...</code>), and instruments (<code>play the piano</code>).</li>
              </ul>
            </li>
            <li><strong>Use NO Article (<code>Ø</code>) For:</strong>
              <ul>
                <li>General plural or abstract nouns (<code>Honesty matters.</code>, <code>Servers need cooling.</code>).</li>
                <li>People, cities, continents, most single countries (<code>India, Japan</code>), languages, subjects, sports, and meals.</li>
              </ul>
            </li>
          </ul>
          <p><em>Easy trick:</em> General <em>"Honesty is good"</em> = <strong>Ø</strong>. Specific <em>"<strong>The</strong> honesty she showed"</em> = <strong>the</strong>.</p>
        `
      }
    ],
    traps: [
      "<strong>Spelling Trap for a/an:</strong> Always choose by pronunciation — write <code>an MBA</code>, <code>an hour</code>, <code>a unique</code>, and <code>a European</code>.",
      "<strong>Extra Preposition Trap:</strong> Cut redundant prepositions after <code>discussed, ordered, emphasized, resembles, entered (a room)</code>.",
      "<strong>Compliance Mix-Up:</strong> Write <code>comply with</code> and <code>abide by</code> — never swap them.",
      "<strong><code>to + V-ing</code> Trap:</strong> After <code>averse to, look forward to, accustomed to, object to, committed to</code>, always use a gerund (<code>V-ing</code>), not <code>V1</code>.",
      "<strong>Specific Abstract Noun:</strong> Add <code>the</code> whenever a general abstract noun is narrowed down by a following phrase (<em>\"<strong>The</strong> honesty she showed\"</em>).",
      "<strong>Missing <code>the</code> on Superlatives:</strong> Always put <code>the</code> before <code>-est / most</code> adjectives (<em>\"<strong>the</strong> rarest quality\"</em>)."
    ],
    shortcuts: [
      "<strong>Say-It-Aloud Test:</strong> Whisper the word right after <code>a/an</code> — \"yoo/wuh\" needs <code>a</code>, while \"em/ef/es/ex\" needs <code>an</code>.",
      "<strong>\"Talk About\" Swap:</strong> Replace <code>discuss</code> with \"talk about\" to instantly catch redundant <code>about</code>.",
      "<strong>\"Which One?\" Test:</strong> If the sentence tells you <em>which exact</em> noun you mean (via <code>that/who/of</code>), pick <code>the</code>.",
      "<strong>Length vs. Point:</strong> Counted durations take <code>for</code>; start points take <code>since</code> (perfect tense); clock = <code>at</code>, day = <code>on</code>, month/year = <code>in</code>."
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
    summary: "A fast 8-point checklist to catch correlative pairs, dangling modifiers, bad comparisons, extra words, and confused word pairs.",
    objectives: [
      "Run the 8-point checklist in order on any error-spotting sentence.",
      "Catch wrong correlative pairs and mismatched parallel forms fast.",
      "Fix dangling modifiers, unfair comparisons (that of / those of), and double comparatives.",
      "Cut redundant phrases and pick the right word from commonly confused pairs."
    ],
    sections: [
      {
        id: "audit-checklist",
        heading: "A. 8-Point Error Check (Scan in Order)",
        html: `
          <ol class="rule-list">
            <li><strong>SVA:</strong> Does the verb match the real subject (ignoring middle phrases)?</li>
            <li><strong>Tense:</strong> Do verb tenses match the time clues (e.g., <code>by the time</code>, <code>had + V3</code>)?</li>
            <li><strong>Pronouns:</strong> Same number? Correct case (<code>who</code> = subject, <code>whom</code> = object)? Clear noun?</li>
            <li><strong>Modifiers:</strong> Does an opening <code>-ing</code> phrase match the first noun after the comma? Is <code>only</code> next to the word it limits?</li>
            <li><strong>Parallelism:</strong> Do items in a list or pair share the exact same form?</li>
            <li><strong>Comparisons:</strong> Comparing like with like (<code>that of / those of</code>)? <code>fewer</code> (countable) vs. <code>less</code> (uncountable)?</li>
            <li><strong>Fixed Pairs:</strong> Check <code>either/or</code>, <code>neither/nor</code>, <code>hardly/when</code>, <code>no sooner/than</code>.</li>
            <li><strong>Extra Words:</strong> Cut repeated meanings and wordy filler.</li>
          </ol>
        `
      },
      {
        id: "correlative-pairs",
        heading: "B. Correlative Conjunction Pairs",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Always Use</th><th>Never Use</th></tr></thead>
              <tbody>
                <tr><td><code>either ... or</code></td><td><code>either ... nor</code></td></tr>
                <tr><td><code>neither ... nor</code></td><td><code>neither ... or</code></td></tr>
                <tr><td><code>not only ... but also</code></td><td><code>not only ... but</code></td></tr>
                <tr><td><code>both ... and</code></td><td><code>both ... as well as / along with</code></td></tr>
                <tr><td><code>no sooner ... than</code></td><td><code>no sooner ... when / then</code></td></tr>
                <tr><td><code>hardly / scarcely / barely ... when</code></td><td><code>hardly / scarcely / barely ... than</code></td></tr>
                <tr><td><code>between ... and</code></td><td><code>between ... to</code></td></tr>
                <tr><td><code>from ... to</code></td><td><code>from ... and</code></td></tr>
                <tr><td><code>although / though ... yet</code> (or comma)</td><td><code>although / though ... but</code></td></tr>
                <tr><td><code>lest ... should</code></td><td><code>lest ... should not</code></td></tr>
              </tbody>
            </table>
          </div>
          <p><em>Remember:</em> No soon<strong>er</strong> ends in <code>-er</code>, so it pairs with <strong>than</strong>; <code>hardly/scarcely</code> pairs with <strong>when</strong>.</p>
        `
      },
      {
        id: "modifier-comparison",
        heading: "C. Modifier & Comparison Rules",
        html: `
          <ul class="rule-list">
            <li><strong>Dangling Modifier:</strong> The noun right after an opening <code>-ing</code> comma phrase must be the <strong>doer</strong> of that action.</li>
            <li><strong>Misplaced Modifier:</strong> Put <code>only, just, merely, almost</code> right before the word they limit.</li>
            <li><strong>Compare Like with Like:</strong> Insert <code>that of</code> (singular) or <code>those of</code> (plural) so you compare two matching things.
              <div class="example-line"><span class="badge-correct">CORRECT</span> The latency of System A is lower than <strong>that of</strong> System B.</div>
            </li>
            <li><strong>No Double Comparatives:</strong> Never combine <code>more/most</code> with <code>-er/-est</code> (no <code>more faster</code>, <code>most easiest</code>).</li>
            <li><strong>Compare Against Others:</strong> Add <code>other/else</code> when comparing one item to its own group (<em>"faster than <strong>any other</strong> tool"</em>).</li>
          </ul>
        `
      },
      {
        id: "redundancy-kill-list",
        heading: "D. Redundancy Kill-List (Cut the Extra Word)",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Wrong (Repeats Meaning)</th><th>Right (Short &amp; Clean)</th></tr></thead>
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
        heading: "E. Commonly Confused Word Pairs",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Pair</th><th>Quick Meaning</th></tr></thead>
              <tbody>
                <tr><td><code>affect / effect</code></td><td><code>affect</code> = verb (change); <code>effect</code> = noun (result)</td></tr>
                <tr><td><code>ensure / insure / assure</code></td><td><code>ensure</code> = make sure; <code>insure</code> = money cover; <code>assure</code> = tell a person</td></tr>
                <tr><td><code>principle / principal</code></td><td><code>principle</code> = rule/belief; <code>principal</code> = main/head/sum</td></tr>
                <tr><td><code>its / it's</code></td><td><code>its</code> = belonging to it; <code>it's</code> = it is / it has</td></tr>
                <tr><td><code>farther / further</code></td><td><code>farther</code> = physical distance; <code>further</code> = extra/more</td></tr>
                <tr><td><code>fewer / less</code></td><td><code>fewer</code> = countable items; <code>less</code> = uncountable stuff</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    traps: [
      "<strong>Passive Dangling Modifier:</strong> An opening <code>-ing</code> phrase cannot sit next to a passive object that cannot do the action.",
      "<strong>Swapped <code>hardly / no sooner</code>:</strong> Never mix them — <code>Hardly</code> takes <code>when</code>, and <code>No sooner</code> takes <code>than</code>.",
      "<strong>Broken <code>not only...but also</code>:</strong> Both halves must start with the exact same word type (e.g., <code>to upload / to schedule</code>).",
      "<strong><code>reason ... because</code> Trap:</strong> Replace <code>because</code> with <code>that</code> whenever you see <em>The reason ... is</em>.",
      "<strong>Missing <code>that of</code>:</strong> Watch for a metric (latency, salary) being unfairly compared to a thing (system, company).",
      "<strong>Missing Inversion:</strong> After sentence-initial <code>Hardly, Scarcely, Never, Seldom, Not only, No sooner</code>, flip the helper verb before the subject (<em>\"No sooner <strong>had he left</strong>...\"</em>)."
    ],
    shortcuts: [
      "<strong>Who-Did-It Test:</strong> After an opening <code>-ing/-ed</code> comma phrase, make sure the very next noun actually performs that action.",
      "<strong>2-Second Pair Check:</strong> Spot <code>Hardly/No sooner/Neither/Both/Not only</code> and jump straight to its partner word.",
      "<strong>Mirror Test:</strong> Cover the comparison words and verify the left noun and right noun are the exact same type.",
      "<strong>Shortest Wins:</strong> Between two grammatically correct choices, pick the cleaner, shorter one without repeated meanings."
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
