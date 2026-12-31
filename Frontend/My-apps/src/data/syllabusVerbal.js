export const VERBAL_TOPICS = [
  {
    slug: "verbal-parts-of-speech",
    title: "Parts of Speech",
    shortSummary: "Identify nouns, pronouns, verbs, adjectives, adverbs, conjunctions, and their grammatical roles in context.",
    subtopics: [
      { name: "Nouns, pronouns & case", explanation: "Subjective (I/he/who) vs objective (me/him/whom) vs possessive forms and countable/uncountable nouns." },
      { name: "Adjectives vs adverbs", explanation: "Adjectives modify nouns/pronouns; adverbs modify verbs, adjectives, or other adverbs." },
      { name: "Conjunctions & correlative pairs", explanation: "Balanced pairings such as 'either...or', 'neither...nor', 'not only...but also', and 'hardly...when'." },
    ],
    introduction: "Parts of Speech form the building blocks of English grammar. Understanding how a word functions inside a specific sentence unlocks error detection and fill-in-the-blank questions.",
    definition: "Parts of speech classify words into eight functional categories (noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection) based on their grammatical role.",
    importantConcepts: [
      "The same word can act as different parts of speech depending on context ('fast' can be noun, verb, adjective, or adverb).",
      "Linking verbs (be, seem, feel, taste, look) take ADJECTIVES, not adverbs ('She feels bad', NOT 'badly').",
      "Uncountable nouns (advice, information, luggage, furniture, news) never take plural '-s' or 'a/an'.",
    ],
    formulas: [
      { name: "Pronoun Order Rule", formula: "Good/neutral sense: 2nd - 3rd - 1st (You, he, and I) | Fault/confession: 1st - 2nd - 3rd (I, you, and he)", note: "Standard formal grammar convention." },
      { name: "Correlative Conjunction Pairs", formula: "Scarcely/Hardly -> when | No sooner -> than | Although/Though -> yet (or comma)", note: "Never mix 'no sooner' with 'when' or 'than' with 'hardly'." },
    ],
    solvedExamples: [
      {
        problem: "Identify the error: 'He gave me two important informations about the upcoming interview.'",
        steps: [
          "'Information' is an uncountable noun in standard English.",
          "It cannot take a plural '-s' or direct numeral ('two informations').",
          "Correction: 'two pieces of important information'.",
        ],
        answer: "Replace 'two important informations' with 'two pieces of important information'",
      },
      {
        problem: "Choose the correct word: 'Between you and (I / me), the plan seems risky.'",
        steps: [
          "'Between' is a preposition, and prepositions always take the objective pronoun case.",
          "Objective form of 'I' is 'me'.",
        ],
        answer: "me",
      },
    ],
    beginnerConcepts: [
      "Distinguish adjectives (modify nouns) from adverbs (usually modify verbs/adjectives).",
      "Memorize common uncountable nouns (furniture, scenery, advice, equipment, baggage).",
    ],
    intermediateConcepts: [
      "Choose 'who' (subject: he/she) vs 'whom' (object: him/her) in relative clauses.",
      "Apply reflexive pronouns correctly ('myself' cannot stand alone as a subject!).",
    ],
    advancedConcepts: [
      "Recognize inversion after negative adverbs ('Seldom have I seen...', 'Hardly had he arrived when...').",
    ],
    commonMistakes: [
      "Saying 'Between you and I' instead of 'Between you and me'.",
      "Using 'more better' (double comparative) or adding '-ly' after sensory linking verbs ('smells sweetly' -> 'smells sweet').",
    ],
    examTips: [
      "Whenever you see 'Between', 'Let', or any preposition, immediately verify the pronoun after it is in objective form (me, him, her, us, them).",
    ],
  },
  {
    slug: "verbal-tenses",
    title: "Tenses",
    shortSummary: "Master all 12 verb tenses, time-marker clues, and sequence-of-tense rules in conditional and complex sentences.",
    subtopics: [
      { name: "Simple, continuous & perfect forms", explanation: "Choosing the exact aspect across past, present, and future timelines." },
      { name: "Present perfect vs simple past", explanation: "Using simple past for completed time markers ('yesterday', 'in 2020') and present perfect with 'since/for/already'." },
      { name: "Conditional sentences (Types 0, 1, 2, 3)", explanation: "Matching if-clause verb tense with main-clause modal ('If I had known, I would have helped')." },
    ],
    introduction: "Tenses express when an action occurs and whether it is ongoing or completed. Placement tests heavily target time-marker mismatches and conditional clauses.",
    definition: "Tense indicates the chronological time and completion aspect of an action or state expressed by a verb.",
    importantConcepts: [
      "Past time markers ('yesterday', 'last year', 'two days ago') MUST take Simple Past (V2), never Present Perfect ('has/have + V3').",
      "Since = starting point in time ('since 2019', 'since Monday'); For = duration ('for three hours').",
      "When two past actions occur sequentially, the EARLIER action takes Past Perfect ('had + V3') and the LATER takes Simple Past ('V2').",
    ],
    formulas: [
      { name: "Type 1 / 2 / 3 Conditionals", formula: "1: If V1 -> will V1 | 2: If V2 (or were) -> would V1 | 3: If had V3 -> would have V3", note: "Never put 'will' or 'would' inside the if-clause!" },
      { name: "Before / After Past Sequence", formula: "Had + V3 before V2  |  V2 after Had + V3", note: "The earlier event gets 'had + V3'." },
    ],
    solvedExamples: [
      {
        problem: "Correct the sentence: 'She has submitted the assignment yesterday evening.'",
        steps: [
          "The sentence contains a definite finished past time marker ('yesterday evening').",
          "Present perfect ('has submitted') cannot pair with a definite past time marker.",
          "Replace with Simple Past: 'submitted'.",
        ],
        answer: "She submitted the assignment yesterday evening.",
      },
      {
        problem: "Complete: 'If he _____ harder last semester, he would have cleared the exam.'",
        steps: [
          "Main clause uses 'would have cleared' (would have + V3 -> Type 3 Unreal Past Conditional).",
          "Therefore, the if-clause must use Past Perfect ('had + V3'): 'had studied' / 'had worked'.",
        ],
        answer: "had worked",
      },
    ],
    beginnerConcepts: [
      "Match 'since' (point of time) vs 'for' (duration) with perfect continuous tenses.",
      "Avoid stative verbs in continuous form ('I am knowing' -> 'I know').",
    ],
    intermediateConcepts: [
      "Use 'It is high time + Subject + V2' (unreal past subjunctive: 'It is high time we left').",
      "Keep tense consistency across multi-clause reported past statements.",
    ],
    advancedConcepts: [
      "Use inverted Type-3 conditionals ('Had I known...' instead of 'If I had known...').",
    ],
    commonMistakes: [
      "Writing 'If I would have known...' (never put 'would have' inside the 'if' clause!).",
      "Using Present Continuous instead of Present Perfect Continuous with 'since/for' ('I am working here since 2021' -> 'have been working').",
    ],
    examTips: [
      "Spot time words first ('ago', 'since', 'by tomorrow', 'before')—the time word dictates the exact tense in 80% of questions.",
    ],
  },
  {
    slug: "verbal-articles",
    title: "Articles",
    shortSummary: "Choose 'a', 'an', 'the', or zero article accurately based on initial sound, specificity, and fixed idioms.",
    subtopics: [
      { name: "Indefinite articles (a / an)", explanation: "Chosen strictly by initial SOUND (vowel sound -> 'an', consonant sound -> 'a'), not spelling." },
      { name: "Definite article (the)", explanation: "Used for specific/known nouns, superlatives, unique entities, rivers, and comparative parallels." },
      { name: "Zero article omissions", explanation: "Omitting articles before proper names, languages, meals, and general abstract/plural nouns." },
    ],
    introduction: "Articles look tiny, yet 'a/an/the' errors are among the top traps in placement Error Detection and Cloze Tests.",
    definition: "Articles (a, an, the) are determiners placed before nouns to signal whether the noun is nonspecific (indefinite) or uniquely identified (definite).",
    importantConcepts: [
      "Sound rule, not letter rule: 'an honest man' (silent h -> 'o' sound), 'a university' ('yu' consonant sound), 'an MBA' ('em' vowel sound).",
      "Use 'the' before superlatives ('the best'), ordinals ('the first'), musical instruments ('play the piano'), and parallel comparatives ('The higher you go, the cooler it is').",
      "Omit 'the' before institutions used for their primary purpose ('go to school' as student vs 'go to the school' to visit).",
    ],
    formulas: [
      { name: "A vs An Sound Test", formula: "Vowel sound (a, e, i, o, u sound) -> 'an' | Consonant sound (including 'yu', 'wa') -> 'a'", note: "Say the abbreviation/word aloud mentally." },
    ],
    solvedExamples: [
      {
        problem: "Fill in the blanks: 'He is ___ European working as ___ honorary advisor at ___ university.'",
        steps: [
          "'European' starts with 'yu' consonant sound -> 'a'.",
          "'Honorary' has silent 'h' (starts with 'o' vowel sound) -> 'an'.",
          "'University' starts with 'yu' consonant sound -> 'a'.",
        ],
        answer: "a, an, a",
      },
      {
        problem: "Spot the error: 'He was appointed the principal of the college last week.'",
        steps: [
          "Verbs of appointment/election/nomination ('appointed', 'elected', 'made', 'crowned') take NO article before a unique official post.",
          "Remove 'the' before 'principal'.",
        ],
        answer: "Remove 'the' before 'principal'",
      },
    ],
    beginnerConcepts: [
      "Apply the initial-sound test on abbreviations (an MLA, a B.Tech, an FIR, a one-rupee note).",
      "Use 'the' when a previously introduced noun is mentioned a second time.",
    ],
    intermediateConcepts: [
      "Omit articles before languages ('speak English'), sports ('play cricket'), and abstract qualities ('Honesty is best') unless specified ('the honesty of that boy').",
      "Use 'the' before 'the rich / the poor' to denote an entire class.",
    ],
    advancedConcepts: [
      "Distinguish 'a + noun1 and noun2' (one person holding two roles) vs 'a + noun1 and a + noun2' (two distinct people).",
    ],
    commonMistakes: [
      "Writing 'an university' or 'an one-eyed man' because of the vowel letter 'u'/'o'.",
      "Using 'the' before 'appointment/election' titles ('elected the President' -> 'elected President').",
    ],
    examTips: [
      "In parallel structures like 'The more we read, the wiser we grow', verify BOTH clauses keep 'the' before the comparative.",
    ],
  },
  {
    slug: "verbal-prepositions",
    title: "Prepositions",
    shortSummary: "Master time/place prepositions (in, on, at, by, until) and high-frequency fixed verb-preposition collocations.",
    subtopics: [
      { name: "Time & place prepositions", explanation: "Point vs surface vs enclosure: at (exact point/time), on (surface/day/date), in (enclosed area/month/year)." },
      { name: "Fixed prepositional collocations", explanation: "Mandatory pairings like 'accused of', 'abide by', 'comply with', 'prefer X to Y', and 'insist on'." },
      { name: "Zero-preposition verbs", explanation: "Transitive verbs that reject extra prepositions: 'discuss', 'describe', 'comprise', 'enter', 'order'." },
    ],
    introduction: "Prepositions rarely follow strict translations from native languages—they rely on spatial logic and memorized English collocations.",
    definition: "A preposition connects a noun or pronoun to another word in a sentence to show spatial, temporal, or logical relationships.",
    importantConcepts: [
      "Time scale: AT (5 PM, noon, night), ON (Monday, 12th June), IN (July, 2026, the morning).",
      "Between (strictly 2 items or distinct pairs) vs Among (3+ items collectively).",
      "Beside (next to) vs Besides (in addition to); In (static location) vs Into (motion inward).",
    ],
    formulas: [
      { name: "High-Yield Fixed Pairings", formula: "Prefer X to Y | Senior/Junior/Superior + to | Comprise (no 'of') vs Consist + of | Despite (no 'of') vs In spite + of", note: "Tested repeatedly in Error Detection." },
    ],
    solvedExamples: [
      {
        problem: "Identify the error: 'Despite of heavy traffic, she reached the office on time.'",
        steps: [
          "'Despite' already means 'in spite of' and NEVER takes 'of'.",
          "Either use 'Despite heavy traffic' or 'In spite of heavy traffic'.",
        ],
        answer: "Remove 'of' after 'Despite'",
      },
      {
        problem: "Fill in: 'The committee consists ___ five members and we must abide ___ its decision.'",
        steps: [
          "'Consists' always pairs with 'of' (unlike 'comprises', which takes no preposition).",
          "'Abide' always pairs with 'by'.",
        ],
        answer: "of, by",
      },
    ],
    beginnerConcepts: [
      "Choose AT / ON / IN accurately for dates, hours, months, and locations.",
      "Distinguish 'since' (point in time) vs 'for' (duration) vs 'from' (non-perfect tense start).",
    ],
    intermediateConcepts: [
      "Drop redundant prepositions after 'discuss', 'order', 'investigate', 'emphasize', 'enter' (physical entry), and 'resemble'.",
      "Use 'die of' (disease) vs 'die from' (external cause like injury/overwork).",
    ],
    advancedConcepts: [
      "Differentiate 'agree with (person)', 'agree to (proposal)', and 'agree on (point/terms)'.",
    ],
    commonMistakes: [
      "Saying 'discuss about the problem' or 'comprises of 5 chapters'.",
      "Using 'than' after 'prefer', 'senior', or 'inferior' instead of 'to'.",
    ],
    examTips: [
      "Scan every transitive verb ('discuss', 'await', 'attack', 'despite', 'comprise') for illegal extra prepositions—it's one of the fastest error catches.",
    ],
  },
  {
    slug: "verbal-subject-verb-agreement",
    title: "Subject-Verb Agreement",
    shortSummary: "Match singular/plural verbs accurately across compound subjects, intervening phrases, collective nouns, and quantifiers.",
    subtopics: [
      { name: "Intervening phrases & prepositions", explanation: "Ignoring phrases like 'along with', 'as well as', and 'together with' when matching the true subject." },
      { name: "Either/or & neither/nor proximity", explanation: "Verb agrees with the nearest noun after 'or'/'nor'." },
      { name: "Indefinite pronouns & collective nouns", explanation: "'Each', 'everyone', 'neither', and 'many a' take singular verbs." },
    ],
    introduction: "Subject-Verb Agreement is the #1 most tested rule in placement grammar sections. The trick is finding the TRUE head subject hidden inside long prepositional phrases.",
    definition: "Subject-Verb Agreement requires a verb to match its grammatical subject in number (singular or plural) and person.",
    importantConcepts: [
      "Phrases like 'along with', 'as well as', 'together with', 'besides' do NOT pluralize the subject—match the FIRST subject!",
      "'Each', 'Every', 'Everyone', 'Somebody', 'Neither of', 'One of the [plural noun]' ALWAYS take a SINGULAR verb.",
      "For 'Either A or B' / 'Neither A nor B' / 'Not only A but also B', the verb matches B (the CLOSER subject).",
    ],
    formulas: [
      { name: "A Number vs The Number", formula: "'A number of + plural noun' -> PLURAL verb  |  'The number of + plural noun' -> SINGULAR verb", note: "'The number' refers to one numerical count." },
      { name: "One of the + Plural Noun", formula: "'One of the [plural nouns] + SINGULAR verb'  |  'One of the [plural nouns] who/that + PLURAL verb'", note: "Watch for relative pronouns 'who/that'!" },
    ],
    solvedExamples: [
      {
        problem: "Correct the sentence: 'Neither the manager nor the employees was informed about the policy change.'",
        steps: [
          "In 'neither...nor', the verb agrees with the closer subject ('the employees', plural).",
          "Change 'was' to 'were'.",
        ],
        answer: "Neither the manager nor the employees were informed about the policy change.",
      },
      {
        problem: "Choose the correct verb: 'The captain, along with his teammates, (is / are) attending the press conference.'",
        steps: [
          "Phrases introduced by 'along with' do not alter the head subject.",
          "True subject is 'The captain' (singular) -> verb is 'is'.",
        ],
        answer: "is",
      },
    ],
    beginnerConcepts: [
      "Strip away 'of...' prepositional modifiers to reveal the single head noun.",
      "Treat measurements of distance, money, and time as singular units ('Ten kilometers is a long walk').",
    ],
    intermediateConcepts: [
      "Apply 'A number of' (plural) vs 'The number of' (singular) accurately.",
      "Handle collective nouns: singular when acting as one body ('The jury has reached its verdict'), plural when divided ('The jury are divided in their opinions').",
    ],
    advancedConcepts: [
      "Distinguish 'One of the players who ARE...' vs 'The only one of the players who IS...'.",
    ],
    commonMistakes: [
      "Matching the verb to the plural noun immediately before it ('Each of the students ARE...' -> 'IS!').",
      "Pluralizing singular subjects joined by 'as well as'.",
    ],
    examTips: [
      "Cross out everything from 'of / with / as well as / along with' up to the verb—the remaining noun instantly tells you singular vs plural!",
    ],
  },
  {
    slug: "verbal-active-passive-voice",
    title: "Active and Passive Voice",
    shortSummary: "Convert statements, questions, modals, and imperatives cleanly between Active and Passive constructions without shifting tense.",
    subtopics: [
      { name: "Tense-preserving passive rules", explanation: "Keeping the original tense intact while inserting the matching form of 'be' + past participle (V3)." },
      { name: "Interrogative & imperative passives", explanation: "Transforming Wh-/Yes-No questions and 'Let + object + be + V3' commands." },
    ],
    introduction: "Active and Passive Voice tests mechanical accuracy: the meaning and tense MUST remain identical while Subject and Object swap grammatical roles.",
    definition: "Active voice highlights the doer of an action as subject; Passive voice promotes the receiver of the action to subject using 'be + past participle (V3)'.",
    importantConcepts: [
      "NEVER change the tense when converting between Active and Passive!",
      "Intransitive verbs (sleep, go, arrive, happen) have no object and CANNOT form a passive voice.",
      "Continuous tenses require 'being + V3'; Perfect tenses require 'been + V3'; Modals require 'modal + be + V3'.",
    ],
    formulas: [
      { name: "Core Passive Transformation", formula: "Active: S + V + O  ->  Passive: O + [be in original tense] + V3 + by + S", note: "Present Simple: is/am/are + V3; Past Simple: was/were + V3." },
      { name: "Imperative Passive", formula: "Do it -> Let it be done  |  Kindly help -> You are requested to help", note: "Use 'Let' for direct commands." },
    ],
    solvedExamples: [
      {
        problem: "Change to passive: 'The team is developing a new software module.'",
        steps: [
          "Tense is Present Continuous ('is developing').",
          "Object 'a new software module' becomes singular subject.",
          "Insert 'is being + V3' -> 'A new software module is being developed by the team.'",
        ],
        answer: "A new software module is being developed by the team.",
      },
      {
        problem: "Change to passive: 'Who wrote this letter?'",
        steps: [
          "Past simple interrogative starting with 'Who' converts to 'By whom'.",
          "Keep question inversion: 'By whom was this letter written?'",
        ],
        answer: "By whom was this letter written?",
      },
    ],
    beginnerConcepts: [
      "Identify Subject, Verb, Object, and Tense before rewriting.",
      "Remember the exact helping verbs: Simple (is/was), Continuous (being), Perfect (been).",
    ],
    intermediateConcepts: [
      "Handle double-object verbs ('He gave me a book' -> 'I was given a book...' or 'A book was given to me...').",
      "Use appropriate prepositions instead of 'by' where idiomatic ('known to', 'surprised at', 'satisfied with').",
    ],
    advancedConcepts: [
      "Convert passive sentences with omitted agents ('Someone stole my bag' <- 'My bag was stolen').",
    ],
    commonMistakes: [
      "Dropping 'being' in continuous passive ('is developing' -> 'is developed' instead of 'is being developed').",
      "Changing 'Who' questions into declarative order instead of keeping auxiliary inversion.",
    ],
    examTips: [
      "Check the verb form FIRST in MCQs ('being + V3' vs 'been + V3' vs 'was + V3')—this eliminates 2-3 wrong options in 5 seconds!",
    ],
  },
  {
    slug: "verbal-direct-indirect-speech",
    title: "Direct and Indirect Speech",
    shortSummary: "Convert quoted speech into reported speech with proper tense backshift, pronoun shifts, and time-word updates.",
    subtopics: [
      { name: "Tense backshift rules", explanation: "Shifting present tenses back to past equivalents when the reporting verb is in the past." },
      { name: "Pronoun & time/place shifts", explanation: "Adjusting I/you/we and 'now/today/tomorrow/here' to match the reporter's perspective." },
      { name: "Questions, commands & exclamations", explanation: "Using 'asked if/whether', removing question inversion, and converting commands to 'to + V1'." },
    ],
    introduction: "Direct and Indirect Speech tests precision across three coordinated shifts: reporting verb, tense backshift, and pronoun/time conversion.",
    definition: "Direct speech quotes exact words inside quotation marks; Indirect (reported) speech conveys the message grammatically integrated without quotes.",
    importantConcepts: [
      "If the reporting verb is Present/Future ('says', 'will say'), DO NOT backshift the quoted tense!",
      "Universal truths and habitual facts NEVER backshift ('He said the earth revolves around the sun').",
      "Reported questions ALWAYS become statements (Subject before Verb—NO 'did' or '?'!).",
    ],
    formulas: [
      { name: "Standard Backshift (Past Reporting Verb)", formula: "V1 -> V2 | is/am/are -> was/were | V2 -> had + V3 | has/have -> had | will -> would | can -> could", note: "Apply when reporting verb is 'said/told/asked'." },
      { name: "Time Word Conversion", formula: "today -> that day | yesterday -> the previous day | tomorrow -> the next day | now -> then | here -> there", note: "Skip if reporting occurs at the same time/place." },
    ],
    solvedExamples: [
      {
        problem: "Convert to indirect speech: He said to me, 'Where do you live?'",
        steps: [
          "Change 'said to' -> 'asked'. Keep Wh-word 'where' (never add 'that' before a Wh-word!).",
          "'you' refers to listener 'me' -> becomes 'I'.",
          "Remove 'do' and backshift 'live' (V1) -> 'lived' (V2) in statement order.",
        ],
        answer: "He asked me where I lived.",
      },
      {
        problem: "Convert to indirect speech: She said, 'I completed the task yesterday.'",
        steps: [
          "Simple Past ('completed') backshifts to Past Perfect ('had completed').",
          "'I' -> 'she'; 'yesterday' -> 'the previous day' (or 'the day before').",
        ],
        answer: "She said that she had completed the task the previous day.",
      },
    ],
    beginnerConcepts: [
      "Convert 'said to' -> 'told' (for statements) and 'asked' (for questions).",
      "Keep 'that' out of Wh-questions and 'if/whether' inside Yes/No questions.",
    ],
    intermediateConcepts: [
      "Convert imperatives using reporting verbs ('ordered', 'advised', 'requested') + 'to / not to + V1'.",
      "Recognize universal truth exceptions.",
    ],
    advancedConcepts: [
      "Convert exclamatory ('Alas!', 'Hurrah!') and optative ('May you succeed!') sentences cleanly.",
    ],
    commonMistakes: [
      "Putting 'that' before 'where/what/if' ('He asked me that where I lived' -> WRONG!).",
      "Keeping question word order ('He asked where did I live' -> 'He asked where I lived').",
    ],
    examTips: [
      "Spot 'that + wh-word' or retained question inversion ('was he' instead of 'he was')—these let you discard wrong options instantly!",
    ],
  },
  {
    slug: "verbal-synonyms",
    title: "Synonyms",
    shortSummary: "Identify closest-meaning words using root words, prefixes, tone polarity, and sentence context.",
    subtopics: [
      { name: "Root, prefix & suffix clues", explanation: "Breaking unfamiliar words into Latin/Greek roots (e.g., bene = good, mal = bad, loq = speak)." },
      { name: "Connotation & part-of-speech match", explanation: "Matching positive/negative polarity and ensuring noun->noun, verb->verb, adjective->adjective." },
    ],
    introduction: "Synonym questions evaluate vocabulary depth and precision. Even if you don't know a word immediately, root analysis and part-of-speech matching narrow options sharply.",
    definition: "A synonym is a word or phrase that shares the same or nearly identical meaning and grammatical function as another word in a given context.",
    importantConcepts: [
      "A true synonym MUST share the same Part of Speech (an adjective cannot be the synonym of a verb).",
      "Check tone polarity (+, -, neutral): eliminate options with the opposite emotional charge.",
      "Watch for traps where an option is an antonym or merely sounds similar phonetically.",
    ],
    formulas: [
      { name: "3-Step Synonym Filter", formula: "1. Part of Speech match -> 2. Tone polarity (+/-) -> 3. Root/Context meaning", note: "Eliminates distractors even on tough C1 words." },
    ],
    solvedExamples: [
      {
        problem: "Choose the closest synonym for CANDID: (A) Secretive (B) Frank (C) Bitter (D) Cautious",
        steps: [
          "CANDID means open, honest, and straightforward.",
          "Secretive is an antonym; Bitter and Cautious carry unrelated negative/guarded tones.",
          "'Frank' directly matches 'open and honest'.",
        ],
        answer: "Frank",
      },
      {
        problem: "Choose the closest synonym for MITIGATE: (A) Aggravate (B) Alleviate (C) Ignore (D) Complicate",
        steps: [
          "MITIGATE means to make pain, severity, or difficulty less severe (positive relief).",
          "Aggravate and Complicate mean the opposite (worsen).",
          "Alleviate means to ease or lessen severity.",
        ],
        answer: "Alleviate",
      },
    ],
    beginnerConcepts: [
      "Build clusters around common placement words (e.g., Brief/Concise/Succinct/Terse).",
      "Learn core positive/negative prefixes (bene-, mal-, eu-, dys-, a-, anti-).",
    ],
    intermediateConcepts: [
      "Distinguish subtle shades of meaning in contextual sentences.",
    ],
    advancedConcepts: [
      "Handle secondary academic meanings (e.g., 'pedestrian' = ordinary/dull, 'economy' = thrift/conciseness).",
    ],
    commonMistakes: [
      "Picking an antonym by rushing without noticing whether the prompt asked for Synonym or Antonym!",
      "Falling for look-alike sound distractors.",
    ],
    examTips: [
      "If two options are exact synonyms of each other (e.g., 'Lazy' and 'Indolent'), NEITHER can be the unique answer—if you're looking for a synonym, check if the target word has the opposite meaning instead!",
    ],
  },
  {
    slug: "verbal-antonyms",
    title: "Antonyms",
    shortSummary: "Determine exact opposite meanings by flipping tone polarity, prefixes, and degree intensity.",
    subtopics: [
      { name: "Polarity inversion", explanation: "Switching positive/active/abundant meanings directly to negative/passive/scarce opposites." },
      { name: "Degree & register matching", explanation: "Matching intensity (e.g., 'ecstatic' <-> 'despondent', not merely 'sad') and part of speech." },
    ],
    introduction: "Antonyms test semantic contrast. Once you know a word's tone and part of speech, flipping polarity exposes the answer quickly.",
    definition: "An antonym is a word expressing the direct opposite meaning of another word within the same grammatical category.",
    importantConcepts: [
      "Always verify the question heading: ANTONYM (opposite) vs SYNONYM (same).",
      "Match part of speech and intensity degree.",
      "Prefix flips like 'un-', 'in-', 'dis-' indicate opposites, though watch false flips like 'inflammable' (= flammable!).",
    ],
    formulas: [
      { name: "Polarity Flip Check", formula: "Word (+) <-> Answer (-)  |  Word (-) <-> Answer (+)", note: "All options sharing the same polarity as the prompt word are immediately eliminated." },
    ],
    solvedExamples: [
      {
        problem: "Choose the antonym of FRUGAL: (A) Thrifty (B) Extravagant (C) Careful (D) Miserly",
        steps: [
          "FRUGAL means economical and careful with spending (Thrifty and Careful are near-synonyms).",
          "Extravagant means spending recklessly -> exact opposite.",
        ],
        answer: "Extravagant",
      },
      {
        problem: "Choose the antonym of EPHEMERAL: (A) Brief (B) Fragile (C) Permanent (D) Fleeting",
        steps: [
          "EPHEMERAL means lasting for a very short time (Brief and Fleeting are synonyms).",
          "Opposite is Permanent.",
        ],
        answer: "Permanent",
      },
    ],
    beginnerConcepts: [
      "Eliminate options that are synonyms of each other (the odd-polarity option is often the antonym!).",
    ],
    intermediateConcepts: [
      "Learn paired antonym sets (Verbose/Laconic, Arduous/Effortless, Benevolent/Malevolent).",
    ],
    advancedConcepts: [
      "Evaluate contextual antonyms inside full sentences where a word shifts nuance.",
    ],
    commonMistakes: [
      "Accidentally picking a synonym out of habit when switching from a synonym section to an antonym section.",
    ],
    examTips: [
      "Use the Odd-Option-Out trick: if three options mean roughly the same thing (synonyms of the prompt), the lone contrasting option MUST be the antonym!",
    ],
  },
  {
    slug: "verbal-vocabulary",
    title: "Vocabulary",
    shortSummary: "Master root families, commonly confused homophones/word pairs, and one-word substitutions.",
    subtopics: [
      { name: "Etymology & word roots", explanation: "Decoding dozens of words from single roots like 'cred' (believe), 'dict' (say), 'spect' (look), 'chron' (time)." },
      { name: "Confused pairs & one-word substitution", explanation: "Distinguishing affect/effect, stationary/stationery, elicit/illicit, and concise phrase replacements." },
    ],
    introduction: "Strong vocabulary improves performance across Reading Comprehension, Cloze Tests, Fill in the Blanks, and Synonyms/Antonyms simultaneously.",
    definition: "Vocabulary covers word meanings, morphological roots, contextual nuances, confused word pairs, and precise single-word substitutions.",
    importantConcepts: [
      "One Latin/Greek root unlocks 10-15 English words (e.g., 'chron': chronic, chronological, synchronize, anachronism).",
      "Confused pairs often differ by part of speech: 'affect' (verb) vs 'effect' (noun); 'advice' (noun) vs 'advise' (verb); 'practice' (noun) vs 'practise' (verb).",
    ],
    formulas: [
      { name: "C vs S Noun/Verb Rule", formula: "Noun ends in -CE (advice, practice, licence) | Verb ends in -SE (advise, practise, license)", note: "Standard British/Indian placement convention." },
    ],
    solvedExamples: [
      {
        problem: "Choose the correct pair: 'The new policy will ___ (affect/effect) everyone, and its long-term ___ (affect/effect) remains unclear.'",
        steps: [
          "First blank follows modal 'will' -> needs a VERB -> 'affect'.",
          "Second blank follows possessive 'its' and adjective 'long-term' -> needs a NOUN -> 'effect'.",
        ],
        answer: "affect, effect",
      },
      {
        problem: "One-word substitution for 'A person who can speak two languages fluently':",
        steps: [
          "Root 'bi-' = two, 'lingu-' = tongue/language.",
          "Word = Bilingual.",
        ],
        answer: "Bilingual",
      },
    ],
    beginnerConcepts: [
      "Master high-frequency confused pairs (principal/principle, compliment/complement, stationary/stationery).",
      "Learn core prefixes (ante-/anti-, hyper-/hypo-, inter-/intra-).",
    ],
    intermediateConcepts: [
      "Decode unfamiliar academic words in context using surrounding contrast/cause clues.",
    ],
    advancedConcepts: [
      "Master one-word substitutions for phobias, manias, governance systems (-cracy), and studies (-logy).",
    ],
    commonMistakes: [
      "Mixing up 'complement' (completes something) with 'compliment' (praise).",
      "Confusing 'disinterested' (impartial/unbiased) with 'uninterested' (bored).",
    ],
    examTips: [
      "Learn words in themed families (Speech, Wealth, Fear, Time) with 1 anchor sentence rather than isolated flashcards.",
    ],
  },
  {
    slug: "verbal-sentence-correction",
    title: "Sentence Correction",
    shortSummary: "Fix grammar, parallelism, modifier placement, pronoun clarity, and conciseness flaws across sentence choices.",
    subtopics: [
      { name: "Parallelism & comparisons", explanation: "Ensuring items in lists and comparisons share identical grammatical form (gerund with gerund, noun with noun)." },
      { name: "Misplaced & dangling modifiers", explanation: "Placing descriptive phrases right next to the exact noun they modify." },
      { name: "Redundancy & conciseness", explanation: "Eliminating wordy repeats like 'return back', 'repeat again', and 'consensus of opinion'." },
    ],
    introduction: "Sentence Correction evaluates whether you can choose the cleanest, most grammatically sound rewrite among five closely worded versions.",
    definition: "Sentence Correction improves an underlined sentence segment so that it is grammatically accurate, unambiguous, parallel, and concise.",
    importantConcepts: [
      "Parallelism: 'She likes reading, writing, and TO SWIM' -> fix to 'swimming'.",
      "Apples-to-apples comparison: 'The climate of Shimla is cooler than Delhi' -> WRONG! Fix: 'cooler than THAT OF Delhi'.",
      "Dangling modifier check: the noun right after an introductory '-ing' or '-ed' phrase MUST be the doer of that phrase!",
    ],
    formulas: [
      { name: "SC Priority Checklist", formula: "1. Subject-Verb -> 2. Tense -> 3. Pronoun/Modifier -> 4. Parallelism -> 5. Conciseness", note: "Eliminate grammar errors first, then wordiness." },
    ],
    solvedExamples: [
      {
        problem: "Correct the sentence: 'Walking through the park, the tall trees amazed Sarah.'",
        steps: [
          "The modifier 'Walking through the park' sits next to 'the tall trees'—trees cannot walk!",
          "Move the actual walker ('Sarah') directly after the comma.",
          "Corrected: 'Walking through the park, Sarah was amazed by the tall trees.'",
        ],
        answer: "Walking through the park, Sarah was amazed by the tall trees.",
      },
      {
        problem: "Correct: 'The population of India is greater than Japan.'",
        steps: [
          "You cannot compare 'population' (a number) directly to 'Japan' (a country).",
          "Insert 'that of' to refer back to singular 'population'.",
        ],
        answer: "The population of India is greater than that of Japan.",
      },
    ],
    beginnerConcepts: [
      "Check subject-verb agreement and tense consistency first.",
      "Fix faulty comparisons using 'that of' (singular) and 'those of' (plural).",
    ],
    intermediateConcepts: [
      "Spot misplaced/dangling modifiers immediately after introductory commas.",
      "Remove common redundancies ('revert back', 'final conclusion', 'past history', 'reason is because').",
    ],
    advancedConcepts: [
      "Choose active, concise phrasing over awkward passive constructions when multiple options look grammatical.",
    ],
    commonMistakes: [
      "Picking a longer option simply because it sounds formal—concise clarity wins when grammar is equal.",
      "Missing unmatched verb forms across 'both...and' or 'not only...but also'.",
    ],
    examTips: [
      "Scan vertically down the first and last words of the 4 options (the 'splits')—differences jump out instantly!",
    ],
  },
  {
    slug: "verbal-error-detection",
    title: "Error Detection",
    shortSummary: "Pinpoint the exact faulty segment (A/B/C/D) across grammar, idiom, preposition, and agreement rules.",
    subtopics: [
      { name: "Agreement, tense & pronoun splits", explanation: "Checking whether the verb agrees with the true subject and pronouns match antecedents." },
      { name: "Conditional, article & preposition traps", explanation: "Spotting illegal prepositions, misplaced articles, and conditional tense errors." },
    ],
    introduction: "Error Detection splits a sentence into segments (A/B/C) plus 'No Error' (D). Knowing the top 10 error checklists lets you diagnose sentences systematically instead of relying on 'what sounds right'.",
    definition: "Error Detection identifies the specific grammatical, structural, or usage flaw within a segmented sentence (or confirms that the sentence is error-free).",
    importantConcepts: [
      "Never rely solely on 'how it sounds in speech'—spoken English violates written rules like fewer/less and subject-verb agreement constantly.",
      "Countable plural nouns take 'fewer / many'; uncountable nouns take 'less / much'.",
      "'No Error' IS a valid answer roughly 15-20% of the time—don't invent errors where none exist!",
    ],
    formulas: [
      { name: "Quick Error Scan Order", formula: "Verb Agreement -> Tense/Conditional -> Pronoun Case -> Preposition/Idiom -> Parallelism", note: "Run this 5-point scan on every segment." },
    ],
    solvedExamples: [
      {
        problem: "Find the error: (A) One of my friends / (B) are planning / (C) to start a company / (D) No error.",
        steps: [
          "In 'One of + plural noun', the head subject is singular 'One'.",
          "Therefore, segment (B) 'are planning' must be 'is planning'.",
        ],
        answer: "(B) — change 'are planning' to 'is planning'",
      },
      {
        problem: "Find the error: (A) Hardly had I / (B) reached the station / (C) than the train left / (D) No error.",
        steps: [
          "'Hardly' and 'Scarcely' pair strictly with 'when' (or 'before'), NEVER 'than'.",
          "Segment (C) should read 'when the train left'.",
        ],
        answer: "(C) — change 'than' to 'when'",
      },
    ],
    beginnerConcepts: [
      "Verify 'One of the + plural noun + singular verb'.",
      "Check 'did not + base verb V1' (never 'didn't knew').",
    ],
    intermediateConcepts: [
      "Catch subtle quantifier errors: 'fewer' vs 'less', 'much' vs 'many', 'elder' (family) vs 'older' (general).",
      "Spot double negatives ('scarcely/hardly/unless/until' already carry negation—don't add 'not'!).",
    ],
    advancedConcepts: [
      "Detect subtle mood/subjunctive errors ('I wish I was' -> 'I wish I were').",
    ],
    commonMistakes: [
      "Changing a correct idiom into a wrong one just to avoid picking 'No Error'.",
      "Forgetting that 'unless' already means 'if not', so 'Unless you do not work' is a double-negative error.",
    ],
    examTips: [
      "Whenever a sentence starts with 'Hardly', 'Seldom', 'No sooner', or 'Neither', immediately check subject-verb inversion AND the pairing word!",
    ],
  },
  {
    slug: "verbal-fill-in-the-blanks",
    title: "Fill in the Blanks",
    shortSummary: "Complete single- and double-blank sentences using logical tone connectors, collocations, and grammar fit.",
    subtopics: [
      { name: "Grammar-driven blanks", explanation: "Determining whether the missing slot demands a noun, verb, preposition, or tense form." },
      { name: "Context & contrast connectors", explanation: "Using trigger words like 'although', 'however', 'therefore', and 'because' to predict blank polarity." },
    ],
    introduction: "Fill in the Blanks tests both grammar and vocabulary in context. Before looking at options, predicting your own word prevents distractor bias.",
    definition: "Fill in the Blanks requires selecting the single or paired words that satisfy both the grammatical structure and the logical meaning of a sentence.",
    importantConcepts: [
      "Identify transition signposts: Contrast ('although, yet, despite, however' -> opposite polarity) vs Support ('moreover, therefore, since' -> same polarity).",
      "In double-blank questions, use the simpler/clearer blank first to eliminate 2-3 pairs immediately.",
      "Always verify grammatical collocation (e.g., preposition immediately following the blank!).",
    ],
    formulas: [
      { name: "Predict-Then-Match Method", formula: "1. Read whole sentence -> 2. Spot contrast/support clues -> 3. Predict +/- word -> 4. Check grammar & match option", note: "Prevents falling for fancy-sounding wrong options." },
    ],
    solvedExamples: [
      {
        problem: "Although the instructions looked ___, the students completed the setup ___.",
        steps: [
          "'Although' signals a contrast between the two clauses.",
          "First blank = negative/difficult (e.g. 'complex' / 'daunting'), second blank = positive/smooth (e.g. 'effortlessly' / 'easily').",
        ],
        answer: "complex ... effortlessly",
      },
    ],
    beginnerConcepts: [
      "Check part of speech required by surrounding articles/prepositions/auxiliaries.",
      "Read transition words ('but', 'because', 'despite') as logical arrows.",
    ],
    intermediateConcepts: [
      "Solve two-blank sentences by matching the relationship between blanks (contrast vs reinforcement).",
    ],
    advancedConcepts: [
      "Handle phrasal verbs (e.g., 'put off', 'call off', 'carry out') and nuanced tone words.",
    ],
    commonMistakes: [
      "Stopping after the first blank fits without verifying that the second blank makes equal logical sense.",
      "Ignoring a preposition right after the blank (e.g., '___ of' requires 'capable' or 'devoid', not 'able').",
    ],
    examTips: [
      "Look immediately before and after the blank for prepositions ('to', 'with', 'of', 'from')—collocation often narrows choices down to one.",
    ],
  },
  {
    slug: "verbal-reading-comprehension",
    title: "Reading Comprehension",
    shortSummary: "Extract main ideas, stated details, implied inferences, author tone, and contextual word meanings efficiently.",
    subtopics: [
      { name: "Main idea, title & author tone", explanation: "Synthesizing the central thesis and attitude (analytical, critical, optimistic, neutral) across paragraphs." },
      { name: "Direct detail vs inference questions", explanation: "Separating explicitly stated facts from strictly logical implications without outside assumptions." },
    ],
    introduction: "Reading Comprehension carries heavy weightage in placement verbal tests. Reading for paragraph structure—rather than memorizing every detail—saves time and boosts accuracy.",
    definition: "Reading Comprehension evaluates the ability to understand, analyze, infer, and synthesize written passages accurately.",
    importantConcepts: [
      "Summarize each paragraph's role mentally in 5 words while reading (e.g., 'P1: problem', 'P2: counterargument', 'P3: solution').",
      "Main idea must cover the WHOLE passage—neither too narrow (only one paragraph) nor too broad (outside scope).",
      "Wrong RC options typically commit one of 4 traps: Extreme ('all/never'), Out of Scope, Reversal/Distortion, or True-but-Irrelevant.",
    ],
    formulas: [
      { name: "RC Passage Map", formula: "Topic + Author's Main Point + Tone = Main Idea Answer", note: "Pay close attention to 'However', 'Yet', and 'Nevertheless'—the author's real point usually follows them!" },
    ],
    solvedExamples: [
      {
        problem: "A passage explains how remote work improves focus for engineers, yet notes new hires struggle without casual mentoring, concluding hybrid models work best. What is the author's tone?",
        steps: [
          "The author presents both benefits (focus) and drawbacks (mentoring gap), then offers a balanced conclusion.",
          "Tone is NOT purely critical or purely enthusiastic—it is Balanced / Objective / Pragmatic.",
        ],
        answer: "Balanced / Analytical",
      },
    ],
    beginnerConcepts: [
      "Read the first and last sentence of each paragraph carefully to map the skeleton.",
      "Always verify specific detail questions back in the exact line of the passage.",
    ],
    intermediateConcepts: [
      "Evaluate Vocabulary-in-Context by plugging each option back into the sentence to test meaning fit.",
      "Recognize shifts signaled by contrast words ('but', 'however', 'paradoxically').",
    ],
    advancedConcepts: [
      "Answer Inference and Strengthen/Weaken questions strictly from evidence inside the text.",
    ],
    commonMistakes: [
      "Using prior outside knowledge instead of passage text (if the passage contradicts general opinion, obey the passage!).",
      "Picking an answer that uses exact buzzwords from the passage while reversing the cause/effect relationship.",
    ],
    examTips: [
      "Eliminate options with absolute words ('always', 'never', 'only', 'impossible') first unless the author explicitly uses them.",
    ],
  },
  {
    slug: "verbal-para-jumbles",
    title: "Para Jumbles",
    shortSummary: "Reconstruct scrambled sentences into a coherent paragraph using opening clues, pronouns, connectors, and mandatory pairs.",
    subtopics: [
      { name: "Opening & closing anchors", explanation: "Spotting independent general introductions (no dangling 'He/It/Therefore') and concluding takeaways." },
      { name: "Pronoun, noun & connector links", explanation: "Connecting full nouns before pronouns ('Dr. Rao' -> 'He') and cause/contrast sequences." },
    ],
    introduction: "Para Jumbles are like logical jigsaws made of English sentences. Finding just one or two mandatory pairs (e.g., B followed directly by D) solves most MCQ jumbles immediately.",
    definition: "Para Jumbles require rearranging disordered sentences into a logically coherent, grammatically connected paragraph.",
    importantConcepts: [
      "Opening sentences introduce a broad concept or full name—they rarely begin with 'However', 'Therefore', 'He', 'This', or 'Also'.",
      "Pronoun Rule: Full noun phrase comes BEFORE its pronoun ('Artificial Intelligence' -> 'It' / 'This technology').",
      "Acronym Rule: Full form precedes abbreviation ('World Health Organization' -> 'WHO').",
    ],
    formulas: [
      { name: "Mandatory Pair Signals", formula: "Full Noun -> Pronoun | General Claim -> 'For example' | Problem -> 'However/Solution' | Premise -> 'Therefore'", note: "Lock 1-2 pairs and eliminate options!" },
    ],
    solvedExamples: [
      {
        problem: "Arrange P, Q, R, S: P: Consequently, urban temperatures stay higher at night. Q: Cities replace natural greenery with concrete and asphalt. R: This phenomenon is known as the Urban Heat Island effect. S: These dark surfaces absorb more solar heat during the day.",
        steps: [
          "Q introduces the subject ('Cities', 'concrete and asphalt') independently -> Opening sentence = Q.",
          "'These dark surfaces' in S refers directly to 'concrete and asphalt' in Q -> Mandatory pair Q-S.",
          "P starts with 'Consequently' (effect of heat absorption in S) -> P follows S.",
          "R summarizes 'This phenomenon' -> Closing sentence = R.",
        ],
        answer: "Q - S - P - R",
      },
    ],
    beginnerConcepts: [
      "Find the independent opening sentence first.",
      "Follow chronological (past -> present -> future) markers.",
    ],
    intermediateConcepts: [
      "Use definite articles ('a man' -> 'the man') and demonstratives ('this/these/such') to lock adjacent pairs.",
    ],
    advancedConcepts: [
      "Solve 5- and 6-sentence TITA (non-MCQ) para jumbles using strict idea-flow progression.",
    ],
    commonMistakes: [
      "Starting a paragraph with 'However' or 'This shows' simply because it sounds dramatic.",
      "Matching topics loosely instead of checking exact pronoun antecedents.",
    ],
    examTips: [
      "In MCQ Para Jumbles, check the opening/closing options first, then verify your strongest 2-sentence mandatory pair!",
    ],
  },
  {
    slug: "verbal-cloze-test",
    title: "Cloze Test",
    shortSummary: "Fill multiple blanks inside a continuous passage while maintaining overall theme, grammar, and flow.",
    subtopics: [
      { name: "Passage-level theme & tone", explanation: "Skimming the entire paragraph first to grasp narrative direction before filling any single blank." },
      { name: "Collocations & grammar chaining", explanation: "Matching prepositions, tense sequence, and cohesive transitions across adjacent sentences." },
    ],
    introduction: "A Cloze Test is a hybrid of Reading Comprehension and Fill in the Blanks. Solving blanks in isolation without reading the whole passage leads to tone mismatches.",
    definition: "A Cloze Test presents a continuous passage with numbered blanks that must be completed consistently with both local grammar and global meaning.",
    importantConcepts: [
      "Read the ENTIRE passage quickly first (skip blanks) to catch the topic and tone—often a later sentence gives away an earlier blank!",
      "Every blank must fit BOTH grammatically (part of speech, preposition, tense) AND semantically (meaning & tone).",
      "Watch for contrast markers ('however', 'nevertheless') that flip tone mid-paragraph.",
    ],
    formulas: [
      { name: "2-Pass Cloze Strategy", formula: "Pass 1: Skim entire passage for theme -> Pass 2: Fill easy/obvious blanks first, then revisit tricky blanks with full context", note: "Easy blanks clarify context for harder ones." },
    ],
    solvedExamples: [
      {
        problem: "Passage: 'Solar power has become increasingly (1) ___ over the past decade. Because panel prices have fallen sharply, even small households can now (2) ___ clean energy systems.'",
        steps: [
          "Tone is positive growth driven by falling prices.",
          "Blank (1) needs an adjective explaining growth -> 'affordable' / 'popular'.",
          "Blank (2) follows 'can now' (base verb) -> 'afford' / 'install'.",
        ],
        answer: "(1) popular / affordable, (2) afford / adopt",
      },
    ],
    beginnerConcepts: [
      "Check subject-verb agreement and tense across sentences.",
      "Look directly after the blank for fixed prepositions ('rely ___' -> 'on').",
    ],
    intermediateConcepts: [
      "Maintain register consistency (academic/formal passages avoid slang).",
    ],
    advancedConcepts: [
      "Resolve ambiguous blanks by tracing logical links forward to the next sentence.",
    ],
    commonMistakes: [
      "Rushing blank-by-blank from word 1 without reading the final sentence of the passage.",
      "Picking a word that makes sense alone while breaking a preposition right after the blank.",
    ],
    examTips: [
      "If stuck on Blank #2, skip it and solve Blank #3 and #4 first—filled blanks clarify the exact storyline!",
    ],
  },
  {
    slug: "verbal-idioms-phrases",
    title: "Idioms and Phrases",
    shortSummary: "Understand figurative meanings of common idioms, business expressions, and phrasal verbs.",
    subtopics: [
      { name: "Figurative idioms", explanation: "Expressions whose collective meaning differs from individual literal words (e.g., 'burn the midnight oil')." },
      { name: "High-yield phrasal verbs", explanation: "Verb + particle combinations (e.g., 'call off' = cancel, 'put up with' = tolerate, 'look into' = investigate)." },
    ],
    introduction: "Idioms and Phrases test everyday figurative fluency. Literal translations almost always mislead—remembering the origin or story behind an idiom locks in its meaning permanently.",
    definition: "An idiom or phrasal expression is a fixed group of words whose established figurative meaning cannot be deduced directly from its literal parts.",
    importantConcepts: [
      "Literal option choices in MCQs are almost ALWAYS traps ('kick the bucket' has nothing to do with buckets!).",
      "Small particle swaps change phrasal verbs completely: 'give up' (quit), 'give in' (surrender), 'give away' (distribute/reveal).",
    ],
    formulas: [
      { name: "Idiom Elimination Rule", formula: "Reject options repeating literal keywords from the idiom -> evaluate figurative tone & sentence fit", note: "Works even on unfamiliar idioms used inside a context sentence." },
    ],
    solvedExamples: [
      {
        problem: "Choose the meaning of 'Once in a blue moon': (A) Every night (B) Very rarely (C) Under moonlight (D) Suddenly",
        steps: [
          "Option (C) 'Under moonlight' is a literal trap.",
          "'Once in a blue moon' idiomatically means happening very rarely.",
        ],
        answer: "Very rarely",
      },
      {
        problem: "Replace the bold phrase: 'The manager decided to **call off** the meeting due to bad weather.'",
        steps: [
          "'Call off' is a standard phrasal verb meaning to cancel.",
        ],
        answer: "cancel",
      },
    ],
    beginnerConcepts: [
      "Learn core placement idioms (break the ice, piece of cake, hit the nail on the head, spill the beans).",
      "Learn everyday phrasal verbs with 'call', 'give', 'put', 'take', 'look', 'turn'.",
    ],
    intermediateConcepts: [
      "Deduce unfamiliar idioms from surrounding contrast/cause clues in sentence-based prompts.",
    ],
    advancedConcepts: [
      "Distinguish closely related expressions ('in the long run' vs 'in the nick of time'; 'at sixes and sevens' = in confusion).",
    ],
    commonMistakes: [
      "Falling for literal word-for-word definitions.",
      "Confusing 'put off' (postpone) with 'put out' (extinguish/inconvenience) or 'put up with' (tolerate).",
    ],
    examTips: [
      "When an idiom is embedded in a full sentence, read the sentence ignoring the idiom and ask what meaning naturally fills that emotional spot!",
    ],
  },
];
