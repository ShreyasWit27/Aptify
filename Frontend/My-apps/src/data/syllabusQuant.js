export const QUANT_TOPICS = [
  {
    slug: "quant-number-system",
    title: "Number System",
    shortSummary: "Understand number classifications, prime behavior, divisibility shortcuts, and remainder theorems.",
    subtopics: [
      { name: "Natural numbers", explanation: "Positive counting numbers starting from 1 (1, 2, 3, ...), used for counting discrete items." },
      { name: "Whole numbers", explanation: "All natural numbers together with zero (0, 1, 2, 3, ...)." },
      { name: "Integers", explanation: "All positive and negative whole numbers along with zero (..., -2, -1, 0, 1, 2, ...)." },
      { name: "Prime and composite numbers", explanation: "Primes have exactly two distinct positive factors (1 and itself); composites have more than two." },
      { name: "Divisibility rules", explanation: "Digit-based tests (for 2, 3, 4, 5, 6, 8, 9, 11) to verify divisibility without long division." },
      { name: "Remainders", explanation: "The leftover integer after division, governed by modular arithmetic and cyclicity." },
    ],
    introduction: "Number System is the foundation of quantitative aptitude. Almost every placement exam opens with 2 to 4 questions on divisibility, unit digits, or remainders because they test pure numerical reasoning.",
    definition: "A number system defines sets of numbers (natural, whole, integer, rational, irrational) and the arithmetic properties governing factors, multiples, divisibility, and remainders.",
    importantConcepts: [
      "1 is neither prime nor composite; 2 is the only even prime number.",
      "Every composite number can be uniquely expressed as a product of prime powers.",
      "Divisibility by composite coprime factors (e.g., 6 = 2 x 3, 12 = 3 x 4) requires divisibility by each factor separately.",
      "Cyclicity of unit digits repeats every 4 powers (or fewer) for any integer base.",
    ],
    formulas: [
      { name: "Division Algorithm", formula: "Dividend = (Divisor x Quotient) + Remainder, with 0 <= Remainder < Divisor", note: "Core relationship for remainder word problems." },
      { name: "Sum of First n Natural Numbers", formula: "S = n(n + 1) / 2", note: "Useful for consecutive integer sums." },
      { name: "Divisibility by 3 and 9", formula: "Sum of digits must be divisible by 3 (or 9)", note: "Also gives the exact remainder when divided by 9." },
      { name: "Divisibility by 11", formula: "|(Sum of odd-positioned digits) - (Sum of even-positioned digits)| is 0 or multiple of 11", note: "Frequently tested with missing-digit questions." },
    ],
    solvedExamples: [
      {
        problem: "Find the smallest digit * such that the 5-digit number 45*24 is divisible by 9.",
        steps: [
          "For divisibility by 9, the sum of all digits must be a multiple of 9.",
          "Sum of known digits = 4 + 5 + 2 + 4 = 15.",
          "The next multiple of 9 after 15 is 18, so * = 18 - 15 = 3.",
        ],
        answer: "3",
      },
      {
        problem: "Find the unit digit of 7^25.",
        steps: [
          "Powers of 7 repeat unit digits in a cycle of 4: 7^1 -> 7, 7^2 -> 9, 7^3 -> 3, 7^4 -> 1.",
          "Divide the exponent 25 by 4: 25 = 4 x 6 + 1, leaving remainder 1.",
          "Use the 1st position in the cycle: 7^1 ends in 7.",
        ],
        answer: "7",
      },
    ],
    beginnerConcepts: [
      "Classify any number into natural, whole, integer, even/odd, or prime/composite.",
      "Check divisibility by 2, 3, 4, 5, 8, 9, 10, and 11 quickly.",
      "Apply parity rules: Odd + Odd = Even, Even x Anything = Even.",
    ],
    intermediateConcepts: [
      "Use coprime splitting for divisibility by 6, 12, 15, 18, 24, 36, and 72.",
      "Compute unit digits of large powers using cyclicity of 4.",
      "Count total factors of N = a^p x b^q using (p + 1)(q + 1).",
    ],
    advancedConcepts: [
      "Negative remainders: 17 mod 9 = 8 or -1 (simplifies large products).",
      "Euler's Totient & Fermat's Little Theorem for high-power remainders.",
      "Finding trailing zeroes in n! by summing floor(n / 5^k).",
    ],
    commonMistakes: [
      "Treating 1 as a prime number or forgetting that 2 is prime.",
      "Splitting 12 into 2 x 6 instead of coprime factors 3 x 4.",
      "Confusing remainder 0 in cyclicity with power 0 instead of the 4th cycle power.",
    ],
    examTips: [
      "When finding a missing digit for divisibility by 72 or 88, check the last 3 digits (for 8) first before checking 9 or 11.",
      "Use negative remainders (-1 or +1) whenever base is 1 away from a multiple of the divisor.",
    ],
  },
  {
    slug: "quant-hcf-lcm",
    title: "HCF and LCM",
    shortSummary: "Master prime factorization, greatest common divisors, least common multiples, and bell/remainder problems.",
    subtopics: [
      { name: "Factors and multiples", explanation: "A factor divides a number exactly; a multiple is the product of the number and an integer." },
      { name: "Prime factorization", explanation: "Breaking a number down into a product of prime bases with exponents." },
      { name: "HCF", explanation: "Highest Common Factor (GCD): the largest integer dividing two or more numbers without remainder." },
      { name: "LCM", explanation: "Least Common Multiple: the smallest positive integer divisible by each given number." },
    ],
    introduction: "HCF and LCM appear in word problems involving synchronized events (traffic lights, bells), tiling rectangular floors with largest square tiles, and distributing items into maximum equal groups.",
    definition: "HCF is the greatest common divisor of a set of integers, whereas LCM is the smallest positive common multiple of those integers.",
    importantConcepts: [
      "For any set of numbers, HCF always divides LCM completely.",
      "Coprime numbers have HCF = 1 and LCM equal to their product.",
      "For fractions: HCF = HCF(numerators) / LCM(denominators); LCM = LCM(numerators) / HCF(denominators).",
    ],
    formulas: [
      { name: "Two-Number Product Identity", formula: "HCF(a, b) x LCM(a, b) = a x b", note: "Valid only for two positive integers (not three)." },
      { name: "Prime Power Rule for HCF", formula: "Take common primes with their lowest exponents", note: "Multiply lowest powers of shared primes." },
      { name: "Prime Power Rule for LCM", formula: "Take all primes present with their highest exponents", note: "Multiply highest powers of all primes." },
    ],
    solvedExamples: [
      {
        problem: "The HCF and LCM of two numbers are 12 and 360 respectively. If one number is 60, find the other number.",
        steps: [
          "Apply the two-number identity: a x b = HCF x LCM.",
          "60 x b = 12 x 360 = 4320.",
          "b = 4320 / 60 = 72.",
        ],
        answer: "72",
      },
      {
        problem: "Three bells ring at intervals of 12, 15, and 18 minutes. If they ring together at 9:00 AM, when will they ring together next?",
        steps: [
          "They ring together after LCM(12, 15, 18) minutes.",
          "Prime factorize: 12 = 2^2 x 3, 15 = 3 x 5, 18 = 2 x 3^2.",
          "LCM = 2^2 x 3^2 x 5 = 4 x 9 x 5 = 180 minutes = 3 hours.",
          "9:00 AM + 3 hours = 12:00 PM.",
        ],
        answer: "12:00 PM",
      },
    ],
    beginnerConcepts: [
      "List factors and multiples and distinguish between them clearly.",
      "Compute HCF and LCM using prime factorization or division ladder.",
      "Apply HCF x LCM = a x b for two numbers.",
    ],
    intermediateConcepts: [
      "Find HCF and LCM of fractions using numerator/denominator rules.",
      "Solve 'largest number dividing a, b, c leaving same remainder r' using HCF(a-r, b-r, c-r).",
      "Solve synchronized cycle problems (runners on circular track, bells).",
    ],
    advancedConcepts: [
      "Solve 'smallest number leaving different remainders with constant difference k': LCM(divisors) - k.",
      "Find pairs of numbers given HCF and product or sum.",
    ],
    commonMistakes: [
      "Applying HCF x LCM = product to three numbers (it only works for two).",
      "Swapping HCF and LCM formulas for fractions.",
      "Forgetting to check whether pairs formed from HCF ratios are coprime.",
    ],
    examTips: [
      "If a question asks for 'greatest' or 'maximum size', think HCF; if it asks for 'least', 'minimum', or 'next together', think LCM.",
      "Remember every candidate pair (a, b) with HCF = h can be written as hx and hy where HCF(x, y) = 1.",
    ],
  },
  {
    slug: "quant-simplification",
    title: "Simplification",
    shortSummary: "Evaluate complex arithmetic expressions quickly and accurately using BODMAS, fractions, decimals, and roots.",
    subtopics: [
      { name: "BODMAS", explanation: "Strict operator precedence: Brackets, Orders (powers/roots), Division, Multiplication, Addition, Subtraction." },
      { name: "Fractions", explanation: "Proper, improper, and mixed fractions along with common-denominator operations." },
      { name: "Decimals", explanation: "Base-10 fractional numbers and conversion of recurring decimals to fractions." },
      { name: "Square roots", explanation: "Exact and approximate square/cube roots using unit-digit patterns and estimation." },
    ],
    introduction: "Simplification questions test calculation speed and order-of-operations discipline. Mistakes here are almost always caused by rushing past operator precedence.",
    definition: "Simplification reduces multi-step expressions involving brackets, powers, roots, fractions, and decimals into a single exact or approximate numerical value.",
    importantConcepts: [
      "'Of' (multiplication inside fractions/percentages) is evaluated before standard division and multiplication.",
      "Division and multiplication have equal priority and are evaluated strictly left to right.",
      "Addition and subtraction also share equal priority and are evaluated left to right.",
    ],
    formulas: [
      { name: "BODMAS Sequence", formula: "Brackets -> Of / Orders -> Division & Multiplication (L->R) -> Addition & Subtraction (L->R)", note: "Evaluate innermost brackets first." },
      { name: "Recurring Decimal (Pure)", formula: "0.abab... = ab / 99", note: "One 9 per repeating digit." },
      { name: "Square of Near-Base Number", formula: "(a +/- b)^2 = a^2 +/- 2ab + b^2", note: "Speeds up mental squares like 98^2 = (100 - 2)^2." },
    ],
    solvedExamples: [
      {
        problem: "Simplify: 48 / 4 x 3 + 12 - 2 of 5.",
        steps: [
          "Evaluate 'of' first: 2 of 5 = 10.",
          "Evaluate division and multiplication left to right: 48 / 4 = 12, then 12 x 3 = 36.",
          "Now perform addition and subtraction: 36 + 12 - 10 = 38.",
        ],
        answer: "38",
      },
      {
        problem: "Find the value of sqrt(1849) + sqrt(0.0625).",
        steps: [
          "40^2 = 1600 and 50^2 = 2500; 1849 ends in 9, so root ends in 3 or 7. Check 43^2 = 1849.",
          "0.0625 = 625 / 10000, so sqrt(0.0625) = 25 / 100 = 0.25.",
          "Sum = 43 + 0.25 = 43.25.",
        ],
        answer: "43.25",
      },
    ],
    beginnerConcepts: [
      "Apply BODMAS consistently without skipping brackets.",
      "Convert mixed fractions like 3 1/4 to improper fractions (13/4) before multiplying.",
      "Memorize squares up to 30 and cubes up to 15.",
    ],
    intermediateConcepts: [
      "Convert percentages into benchmark fractions (e.g., 12.5% = 1/8, 16.67% = 1/6).",
      "Rationalize denominators like 1 / (sqrt(5) - 2) using conjugates.",
      "Solve continued (ladder) fractions from bottom to top.",
    ],
    advancedConcepts: [
      "Convert mixed recurring decimals like 0.2333... = (23 - 2) / 90 = 21/90.",
      "Use algebraic identities like a^2 - b^2 or (a + b)^2 to simplify huge products mentally.",
    ],
    commonMistakes: [
      "Doing multiplication before division when division appears to the left (e.g., 12 / 3 x 2 is 8, not 2).",
      "Misplacing decimal points when taking square roots (even number of decimal places halves).",
      "Ignoring 'of' priority over division.",
    ],
    examTips: [
      "Check the unit digit or approximate magnitude when options are well separated.",
      "Replace common percentages like 37.5% with 3/8 immediately to avoid decimal multiplication.",
    ],
  },
  {
    slug: "quant-percentage",
    title: "Percentage",
    shortSummary: "Convert between fractions and percentages, compute changes, and solve successive change problems effortlessly.",
    subtopics: [
      { name: "Percentage basics", explanation: "Expressing any part or ratio out of 100 (x% = x / 100)." },
      { name: "Percentage increase", explanation: "Computing new value after adding x% of the base value: Base x (1 + x/100)." },
      { name: "Percentage decrease", explanation: "Computing new value after subtracting x% of the base value: Base x (1 - x/100)." },
      { name: "Successive percentage changes", explanation: "Applying two or more percentage changes sequentially on the updated value." },
    ],
    introduction: "Percentage is the backbone of Profit & Loss, Simple/Compound Interest, and Data Interpretation. Mastering fraction equivalents cuts calculation time in half.",
    definition: "A percentage is a dimensionless ratio scaled to a denominator of 100, representing parts per hundred.",
    importantConcepts: [
      "x% of y is always equal to y% of x (useful when one side is easier, like 48% of 50 = 50% of 48 = 24).",
      "The base (denominator) in 'A is what % more than B' is ALWAYS B (the value after 'than').",
      "Successive +x% and -x% NEVER cancel out; they always produce a net decrease of (x^2 / 100)%.",
    ],
    formulas: [
      { name: "Percentage Change", formula: "% Change = ((New - Old) / Old) x 100", note: "Divide by the original value, not the new value." },
      { name: "Successive Two-Step Change", formula: "Net % = a + b + (ab / 100)", note: "Use negative sign for decrease." },
      { name: "Consumption Compensation", formula: "If price rises by R%, reduce usage by (R / (100 + R)) x 100%", note: "Keeps total expenditure constant." },
    ],
    solvedExamples: [
      {
        problem: "A salary is first increased by 20% and then decreased by 10%. Find the net percentage change.",
        steps: [
          "Apply net change formula: a = +20, b = -10.",
          "Net % = 20 + (-10) + (20 x -10) / 100 = 10 - 2 = +8%.",
          "The positive sign indicates an 8% net increase.",
        ],
        answer: "8% increase",
      },
      {
        problem: "After a 25% discount, a jacket sells for Rs. 1,500. What was its original price?",
        steps: [
          "A 25% decrease means Rs. 1,500 equals 75% (or 3/4) of the original price.",
          "Original Price = 1500 / 0.75 = 1500 x (4 / 3) = Rs. 2,000.",
        ],
        answer: "Rs. 2,000",
      },
    ],
    beginnerConcepts: [
      "Convert standard fractions (1/2 to 1/12) into percentages and back.",
      "Calculate simple percentage of a quantity and percentage comparison.",
      "Find original value given percentage increase or decrease.",
    ],
    intermediateConcepts: [
      "Solve population growth/depreciation problems using multiplying factors.",
      "Solve price-consumption problems keeping expenditure constant.",
      "Handle election vote-share and valid-vote problems.",
    ],
    advancedConcepts: [
      "Three-step successive changes using fraction multipliers (e.g., 5/4 x 4/5 x 11/10).",
      "Venn-diagram percentage overlap questions (pass/fail in two subjects).",
    ],
    commonMistakes: [
      "Adding +20% and -20% to get 0% instead of -4%.",
      "Dividing by the new value when recovering the original base.",
      "Confusing 'A is 25% more than B' with 'B is 25% less than A' (it is 20% less).",
    ],
    examTips: [
      "Use multiplier fractions (e.g., +16.67% -> x 7/6, -12.5% -> x 7/8) for fast exact arithmetic.",
      "Assume base = 100 whenever no absolute rupee/unit value is given.",
    ],
  },
  {
    slug: "quant-profit-loss",
    title: "Profit and Loss",
    shortSummary: "Calculate cost price, selling price, profit/loss margins, marked price discounts, and false-weight traps.",
    subtopics: [
      { name: "Cost price", explanation: "CP: Total cost incurred to buy or manufacture an article (including overhead repairs/transport)." },
      { name: "Selling price", explanation: "SP: The final price at which the article is sold to the customer." },
      { name: "Profit and loss percentage", explanation: "Gain or loss expressed strictly as a percentage of Cost Price unless specified otherwise." },
      { name: "Discount", explanation: "Reduction offered on the Marked Price (MP) to arrive at the Selling Price." },
    ],
    introduction: "Profit and Loss is one of the highest-frequency aptitude topics in campus placements. Every problem revolves around three prices: Cost Price (CP), Marked Price (MP), and Selling Price (SP).",
    definition: "Profit occurs when SP > CP, and Loss occurs when CP > SP; both profit% and loss% are benchmarked against Cost Price, while discount% is benchmarked against Marked Price.",
    importantConcepts: [
      "Profit% and Loss% are ALWAYS calculated on CP; Discount% is ALWAYS calculated on MP.",
      "Markup% takes CP to MP; Discount% takes MP to SP.",
      "If two items are sold at the same SP, one at x% profit and one at x% loss, there is ALWAYS an overall loss of (x^2 / 100)%.",
    ],
    formulas: [
      { name: "Profit & Loss %", formula: "Profit% = ((SP - CP) / CP) x 100 ;  Loss% = ((CP - SP) / CP) x 100", note: "CP is always the denominator." },
      { name: "Selling Price from MP", formula: "SP = MP x (1 - Discount% / 100)", note: "Discount connects MP to SP." },
      { name: "CP-MP Ratio Shortcut", formula: "CP / MP = (100 - Discount%) / (100 + Profit%)", note: "Instant shortcut linking discount and profit directly." },
    ],
    solvedExamples: [
      {
        problem: "A shopkeeper marks goods 40% above CP and gives a 20% discount. Find his profit percentage.",
        steps: [
          "Assume CP = 100.",
          "Marked Price (MP) = 100 + 40% = 140.",
          "Selling Price (SP) = 140 x (1 - 0.20) = 140 x 0.8 = 112.",
          "Profit% = ((112 - 100) / 100) x 100 = 12%.",
        ],
        answer: "12% profit",
      },
      {
        problem: "By selling an item for Rs. 720, a trader loses 10%. At what price should he sell it to gain 20%?",
        steps: [
          "10% loss means SP = 90% of CP, so CP = 720 / 0.9 = Rs. 800.",
          "To gain 20%, new SP = 800 x 1.2 = Rs. 960.",
        ],
        answer: "Rs. 960",
      },
    ],
    beginnerConcepts: [
      "Distinguish clearly between CP, SP, and MP.",
      "Compute CP from SP given profit% or loss%.",
      "Include transport/repair expenses inside CP before computing profit.",
    ],
    intermediateConcepts: [
      "Find equivalent single discount for two successive discounts: d1 + d2 - (d1 x d2 / 100).",
      "Solve 'CP of m articles = SP of n articles' using SP/CP = m/n.",
      "Apply CP/MP = (100 - d) / (100 + p) shortcut.",
    ],
    advancedConcepts: [
      "Dishonest dealer problems: Profit% = ((True weight - False weight) / False weight) x 100.",
      "Combined markup + false weight + discount multi-step problems.",
    ],
    commonMistakes: [
      "Computing discount% on CP instead of MP.",
      "Computing profit% on SP instead of CP.",
      "Using true weight as the denominator in false-weight questions (the trader only pays for the false weight given).",
    ],
    examTips: [
      "Always set CP = 100 when only percentages are given.",
      "For 'CP of 12 pens = SP of 10 pens', immediately write CP = 10, SP = 12 -> 20% profit.",
    ],
  },
  {
    slug: "quant-ratio-proportion",
    title: "Ratio and Proportion",
    shortSummary: "Compare quantities, merge ratios across shared variables, and solve direct and inverse variation problems.",
    subtopics: [
      { name: "Basic ratios", explanation: "Comparison of two quantities of the same unit expressed in simplest form a : b." },
      { name: "Equivalent ratios", explanation: "Ratios obtained by multiplying or dividing both terms by the same non-zero constant." },
      { name: "Direct proportion", explanation: "Two quantities increase or decrease together at a constant ratio (y / x = k)." },
      { name: "Inverse proportion", explanation: "One quantity increases as the other decreases while keeping their product constant (x x y = k)." },
    ],
    introduction: "Ratio thinking simplifies almost every word problem—from ages and mixtures to speed and work—by turning algebraic equations into clean proportional parts.",
    definition: "A ratio compares two quantities by division (a/b), while a proportion states that two ratios are equal (a : b :: c : d).",
    importantConcepts: [
      "Quantities in a ratio must share the same units before comparison.",
      "In a : b :: c : d, product of extremes equals product of means: a x d = b x c.",
      "Always introduce a multiplier k (or parts) when converting ratios into actual values.",
    ],
    formulas: [
      { name: "Proportion Rule", formula: "a / b = c / d  =>  ad = bc", note: "Cross-multiplication identity." },
      { name: "Mean Proportional", formula: "Mean proportional between a and b = sqrt(a x b)", note: "From a : x :: x : b." },
      { name: "Third & Fourth Proportional", formula: "Third: c = b^2 / a ;  Fourth: d = (b x c) / a", note: "Keep term order strictly." },
    ],
    solvedExamples: [
      {
        problem: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
        steps: [
          "Make the common term B equal in both ratios. LCM of 3 and 4 is 12.",
          "Multiply A : B by 4 -> 8 : 12. Multiply B : C by 3 -> 12 : 15.",
          "Combine them: A : B : C = 8 : 12 : 15.",
        ],
        answer: "8 : 12 : 15",
      },
      {
        problem: "Divide Rs. 1,400 among A, B, and C in the ratio 2 : 3 : 5.",
        steps: [
          "Total ratio parts = 2 + 3 + 5 = 10 parts.",
          "Value of 1 part = 1400 / 10 = Rs. 140.",
          "Shares: A = 280, B = 420, C = 700.",
        ],
        answer: "Rs. 280, Rs. 420, Rs. 700",
      },
    ],
    beginnerConcepts: [
      "Simplify ratios to lowest coprime terms.",
      "Divide a total amount into given ratio parts.",
      "Identify direct vs inverse variation in everyday scenarios.",
    ],
    intermediateConcepts: [
      "Merge multi-step ratios (A:B, B:C, C:D) by equalizing bridge terms.",
      "Solve coin-bag denomination problems (value vs count ratios).",
      "Compute mean, third, and fourth proportionals.",
    ],
    advancedConcepts: [
      "Income - Expenditure = Savings problems using cross-product method.",
      "Componendo and Dividendo for algebraic ratio simplification.",
    ],
    commonMistakes: [
      "Adding raw ratio values directly without aligning the common bridge variable.",
      "Confusing ratio of coin counts with ratio of total rupee values.",
      "Assuming ratio difference remains constant after multiplying by different factors.",
    ],
    examTips: [
      "Check divisibility of the required share from the ratio parts—often only one option is divisible by the required numerator!",
      "In constant-difference problems (like ages), equalize the ratio gap between pairs.",
    ],
  },
  {
    slug: "quant-average",
    title: "Average",
    shortSummary: "Compute arithmetic means, weighted group averages, and deviation-based replacement adjustments.",
    subtopics: [
      { name: "Basic average", explanation: "Sum of all observations divided by the total number of observations." },
      { name: "Weighted average", explanation: "Combined mean where each group or item contributes proportional to its count or weight." },
      { name: "Average of groups", explanation: "Combining two or more sub-groups with distinct sizes and means." },
    ],
    introduction: "Average problems test how quickly you can track totals and deviations rather than summing long lists manually.",
    definition: "The arithmetic average (mean) is the single central value representing an equal distribution of the total sum across all items.",
    importantConcepts: [
      "Total Sum = Average x Count is the master bridge between mean and word problems.",
      "When every item increases/decreases by k, the average shifts by exactly k.",
      "For equally spaced numbers (AP), Average = (First + Last) / 2 = Middle term.",
    ],
    formulas: [
      { name: "Arithmetic Mean", formula: "Average = Sum of observations / Number of observations", note: "Rearrange to Sum = Average x n." },
      { name: "Weighted Average", formula: "Avg = (n1 x A1 + n2 x A2) / (n1 + n2)", note: "Extends to any number of groups." },
      { name: "Replacement Formula", formula: "New Value = Old Value + (n x Change in Average)", note: "Positive if average increases, negative if it drops." },
    ],
    solvedExamples: [
      {
        problem: "The average weight of 15 students is 50 kg. When a teacher joins, the average rises by 2 kg. Find the teacher's weight.",
        steps: [
          "Initial total weight of 15 students = 15 x 50 = 750 kg.",
          "New count = 16 people, new average = 52 kg.",
          "New total = 16 x 52 = 832 kg.",
          "Teacher's weight = 832 - 750 = 82 kg (Shortcut: 50 + 16 x 2 = 82).",
        ],
        answer: "82 kg",
      },
      {
        problem: "Find the average of all odd numbers between 10 and 30.",
        steps: [
          "Numbers form an AP: 11, 13, ..., 29.",
          "Average of an AP = (First + Last) / 2 = (11 + 29) / 2 = 20.",
        ],
        answer: "20",
      },
    ],
    beginnerConcepts: [
      "Calculate missing values using Total = Average x Count.",
      "Use (First + Last) / 2 for consecutive integers, even, or odd sequences.",
      "Apply scaling rules when all values are shifted or multiplied.",
    ],
    intermediateConcepts: [
      "Compute combined averages of multiple classes or batches.",
      "Solve replacement problems using deviation without full multiplication.",
      "Handle cricket batting/bowling average update questions.",
    ],
    advancedConcepts: [
      "Correct misread-entry averages using net error / n.",
      "Solve overlapping subset average problems (e.g., first 6 + last 6 of 11 numbers).",
    ],
    commonMistakes: [
      "Taking simple arithmetic mean of two group averages without weighting by group sizes.",
      "Computing average speed as (v1 + v2) / 2 instead of harmonic mean 2v1v2 / (v1 + v2) for equal distances.",
      "Using old count n instead of n + 1 when a new member joins.",
    ],
    examTips: [
      "Use the deviation method ('assumed mean'): pick a round number, sum signed differences from it, and divide by n.",
      "For overlapping sequences of 11 items where first 6 and last 6 are given, the 6th item = Sum(first 6) + Sum(last 6) - Sum(all 11).",
    ],
  },
  {
    slug: "quant-simple-interest",
    title: "Simple Interest",
    shortSummary: "Compute interest, principal, rate, and doubling-time questions with linear interest growth.",
    subtopics: [
      { name: "Principal", explanation: "P: The initial sum of money borrowed or invested." },
      { name: "Rate", explanation: "R: The annual percentage charged or earned on the principal." },
      { name: "Time", explanation: "T: Duration of investment or loan, converted into years." },
      { name: "Interest calculation", explanation: "Computing SI and final Amount (A = P + SI) linearly over time." },
    ],
    introduction: "Simple Interest is straightforward linear growth where interest is earned strictly on the original principal every year, never on previously accrued interest.",
    definition: "Simple Interest is fixed percentage interest computed uniformly on the original Principal over the entire time duration.",
    importantConcepts: [
      "Simple interest earned every year is identical.",
      "Total Amount A = P + SI = P(1 + RT/100).",
      "If T is given in months, divide by 12; if in days, divide by 365.",
    ],
    formulas: [
      { name: "Simple Interest", formula: "SI = (P x R x T) / 100", note: "Core formula for finding any of SI, P, R, or T." },
      { name: "Final Amount", formula: "A = P + SI = P x (1 + (R x T) / 100)", note: "Represents principal plus accumulated interest." },
      { name: "N-Times Rule", formula: "If money becomes n times in T years: R = (100 x (n - 1)) / T", note: "Instant shortcut for doubling/tripling questions." },
    ],
    solvedExamples: [
      {
        problem: "Find the simple interest and total amount on Rs. 6,000 at 8% per annum for 2.5 years.",
        steps: [
          "SI = (P x R x T) / 100 = (6000 x 8 x 2.5) / 100.",
          "SI = 60 x 20 = Rs. 1,200.",
          "Amount = P + SI = 6000 + 1200 = Rs. 7,200.",
        ],
        answer: "SI = Rs. 1,200, Amount = Rs. 7,200",
      },
      {
        problem: "A sum of money doubles itself in 8 years at simple interest. In how many years will it triple?",
        steps: [
          "Doubling means SI = P in 8 years (100% gain in 8 years).",
          "Tripling means SI = 2P (200% gain).",
          "Since SI grows linearly, 200% gain takes 2 x 8 = 16 years.",
        ],
        answer: "16 years",
      },
    ],
    beginnerConcepts: [
      "Compute SI, P, R, or T when the other three values are given.",
      "Convert months and days properly into years.",
      "Distinguish clearly between Interest (SI) and Amount (P + SI).",
    ],
    intermediateConcepts: [
      "Find Principal and Rate when two different Amounts at two times (say 3 yrs and 5 yrs) are given.",
      "Solve money-splitting problems across two interest rates.",
    ],
    advancedConcepts: [
      "Solve installment problems at simple interest.",
      "Combine percentage/alligation with split-rate SI investments.",
    ],
    commonMistakes: [
      "Assuming tripling takes 1.5x the doubling time instead of 2x (only the interest part doubles from P to 2P!).",
      "Forgetting to subtract Principal from Amount to extract SI.",
      "Using months directly in T without dividing by 12.",
    ],
    examTips: [
      "Think in total effective % = R x T%. At 8% for 2.5 years, SI is simply 20% of P.",
      "Given Amounts A1 at T1 and A2 at T2, (A2 - A1) / (T2 - T1) immediately gives 1 year's SI.",
    ],
  },
  {
    slug: "quant-compound-interest",
    title: "Compound Interest",
    shortSummary: "Understand exponential interest growth, annual vs half-yearly compounding, and CI-SI difference shortcuts.",
    subtopics: [
      { name: "Compound interest formula", explanation: "Exponential growth formula calculating total amount A = P(1 + R/100)^n." },
      { name: "Annual compounding", explanation: "Interest added to principal once per year so subsequent years earn interest on interest." },
      { name: "Half-yearly compounding", explanation: "Rate is halved (R/2) and number of periods doubled (2t) for six-month compounding." },
    ],
    introduction: "Compound Interest models real-world banking and growth where each period's earned interest gets added to the principal for the next cycle.",
    definition: "Compound Interest is interest calculated on the initial principal as well as on all accumulated interest from previous periods.",
    importantConcepts: [
      "For the 1st compounding period, CI equals SI.",
      "Half-yearly compounding: use rate = R/2 and periods n = 2T; Quarterly: use rate = R/4 and n = 4T.",
      "Money grows in equal multiplicative ratios over equal time intervals (e.g., doubles in T -> quadruples in 2T).",
    ],
    formulas: [
      { name: "Amount under CI", formula: "A = P x (1 + R / 100)^n ,  CI = A - P", note: "n is the number of compounding intervals." },
      { name: "CI - SI Difference (2 Years)", formula: "CI - SI = P x (R / 100)^2", note: "Very frequently tested 2-year shortcut." },
      { name: "CI - SI Difference (3 Years)", formula: "CI - SI = P x (R / 100)^2 x (3 + R / 100)", note: "Saves expanding full cubic brackets." },
    ],
    solvedExamples: [
      {
        problem: "Find the compound interest on Rs. 10,000 at 10% per annum for 2 years compounded annually.",
        steps: [
          "A = 10000 x (1 + 10/100)^2 = 10000 x (1.1)^2 = 10000 x 1.21 = Rs. 12,100.",
          "CI = A - P = 12100 - 10000 = Rs. 2,100.",
        ],
        answer: "Rs. 2,100",
      },
      {
        problem: "The difference between CI and SI on a sum at 10% p.a. for 2 years is Rs. 45. Find the principal.",
        steps: [
          "Use the 2-year difference formula: Diff = P x (R / 100)^2.",
          "45 = P x (10 / 100)^2 = P x (1 / 100).",
          "P = 45 x 100 = Rs. 4,500.",
        ],
        answer: "Rs. 4,500",
      },
    ],
    beginnerConcepts: [
      "Apply A = P(1 + R/100)^n for 1, 2, and 3 years.",
      "Adjust R and n properly for half-yearly and quarterly compounding.",
      "Compute CI as effective successive percentage (e.g., 10% for 2 yrs = 21%).",
    ],
    intermediateConcepts: [
      "Solve 2-year and 3-year CI-SI difference problems directly.",
      "Use tree-method percentages to visualize 1st, 2nd, and 3rd year CI without formulas.",
      "Solve fractional time like 2.5 years: P(1 + R/100)^2 x (1 + 0.5R/100).",
    ],
    advancedConcepts: [
      "Doubling/tripling under CI using exponential ratio steps (e.g., 2x in 5 yrs -> 8x = 2^3 in 15 yrs).",
      "Equal annual loan installments under compound interest.",
    ],
    commonMistakes: [
      "Forgetting to halve the rate when doubling the time periods for half-yearly compounding.",
      "Reporting Amount A instead of Compound Interest (A - P).",
      "Using linear SI doubling rules for CI doubling problems.",
    ],
    examTips: [
      "Memorize effective 2-year CI rates: 5% -> 10.25%, 10% -> 21%, 12% -> 25.44%, 20% -> 44%.",
      "Use the ratio method (e.g., 10% -> 10:11 squared -> 100:121) for clean integer calculations.",
    ],
  },
  {
    slug: "quant-time-work",
    title: "Time and Work",
    shortSummary: "Solve worker efficiency, combined work, leaving mid-way, and proportional wage problems via the LCM method.",
    subtopics: [
      { name: "Work efficiency", explanation: "Amount of work completed per unit time (inversely proportional to days required)." },
      { name: "Combined work", explanation: "Adding individual work rates when multiple people work together on the same task." },
      { name: "Work and wages", explanation: "Distributing payment strictly in proportion to the share of work each worker actually completes." },
    ],
    introduction: "Time and Work becomes effortless when you stop using messy fractions (1/A + 1/B) and instead assume Total Work = LCM of the given days.",
    definition: "Time and Work models task completion using rate of work (efficiency) multiplied by time spent, where Total Work = Efficiency x Time.",
    importantConcepts: [
      "Efficiency and Time are inversely proportional for a fixed job.",
      "Work rates add directly when individuals work simultaneously.",
      "Wages are always divided in the ratio of total work completed by each person (or efficiency ratio if everyone works the same days).",
    ],
    formulas: [
      { name: "Fundamental Work Equation", formula: "Work = Efficiency x Time", note: "Choose Total Work = LCM(individual days)." },
      { name: "Combined Two-Worker Time", formula: "T = (A x B) / (A + B)", note: "Shortcut when A and B take A and B days alone." },
      { name: "Man-Days Variation", formula: "(M1 x D1 x H1) / W1 = (M2 x D2 x H2) / W2", note: "Handles varying workers, days, hours, and output." },
    ],
    solvedExamples: [
      {
        problem: "A can complete a job in 12 days and B in 18 days. Working together, how many days will they take?",
        steps: [
          "Assume Total Work = LCM(12, 18) = 36 units.",
          "A's daily rate = 36 / 12 = 3 units/day; B's daily rate = 36 / 18 = 2 units/day.",
          "Combined rate = 3 + 2 = 5 units/day.",
          "Time together = 36 / 5 = 7.2 days (7 1/5 days).",
        ],
        answer: "7.2 days",
      },
      {
        problem: "A does a job in 10 days and B in 15 days. Together they earn Rs. 1,500. Find A's share.",
        steps: [
          "Since they work together for the entire job, wages split in efficiency ratio.",
          "Ratio of days = 10 : 15 = 2 : 3, so efficiency ratio = 3 : 2.",
          "A's share = (3 / 5) x 1500 = Rs. 900.",
        ],
        answer: "Rs. 900",
      },
    ],
    beginnerConcepts: [
      "Use Total Work = LCM(days) to keep all efficiencies as integers.",
      "Compute combined time for 2 or 3 workers.",
      "Split wages according to work done.",
    ],
    intermediateConcepts: [
      "Solve 'A leaves after k days' or 'A leaves k days before completion' problems.",
      "Handle alternating-day work cycles (e.g., A on Day 1, B on Day 2 -> compute 2-day block).",
      "Apply efficiency percentage comparisons (A is 25% more efficient than B).",
    ],
    advancedConcepts: [
      "Men-women-children equivalence equations (e.g., 2M + 3W take 10 days).",
      "Solve MDH chain-rule variations with changing efficiency.",
    ],
    commonMistakes: [
      "Dividing wages in the ratio of days taken instead of efficiency (faster worker deserves MORE, not less!).",
      "Forgetting to check partial remainder work at the end of alternating-day cycles.",
      "Adding days instead of rates.",
    ],
    examTips: [
      "Never add fractions like 1/12 + 1/18 + 1/24; assume Work = 72 and add 6 + 4 + 3 = 13!",
      "If someone leaves '3 days before completion', add 3 days of their work to Total Work and divide by combined efficiency.",
    ],
  },
  {
    slug: "quant-pipes-cisterns",
    title: "Pipes and Cisterns",
    shortSummary: "Handle inlet filling rates, negative outlet leaks, and alternating valve schedules using signed efficiencies.",
    subtopics: [
      { name: "Filling pipes", explanation: "Inlet pipes assigned positive rates as they add water to the tank." },
      { name: "Emptying pipes", explanation: "Outlet pipes or leaks assigned negative rates as they drain water from the tank." },
      { name: "Combined pipes", explanation: "Net tank rate obtained by summing positive inlet rates and negative outlet rates." },
    ],
    introduction: "Pipes and Cisterns is a direct extension of Time and Work, except outlet pipes and leaks do negative work (emptying the tank).",
    definition: "A pipe problem measures the net rate at which a cistern fills or empties when multiple inlet and outlet pipes operate simultaneously or sequentially.",
    importantConcepts: [
      "Treat tank capacity as Total Work = LCM of all pipe times.",
      "Inlet rates are positive (+); outlet/leak rates are negative (-).",
      "If net rate is negative when tank starts full, the tank will empty rather than fill.",
    ],
    formulas: [
      { name: "Net Rate (1 Inlet, 1 Outlet)", formula: "Net Time = (A x B) / (B - A)", note: "Valid when inlet A < outlet B." },
      { name: "Signed Efficiency Sum", formula: "Net Rate = Sum(Inlet rates) - Sum(Outlet rates)", note: "Always compute using LCM capacity." },
    ],
    solvedExamples: [
      {
        problem: "Pipe A fills a tank in 10 hours, Pipe B fills it in 15 hours, and Pipe C empties it in 30 hours. If all three open together, how long to fill the tank?",
        steps: [
          "Assume Tank Capacity = LCM(10, 15, 30) = 30 units.",
          "Rates: A = +3, B = +2, C = -1 unit/hour.",
          "Net rate = 3 + 2 - 1 = +4 units/hour.",
          "Time = 30 / 4 = 7.5 hours.",
        ],
        answer: "7.5 hours",
      },
      {
        problem: "A pipe fills a tank in 6 hours, but due to a leak it takes 8 hours. How long will the leak take to empty a full tank?",
        steps: [
          "Capacity = LCM(6, 8) = 24 units.",
          "Pipe rate = +4 units/hr; (Pipe + Leak) net rate = +3 units/hr.",
          "Leak rate = 3 - 4 = -1 unit/hr.",
          "Time to empty full tank = 24 / 1 = 24 hours.",
        ],
        answer: "24 hours",
      },
    ],
    beginnerConcepts: [
      "Assign + sign to filling pipes and - sign to draining pipes.",
      "Choose LCM of given hours as tank capacity.",
      "Find leak emptying time from fill time with and without leak.",
    ],
    intermediateConcepts: [
      "Solve sequential valve openings (e.g., A opens at 8 AM, B at 9 AM, C at 10 AM).",
      "Calculate tank capacity when leak rate is also given in litres per minute.",
    ],
    advancedConcepts: [
      "Handle alternating inlet/outlet pipes where a full fill occurs on an inlet's turn before the outlet drains.",
    ],
    commonMistakes: [
      "Adding outlet rate instead of subtracting it.",
      "In alternating inlet+outlet cycles, forgetting that once the tank hits 100% on an inlet turn, it stops—the outlet doesn't drain it back down.",
    ],
    examTips: [
      "For alternating fill/drain problems, reserve the last fill step (e.g., Capacity - InletRate) before counting full cycles.",
    ],
  },
  {
    slug: "quant-time-speed-distance",
    title: "Time, Speed and Distance",
    shortSummary: "Master unit conversions, average speed, relative motion, trains crossing platforms, and boats & streams.",
    subtopics: [
      { name: "Speed formula", explanation: "Distance = Speed x Time, along with km/h <-> m/s conversions." },
      { name: "Relative speed", explanation: "Net approach or separation speed: v1 + v2 (opposite) and |v1 - v2| (same direction)." },
      { name: "Trains", explanation: "Total distance equals sum of lengths of moving train and platform/bridge/second train." },
      { name: "Boats and streams", explanation: "Downstream speed = b + s; Upstream speed = b - s." },
    ],
    introduction: "Time, Speed, and Distance is one of the richest quantitative topics, covering everyday travel, overtaking trains, and river navigation.",
    definition: "Speed measures distance covered per unit time; when multiple bodies or mediums move, effective speed is computed via relative or stream velocity.",
    importantConcepts: [
      "When distance is constant, Speed is inversely proportional to Time.",
      "Convert km/h to m/s by multiplying by 5/18; convert m/s to km/h by multiplying by 18/5.",
      "Crossing a pole/person covers only the train's length; crossing a bridge/platform covers (train length + object length).",
    ],
    formulas: [
      { name: "Average Speed (Equal Distances)", formula: "Avg Speed = (2 x v1 x v2) / (v1 + v2)", note: "Never use (v1 + v2) / 2 unless times are equal." },
      { name: "Relative Speed", formula: "Opposite: v1 + v2  |  Same direction: |v1 - v2|", note: "Used for meeting points and train crossings." },
      { name: "Boats & Streams", formula: "Downstream D = b + s ;  Upstream U = b - s ;  b = (D + U)/2, s = (D - U)/2", note: "b = still-water boat speed, s = stream speed." },
    ],
    solvedExamples: [
      {
        problem: "A 180 m long train running at 72 km/h crosses a 220 m platform. How many seconds does it take?",
        steps: [
          "Convert speed: 72 x (5 / 18) = 20 m/s.",
          "Total distance = Train length + Platform length = 180 + 220 = 400 m.",
          "Time = Distance / Speed = 400 / 20 = 20 seconds.",
        ],
        answer: "20 seconds",
      },
      {
        problem: "A boat goes 24 km downstream in 2 hours and returns upstream in 3 hours. Find the speed of the boat in still water.",
        steps: [
          "Downstream speed D = 24 / 2 = 12 km/h.",
          "Upstream speed U = 24 / 3 = 8 km/h.",
          "Boat speed b = (D + U) / 2 = (12 + 8) / 2 = 10 km/h.",
        ],
        answer: "10 km/h",
      },
    ],
    beginnerConcepts: [
      "Convert fluently between km/h and m/s using 5/18 and 18/5.",
      "Use Distance = Speed x Time without unit mismatch.",
      "Compute downstream and upstream speeds.",
    ],
    intermediateConcepts: [
      "Apply inverse proportionality: if speed becomes 3/4, time becomes 4/3 (extra 1/3 time).",
      "Compute relative crossing time for trains moving in same or opposite directions.",
      "Calculate average speed across multi-leg trips.",
    ],
    advancedConcepts: [
      "Early/late arrival problems: Distance = ((v1 x v2) / |v1 - v2|) x TimeDifference.",
      "Circular track meeting times (first meeting vs meeting at start).",
    ],
    commonMistakes: [
      "Using (v1 + v2)/2 for average speed over equal distances.",
      "Forgetting to add the platform/bridge length or convert km/h to m/s.",
      "Mixing up minutes and hours in early/late problems.",
    ],
    examTips: [
      "Remember 18 km/h = 5 m/s, 36 = 10, 54 = 15, 72 = 20, 90 = 25 m/s.",
      "If speed changes in ratio a:b over the same distance, time changes in ratio b:a—this solves early/late questions in 10 seconds.",
    ],
  },
  {
    slug: "quant-problems-ages",
    title: "Problems on Ages",
    shortSummary: "Solve present, past, and future age word problems instantly using linear equations or constant ratio differences.",
    subtopics: [
      { name: "Present age", explanation: "Setting today's unknown age variables (or current ratio terms) as the anchor." },
      { name: "Past age", explanation: "Subtracting N years uniformly from every person's present age." },
      { name: "Future age", explanation: "Adding N years uniformly to every person's present age." },
    ],
    introduction: "Problems on Ages appear frequently in entry-level aptitude tests. They are straightforward linear equations disguised as family relationships across time.",
    definition: "Age problems determine current, past, or future ages using the principle that the age difference between any two people never changes over time.",
    importantConcepts: [
      "The difference between two people's ages stays constant across past, present, and future.",
      "Always move everyone forward or backward by the exact same number of years.",
      "Check which year (present, N years ago, or N years hence) the question actually asks for!",
    ],
    formulas: [
      { name: "Time-Shift Equation", formula: "If ratio now is a:b, and N years later is c:d -> (ax + N)/(bx + N) = c/d", note: "Cross-multiply to solve x." },
      { name: "Constant Difference Alignment", formula: "Equalize |a - b| and |c - d| across two time points", note: "Yields the value of 1 ratio unit without algebra." },
    ],
    solvedExamples: [
      {
        problem: "The ratio of present ages of A and B is 3 : 5. After 6 years, the ratio becomes 2 : 3. Find A's present age.",
        steps: [
          "Let present ages be 3x and 5x.",
          "After 6 years: (3x + 6) / (5x + 6) = 2 / 3.",
          "Cross-multiply: 9x + 18 = 10x + 12  =>  x = 6.",
          "A's present age = 3 x 6 = 18 years.",
        ],
        answer: "18 years",
      },
      {
        problem: "The sum of ages of a father and son is 50 years. Five years ago, the father was 7 times as old as his son. Find the son's present age.",
        steps: [
          "5 years ago, sum of their ages = 50 - 5 - 5 = 40 years.",
          "Ratio 5 years ago = 7 : 1 (8 parts total).",
          "Son's age 5 years ago = 40 / 8 = 5 years.",
          "Son's present age = 5 + 5 = 10 years.",
        ],
        answer: "10 years",
      },
    ],
    beginnerConcepts: [
      "Translate 'N years ago' (-N) and 'N years hence' (+N) into linear expressions.",
      "Adjust group age sums by n x years when shifting across time.",
    ],
    intermediateConcepts: [
      "Use constant-difference ratio alignment to solve two-time ratio problems mentally.",
      "Include newly born children or married members in family average age problems.",
    ],
    advancedConcepts: [
      "Solve age problems combined with fractional ratios and averages across generations.",
    ],
    commonMistakes: [
      "Forgetting to subtract N from BOTH people when shifting a sum N years back.",
      "Solving for x and picking x instead of multiplying by the person's ratio term (or picking past age instead of present).",
    ],
    examTips: [
      "Verify your final answer against both conditions in the problem—it takes 3 seconds and prevents reading-trap errors.",
    ],
  },
  {
    slug: "quant-mixture-alligation",
    title: "Mixture and Alligation",
    shortSummary: "Blend ingredients of different prices or concentrations and compute repeated replacements accurately.",
    subtopics: [
      { name: "Mixtures", explanation: "Combining two or more components and tracking either quantity or concentration%." },
      { name: "Replacement", explanation: "Withdrawing part of a mixture and replacing it with pure liquid or water repeatedly." },
      { name: "Alligation rule", explanation: "Cross-difference visual shortcut to find the mixing ratio for a desired mean." },
    ],
    introduction: "Alligation is not just for milk-and-water problems—it is a universal weighted-average shortcut that also solves profit, speed, and interest blending problems.",
    definition: "Mixture and Alligation determines the resulting concentration or price of a blend, or the exact proportion in which two ingredients must be combined to achieve a target mean.",
    importantConcepts: [
      "The mean value always lies strictly between the cheaper (lower) and dearer (higher) values.",
      "When removing a portion of a uniform mixture, the ratio of components inside the vessel does not change until new pure liquid is added.",
      "In alligation on prices, always compare CP with CP (never mix CP with SP before converting).",
    ],
    formulas: [
      { name: "Rule of Alligation", formula: "Qty(Cheaper) / Qty(Dearer) = (Dearer Price - Mean) / (Mean - Cheaper Price)", note: "All three values must share the same unit." },
      { name: "Repeated Replacement Formula", formula: "Final Pure Qty = Initial Qty x (1 - R / V)^n", note: "V = vessel volume, R = quantity replaced each step, n = repetitions." },
    ],
    solvedExamples: [
      {
        problem: "In what ratio must rice at Rs. 40/kg be mixed with rice at Rs. 60/kg to get a mixture worth Rs. 48/kg?",
        steps: [
          "Cheaper (C) = 40, Dearer (D) = 60, Mean (M) = 48.",
          "Ratio C : D = (60 - 48) : (48 - 40) = 12 : 8 = 3 : 2.",
        ],
        answer: "3 : 2",
      },
      {
        problem: "A 40-litre vessel contains pure milk. 4 litres are removed and replaced with water, repeated once more. How much milk remains?",
        steps: [
          "V = 40, R = 4, n = 2 operations.",
          "Milk left = 40 x (1 - 4/40)^2 = 40 x (9/10)^2 = 40 x 0.81 = 32.4 litres.",
        ],
        answer: "32.4 litres",
      },
    ],
    beginnerConcepts: [
      "Apply weighted concentration formula: Total Pure / Total Volume.",
      "Use the cross-alligation diagram cleanly.",
    ],
    intermediateConcepts: [
      "Convert Selling Price of a mixture to Cost Price before applying alligation.",
      "Add pure water (0% milk) or pure milk (100% milk) to adjust ratio.",
    ],
    advancedConcepts: [
      "Apply repeated replacement when different volumes R1, R2 are drawn in consecutive steps: V(1 - R1/V)(1 - R2/V).",
      "Use alligation across Profit%, Average marks, and Speed problems.",
    ],
    commonMistakes: [
      "Mixing up which side of the cross-difference belongs to Cheaper vs Dearer.",
      "Applying alligation directly on Selling Price alongside Cost Prices.",
    ],
    examTips: [
      "Always track the component that is NOT being added (if adding water, track pure milk quantity—it stays constant!).",
    ],
  },
  {
    slug: "quant-partnership",
    title: "Partnership",
    shortSummary: "Compute profit shares across equal and unequal investment durations when partners join or withdraw capital.",
    subtopics: [
      { name: "Investment", explanation: "Capital contributed by each partner into the business." },
      { name: "Time-based investment", explanation: "Compound partnership where profit depends on Capital x Duration." },
      { name: "Profit sharing", explanation: "Distributing net profit proportionally to each partner's effective capital-months." },
    ],
    introduction: "Partnership is a specialized application of Ratio & Proportion focused on business capital invested over months or years.",
    definition: "In a partnership, profits (or losses) are shared in the ratio of each partner's invested capital multiplied by the duration of investment.",
    importantConcepts: [
      "Simple partnership (equal time): Profit ratio equals Capital ratio.",
      "Compound partnership (unequal time): Profit ratio equals (C1 x T1) : (C2 x T2).",
      "Active/working partners may take a fixed salary or % bonus first; the remaining profit splits by capital-time.",
    ],
    formulas: [
      { name: "Profit Ratio", formula: "P1 : P2 = (C1 x T1) : (C2 x T2)", note: "Keep T1 and T2 in the same unit (months or years)." },
      { name: "Investment Change Split", formula: "Effective Capital = Sum of (Capital slice x Months held)", note: "Sum pieces when a partner adds or withdraws funds." },
    ],
    solvedExamples: [
      {
        problem: "A invests Rs. 20,000 for 12 months and B joins after 4 months with Rs. 30,000. Out of a Rs. 24,000 profit, find A's share.",
        steps: [
          "A's effective duration = 12 months; B's duration = 12 - 4 = 8 months.",
          "Profit ratio A : B = (20000 x 12) : (30000 x 8) = 240,000 : 240,000 = 1 : 1.",
          "A's share = 24,000 / 2 = Rs. 12,000.",
        ],
        answer: "Rs. 12,000",
      },
      {
        problem: "P invests Rs. 10,000 for the whole year. Q invests Rs. 12,000 initially and withdraws Rs. 4,000 after 6 months. Find their profit ratio.",
        steps: [
          "P's capital-months = 10 x 12 = 120 (in thousands).",
          "Q's capital-months = (12 x 6) + (8 x 6) = 72 + 48 = 120.",
          "Ratio P : Q = 120 : 120 = 1 : 1.",
        ],
        answer: "1 : 1",
      },
    ],
    beginnerConcepts: [
      "Cancel common zeroes from capitals before multiplying by months.",
      "Compute simple vs compound profit ratios.",
    ],
    intermediateConcepts: [
      "Handle piecewise investment changes (additions or withdrawals mid-year).",
      "Find unknown investment duration given profit ratio.",
    ],
    advancedConcepts: [
      "Deductions for active partner management fees or charity before ratio distribution.",
    ],
    commonMistakes: [
      "Using 'joined after 4 months' as T = 4 instead of 12 - 4 = 8 months remaining.",
      "Forgetting to split a partner's capital into before-change and after-change periods.",
    ],
    examTips: [
      "Divide all capital amounts by 1,000 (or HCF) immediately to keep multiplications tiny.",
    ],
  },
  {
    slug: "quant-permutation-combination",
    title: "Permutation and Combination",
    shortSummary: "Count ordered arrangements and unordered selections using factorials, nPr, nCr, and constraint tricks.",
    subtopics: [
      { name: "Arrangements", explanation: "Permutations where order matters (e.g., ABC != BAC)." },
      { name: "Selections", explanation: "Combinations where order does not matter (e.g., committee {A,B} = {B,A})." },
      { name: "Factorials", explanation: "Product n! = n x (n-1) x ... x 1, with 0! = 1 by definition." },
    ],
    introduction: "Permutation and Combination teaches systematic counting—a critical skill for both quantitative tests and probability.",
    definition: "Permutation counts ordered arrangements (nPr), while Combination counts unordered selections (nCr) from a set of distinct objects.",
    importantConcepts: [
      "AND means multiply (sequential independent choices); OR means add (mutually exclusive cases).",
      "Order matters -> Permutation (words, PINs, ranks); Order does NOT matter -> Combination (committees, handshakes, cards).",
      "Circular arrangements of n distinct objects = (n - 1)!.",
    ],
    formulas: [
      { name: "Permutation", formula: "nPr = n! / (n - r)!", note: "Arranging r items out of n." },
      { name: "Combination", formula: "nCr = n! / (r! x (n - r)!)", note: "Symmetry property: nCr = nC(n - r)." },
      { name: "Repeated Objects Permutation", formula: "n! / (p! x q! x ...)", note: "Divide by factorials of identical letters/items." },
    ],
    solvedExamples: [
      {
        problem: "In how many distinct ways can the letters of the word 'APPLE' be arranged?",
        steps: [
          "Total letters = 5; the letter 'P' repeats twice.",
          "Arrangements = 5! / 2! = 120 / 2 = 60.",
        ],
        answer: "60",
      },
      {
        problem: "From 5 men and 4 women, in how many ways can a committee of 3 be formed with at least 2 women?",
        steps: [
          "Case 1 (2 women, 1 man): 4C2 x 5C1 = 6 x 5 = 30.",
          "Case 2 (3 women, 0 men): 4C3 x 5C0 = 4 x 1 = 4.",
          "Total ways = 30 + 4 = 34.",
        ],
        answer: "34",
      },
    ],
    beginnerConcepts: [
      "Compute factorials and evaluate nPr / nCr quickly.",
      "Distinguish clearly between selection (nCr) and arrangement (nPr).",
    ],
    intermediateConcepts: [
      "Use the 'tie-together' (block) method when vowels or specific people must sit together.",
      "Use the gap method when certain items must NEVER sit adjacent.",
    ],
    advancedConcepts: [
      "Solve 'at least' problems by Total - Unwanted cases.",
      "Form numbers with digit restrictions (leading zero excluded, even/odd ending, divisibility).",
    ],
    commonMistakes: [
      "Forgetting to multiply internal arrangements inside a tied block (e.g., vowels can permute among themselves!).",
      "Allowing 0 in the first digit of a multi-digit number.",
      "Overcounting identical items without dividing by repeated factorials.",
    ],
    examTips: [
      "Memorize factorials up to 7! (1, 2, 6, 24, 120, 720, 5040) for instant mental evaluation.",
      "Whenever you see 'never together', count total - together (for 2 items) or use the gap method (for 3+ items).",
    ],
  },
  {
    slug: "quant-probability",
    title: "Probability",
    shortSummary: "Calculate single, independent, complementary, coin, dice, and playing-card probabilities.",
    subtopics: [
      { name: "Basic probability", explanation: "Ratio of favorable outcomes to total equally likely outcomes: P(E) = n(E) / n(S)." },
      { name: "Coins", explanation: "Sample space size 2^n for n coin tosses (heads/tails combinations)." },
      { name: "Dice", explanation: "Sample space size 6^n (6 for one die, 36 ordered pairs for two dice)." },
      { name: "Cards", explanation: "Standard 52-card deck: 4 suits of 13 cards (26 red, 26 black, 12 face cards)." },
    ],
    introduction: "Probability quantifies uncertainty on a 0-to-1 scale and pairs directly with Combination counting.",
    definition: "Probability is the measure of likelihood that an event occurs, defined as the count of favorable outcomes divided by total possible outcomes.",
    importantConcepts: [
      "0 <= P(E) <= 1, and P(E) + P(not E) = 1.",
      "Independent events (AND): P(A and B) = P(A) x P(B).",
      "Mutually exclusive events (OR): P(A or B) = P(A) + P(B); general OR: P(A) + P(B) - P(A and B).",
    ],
    formulas: [
      { name: "Basic Probability", formula: "P(E) = Favorable Outcomes / Total Outcomes", note: "All outcomes must be equally likely." },
      { name: "Complementary Event", formula: "P(at least one) = 1 - P(none)", note: "Fastest way to solve 'at least one' questions." },
      { name: "Conditional Probability", formula: "P(A | B) = P(A and B) / P(B)", note: "Restricts sample space to event B." },
    ],
    solvedExamples: [
      {
        problem: "Two fair dice are thrown simultaneously. What is the probability of getting a sum of 9?",
        steps: [
          "Total outcomes = 6 x 6 = 36.",
          "Pairs summing to 9: (3,6), (4,5), (5,4), (6,3) -> 4 favorable outcomes.",
          "P(sum = 9) = 4 / 36 = 1 / 9.",
        ],
        answer: "1/9",
      },
      {
        problem: "Two cards are drawn together from a 52-card deck. What is the probability that both are Kings?",
        steps: [
          "Total ways to draw 2 cards = 52C2 = (52 x 51) / 2 = 1326.",
          "Ways to draw 2 Kings from 4 Kings = 4C2 = 6.",
          "Probability = 6 / 1326 = 1 / 221.",
        ],
        answer: "1/221",
      },
    ],
    beginnerConcepts: [
      "Know the exact breakdown of a 52-card deck (4 Aces, 12 face cards: J, Q, K).",
      "Enumerate 2-dice sum frequencies (sum 7 appears 6 times, 6/8 appear 5 times, etc.).",
    ],
    intermediateConcepts: [
      "Solve 'at least one head' or 'at least one defective' using 1 - P(none).",
      "Distinguish drawing WITH replacement vs WITHOUT replacement.",
    ],
    advancedConcepts: [
      "Apply Bayes' Theorem and conditional probability across two bags/urns.",
    ],
    commonMistakes: [
      "Treating (3,6) and (6,3) on two dice as one outcome instead of two distinct ordered outcomes.",
      "Thinking a standard deck has 16 face cards (Ace is NOT a face card—only J, Q, K are!).",
    ],
    examTips: [
      "Memorize two-dice sum counts: Sum 2->1, 3->2, 4->3, 5->4, 6->5, 7->6, 8->5, 9->4, 10->3, 11->2, 12->1.",
      "Always check whether a card/ball draw says 'with replacement' or 'simultaneously / without replacement'.",
    ],
  },
  {
    slug: "quant-number-series",
    title: "Number Series",
    shortSummary: "Identify arithmetic, geometric, square/cube, alternating, and multi-difference sequences to find missing or wrong terms.",
    subtopics: [
      { name: "Arithmetic series", explanation: "Sequences with a constant additive difference d between consecutive terms." },
      { name: "Geometric series", explanation: "Sequences where each term is multiplied by a constant ratio r." },
      { name: "Missing numbers", explanation: "Inferring the underlying rule from adjacent differences or positions to predict an omitted term." },
    ],
    introduction: "Number Series tests pattern recognition across arithmetic progressions, geometric scaling, squares/cubes, and nested difference layers.",
    definition: "A number series is an ordered sequence of numbers governed by a deterministic mathematical progression rule.",
    importantConcepts: [
      "Slow, steady growth suggests addition/subtraction or second-order differences.",
      "Rapid explosive growth suggests multiplication, powers, or n^2 / n^3 adjustments.",
      "Oscillating up-and-down values suggest an alternating dual series or alternating +/- operations.",
    ],
    formulas: [
      { name: "Nth Term of AP", formula: "Tn = a + (n - 1)d", note: "d = common difference." },
      { name: "Nth Term of GP", formula: "Tn = a x r^(n - 1)", note: "r = common ratio." },
      { name: "Sum of n Terms (AP)", formula: "Sn = (n / 2) x (2a + (n - 1)d)", note: "Or n x (First + Last) / 2." },
    ],
    solvedExamples: [
      {
        problem: "Find the missing number: 3, 7, 15, 31, 63, ?",
        steps: [
          "Check differences: 4, 8, 16, 32 (doubles each time!).",
          "Or check direct rule: each term = (previous x 2) + 1.",
          "Next term = (63 x 2) + 1 = 127.",
        ],
        answer: "127",
      },
      {
        problem: "Find the next term in the series: 2, 6, 12, 20, 30, ?",
        steps: [
          "Differences: +4, +6, +8, +10.",
          "Next difference is +12.",
          "Next term = 30 + 12 = 42 (also matches n(n+1): 6 x 7 = 42).",
        ],
        answer: "42",
      },
    ],
    beginnerConcepts: [
      "Compute first-level differences between adjacent terms right away.",
      "Recognize n^2, n^2 +/- 1, n^3, and n^3 +/- 1 patterns.",
    ],
    intermediateConcepts: [
      "Take second-level differences (difference of differences) when first differences aren't constant.",
      "Spot x0.5, x1, x1.5, x2, x2.5 decimal-multiplier series (common when a term drops then climbs).",
    ],
    advancedConcepts: [
      "Detect wrong-number-out series where one corrupted term breaks two adjacent differences.",
      "Separate interleaved odd-position and even-position sub-series.",
    ],
    commonMistakes: [
      "Stopping after checking only the first two differences instead of verifying across the whole series.",
      "Missing decimal multipliers (like x0.5 + 0.5) when the second term is smaller than the first.",
    ],
    examTips: [
      "If the 2nd term is ~half the 1st and then terms grow steeply, test x0.5, x1, x1.5, x2 immediately.",
    ],
  },
  {
    slug: "quant-algebra",
    title: "Algebra",
    shortSummary: "Solve linear and quadratic equations, apply algebraic identities, and inspect roots using discriminants.",
    subtopics: [
      { name: "Linear equations", explanation: "First-degree equations in one or two variables solved via substitution or elimination." },
      { name: "Quadratic equations", explanation: "Degree-2 equations ax^2 + bx + c = 0 solved via factoring or the quadratic formula." },
      { name: "Algebraic identities", explanation: "Standard expansions such as (a+b)^2, a^2 - b^2, and (a+b)^3 for fast simplification." },
    ],
    introduction: "Algebra turns word relationships into equations and uses identities to solve values like x^2 + 1/x^2 without computing x explicitly.",
    definition: "Algebra uses symbols and equations to represent unknown quantities and generalize arithmetic rules via structural identities.",
    importantConcepts: [
      "Consistent unique solution for two linear lines requires a1/a2 != b1/b2.",
      "For ax^2 + bx + c = 0, sum of roots = -b/a and product of roots = c/a.",
      "Discriminant D = b^2 - 4ac determines whether roots are real & distinct (D > 0), equal (D = 0), or imaginary (D < 0).",
    ],
    formulas: [
      { name: "Quadratic Formula", formula: "x = (-b +/- sqrt(b^2 - 4ac)) / (2a)", note: "Works for any quadratic equation." },
      { name: "Difference of Squares", formula: "a^2 - b^2 = (a - b)(a + b)", note: "Speeds up mental multiplication and factoring." },
      { name: "Reciprocal Identity", formula: "If x + 1/x = k, then x^2 + 1/x^2 = k^2 - 2 and x^3 + 1/x^3 = k^3 - 3k", note: "Very popular placement identity." },
    ],
    solvedExamples: [
      {
        problem: "If x + 1/x = 5, find the value of x^2 + 1/x^2.",
        steps: [
          "Square both sides: (x + 1/x)^2 = 5^2 = 25.",
          "Expand left side: x^2 + 2(x)(1/x) + 1/x^2 = 25 -> x^2 + 2 + 1/x^2 = 25.",
          "x^2 + 1/x^2 = 25 - 2 = 23.",
        ],
        answer: "23",
      },
      {
        problem: "Find the roots of x^2 - 7x + 12 = 0.",
        steps: [
          "Find two numbers summing to 7 and multiplying to 12: 3 and 4.",
          "Factorize: (x - 3)(x - 4) = 0.",
          "Roots are x = 3 and x = 4.",
        ],
        answer: "3 and 4",
      },
    ],
    beginnerConcepts: [
      "Solve 2-variable linear systems by elimination.",
      "Factor simple quadratics by splitting the middle term.",
    ],
    intermediateConcepts: [
      "Compute symmetric expressions of roots (alpha^2 + beta^2) using -b/a and c/a.",
      "Identify no-solution (parallel) vs infinite-solution (coincident) linear systems.",
    ],
    advancedConcepts: [
      "Use a^3 + b^3 + c^3 - 3abc = 0 when a + b + c = 0.",
      "Solve absolute-value inequalities and quadratic range problems.",
    ],
    commonMistakes: [
      "Forgetting the +/- signs when taking square roots (x^2 = 9 gives +3 AND -3).",
      "Dropping the minus sign in sum of roots = -b/a.",
    ],
    examTips: [
      "Test options directly by plugging values into the equation whenever algebraic manipulation looks lengthy.",
    ],
  },
  {
    slug: "quant-geometry-mensuration",
    title: "Geometry and Mensuration",
    shortSummary: "Calculate areas, perimeters, volumes, and surface areas of 2D shapes and 3D solids accurately.",
    subtopics: [
      { name: "Area", explanation: "Two-dimensional space enclosed inside triangles, rectangles, circles, and polygons." },
      { name: "Perimeter", explanation: "Total boundary length surrounding any 2D shape (circumference for a circle)." },
      { name: "Volume", explanation: "Three-dimensional capacity enclosed by cubes, cuboids, cylinders, cones, and spheres." },
      { name: "Surface area", explanation: "Curved (lateral) and total outer area of 3D solids." },
    ],
    introduction: "Geometry and Mensuration evaluate your spatial reasoning and command of 2D and 3D measurement formulas, including percentage changes when dimensions scale.",
    definition: "Geometry studies shapes, angles, and spatial properties, while Mensuration measures lengths, areas, surface areas, and volumes.",
    importantConcepts: [
      "When every linear dimension scales by factor k, Area scales by k^2 and Volume scales by k^3.",
      "Melting and recasting one 3D solid into another always preserves total Volume.",
      "Right-angled Pythagorean triples (3-4-5, 5-12-13, 8-15-17) eliminate heavy square-root work.",
    ],
    formulas: [
      { name: "Circle Area & Circumference", formula: "Area = pi r^2  |  Circumference = 2 pi r", note: "Use pi = 22/7 for multiples of 7." },
      { name: "Equilateral Triangle", formula: "Area = (sqrt(3)/4) x a^2  |  Height = (sqrt(3)/2) x a", note: "a is side length." },
      { name: "Cylinder & Cone Volume", formula: "Cylinder = pi r^2 h  |  Cone = (1/3) pi r^2 h", note: "Cone volume is exactly 1/3 of a cylinder with same r and h." },
      { name: "Sphere Volume & Surface Area", formula: "Volume = (4/3) pi r^3  |  Surface Area = 4 pi r^2", note: "Hemisphere TSA = 3 pi r^2." },
    ],
    solvedExamples: [
      {
        problem: "The perimeter of a rectangle is 50 cm and its length is 15 cm. Find its area and diagonal.",
        steps: [
          "2(L + B) = 50  =>  15 + B = 25  =>  B = 10 cm.",
          "Area = L x B = 15 x 10 = 150 sq cm.",
          "Diagonal = sqrt(15^2 + 10^2) = sqrt(225 + 100) = sqrt(325) = 5 sqrt(13) cm.",
        ],
        answer: "Area = 150 sq cm, Diagonal = 5 sqrt(13) cm",
      },
      {
        problem: "If the radius of a circle increases by 20%, by what percentage does its area increase?",
        steps: [
          "Area depends on r x r (two dimensions).",
          "Apply successive change: 20 + 20 + (20 x 20)/100 = 44%.",
        ],
        answer: "44%",
      },
    ],
    beginnerConcepts: [
      "Compute perimeter and area of squares, rectangles, triangles, and circles.",
      "Compute volume and TSA of cubes and cuboids.",
    ],
    intermediateConcepts: [
      "Solve path/border area problems around rectangular gardens.",
      "Equate volumes when spheres or cylinders are melted into smaller cones or wires.",
    ],
    advancedConcepts: [
      "Calculate areas of sectors, segments, and inscribed/circumscribed circles.",
      "Apply Heron's formula sqrt(s(s-a)(s-b)(s-c)) for scalene triangles.",
    ],
    commonMistakes: [
      "Using diameter instead of radius in pi r^2 or (4/3) pi r^3.",
      "Confusing Curved Surface Area (2 pi r h) with Total Surface Area (2 pi r (r + h)).",
      "Forgetting to convert cm to meters before dividing volumes.",
    ],
    examTips: [
      "Remember for radius = 7: Circle Circumference = 44 and Area = 154—this saves huge time when radius = 7, 14, or 3.5!",
      "In MCQ mensuration with pi = 22/7, check which option is divisible by 11.",
    ],
  },
];
