export const LOGICAL_TOPICS = [
  {
    slug: "logical-number-series",
    title: "Number Series",
    shortSummary: "Spot pattern rules across arithmetic, difference-of-difference, prime, square/cube, and interleaved number sequences.",
    subtopics: [
      { name: "Difference & multi-layer patterns", explanation: "Computing first- and second-order differences between consecutive terms to uncover steady increments." },
      { name: "Squares, cubes & prime offsets", explanation: "Recognizing sequences built from n^2 +/- k, n^3 +/- k, or consecutive prime numbers." },
      { name: "Alternating & wrong-term series", explanation: "Splitting interleaved odd/even series or locating the single corrupted value breaking a rule." },
    ],
    introduction: "In Logical Reasoning sections, Number Series assesses quick pattern detection without heavy algebra. Most problems yield immediately once you examine the gap or ratio between consecutive numbers.",
    definition: "A logical number series is an ordered sequence where each term relates to its predecessor(s) or position index through a consistent arithmetic or positional rule.",
    importantConcepts: [
      "Always inspect the growth rate first: gentle growth implies addition/subtraction, rapid growth implies multiplication or powers.",
      "Double-series (alternating patterns) often jump back and forth in value.",
      "Prime series (2, 3, 5, 7, 11, 13, 17, 19...) frequently appear disguised as differences!",
    ],
    formulas: [
      { name: "First Difference Check", formula: "d(i) = T(i+1) - T(i)", note: "If d(i) varies smoothly, take second differences d2(i) = d(i+1) - d(i)." },
      { name: "Square / Cube Anchors", formula: "T(n) = n^2 +/- k  or  n^3 +/- k", note: "Watch for 0, 7, 26, 63, 124 (n^3 - 1) and 2, 10, 30, 68 (n^3 + n)." },
    ],
    solvedExamples: [
      {
        problem: "Find the missing term: 5, 11, 23, 47, 95, ?",
        steps: [
          "Check ratio/multiplier between neighbors: 5 x 2 + 1 = 11.",
          "Verify across terms: 11 x 2 + 1 = 23, 23 x 2 + 1 = 47, 47 x 2 + 1 = 95.",
          "Next term = 95 x 2 + 1 = 191.",
        ],
        answer: "191",
      },
      {
        problem: "Find the wrong number in the series: 4, 9, 19, 39, 78, 159.",
        steps: [
          "Test the rule T(next) = T(prev) x 2 + 1: 4->9, 9->19, 19->39.",
          "Next should be 39 x 2 + 1 = 79 (not 78).",
          "Check forward: 79 x 2 + 1 = 159 confirms 78 is the wrong term.",
        ],
        answer: "78",
      },
    ],
    beginnerConcepts: [
      "Write differences directly underneath each pair of adjacent numbers.",
      "Memorize squares 1-25 and cubes 1-12 so near-square numbers jump out instantly.",
    ],
    intermediateConcepts: [
      "Handle decimal step multipliers like x0.5 + 0.5, x1 + 1, x1.5 + 1.5.",
      "Spot Fibonacci-style sums where T(n) = T(n-1) + T(n-2).",
    ],
    advancedConcepts: [
      "Identify digit-sum or digit-product rules (e.g., 48 -> 4x8 = 32 -> 3x2 = 6).",
      "Isolate wrong numbers in double-difference sequences.",
    ],
    commonMistakes: [
      "Guessing a pattern from just the first two terms without confirming across the third and fourth.",
      "Overlooking prime differences (+2, +3, +5, +7, +11) vs odd differences (+3, +5, +7, +9).",
    ],
    examTips: [
      "Write out the first differences in 5 seconds; 70% of campus placement series reveal themselves at layer 1 or layer 2.",
    ],
  },
  {
    slug: "logical-alphabet-series",
    title: "Alphabet Series",
    shortSummary: "Decode letter shifts, reverse positions, and continuous letter-group completion sequences.",
    subtopics: [
      { name: "Letter shift progressions", explanation: "Moving forward or backward along A-Z by constant or growing step counts." },
      { name: "Reverse & opposite letter pairs", explanation: "Mapping A<->Z, B<->Y, C<->X where forward + backward positions sum to 27." },
      { name: "Continuous repeating block series", explanation: "Filling missing blanks in patterns such as a_bc_aab_c by slicing into equal blocks." },
    ],
    introduction: "Alphabet Series replaces arithmetic patterns with letter positions 1 through 26. Using the EJOTY anchor makes position lookup instantaneous.",
    definition: "An alphabet series is a sequence of single letters or letter clusters formed by consistent forward, backward, or cyclic shifts in alphabetical order.",
    importantConcepts: [
      "EJOTY anchors: E=5, J=10, O=15, T=20, Y=25.",
      "Opposite letter pairs always sum to 27 (e.g., A(1) + Z(26) = 27, G(7) + T(20) = 27).",
      "Wrap around modulo 26 after Z (27 -> A, 28 -> B).",
    ],
    formulas: [
      { name: "Reverse Position Rule", formula: "Reverse Rank = 27 - Forward Rank", note: "A(1) <-> Z(26), M(13) <-> N(14)." },
      { name: "Block Slicing for Blank Series", formula: "Count total characters (letters + blanks) and factor into equal chunks", note: "For 12 chars, test blocks of 3 or 4; for 16, test 4." },
    ],
    solvedExamples: [
      {
        problem: "Find the next cluster: BDF, CFI, DHL, ?",
        steps: [
          "1st letters: B(2), C(3), D(4) -> next is E(5).",
          "2nd letters: D(4), F(6), H(8) -> +2 step -> next is J(10).",
          "3rd letters: F(6), I(9), L(12) -> +3 step -> next is O(15).",
          "Combine: EJO.",
        ],
        answer: "EJO",
      },
      {
        problem: "Complete the series: a _ b c _ a b _ c a _ b c",
        steps: [
          "Total length = 13? Let's recount standard pattern: a _ b c / a _ b c / a _ b c? Better: length 12: a _ c a _ c a _ c a _ c -> block 'abc'.",
          "Wait check 13? Look at repeating 4-letter block 'abbc' or 'aabc': if 12 chars 'a_bc_abc_abc' -> slice in 4s: aabc | aabc | aabc -> blanks are a, a, a.",
        ],
        answer: "Slice into equal repeating blocks (e.g., aabc)",
      },
    ],
    beginnerConcepts: [
      "Assign numerical values 1-26 immediately using EJOTY.",
      "Track each letter slot independently in 3-letter cluster series.",
    ],
    intermediateConcepts: [
      "Handle mixed alphanumeric series (e.g., A1Z, C4X, E9V).",
      "Solve continuous blank-letter series by factoring total length.",
    ],
    advancedConcepts: [
      "Recognize vowel/consonant skips and cyclic prime-step shifts.",
    ],
    commonMistakes: [
      "Counting on fingers slowly instead of using EJOTY anchors.",
      "Wrapping Z -> A off by one (26 + 1 = 27 -> A, not B).",
    ],
    examTips: [
      "Jot down A=1..Z=26 or EJOTY at the top of your rough sheet before starting reasoning.",
    ],
  },
  {
    slug: "logical-coding-decoding",
    title: "Coding-Decoding",
    shortSummary: "Break letter-shift ciphers, positional sums, symbol codes, and word-substitution puzzles.",
    subtopics: [
      { name: "Letter & reverse shift coding", explanation: "Each letter shifts by +k/-k, alternates signs, or mirrors to its opposite letter." },
      { name: "Number & symbol coding", explanation: "Mapping letters to alphabetical positions, digit sums, or fixed symbols." },
      { name: "Fictitious sentence coding", explanation: "Deciphering 'sky is blue' = 'la pa ta' by intersecting common words across clues." },
    ],
    introduction: "Coding-Decoding tests your ability to reverse-engineer an encryption rule from one or two sample word pairs and apply it cleanly to a target word.",
    definition: "Coding-Decoding converts words, numbers, or phrases into disguised forms according to a hidden rule that must be deduced and applied.",
    importantConcepts: [
      "Check direct letter shift first, then cross/diagonal swap (halves reversed), then opposite pairs (sum 27).",
      "In number coding, check sum of positions, count of letters, or vowel/consonant counts.",
      "In sentence coding, word order almost NEVER matches code order—always intersect two sentences sharing one word.",
    ],
    formulas: [
      { name: "Opposite Letter Check", formula: "Code(Letter) = 27 - Position(Letter)", note: "Pairs like A-Z, B-Y, C-X, D-W, E-V." },
    ],
    solvedExamples: [
      {
        problem: "If TABLE is coded as UBCMF, how is CHAIR coded?",
        steps: [
          "Compare letters: T->U (+1), A->B (+1), B->C (+1), L->M (+1), E->F (+1).",
          "Apply +1 to CHAIR: C->D, H->I, A->B, I->J, R->S.",
        ],
        answer: "DIBJS",
      },
      {
        problem: "In a code, 'good morning all' = 'ki po nu' and 'all is well' = 'nu re ma'. What is the code for 'all'?",
        steps: [
          "Compare common words on the left: only 'all' appears in both sentences.",
          "Compare common codes on the right: only 'nu' appears in both codes.",
        ],
        answer: "nu",
      },
    ],
    beginnerConcepts: [
      "Identify +k / -k uniform shifts and mirror reversals.",
      "Intersect words in fictitious language puzzles.",
    ],
    intermediateConcepts: [
      "Spot criss-cross pair swaps (e.g., splitting a 6-letter word into two 3-letter reversed halves).",
      "Recognize consonant +1 / vowel -1 conditional rules.",
    ],
    advancedConcepts: [
      "Solve matrix/table conditional coding with prime/odd/even position triggers.",
    ],
    commonMistakes: [
      "Assuming word position in fictitious sentence coding corresponds to code position.",
      "Checking only forward shifts when the word was first reversed then shifted.",
    ],
    examTips: [
      "Always write the original word directly above the coded word vertically—visual alignment reveals diagonal swaps instantly.",
    ],
  },
  {
    slug: "logical-blood-relations",
    title: "Blood Relations",
    shortSummary: "Build unambiguous family trees to solve multi-generation and pointing-to-a-person relation questions.",
    subtopics: [
      { name: "Direct & coded family trees", explanation: "Translating statements and operator symbols (A + B means A is father of B) into generation diagrams." },
      { name: "Pointing / photograph problems", explanation: "Breaking 'my father's only daughter's son' backward from 'my' to find the exact person." },
    ],
    introduction: "Blood Relations puzzles punish mental guessing and reward clean diagramming. Drawing a quick generation chart eliminates every trick.",
    definition: "Blood Relations problems determine the kinship link between two individuals based on marriage, sibling, and parent-child clues.",
    importantConcepts: [
      "Use consistent symbols: (+) male, (-) female, (=) married couple, (--) siblings, vertical line for parent -> child.",
      "NEVER assume a person's gender from their name—only use explicit relationship clues like 'father', 'sister', 'husband'.",
      "For pointing questions, start decoding from 'my' / 'myself' and move outward step by step.",
    ],
    formulas: [
      { name: "Standard Tree Notation", formula: "Vertical = Generation gap | Horizontal = Siblings | Double-bar (=) = Marriage", note: "Mark (+) or (-) only when gender is stated." },
    ],
    solvedExamples: [
      {
        problem: "Pointing to a man in a photograph, Asha said, 'His mother is the only daughter of my mother.' How is Asha related to that man?",
        steps: [
          "Start at 'my mother': Asha's mother.",
          "'The only daughter of my mother' = Asha herself (since Asha is female).",
          "So 'His mother' = Asha.",
          "Therefore, Asha is the man's mother.",
        ],
        answer: "Mother",
      },
      {
        problem: "A is B's brother. C is A's mother. D is C's father. E is B's son. How is D related to E?",
        steps: [
          "C is mother of A and B (siblings).",
          "D is C's father -> D is maternal/paternal grandfather of B (2 generations above B).",
          "E is B's son -> 1 generation below B, so 3 generations below D.",
          "D is E's great-grandfather.",
        ],
        answer: "Great-grandfather",
      },
    ],
    beginnerConcepts: [
      "Know standard terms: paternal/maternal uncle, aunt, nephew, niece, brother-in-law, cousin.",
      "Draw clear vertical generation levels.",
    ],
    intermediateConcepts: [
      "Decode symbolic relations (A * B means A is sister of B) right-to-left vs left-to-right carefully.",
      "Trace 'only son/daughter of father's father' chains.",
    ],
    advancedConcepts: [
      "Combine Blood Relations with Circular/Linear Seating Arrangement puzzles.",
    ],
    commonMistakes: [
      "Assuming gender based on names like 'Kiran' or 'Alex'.",
      "Confusing 'only child' vs 'only son' (a man can be 'only son' and still have sisters!).",
    ],
    examTips: [
      "In 'How is X related to Y?', answer the role of X (the first person), never Y!",
    ],
  },
  {
    slug: "logical-direction-sense",
    title: "Direction Sense",
    shortSummary: "Track turns, calculate shortest straight-line displacement via Pythagoras, and solve morning/evening shadow problems.",
    subtopics: [
      { name: "Cardinal & ordinal directions", explanation: "N, E, S, W and NE, NW, SE, SW compass orientations and 90/45 degree turns." },
      { name: "Distance vs displacement", explanation: "Summing total path length vs computing straight-line distance from origin." },
      { name: "Sun shadow problems", explanation: "Morning shadows fall West; evening shadows fall East." },
    ],
    introduction: "Direction Sense checks spatial orientation across consecutive turns and straight-line Pythagorean distance between start and end points.",
    definition: "Direction Sense tracks a moving subject's final facing direction, relative position from start, and shortest displacement across turns.",
    importantConcepts: [
      "Left turn = 90 deg anticlockwise; Right turn = 90 deg clockwise.",
      "Cancel opposite moves directly: Net North = North - South; Net East = East - West.",
      "Morning sun is in the East -> shadows fall West. Evening sun is in the West -> shadows fall East.",
    ],
    formulas: [
      { name: "Shortest Displacement", formula: "Distance = sqrt((Net East-West)^2 + (Net North-South)^2)", note: "Watch for 3-4-5, 5-12-13, 6-8-10 triangles." },
    ],
    solvedExamples: [
      {
        problem: "Rahul walks 8 km North, turns right and walks 6 km, then stops. How far and in which direction is he from the start?",
        steps: [
          "North = 8 km; turning right from North faces East, so East = 6 km.",
          "Displacement = sqrt(8^2 + 6^2) = sqrt(64 + 36) = sqrt(100) = 10 km.",
          "Since net position is North and East, direction from start is North-East.",
        ],
        answer: "10 km North-East",
      },
      {
        problem: "One morning after sunrise, Ravi and Sunil stood facing each other. Sunil's shadow fell exactly to Ravi's left. Which direction was Ravi facing?",
        steps: [
          "Morning sun is in the East, so ALL shadows fall toward the West.",
          "Therefore, West is to Ravi's left.",
          "If West is on your left, you must be facing North.",
        ],
        answer: "North",
      },
    ],
    beginnerConcepts: [
      "Draw the + compass (N up, S down, E right, W left) before tracing.",
      "Cancel paired Left + Right turns immediately.",
    ],
    intermediateConcepts: [
      "Compute net X and Y coordinates to solve long multi-turn paths without messy sketches.",
      "Handle 45 deg and 135 deg angular turns.",
    ],
    advancedConcepts: [
      "Solve relative 'A is North-West of B' grids and rotated clock-compass puzzles.",
    ],
    commonMistakes: [
      "Mixing up 'Left' when facing South (facing South, Left goes East -> right side on paper!).",
      "Adding path segments instead of taking hypotenuse for 'shortest distance from starting point'.",
    ],
    examTips: [
      "For angular-turn-only questions, add all clockwise degrees and subtract all anticlockwise degrees first—make one single net turn!",
    ],
  },
  {
    slug: "logical-seating-arrangement",
    title: "Seating Arrangement",
    shortSummary: "Arrange people systematically in linear rows, parallel rows, and circular/square tables using anchor constraints.",
    subtopics: [
      { name: "Linear & double-row arrangement", explanation: "Arranging people in single rows (North/South facing) or two opposite rows." },
      { name: "Circular & polygonal arrangement", explanation: "Arranging people around a circle facing inward (left = clockwise) or outward (left = anticlockwise)." },
    ],
    introduction: "Seating Arrangement puzzles form high-scoring 3-to-5 question sets in placement tests. Starting with definite anchors prevents branching chaos.",
    definition: "Seating Arrangement deduces exact relative positions of people around lines, rows, or closed shapes using positional and adjacency rules.",
    importantConcepts: [
      "Inward facing circle: Right = Anticlockwise, Left = Clockwise. Outward facing reverses both!",
      "Always place the most definite fixed clue first (e.g., 'A sits 2nd to the right of B' or 'A sits at an extreme end').",
      "'Who/Which' refers to the immediately preceding person; 'And/But' refers to the first person of the clause.",
    ],
    formulas: [
      { name: "Opposite in Even Circle", formula: "In a circle of 2n people, opposite seats are n steps apart", note: "e.g., in an 8-person circle, opposite is 4th to left/right." },
    ],
    solvedExamples: [
      {
        problem: "Six friends A, B, C, D, E, F sit in a circle facing center. A is opposite D. B is immediately right of D. E is immediately left of A. C sits between A and B? Wait: if A is opposite D, B is right of D, E is left of A, F is between D and E -> who is opposite B?",
        steps: [
          "Fix A at top (12 o'clock) and D opposite at bottom (6 o'clock).",
          "Facing center, right of D (6 o'clock) is anticlockwise -> 4 o'clock -> place B at 4.",
          "Facing center, left of A (12 o'clock) is clockwise -> 2 o'clock -> wait: let's check seats: 12(A), 2, 4(B), 6(D), 8, 10.",
          "Left of A (clockwise from 12) is 2 o'clock -> place E at 2? Then F between D(6) and E(2) isn't adjacent unless E is at 10! Check: clockwise from 12(A) is 2, wait: facing CENTER at 12 o'clock, you look DOWN toward 6 -> your RIGHT is 10 o'clock and your LEFT is 2 o'clock! At 6 o'clock looking UP, your RIGHT is 4 o'clock. Place F at 8 o'clock (or opposite B at 10 -> wait: opposite B(4) is 10!). So C and F take 8 and 10.",
        ],
        answer: "If F sits between D(6) and C(10) -> F is at 8 and C is at 10, so C is opposite B",
      },
    ],
    beginnerConcepts: [
      "Visualize yourself sitting in that chair looking in the arrow direction to determine Left/Right cleanly.",
      "Keep a small negative-clue scratchpad (e.g., 'E != next to A').",
    ],
    intermediateConcepts: [
      "Split into two parallel diagrams whenever a clue has 2 possibilities—eliminate the invalid branch quickly.",
      "Handle mixed inward/outward facing circular arrangements.",
    ],
    advancedConcepts: [
      "Combine seating arrangement with professions, colors, or blood relations.",
    ],
    commonMistakes: [
      "Misreading 'A is 2nd to the left of B' as leaving 2 empty seats instead of 1 seat between them.",
      "Confusing 'who' vs 'and' antecedents in multi-clause clues.",
    ],
    examTips: [
      "Write 'n-1 gaps' for 'nth to the left/right': 2nd right = 1 person between, 3rd left = 2 people between.",
    ],
  },
  {
    slug: "logical-syllogism",
    title: "Syllogism",
    shortSummary: "Evaluate deductive statements ('All', 'Some', 'No', 'Some not') using clean Venn diagrams and Either-Or rules.",
    subtopics: [
      { name: "Universal & particular statements", explanation: "Representing All A are B, No A is B, Some A are B, and Some A are not B with minimal Venn diagrams." },
      { name: "Possibility & Either-Or cases", explanation: "Testing whether a conclusion is possible in at least one valid diagram or forms a complementary pair." },
    ],
    introduction: "Syllogism tests pure deductive logic: you must treat given statements as 100% true even if they contradict real-world facts (e.g., 'All apples are dogs').",
    definition: "A syllogism is a logical argument deriving valid conclusions strictly from two or more given categorical premises.",
    importantConcepts: [
      "A definite conclusion follows ONLY if it holds true in EVERY possible Venn diagram satisfying the premises.",
      "A possibility conclusion follows if it holds true in AT LEAST ONE valid diagram.",
      "'Either I or II follows' requires: (1) Same subject & predicate, (2) Both individually false/undecided, (3) Complementary pair (Some + No, or All + Some not).",
    ],
    formulas: [
      { name: "Complementary Either-Or Pairs", formula: "(Some A are B + No A is B)  OR  (All A are B + Some A are not B)", note: "Requires both conclusions to be individually doubtful." },
    ],
    solvedExamples: [
      {
        problem: "Statements: All pens are books. Some books are pencils. Conclusions: I. Some pens are pencils. II. Some books are pens.",
        steps: [
          "Draw 'Pens' completely inside 'Books'.",
          "Draw 'Pencils' overlapping 'Books'—we do NOT have to overlap 'Pens', so I ('Some pens are pencils') is NOT guaranteed.",
          "Because all Pens are inside Books, the shared region is at least Pens -> II ('Some books are pens') definitely follows.",
        ],
        answer: "Only II follows",
      },
      {
        problem: "Statements: Some A are B. No B is C. Conclusions: I. Some A are not C. II. Some C are not A.",
        steps: [
          "The part of A that is inside B cannot touch C (since No B is C).",
          "Thus at least those A's are definitely NOT C -> Conclusion I follows.",
          "C could potentially lie entirely inside the non-B part of A -> Conclusion II is NOT guaranteed.",
        ],
        answer: "Only I follows",
      },
    ],
    beginnerConcepts: [
      "Draw the minimum-overlap Venn diagram first to avoid false positives.",
      "Know valid conversions: 'All A are B' implies 'Some B are A'; 'No A is B' implies 'No B is A'.",
    ],
    intermediateConcepts: [
      "Apply the Either-Or checklist cleanly on complementary pairs.",
      "Handle negative 'No' and 'Some not' boundaries accurately.",
    ],
    advancedConcepts: [
      "Decode 'Only a few A are B' (means BOTH 'Some A are B' AND 'Some A are not B'!) and 'Only A are B' (= 'All B are A').",
    ],
    commonMistakes: [
      "Assuming 'All A are B' implies 'All B are A'.",
      "Thinking 'Some A are B' means 'Some A are NOT B' (in logic, 'Some' allows 'All'!).",
    ],
    examTips: [
      "Remember: 'Some' = at least one (up to all); 'Only a few' = strictly some yes AND some no.",
    ],
  },
  {
    slug: "logical-analogy",
    title: "Analogy",
    shortSummary: "Match paired relationships across words, numbers, and letter clusters (A : B :: C : ?).",
    subtopics: [
      { name: "Semantic word analogies", explanation: "Relationships such as tool-worker, cause-effect, part-whole, synonym/antonym, and animal-habitat." },
      { name: "Number & letter analogies", explanation: "Matching arithmetic transformations (n -> n^2 + n) or alphabet shifts between pairs." },
    ],
    introduction: "Analogy measures relational precision: you identify the exact bridge connecting the first pair and mirror that exact same bridge onto the second.",
    definition: "An analogy expresses a similarity of relationship between two pairs of terms written as A : B :: C : D.",
    importantConcepts: [
      "Check relationship direction strictly (e.g., Worker : Tool vs Tool : Worker).",
      "In number analogies, check squares/cubes, digit sums, prime neighbors, and linear scaling.",
      "Always build a precise bridge sentence for A : B before scanning options for D.",
    ],
    formulas: [
      { name: "Bridge Sentence Technique", formula: "'A is [exact relationship] of B' -> apply identically to 'C is [exact relationship] of D'", note: "Eliminates reversed-order traps." },
    ],
    solvedExamples: [
      {
        problem: "Doctor : Stethoscope :: Carpenter : ?",
        steps: [
          "Bridge: A Doctor uses a Stethoscope as a primary work instrument.",
          "Apply: A Carpenter uses a Saw (or Hammer/Chisel, matching the given option).",
        ],
        answer: "Saw",
      },
      {
        problem: "6 : 42 :: 9 : ?",
        steps: [
          "Look at 6 -> 42: 6 x 7 = 42, i.e. n -> n(n + 1) = n^2 + n.",
          "Apply to 9: 9 x 10 = 90.",
        ],
        answer: "90",
      },
    ],
    beginnerConcepts: [
      "Categorize common word bridges (Degree, Cause-Effect, Part-Whole, Study-Subject).",
      "Recognize basic number transformations (n^2, n^3, xk +/- c).",
    ],
    intermediateConcepts: [
      "Spot reverse-shift and cross-letter transformations in letter analogies.",
      "Solve digit-operation analogies (e.g., 24 -> 2^2 + 4^2 = 20).",
    ],
    advancedConcepts: [
      "Handle triad analogies (4, 16, 64) where three numbers share a combined internal rule.",
    ],
    commonMistakes: [
      "Picking a related option whose order is reversed (Tool : Worker instead of Worker : Tool).",
      "Using broad association instead of exact category specificity.",
    ],
    examTips: [
      "In number analogies, prioritize operations in standard exam order: Prime -> Power (Cube/Square) -> Multiply -> Add/Subtract -> Digit operations.",
    ],
  },
  {
    slug: "logical-classification",
    title: "Classification",
    shortSummary: "Identify the odd-one-out item among words, numbers, or letter groups that breaks a shared property.",
    subtopics: [
      { name: "Word odd-one-out", explanation: "Grouping three items by category, function, or attribute while isolating the exception." },
      { name: "Number & letter odd-one-out", explanation: "Finding the single value or cluster failing a divisibility, prime, cube, or letter-gap rule." },
    ],
    introduction: "Classification (Odd One Out) is the flip side of Analogy: instead of finding one matching pair, you spot which one of four options fails the shared rule.",
    definition: "Classification groups items sharing a common defining property and identifies the single member that does not belong.",
    importantConcepts: [
      "Three options must share a positive unifying rule—not merely one arbitrary difference!",
      "In numbers, check squares/cubes, primes, divisibility, and even/odd digit sums.",
      "In letter groups, compute exact positional gaps between consecutive letters inside each option.",
    ],
    formulas: [
      { name: "Three-Match Verification", formula: "Valid Odd-One-Out => 3 items obey rule R, 1 item breaks rule R", note: "Never stop after spotting a quirk in just 1 option." },
    ],
    solvedExamples: [
      {
        problem: "Find the odd one out: 27, 64, 125, 144.",
        steps: [
          "27 = 3^3, 64 = 4^3, 125 = 5^3 (all perfect cubes).",
          "144 = 12^2 (perfect square, not a cube).",
        ],
        answer: "144",
      },
      {
        problem: "Find the odd letter cluster: BDF, HJL, NPR, TVY.",
        steps: [
          "Check gaps: B(+2)D(+2)F, H(+2)J(+2)L, N(+2)P(+2)R.",
          "Check TVY: T(20) + 2 = V(22), V(22) + 3 = Y(25) (breaks +2,+2 rule).",
        ],
        answer: "TVY",
      },
    ],
    beginnerConcepts: [
      "Look for the positive unifying trait shared by the majority group of 3.",
      "Check prime status and squares/cubes for 2- and 3-digit numbers.",
    ],
    intermediateConcepts: [
      "Analyze vowel presence, opposite pairs, and shift gaps in letter clusters.",
      "Check digit-sum or middle-digit relationships (e.g., 284 -> 2x4 = 8).",
    ],
    advancedConcepts: [
      "Handle number pairs (e.g., 12-144, 13-169, 14-196, 15-220).",
    ],
    commonMistakes: [
      "Picking 'even vs odd' prematurely when three numbers are prime or cubes.",
    ],
    examTips: [
      "Whenever 4 three-digit numbers appear, check if all 3 except one are divisible by 3, 7, 9, or 11, or form powers.",
    ],
  },
  {
    slug: "logical-ranking-ordering",
    title: "Ranking and Ordering",
    shortSummary: "Compute total queue size, swapped-seat positions, and overlapping rank ranges without off-by-one errors.",
    subtopics: [
      { name: "Single & dual rank positions", explanation: "Converting rank from left/top and rank from right/bottom into total count." },
      { name: "Position swap & overlap", explanation: "Finding total persons when two people swap positions or sit with an overlap gap." },
    ],
    introduction: "Ranking and Ordering questions are rapid-fire arithmetic logic problems where one off-by-one mistake causes the wrong choice.",
    definition: "Ranking and Ordering determines absolute list size, relative order, or rank from the opposite end given positional clues in a queue or hierarchy.",
    importantConcepts: [
      "A single person counted from both ends is included twice, so subtract 1!",
      "Minimum possible total occurs when Left + Right exceeds overlap; Maximum total = Left + Right + Middle (non-overlapping).",
    ],
    formulas: [
      { name: "Total in Row (Single Person)", formula: "Total = Rank(Left) + Rank(Right) - 1", note: "Also Rank(Opposite) = Total - Rank(Given) + 1." },
      { name: "Maximum vs Minimum Total (with Between)", formula: "Max = L + R + Between  |  Min = L + R - Between - 2", note: "Min applies only if L + R > Between + 2 (overlap possible)." },
    ],
    solvedExamples: [
      {
        problem: "In a row of students, Aman is 14th from the left and 19th from the right. How many students are in the row?",
        steps: [
          "Total = Left + Right - 1 = 14 + 19 - 1 = 32.",
        ],
        answer: "32",
      },
      {
        problem: "In a line, A is 10th from left and B is 15th from right. When they swap positions, A becomes 18th from left. Find total persons.",
        steps: [
          "A's new seat is B's old seat: 18th from left AND 15th from right.",
          "Total = 18 + 15 - 1 = 32.",
        ],
        answer: "32",
      },
    ],
    beginnerConcepts: [
      "Remember '-1' when adding Left + Right ranks of the same person.",
      "Use simple '>' chains for height/marks/age comparison questions.",
    ],
    intermediateConcepts: [
      "Solve position-swap questions by pairing old rank of B with new rank of A.",
      "Distinguish maximum vs minimum count when 'N people between A and B' is given.",
    ],
    advancedConcepts: [
      "Handle multi-attribute comparison tables (marks vs age vs height).",
    ],
    commonMistakes: [
      "Forgetting '-1' in Total = L + R - 1 or forgetting '+1' when finding opposite rank.",
      "Giving Maximum count when the question asks for Minimum count in overlapping ranks.",
    ],
    examTips: [
      "Test your formula mentally with a 3-person row (middle person is 2nd from left & 2nd from right -> 2 + 2 - 1 = 3).",
    ],
  },
  {
    slug: "logical-statement-assumptions",
    title: "Statement and Assumptions",
    shortSummary: "Identify unstated hidden premises that an author must take for granted for a statement to make sense.",
    subtopics: [
      { name: "Implicit vs explicit assumptions", explanation: "Evaluating what the speaker naturally presupposes before making an announcement, warning, or policy." },
      { name: "Eliminating extreme/invalid assumptions", explanation: "Rejecting 'only', 'all', 'definitely', or restated conclusions masquerading as assumptions." },
    ],
    introduction: "Statement and Assumptions tests critical reading: an assumption is NOT a consequence—it is the unspoken belief that lies *behind* the statement.",
    definition: "An assumption is an unstated premise accepted as true by the speaker that makes the given statement logically meaningful and purposeful.",
    importantConcepts: [
      "Ask: 'Would the speaker even make this statement if this assumption were FALSE?' If no, the assumption is implicit!",
      "Public notices, ads, and warnings always assume people can read, understand, and potentially respond to them.",
      "Restating the original sentence or extrapolating a future result is NOT a valid assumption.",
    ],
    formulas: [
      { name: "Negation Test", formula: "Negate the candidate assumption -> if it makes the original statement absurd or pointless, it is IMPLICIT", note: "Most reliable test for assumption validity." },
    ],
    solvedExamples: [
      {
        problem: "Statement: 'Please do not lean out of the moving train window' — A notice inside a railway coach. Assumptions: I. People may get hurt if they lean out. II. Passengers generally pay attention to such notices.",
        steps: [
          "Test I: If people couldn't get hurt or face danger, why put up the warning? Implicit!",
          "Test II: Authorities issue notices assuming people read and heed them. Implicit!",
        ],
        answer: "Both I and II are implicit",
      },
    ],
    beginnerConcepts: [
      "Separate background cause/belief (assumption) from future outcome (conclusion).",
      "Recognize valid advertisement/warning assumptions.",
    ],
    intermediateConcepts: [
      "Reject assumptions containing extreme qualifiers like 'only', 'every', 'always', or 'no one' unless implied strictly.",
    ],
    advancedConcepts: [
      "Evaluate subtle policy trade-offs without bringing outside personal bias.",
    ],
    commonMistakes: [
      "Choosing a logical conclusion or inference as an assumption.",
      "Applying real-world cynicism (e.g., 'Nobody follows notices anyway') instead of evaluating the speaker's intent.",
    ],
    examTips: [
      "Use the Negation Test on every borderline assumption—if negating it destroys the speaker's reason for speaking, it is implicit.",
    ],
  },
  {
    slug: "logical-statement-conclusion",
    title: "Statement and Conclusion",
    shortSummary: "Determine which logical outcomes strictly follow from given factual statements without external assumptions.",
    subtopics: [
      { name: "Direct logical deduction", explanation: "Deriving facts guaranteed solely by the literal text of the statement." },
      { name: "Avoiding over-generalization", explanation: "Rejecting conclusions that leap beyond the scope, timeframe, or group stated." },
    ],
    introduction: "Unlike Assumptions (which look backward at what the speaker took for granted), Conclusions look forward at what MUST be true given the statement.",
    definition: "A conclusion is a factual proposition that follows directly and inevitably from the information explicitly provided in the statement.",
    importantConcepts: [
      "Treat the given statement as absolute truth, ignoring outside general knowledge.",
      "Anything introducing new comparisons, percentages, or universal claims ('always', 'all', 'best') not stated does NOT follow.",
      "Look carefully at scope qualifiers: 'some', 'many', 'most', 'only'.",
    ],
    formulas: [
      { name: "Scope Guard", formula: "Conclusion scope <= Statement scope", note: "Never generalize 'some' into 'all' or 'one city' into 'entire country'." },
    ],
    solvedExamples: [
      {
        problem: "Statement: 'Heavy rain in City X disrupted road traffic and delayed several morning flights.' Conclusions: I. Weather can affect transport services in City X. II. All flights in City X were cancelled.",
        steps: [
          "I: Directly supported because rain (weather) disrupted road traffic and flights (transport). Follows!",
          "II: Statement says 'several morning flights' were 'delayed', NOT that 'all' were 'cancelled'. Does not follow!",
        ],
        answer: "Only I follows",
      },
    ],
    beginnerConcepts: [
      "Verify every key noun and quantifier in the conclusion against the statement.",
      "Spot extreme-word traps ('all', 'never', 'always', 'only').",
    ],
    intermediateConcepts: [
      "Distinguish valid implication from mere possibility or advice.",
    ],
    advancedConcepts: [
      "Evaluate multi-sentence cause-effect and economic policy conclusion questions.",
    ],
    commonMistakes: [
      "Picking a desirable recommendation ('The government should...') as a factual conclusion.",
      "Assuming 'delayed' means 'cancelled' or 'most' means 'all'.",
    ],
    examTips: [
      "Re-read the statement with tunnel vision—if you have to say 'probably', it is NOT a guaranteed conclusion.",
    ],
  },
  {
    slug: "logical-puzzles",
    title: "Puzzles",
    shortSummary: "Organize multi-attribute floor, box, day-schedule, and comparison clues cleanly into structured grids.",
    subtopics: [
      { name: "Floor & box puzzles", explanation: "Stacking numbered floors (bottom = 1 to top = N) or boxes with relative 'above/below' clues." },
      { name: "Scheduling & attribute grids", explanation: "Matching people to days, cities, professions, or subjects using elimination tables." },
    ],
    introduction: "Analytical Puzzles integrate ordering, grouping, and elimination into rich multi-question sets common in Infosys, TCS, and bank/tech assessments.",
    definition: "Logic puzzles require synthesizing multiple interlocking positional and categorical constraints into a single consistent assignment matrix.",
    importantConcepts: [
      "Always build a fixed skeleton grid (floors 1..N, Mon..Sun, or a Person x Attribute matrix) before placing clues.",
      "Note negative clues ('A does not live on floor 4') directly inside margins or cells with an 'X'.",
      "Connect clues sharing the same anchor entity first rather than solving top-to-bottom blindly.",
    ],
    formulas: [
      { name: "Skeleton-First Workflow", formula: "Fixed Anchor Axis -> Direct Clues -> Linked Clues -> Elimination", note: "Minimizes backtracking." },
    ],
    solvedExamples: [
      {
        problem: "Four boxes P, Q, R, S are stacked (1 = bottom, 4 = top). P is above R. S is at the very top. Q is immediately below S. Find the order from top to bottom.",
        steps: [
          "S is at top -> Position 4 = S.",
          "Q is immediately below S -> Position 3 = Q.",
          "Remaining positions are 2 and 1 for P and R; P is above R -> Position 2 = P, Position 1 = R.",
        ],
        answer: "4: S, 3: Q, 2: P, 1: R",
      },
    ],
    beginnerConcepts: [
      "Set up clear tables for floors (numbered top-down) and days of the week.",
      "Distinguish 'above' (anywhere higher) from 'immediately above' (adjacent higher).",
    ],
    intermediateConcepts: [
      "Maintain parallel case columns when a clue splits into exactly 2 valid slots.",
      "Use tick/cross elimination matrices for 3-variable matching.",
    ],
    advancedConcepts: [
      "Solve 2-variable 7-floor puzzles combining colors, cities, and relative gaps.",
    ],
    commonMistakes: [
      "Numbering floors top-down when the problem defines 'ground floor = 1'.",
      "Treating '2 floors between A and B' as 'A is 2 floors above B' (actually 3 floor numbers apart!).",
    ],
    examTips: [
      "Spend 30 seconds choosing the cleanest fixed column (usually Days, Floors, or Months) — a good skeleton solves 5 questions in 2 minutes.",
    ],
  },
  {
    slug: "logical-venn-diagrams",
    title: "Venn Diagrams",
    shortSummary: "Represent class relationships visually and solve multi-set quantitative intersection counts.",
    subtopics: [
      { name: "Logical relationship diagrams", explanation: "Picking the diagram showing containment, partial overlap, or mutual exclusion among three categories." },
      { name: "Set-count Venn puzzles", explanation: "Computing union, intersection, and 'only A' regions from survey numbers." },
    ],
    introduction: "Venn Diagrams bridge logic and quantitative counting—half the questions test conceptual inclusion, and the other half compute survey overlaps.",
    definition: "A Venn diagram uses overlapping or disjoint closed shapes to depict inclusion, intersection, and exclusion among sets.",
    importantConcepts: [
      "Disjoint circles = no overlap (e.g., Dogs, Cats, Birds).",
      "Concentric circles = strict subset (e.g., Seconds, Minutes, Hours).",
      "When filling numerical Venn diagrams, ALWAYS fill the innermost intersection (A and B and C) first!",
    ],
    formulas: [
      { name: "Two-Set Inclusion-Exclusion", formula: "n(A U B) = n(A) + n(B) - n(A n B)", note: "Total = n(A U B) + Neither." },
      { name: "Three-Set Union", formula: "n(A U B U C) = n(A)+n(B)+n(C) - n(AnB)-n(BnC)-n(AnC) + n(AnBnC)", note: "Subtract pairwise overlaps, add back triple overlap." },
    ],
    solvedExamples: [
      {
        problem: "In a class of 60 students, 35 play Cricket, 25 play Football, and 10 play both. How many play neither?",
        steps: [
          "Students playing at least one sport = 35 + 25 - 10 = 50.",
          "Students playing neither = Total - 50 = 60 - 50 = 10.",
        ],
        answer: "10",
      },
      {
        problem: "Which relationship describes Doctors, Surgeons, and Females?",
        steps: [
          "All Surgeons are Doctors (Surgeons inside Doctors).",
          "Some Doctors and some Surgeons are Females (Females circle overlaps both).",
        ],
        answer: "One circle inside a second, with a third intersecting both",
      },
    ],
    beginnerConcepts: [
      "Identify subset, partial overlap, and disjoint triads accurately.",
      "Read target regions in labeled geometric Venn shapes (triangle = teachers, circle = singers, etc.).",
    ],
    intermediateConcepts: [
      "Fill 2-circle and 3-circle numerical Venn diagrams inside-out.",
      "Distinguish 'A' (entire circle A) from 'ONLY A' (crescent excluding overlap).",
    ],
    advancedConcepts: [
      "Solve maximum/minimum overlap optimization problems across percentages.",
    ],
    commonMistakes: [
      "Treating '35 play Cricket' as '35 play ONLY Cricket' (the 35 already includes those playing both!).",
      "Forgetting to subtract the inner triple intersection when filling pairwise overlaps.",
    ],
    examTips: [
      "Always check if a geometric figure prompt asks for 'X who are Y AND Z, but NOT W' — highlight exclusions first!",
    ],
  },
  {
    slug: "logical-data-sufficiency",
    title: "Data Sufficiency",
    shortSummary: "Judge whether Statement I alone, II alone, both together, or neither can uniquely determine an answer.",
    subtopics: [
      { name: "Single vs combined sufficiency", explanation: "Testing Statement I independently, resetting, testing Statement II independently, then combining only if needed." },
      { name: "Yes/No vs unique-value traps", explanation: "Confirming whether a unique numeric value or definite Yes/No exists without ambiguity." },
    ],
    introduction: "Data Sufficiency tests analytical discipline: you don't need to waste time computing the full numeric answer—you only need to prove whether a UNIQUE answer exists!",
    definition: "Data Sufficiency evaluates whether one or two given factual statements provide enough information to answer a target question uniquely.",
    importantConcepts: [
      "Evaluate Statement I completely alone FIRST, then completely FORGET Statement I while evaluating Statement II!",
      "For value questions, getting TWO different valid answers (e.g. x = +4 or -4) means INSUFFICIENT!",
      "For Yes/No questions, a definite 'NO' is 100% SUFFICIENT—ambiguity (sometimes Yes, sometimes No) is INSUFFICIENT.",
    ],
    formulas: [
      { name: "Standard 5-Option Decision Flow", formula: "Only I -> Only II -> Either I or II -> Both I & II -> Neither", note: "Verify option lettering carefully on each exam." },
    ],
    solvedExamples: [
      {
        problem: "What is the value of integer x? Statement I: x^2 = 16. Statement II: x > 0.",
        steps: [
          "Test I alone: x^2 = 16 gives x = 4 OR x = -4 -> NOT unique -> I alone insufficient.",
          "Test II alone: x > 0 allows infinitely many values -> II alone insufficient.",
          "Combine I + II: x^2 = 16 and x > 0 leaves ONLY x = 4 -> Sufficient together!",
        ],
        answer: "Both I and II together are sufficient",
      },
    ],
    beginnerConcepts: [
      "Count equations vs unknowns carefully (remember one nonlinear equation can still fail uniqueness).",
      "Isolate Statement I and Statement II mentally without cross-contamination.",
    ],
    intermediateConcepts: [
      "Handle Yes/No sufficiency by trying to produce one 'Yes' case and one 'No' case.",
      "Notice hidden constraints like integer, positive, or prime restrictions.",
    ],
    advancedConcepts: [
      "Recognize when two seemingly different equations are actually multiples of the same equation (infinite solutions -> insufficient!).",
    ],
    commonMistakes: [
      "Carrying facts from Statement I into Statement II by habit.",
      "Thinking 'No' to a Yes/No question means Insufficient (a guaranteed 'No' IS sufficient!).",
      "Assuming variables must be positive integers unless stated.",
    ],
    examTips: [
      "Stop calculating the moment you confirm uniqueness (e.g., two non-parallel linear equations in 2 unknowns are guaranteed sufficient).",
    ],
  },
  {
    slug: "logical-calendar",
    title: "Calendar",
    shortSummary: "Find the day of the week for any date, leap-year cycles, and calendar repetition years using odd days.",
    subtopics: [
      { name: "Odd days & century codes", explanation: "Counting leftover days modulo 7 across days, months, normal years (1 odd day), and leap years (2 odd days)." },
      { name: "Leap year rules & repeat calendars", explanation: "Divisibility by 4 (or 400 for centuries) and year-offset rules (+6, +11, +28)." },
    ],
    introduction: "Calendar questions become purely mechanical once you reduce everything to modulo 7 ('odd days').",
    definition: "Calendar reasoning determines weekdays, date intervals, leap years, and matching annual calendars using remainder arithmetic modulo 7.",
    importantConcepts: [
      "Normal year = 365 days = 52 weeks + 1 odd day. Leap year = 366 days = 52 weeks + 2 odd days.",
      "Century year (ending in 00) is a leap year ONLY if divisible by 400 (1900 is NOT leap; 2000 IS leap!).",
      "Odd days per century: 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.",
    ],
    formulas: [
      { name: "Month Odd Days (Non-Leap)", formula: "Jan:3 Feb:0 Mar:3 Apr:2 May:3 Jun:2 Jul:3 Aug:3 Sep:2 Oct:3 Nov:2 Dec:3", note: "In leap years, Feb has 1 odd day." },
      { name: "Calendar Repetition Offset", formula: "Leap: +28 | Leap+1: +6 | Leap+2 or Leap+3: +11", note: "Wait: check century boundaries like 1900!" },
    ],
    solvedExamples: [
      {
        problem: "If 15th August 2023 was a Tuesday, what day of the week was 15th August 2024?",
        steps: [
          "Interval from Aug 15, 2023 to Aug 15, 2024 crosses Feb 29, 2024 (2024 is a leap year!).",
          "Total days = 366 = 52 weeks + 2 odd days.",
          "Tuesday + 2 days = Thursday.",
        ],
        answer: "Thursday",
      },
      {
        problem: "Today is Monday. What day will it be after 61 days?",
        steps: [
          "61 mod 7: 7 x 8 = 56, remainder = 5 odd days.",
          "Monday + 5 days = Saturday.",
        ],
        answer: "Saturday",
      },
    ],
    beginnerConcepts: [
      "Compute day after N days by finding N mod 7.",
      "Apply the 4 vs 400 leap-year test accurately.",
    ],
    intermediateConcepts: [
      "Shift dates across multiple years by adding +1 per normal year and +2 per leap Feb 29 crossed.",
      "Identify which months inside the same year start on the exact same weekday (e.g., Jan & Oct in non-leap year).",
    ],
    advancedConcepts: [
      "Find absolute day of week for any historical date (e.g., 15 Aug 1947) via 400-year blocks + odd days.",
    ],
    commonMistakes: [
      "Treating 1900 or 2100 as a leap year (divisible by 4, NOT by 400).",
      "Adding 2 odd days for a leap year even when the interval doesn't cross Feb 29!",
    ],
    examTips: [
      "Notice Jan 1 and Dec 31 fall on the EXACT same weekday in a non-leap year, and Dec 31 is +1 weekday in a leap year.",
    ],
  },
  {
    slug: "logical-clocks",
    title: "Clocks",
    shortSummary: "Compute hand angles, coincidence/right-angle/straight-line times, and faulty fast/slow clock gains.",
    subtopics: [
      { name: "Angle between clock hands", explanation: "Computing exact inner/reflex angles from hour (0.5 deg/min) and minute (6 deg/min) speeds." },
      { name: "Coinciding, 90-deg & 180-deg times", explanation: "Relative hand speed 5.5 deg/min determines how often hands overlap or align." },
      { name: "Faulty fast/slow clocks", explanation: "Scaling true elapsed time against gained or lost clock intervals." },
    ],
    introduction: "Clocks are circular relative-speed problems: the minute hand chases the hour hand around a 360-degree dial.",
    definition: "Clock reasoning calculates angular separation between hour and minute hands, alignment frequencies, and time drift in defective clocks.",
    importantConcepts: [
      "Minute hand moves 6 deg/min; Hour hand moves 0.5 deg/min -> Relative speed = 5.5 deg/min = 11/2 deg/min.",
      "Hands coincide (0 deg) 11 times in 12 hours (22 times in 24 hrs) — never between 12 and 1 except at 12:00!",
      "Hands are at 180 deg 11 times in 12 hrs, and at 90 deg 22 times in 12 hrs (44 times in 24 hrs).",
    ],
    formulas: [
      { name: "Angle at Time H:M", formula: "Angle = |30H - 5.5M|", note: "If > 180, subtract from 360 for smaller reflex angle." },
      { name: "Time for Target Angle theta", formula: "M = (2 / 11) x (30H +/- theta)", note: "Keep 0 <= M < 60." },
    ],
    solvedExamples: [
      {
        problem: "Find the smaller angle between the hour and minute hands at 3:40.",
        steps: [
          "Apply Angle = |30H - 5.5M| with H = 3, M = 40.",
          "|30(3) - 5.5(40)| = |90 - 220| = 130 degrees.",
        ],
        answer: "130 degrees",
      },
      {
        problem: "At what time between 4 and 5 o'clock do the hands coincide?",
        steps: [
          "Coincide means theta = 0 deg, H = 4.",
          "M = (2 / 11) x 30(4) = 240 / 11 = 21 9/11 minutes.",
          "Time is 4:21 9/11.",
        ],
        answer: "21 9/11 minutes past 4",
      },
    ],
    beginnerConcepts: [
      "Apply |30H - 5.5M| cleanly for any H:M.",
      "Memorize 12-hour vs 24-hour alignment counts (22, 22, 44).",
    ],
    intermediateConcepts: [
      "Find exact minute fractions (e.g. 21 9/11) when hands make 0, 90, or 180 degrees.",
      "Solve mirror-image clock time: subtract given time from 11:60 (or 23:60).",
    ],
    advancedConcepts: [
      "Solve faulty clock problems where a clock gains/loses minutes uniformly across 24 hours.",
    ],
    commonMistakes: [
      "Saying hands coincide 12 times in 12 hours instead of 11 (11-to-1 shares only 12:00!).",
      "Forgetting to take 360 - Angle when |30H - 5.5M| exceeds 180 degrees.",
    ],
    examTips: [
      "For mirror time of any clock (e.g. 3:25), subtract straight from 11:60 -> 8:35 in 2 seconds!",
    ],
  },
  {
    slug: "logical-mathematical-operations",
    title: "Mathematical Operations",
    shortSummary: "Evaluate symbol-substituted equations, operator swaps, and balanced inequality comparisons accurately.",
    subtopics: [
      { name: "Symbol substitution & interchange", explanation: "Replacing disguised operators (+ means /, - means x) or swapping two signs/numbers to balance an equation." },
      { name: "Coded inequalities", explanation: "Evaluating A > B >= C = D chains from symbol definitions." },
    ],
    introduction: "Mathematical Operations questions look easy, yet careless BODMAS errors under substituted operators cost easy marks.",
    definition: "Mathematical Operations problems redefine standard arithmetic or relational symbols and require exact evaluation under strict precedence.",
    importantConcepts: [
      "Always rewrite the entire expression with REAL operators BEFORE doing any mental arithmetic!",
      "Apply BODMAS strictly on the decoded expression.",
      "In sign-interchange MCQs, test options where '/' lands on an exact integer divisor first.",
    ],
    formulas: [
      { name: "Divisibility Filter for Sign Swaps", formula: "Check where '/' produces an exact integer result", note: "Eliminates 2-3 options without full computation." },
    ],
    solvedExamples: [
      {
        problem: "If '+' means '/', '-' means 'x', 'x' means '+', and '/' means '-', evaluate: 16 + 4 - 3 x 5 / 2.",
        steps: [
          "Rewrite operators carefully: 16 / 4 x 3 + 5 - 2.",
          "Apply BODMAS (Division & Multiplication L->R): 16 / 4 = 4, then 4 x 3 = 12.",
          "Addition & Subtraction: 12 + 5 - 2 = 15.",
        ],
        answer: "15",
      },
    ],
    beginnerConcepts: [
      "Substitute symbols on rough paper rather than in your head.",
      "Verify integer divisibility before checking all 4 swap options.",
    ],
    intermediateConcepts: [
      "Solve coded inequality chains by converting symbols (e.g., '@' = '>', '#' = '<=') into a comparison line.",
    ],
    advancedConcepts: [
      "Handle Either-Or cases in coded inequalities (e.g., A >= C yields Either A > C OR A = C).",
    ],
    commonMistakes: [
      "Applying BODMAS to the original symbols before substituting the new meanings.",
      "Evaluating multiplication before division when division stands to the left.",
    ],
    examTips: [
      "In 'Which two signs should be interchanged?' problems, start with the option that moves '/' next to an exact multiple.",
    ],
  },
];
