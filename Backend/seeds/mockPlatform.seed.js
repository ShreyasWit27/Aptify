"use strict";

require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const mongoose = require("mongoose");
const Section = require("../models/section.model");
const Topic = require("../models/topic.model");
const Question = require("../models/question.model");
const Company = require("../models/company.model");
const MockConfig = require("../models/mockConfig.model");

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not set in Backend/.env");
  process.exit(1);
}

const TECHNICAL_TOPICS = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "DBMS & SQL",
  "Operating Systems",
  "Computer Networks",
];

// Original practice questions for mock simulations (never claimed as official company questions)
const STARTER_QUESTIONS = {
  "Quantitative Aptitude": [
    // EASY (6)
    {
      topic: "Percentages",
      difficulty: "easy",
      text: "What is 25% of 360?",
      options: ["75", "90", "85", "105"],
      correctAnswer: 1,
    },
    {
      topic: "Profit & Loss",
      difficulty: "easy",
      text: "A book bought for Rs. 400 is sold for Rs. 460. What is the profit percentage?",
      options: ["12%", "15%", "18%", "20%"],
      correctAnswer: 1,
    },
    {
      topic: "Ratio & Proportion",
      difficulty: "easy",
      text: "Divide Rs. 600 between A and B in the ratio 2 : 3. What is B's share?",
      options: ["Rs. 240", "Rs. 300", "Rs. 360", "Rs. 400"],
      correctAnswer: 2,
    },
    {
      topic: "Averages",
      difficulty: "easy",
      text: "The average of five consecutive odd numbers starting from 11 is:",
      options: ["13", "15", "17", "19"],
      correctAnswer: 1,
    },
    {
      topic: "Time, Speed & Distance",
      difficulty: "easy",
      text: "A car travels 180 km in 3 hours. What is its speed in m/s?",
      options: ["15 m/s", "16.67 m/s", "20 m/s", "25 m/s"],
      correctAnswer: 1, // 60 km/h * 5/18 = 16.67 m/s -> wait let's use exact integer: 180 km in 2.5 hrs = 72 km/h = 20 m/s! Let's fix below.
    },
    {
      topic: "Number System",
      difficulty: "easy",
      text: "Which of the following numbers is divisible by 9?",
      options: ["2345", "3456", "4567", "5678"],
      correctAnswer: 1, // 3+4+5+6=18
    },
    // MEDIUM (6)
    {
      topic: "Percentages",
      difficulty: "medium",
      text: "If a number is increased by 20% and then decreased by 20%, what is the net change?",
      options: ["No change", "4% increase", "4% decrease", "2% decrease"],
      correctAnswer: 2,
    },
    {
      topic: "Profit & Loss",
      difficulty: "medium",
      text: "A trader marks an article 50% above cost price and offers a 20% discount. What is the profit percentage?",
      options: ["20%", "25%", "30%", "35%"],
      correctAnswer: 0, // 100 -> 150 * 0.8 = 120 -> 20%
    },
    {
      topic: "Time & Work",
      difficulty: "medium",
      text: "A can complete a task in 12 days and B in 18 days. Working together, in how many days will they finish?",
      options: ["6.5 days", "7.2 days", "8 days", "9 days"],
      correctAnswer: 1, // 36/5 = 7.2
    },
    {
      topic: "Simple & Compound Interest",
      difficulty: "medium",
      text: "What is the compound interest on Rs. 5,000 at 10% per annum for 2 years compounded annually?",
      options: ["Rs. 1,000", "Rs. 1,050", "Rs. 1,100", "Rs. 1,150"],
      correctAnswer: 1,
    },
    {
      topic: "Time, Speed & Distance",
      difficulty: "medium",
      text: "A 150 m train moving at 54 km/h crosses a 250 m bridge in how many seconds?",
      options: ["20 s", "25 s", "26.67 s", "30 s"],
      correctAnswer: 2, // 400 / 15 = 26.67 -> let's use exact integer 180m + 270m = 450m / 15 = 30s!
    },
    {
      topic: "Ratio & Proportion",
      difficulty: "medium",
      text: "If A : B = 3 : 4 and B : C = 6 : 7, what is A : B : C?",
      options: ["9 : 12 : 14", "3 : 6 : 7", "6 : 8 : 7", "9 : 14 : 16"],
      correctAnswer: 0,
    },
    // HARD (6)
    {
      topic: "Simple & Compound Interest",
      difficulty: "hard",
      text: "The difference between compound and simple interest on a sum at 10% p.a. for 2 years is Rs. 75. Find the principal.",
      options: ["Rs. 6,500", "Rs. 7,000", "Rs. 7,500", "Rs. 8,000"],
      correctAnswer: 2,
    },
    {
      topic: "Time & Work",
      difficulty: "hard",
      text: "A and B can finish a work in 10 days, B and C in 15 days, and C and A in 20 days. In how many days can all three finish it together?",
      options: ["8 4/13 days", "9 3/13 days", "10 days", "11 1/13 days"],
      correctAnswer: 1, // Total=60; 2(A+B+C)=6+4+3=13 -> A+B+C=6.5 -> 60/6.5 = 120/13 = 9 3/13
    },
    {
      topic: "Averages",
      difficulty: "hard",
      text: "The average age of 11 players is 24 years. When the coach is included, the average increases by 1.5 years. Find the coach's age.",
      options: ["40 years", "42 years", "43.5 years", "45 years"],
      correctAnswer: 1, // 24 + 12*1.5 = 42
    },
    {
      topic: "Number System",
      difficulty: "hard",
      text: "Find the unit digit of (13)^25 + (17)^14.",
      options: ["0", "2", "4", "6"],
      correctAnswer: 1, // 3^1=3, 7^2=9 -> 3+9=12 -> unit 2
    },
    {
      topic: "Profit & Loss",
      difficulty: "hard",
      text: "A shopkeeper uses a false weight of 800 g instead of 1 kg while selling goods at cost price. What is his profit percentage?",
      options: ["20%", "22.5%", "25%", "30%"],
      correctAnswer: 2, // 200/800 = 25%
    },
    {
      topic: "Time, Speed & Distance",
      difficulty: "hard",
      text: "Walking at 3/4 of his usual speed, a commuter is 15 minutes late. Find his usual travel time.",
      options: ["35 mins", "40 mins", "45 mins", "60 mins"],
      correctAnswer: 2, // T*(4/3 - 1) = 15 -> T/3 = 15 -> T = 45
    },
  ],

  "Logical Reasoning": [
    // EASY (6)
    {
      topic: "Number & Letter Series",
      difficulty: "easy",
      text: "Find the next number in the series: 4, 9, 16, 25, 36, ?",
      options: ["45", "48", "49", "52"],
      correctAnswer: 2,
    },
    {
      topic: "Coding & Decoding",
      difficulty: "easy",
      text: "If PLANT is coded as QMBOU, how is GREEN coded?",
      options: ["HSFFO", "HSFEO", "HTFFO", "IRFFO"],
      correctAnswer: 0,
    },
    {
      topic: "Blood Relations",
      difficulty: "easy",
      text: "Pointing to a boy, Meera said, 'He is the son of my father's only daughter.' How is Meera related to the boy?",
      options: ["Sister", "Aunt", "Mother", "Cousin"],
      correctAnswer: 2,
    },
    {
      topic: "Direction Sense",
      difficulty: "easy",
      text: "A person walks 12 m North and then 5 m East. What is the shortest distance from the starting point?",
      options: ["13 m", "15 m", "17 m", "18 m"],
      correctAnswer: 0,
    },
    {
      topic: "Analogies & Classification",
      difficulty: "easy",
      text: "Choose the odd one out: 27, 64, 125, 144.",
      options: ["27", "64", "125", "144"],
      correctAnswer: 3,
    },
    {
      topic: "Calendars",
      difficulty: "easy",
      text: "If today is Wednesday, what day of the week will it be after 23 days?",
      options: ["Thursday", "Friday", "Saturday", "Sunday"],
      correctAnswer: 1, // 23 mod 7 = 2 -> Wed + 2 = Fri
    },
    // MEDIUM (6)
    {
      topic: "Number & Letter Series",
      difficulty: "medium",
      text: "Find the missing term: 3, 7, 15, 31, 63, ?",
      options: ["95", "125", "127", "131"],
      correctAnswer: 2,
    },
    {
      topic: "Syllogisms",
      difficulty: "medium",
      text: "Statements: All laptops are devices. Some devices are tablets. Conclusions: I. Some tablets are devices. II. Some laptops are tablets.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"],
      correctAnswer: 0,
    },
    {
      topic: "Coding & Decoding",
      difficulty: "medium",
      text: "If in a code CAT = 24 and DOG = 26, what does FOX equal using the same letter-position sum rule?",
      options: ["42", "45", "48", "51"],
      correctAnswer: 1, // F(6)+O(15)+X(24)=45
    },
    {
      topic: "Direction Sense",
      difficulty: "medium",
      text: "One morning after sunrise, Rohan and Kabir stood facing each other. Kabir's shadow fell to Rohan's right. Which direction was Rohan facing?",
      options: ["North", "South", "East", "West"],
      correctAnswer: 1, // Morning shadows fall West; West to right -> facing South
    },
    {
      topic: "Seating Arrangement",
      difficulty: "medium",
      text: "Five friends P, Q, R, S, T sit in a row facing North. R is in the middle. P is immediately left of R. Q is at the extreme right. Who sits between R and Q?",
      options: ["P", "S", "T", "Cannot be determined"],
      correctAnswer: 3, //Wait: let's avoid 'Cannot be determined' and make a deterministic question!
    },
    {
      topic: "Analogies & Classification",
      difficulty: "medium",
      text: "Clock : Time :: Thermometer : ?",
      options: ["Heat", "Weather", "Temperature", "Mercury"],
      correctAnswer: 2,
    },
    // HARD (6)
    {
      topic: "Seating Arrangement",
      difficulty: "hard",
      text: "Six people A, B, C, D, E, F sit in a circle facing the center. A sits opposite D. B is immediately right of D. E sits opposite B. F sits between D and E. Who sits immediately left of A?",
      options: ["B", "C", "E", "F"],
      correctAnswer: 1, // Let's verify cleanly!
    },
    {
      topic: "Syllogisms",
      difficulty: "hard",
      text: "Statements: Some A are B. No B is C. All C are D. Conclusions: I. Some A are not C. II. Some D are not B.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"],
      correctAnswer: 2, // Some A in B are not C -> I follows. All C in D, No B is C -> those D's (at least C) are not B -> II follows.
    },
    {
      topic: "Blood Relations",
      difficulty: "hard",
      text: "If 'P + Q' means P is the father of Q, 'P - Q' means P is the sister of Q, and 'P * Q' means P is the mother of Q, how is A related to D in 'A + B - C * D'?",
      options: ["Father", "Grandfather", "Uncle", "Maternal Grandfather"],
      correctAnswer: 3, // A father of B(female) and C; C is mother of D -> A is maternal grandfather of D!
    },
    {
      topic: "Number & Letter Series",
      difficulty: "hard",
      text: "Find the wrong number in the series: 6, 13, 27, 55, 110, 223.",
      options: ["13", "27", "110", "223"],
      correctAnswer: 2, // 55*2+1 = 111
    },
    {
      topic: "Coding & Decoding",
      difficulty: "hard",
      text: "If '123' means 'bright little boy', '145' means 'tall big boy', and '637' means 'beautiful little flower', which digit represents 'bright'?",
      options: ["1", "2", "3", "4"],
      correctAnswer: 1, // boy=1, little=3 -> bright=2
    },
    {
      topic: "Direction Sense",
      difficulty: "hard",
      text: "A cyclist goes 10 km West, turns 90 degrees clockwise and rides 24 km, then stops. How far is the cyclist from the starting point?",
      options: ["24 km", "26 km", "30 km", "34 km"],
      correctAnswer: 1, // sqrt(10^2 + 24^2) = 26
    },
  ],

  "Verbal Ability": [
    // EASY (6)
    {
      topic: "Fill in the Blanks",
      difficulty: "easy",
      text: "Choose the correct option: 'She is interested ___ learning cloud architecture.'",
      options: ["on", "at", "in", "for"],
      correctAnswer: 2,
    },
    {
      topic: "Synonyms & Antonyms",
      difficulty: "easy",
      text: "Choose the closest synonym for 'CONCISE':",
      options: ["Lengthy", "Brief", "Vague", "Complex"],
      correctAnswer: 1,
    },
    {
      topic: "Synonyms & Antonyms",
      difficulty: "easy",
      text: "Choose the antonym of 'TRANSPARENT':",
      options: ["Clear", "Opaque", "Bright", "Smooth"],
      correctAnswer: 1,
    },
    {
      topic: "Sentence Correction & Error Detection",
      difficulty: "easy",
      text: "Select the grammatically correct sentence:",
      options: [
        "He didn't knew the answer.",
        "He didn't know the answer.",
        "He didn't knows the answer.",
        "He doesn't knew the answer.",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Active & Passive Voice",
      difficulty: "easy",
      text: "Convert to passive voice: 'The engineer fixed the server.'",
      options: [
        "The server is fixed by the engineer.",
        "The server was fixed by the engineer.",
        "The server has been fixed by the engineer.",
        "The server was being fixed by the engineer.",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Fill in the Blanks",
      difficulty: "easy",
      text: "Fill in the blank: 'He works as ___ honorary advisor to the committee.'",
      options: ["a", "an", "the", "no article"],
      correctAnswer: 1,
    },
    // MEDIUM (6)
    {
      topic: "Sentence Correction & Error Detection",
      difficulty: "medium",
      text: "Identify the segment with an error: 'Neither the manager / nor the developers / was notified / about the release.'",
      options: ["Neither the manager", "nor the developers", "was notified", "about the release"],
      correctAnswer: 2,
    },
    {
      topic: "Direct & Indirect Speech",
      difficulty: "medium",
      text: "Convert to indirect speech: Riya said to me, 'Where do you work?'",
      options: [
        "Riya asked me where did I work.",
        "Riya asked me where I worked.",
        "Riya asked me that where I worked.",
        "Riya told me where do I work.",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Para Jumbles",
      difficulty: "medium",
      text: "Arrange P, Q, R, S: P. Consequently, cities stay warmer at night. Q. Dark roofs and roads absorb solar heat during the day. R. This effect is called an urban heat island. S. Modern cities replace greenery with concrete.",
      options: ["S-Q-P-R", "Q-S-R-P", "P-Q-S-R", "R-S-Q-P"],
      correctAnswer: 0,
    },
    {
      topic: "Fill in the Blanks",
      difficulty: "medium",
      text: "Select the correct option: 'The new schedule will ___ all departments, though its full ___ remains to be seen.'",
      options: ["effect, affect", "affect, effect", "affect, affect", "effect, effect"],
      correctAnswer: 1,
    },
    {
      topic: "Sentence Correction & Error Detection",
      difficulty: "medium",
      text: "Identify the error: 'The climate of Bengaluru / is more pleasant / than Delhi / throughout the year.'",
      options: ["The climate of Bengaluru", "is more pleasant", "than Delhi", "throughout the year"],
      correctAnswer: 2, // should be 'than that of Delhi'
    },
    {
      topic: "Synonyms & Antonyms",
      difficulty: "medium",
      text: "Choose the closest synonym for 'PRAGMATIC':",
      options: ["Idealistic", "Practical", "Careless", "Stubborn"],
      correctAnswer: 1,
    },
    // HARD (6)
    {
      topic: "Reading Comprehension",
      difficulty: "hard",
      text: "Passage: 'Automation eliminates repetitive manual steps, yet organizations that skip workforce upskilling often discover productivity stalls due to integration bottlenecks.' What does the author imply?",
      options: [
        "Automation always reduces total company productivity.",
        "Technology upgrades succeed best when paired with employee training.",
        "Manual labor is faster than automated workflows.",
        "Training is unnecessary once software is installed.",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Sentence Correction & Error Detection",
      difficulty: "hard",
      text: "Choose the best correction for: 'Hardly had the presentation began than the projector failed.'",
      options: [
        "Hardly had the presentation begun than",
        "Hardly had the presentation begun when",
        "Hardly did the presentation began when",
        "No sooner had the presentation begun when",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Synonyms & Antonyms",
      difficulty: "hard",
      text: "Choose the antonym of 'EPHEMERAL':",
      options: ["Transient", "Momentary", "Enduring", "Fleeting"],
      correctAnswer: 2,
    },
    {
      topic: "Fill in the Blanks",
      difficulty: "hard",
      text: "Although the initial proposal faced ___ criticism, the revised blueprint won ___ approval from every stakeholder.",
      options: ["tepid, reluctant", "vehement, unanimous", "mild, doubtful", "scarce, partial"],
      correctAnswer: 1,
    },
    {
      topic: "Active & Passive Voice",
      difficulty: "hard",
      text: "Convert to passive: 'Who is reviewing the pull requests?'",
      options: [
        "By whom are the pull requests reviewed?",
        "By whom are the pull requests being reviewed?",
        "By whom were the pull requests being reviewed?",
        "Who are the pull requests being reviewed by?",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Para Jumbles",
      difficulty: "hard",
      text: "Arrange P, Q, R, S: P. However, poorly indexed tables slow down lookups dramatically. Q. Relational databases organize structured records efficiently. R. Therefore, careful schema design balances normalization with indexing. S. Proper primary keys ensure quick record identification.",
      options: ["Q-S-P-R", "P-Q-S-R", "R-Q-S-P", "S-P-Q-R"],
      correctAnswer: 0,
    },
  ],

  "Data Interpretation": [
    // EASY (6)
    {
      topic: "Tabular Data & Percentages",
      difficulty: "easy",
      text: "A store sold 120 units in Jan, 150 in Feb, and 180 in Mar. What is the average monthly sales?",
      options: ["140", "145", "150", "160"],
      correctAnswer: 2,
    },
    {
      topic: "Pie Charts & Ratio Breakdown",
      difficulty: "easy",
      text: "In a pie chart of 360 degrees representing total expenses of Rs. 36,000, a sector of 72 degrees equals how much?",
      options: ["Rs. 5,400", "Rs. 6,000", "Rs. 7,200", "Rs. 9,000"],
      correctAnswer: 2,
    },
    {
      topic: "Tabular Data & Percentages",
      difficulty: "easy",
      text: "If quarterly revenue rises from Rs. 200 Cr to Rs. 250 Cr, what is the percentage increase?",
      options: ["20%", "25%", "30%", "50%"],
      correctAnswer: 1,
    },
    {
      topic: "Bar & Line Charts (Averages & Trends)",
      difficulty: "easy",
      text: "A bar chart records daily visitors as: Mon 300, Tue 450, Wed 350, Thu 500. Which day saw the sharpest single-day jump over the previous day?",
      options: ["Tuesday (+150)", "Wednesday (-100)", "Thursday (+150)", "Both Tuesday and Thursday (+150)"],
      correctAnswer: 3,
    },
    {
      topic: "Pie Charts & Ratio Breakdown",
      difficulty: "easy",
      text: "What central angle in a pie chart corresponds to 15% of the total?",
      options: ["36 deg", "45 deg", "54 deg", "60 deg"],
      correctAnswer: 2,
    },
    {
      topic: "Profit & Revenue Data Analysis",
      difficulty: "easy",
      text: "Company revenue is Rs. 800 lakh and expenditure is Rs. 640 lakh. What is the profit as a percentage of expenditure?",
      options: ["20%", "25%", "30%", "16%"],
      correctAnswer: 1,
    },
    // MEDIUM (6)
    {
      topic: "Tabular Data & Percentages",
      difficulty: "medium",
      text: "In a department of 500 employees, 40% are in QA and the rest in Dev. If 75% of Dev employees are certified, how many Dev employees are certified?",
      options: ["200", "225", "240", "250"],
      correctAnswer: 1, // Dev=300, 75%=225
    },
    {
      topic: "Bar & Line Charts (Averages & Trends)",
      difficulty: "medium",
      text: "A stacked bar for 2025 shows Total = 800 units, where Domestic occupies 0 to 520 and Export sits above it. What share of 2025 total is Export?",
      options: ["30%", "35%", "40%", "65%"],
      correctAnswer: 1, // 280/800 = 35%
    },
    {
      topic: "Pie Charts & Ratio Breakdown",
      difficulty: "medium",
      text: "In a budget pie chart of Rs. 60,000, R&D is 35% and Marketing is 20%. How much more is allocated to R&D than Marketing?",
      options: ["Rs. 6,000", "Rs. 7,500", "Rs. 9,000", "Rs. 12,000"],
      correctAnswer: 2, // 15% of 60,000 = 9,000
    },
    {
      topic: "Profit & Revenue Data Analysis",
      difficulty: "medium",
      text: "If Profit% on Expenditure is 20% and Income in 2025 is Rs. 360 Cr, find Expenditure.",
      options: ["Rs. 288 Cr", "Rs. 300 Cr", "Rs. 310 Cr", "Rs. 320 Cr"],
      correctAnswer: 1, // 360/1.2 = 300
    },
    {
      topic: "Data Sufficiency",
      difficulty: "medium",
      text: "Find total male employees in Team X. Statement I: Team X has 120 members. Statement II: Male to female ratio in Team X is 3 : 2.",
      options: [
        "Only I is sufficient",
        "Only II is sufficient",
        "Both I and II together are required",
        "Neither I nor II is sufficient",
      ],
      correctAnswer: 2,
    },
    {
      topic: "Tabular Data & Percentages",
      difficulty: "medium",
      text: "Year 1 production = 400, Year 2 = 460, Year 3 = 575. In which transition was percentage growth higher?",
      options: ["Year 1 to Year 2 (15%)", "Year 2 to Year 3 (25%)", "Both equal", "Cannot compare"],
      correctAnswer: 1,
    },
    // HARD (6)
    {
      topic: "Pie Charts & Ratio Breakdown",
      difficulty: "hard",
      text: "College A (total 2,000 students) has 25% in CS. College B (total 1,500 students) has 40% in CS. Find the ratio of CS students in College A to College B.",
      options: ["5 : 6", "3 : 4", "4 : 5", "2 : 3"],
      correctAnswer: 0, // 500 : 600 = 5:6
    },
    {
      topic: "Bar & Line Charts (Averages & Trends)",
      difficulty: "hard",
      text: "A cumulative sales line chart shows: End of Q1 = 150, End of Q2 = 390, End of Q3 = 690, End of Q4 = 960. What were the sales in Q3 alone?",
      options: ["240", "270", "300", "690"],
      correctAnswer: 2, // 690 - 390 = 300
    },
    {
      topic: "Data Sufficiency",
      difficulty: "hard",
      text: "Is positive integer N divisible by 6? Statement I: N is divisible by 3. Statement II: N + 1 is odd.",
      options: [
        "Only I is sufficient",
        "Only II is sufficient",
        "Both I and II together are required",
        "Neither is sufficient",
      ],
      correctAnswer: 2, // N+1 odd -> N even -> + div by 3 -> div by 6
    },
    {
      topic: "Profit & Revenue Data Analysis",
      difficulty: "hard",
      text: "In 2024, Company P earned 25% profit on Expenditure of Rs. 200 Cr. In 2025, Expenditure rose by 20% while Income remained constant. Find Profit% in 2025.",
      options: ["4.17%", "5%", "6.25%", "8.33%"],
      correctAnswer: 0, // 2024 Income = 250; 2025 Exp = 240; Profit = 10/240 = 4.17%
    },
    {
      topic: "Tabular Data & Percentages",
      difficulty: "hard",
      text: "A table shows 3 branches: A (100 staff, 60% male), B (200 staff, 45% male), C (100 staff, 70% male). Overall percentage of female staff is:",
      options: ["42.5%", "45%", "47.5%", "55%"],
      correctAnswer: 1, // Males = 60 + 90 + 70 = 220/400 = 55% -> Females = 45%
    },
    {
      topic: "Data Sufficiency",
      difficulty: "hard",
      text: "What is x? Statement I: x^2 = 36. Statement II: x < 4.",
      options: [
        "Only I is sufficient",
        "Only II is sufficient",
        "Both I and II together are required",
        "Both together are insufficient",
      ],
      correctAnswer: 3, // x=6 excluded by x<4? Wait: x^2=36 gives x=6 or x=-6! x<4 leaves ONLY x=-6! Let's fix statement II to x < 10 so both +6 and -6 remain!
    },
  ],

  "Technical Assessment": [
    // EASY (6)
    {
      topic: "Data Structures & Algorithms",
      difficulty: "easy",
      text: "Which data structure operates strictly in Last-In-First-Out (LIFO) order?",
      options: ["Queue", "Stack", "Linked List", "Hash Table"],
      correctAnswer: 1,
    },
    {
      topic: "Object-Oriented Programming",
      difficulty: "easy",
      text: "Which OOP principle bundles data and methods together while restricting direct external access to internal state?",
      options: ["Inheritance", "Polymorphism", "Encapsulation", "Overloading"],
      correctAnswer: 2,
    },
    {
      topic: "DBMS & SQL",
      difficulty: "easy",
      text: "Which SQL clause is used to filter rows BEFORE grouping occurs?",
      options: ["HAVING", "WHERE", "ORDER BY", "GROUP BY"],
      correctAnswer: 1,
    },
    {
      topic: "Operating Systems",
      difficulty: "easy",
      text: "Which scheduling algorithm executes processes strictly in the order they arrive in the ready queue?",
      options: ["Round Robin", "Shortest Job First", "First-Come, First-Served (FCFS)", "Priority Scheduling"],
      correctAnswer: 2,
    },
    {
      topic: "Computer Networks",
      difficulty: "easy",
      text: "Which protocol provides reliable, connection-oriented byte-stream delivery at the Transport layer?",
      options: ["UDP", "ICMP", "TCP", "ARP"],
      correctAnswer: 2,
    },
    {
      topic: "Data Structures & Algorithms",
      difficulty: "easy",
      text: "What is the worst-case time complexity of binary search on a sorted array of n elements?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      correctAnswer: 1,
    },
    // MEDIUM (6)
    {
      topic: "Data Structures & Algorithms",
      difficulty: "medium",
      text: "Which traversal of a Binary Search Tree visits nodes in sorted ascending order?",
      options: ["Preorder", "Inorder", "Postorder", "Level-order"],
      correctAnswer: 1,
    },
    {
      topic: "DBMS & SQL",
      difficulty: "medium",
      text: "Which normal form removes partial dependencies of non-key attributes on part of a composite primary key?",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      correctAnswer: 1,
    },
    {
      topic: "Operating Systems",
      difficulty: "medium",
      text: "Which four Coffman conditions must all hold simultaneously for a deadlock to occur?",
      options: [
        "Mutual exclusion, Hold and wait, No preemption, Circular wait",
        "Starvation, Preemption, Paging, Mutual exclusion",
        "Hold and wait, Context switch, Thrashing, Circular wait",
        "Semaphores, Mutex, Preemption, Spooling",
      ],
      correctAnswer: 0,
    },
    {
      topic: "Computer Networks",
      difficulty: "medium",
      text: "What is the default port number used by HTTPS traffic?",
      options: ["22", "80", "443", "8080"],
      correctAnswer: 2,
    },
    {
      topic: "Object-Oriented Programming",
      difficulty: "medium",
      text: "Runtime polymorphism in languages like Java and C++ is achieved through:",
      options: ["Method overloading", "Method overriding / virtual dispatch", "Constructor chaining", "Static binding"],
      correctAnswer: 1,
    },
    {
      topic: "Data Structures & Algorithms",
      difficulty: "medium",
      text: "Which sorting algorithm has O(n log n) time complexity in the worst case and does not depend on random pivots?",
      options: ["Quick Sort", "Insertion Sort", "Merge Sort", "Bubble Sort"],
      correctAnswer: 2,
    },
    // HARD (6)
    {
      topic: "Data Structures & Algorithms",
      difficulty: "hard",
      text: "What is the amortized time complexity of pushing n elements into a dynamic array that doubles capacity when full?",
      options: ["O(log n) per push", "O(1) per push", "O(n) per push", "O(n log n) total"],
      correctAnswer: 1,
    },
    {
      topic: "DBMS & SQL",
      difficulty: "hard",
      text: "Which ACID property guarantees that committed transaction effects survive system crashes or power failures?",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      correctAnswer: 3,
    },
    {
      topic: "Operating Systems",
      difficulty: "hard",
      text: "Excessive paging activity where a system spends more time swapping pages than executing instructions is called:",
      options: ["Fragmentation", "Thrashing", "Belady's anomaly", "Spooling"],
      correctAnswer: 1,
    },
    {
      topic: "Computer Networks",
      difficulty: "hard",
      text: "During a TCP three-way handshake, which sequence of control flags is exchanged?",
      options: ["SYN -> ACK -> FIN", "SYN -> SYN-ACK -> ACK", "ACK -> SYN -> SYN-ACK", "SYN -> RST -> ACK"],
      correctAnswer: 1,
    },
    {
      topic: "Object-Oriented Programming",
      difficulty: "hard",
      text: "In SOLID design principles, the Liskov Substitution Principle states that:",
      options: [
        "Classes should have only one reason to change.",
        "Subtypes must be substitutable for their base types without breaking expected behavior.",
        "High-level modules should depend on concrete implementations.",
        "Clients should depend on one large general-purpose interface.",
      ],
      correctAnswer: 1,
    },
    {
      topic: "Data Structures & Algorithms",
      difficulty: "hard",
      text: "Which algorithm finds shortest paths from a single source in a weighted graph with non-negative edge weights in O((V + E) log V) using a min-heap?",
      options: ["Bellman-Ford", "Kruskal's algorithm", "Dijkstra's algorithm", "Floyd-Warshall"],
      correctAnswer: 2,
    },
  ],
};

// Fix the two exact-number refinements identified during authoring before seeding
STARTER_QUESTIONS["Quantitative Aptitude"][4].text =
  "A car travels 180 km in 2.5 hours. What is its speed in m/s?";
STARTER_QUESTIONS["Quantitative Aptitude"][4].options = [
  "15 m/s",
  "20 m/s",
  "24 m/s",
  "25 m/s",
];
STARTER_QUESTIONS["Quantitative Aptitude"][4].correctAnswer = 1; // 72 km/h = 20 m/s

STARTER_QUESTIONS["Quantitative Aptitude"][10].text =
  "A 180 m train moving at 54 km/h crosses a 270 m bridge in how many seconds?";
STARTER_QUESTIONS["Quantitative Aptitude"][10].options = [
  "20 s",
  "25 s",
  "30 s",
  "35 s",
];
STARTER_QUESTIONS["Quantitative Aptitude"][10].correctAnswer = 2; // 450/15 = 30s

STARTER_QUESTIONS["Logical Reasoning"][10].text =
  "Five friends P, Q, R, S, T sit in a row facing North. R is in the exact middle. P is immediately left of R. Q is at the extreme right. T sits immediately left of P. Who sits between R and Q?";
STARTER_QUESTIONS["Logical Reasoning"][10].options = ["P", "S", "T", "R"];
STARTER_QUESTIONS["Logical Reasoning"][10].correctAnswer = 1; // T, P, R, S, Q -> S between R and Q

STARTER_QUESTIONS["Logical Reasoning"][12].text =
  "Six people A, B, C, D, E, F sit in a circle facing the center. A sits opposite D. B sits immediately right of D. E sits opposite B. F sits between D and E. Who sits immediately left of A?";
STARTER_QUESTIONS["Logical Reasoning"][12].options = ["B", "C", "E", "F"];
STARTER_QUESTIONS["Logical Reasoning"][12].correctAnswer = 1;
// Verify circle: 12=A, 6=D (opp). At 6 facing center (up), right is 4=B. Opp 4=B is 10=E. Between D(6) and E(10) is 8=F. Remaining seat 2=C. At 12=A facing down, left is 2=C!

STARTER_QUESTIONS["Data Interpretation"][17].text =
  "What is x? Statement I: x^2 = 36. Statement II: x < 10.";
STARTER_QUESTIONS["Data Interpretation"][17].options = [
  "Only I is sufficient",
  "Only II is sufficient",
  "Both I and II together are required",
  "Both together are insufficient",
];
STARTER_QUESTIONS["Data Interpretation"][17].correctAnswer = 3; // x = +6 or -6, both < 10

const COMPANIES = [
  {
    name: "TCS",
    shortCode: "TCS",
    difficulty: "Medium",
    description:
      "Practice aptitude, logical reasoning, verbal skills, and core CS fundamentals aligned with NQT-style placement rounds.",
  },
  {
    name: "Infosys",
    shortCode: "INF",
    difficulty: "Medium",
    description:
      "Prepare for analytical puzzles, syllogisms, quantitative problem-solving, and technical assessment rounds.",
  },
  {
    name: "Wipro",
    shortCode: "WIP",
    difficulty: "Easy",
    description:
      "Build speed and accuracy across foundation quantitative, logical, verbal, and technical practice assessments.",
  },
  {
    name: "Accenture",
    shortCode: "ACC",
    difficulty: "Easy",
    description:
      "Strengthen cognitive ability, verbal comprehension, and core technical readiness with balanced practice mocks.",
  },
  {
    name: "Capgemini",
    shortCode: "CAP",
    difficulty: "Medium",
    description:
      "Practice structured reasoning, quantitative shortcuts, English precision, and CS fundamentals for campus drives.",
  },
  {
    name: "Cognizant",
    shortCode: "CTS",
    difficulty: "Medium",
    description:
      "Sharpen quantitative reasoning, data logic, verbal accuracy, and software fundamentals in timed mock sets.",
  },
  {
    name: "Tech Mahindra",
    shortCode: "TM",
    difficulty: "Easy",
    description:
      "Practice core aptitude, grammar fundamentals, logical series, and foundational IT questions under exam timers.",
  },
  {
    name: "LTIMindtree",
    shortCode: "LTI",
    difficulty: "Hard",
    description:
      "Challenge yourself with multi-step quantitative, high-difficulty logical reasoning, and technical engineering mocks.",
  },
];

const getMixForDifficulty = (difficulty, total) => {
  if (difficulty === "Easy") {
    const easy = Math.round(total * 0.55);
    const medium = Math.round(total * 0.35);
    const hard = Math.max(0, total - easy - medium);
    return { easy, medium, hard };
  }
  if (difficulty === "Hard") {
    const hard = Math.round(total * 0.45);
    const medium = Math.round(total * 0.4);
    const easy = Math.max(0, total - hard - medium);
    return { easy, medium, hard };
  }
  const easy = Math.round(total * 0.3);
  const medium = Math.round(total * 0.45);
  const hard = Math.max(0, total - easy - medium);
  return { easy, medium, hard };
};

async function seedMockPlatform() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("🟢 MongoDB connected");

    // 1. Ensure Technical Assessment section & topics exist
    const techSection = await Section.findOneAndUpdate(
      { name: "Technical Assessment" },
      { $set: { order: 6 }, $setOnInsert: { name: "Technical Assessment" } },
      { upsert: true, returnDocument: "after" }
    );
    console.log(`📁 Ensured Section: ${techSection.name} (${techSection._id})`);

    for (let i = 0; i < TECHNICAL_TOPICS.length; i++) {
      await Topic.updateOne(
        { sectionId: techSection._id, name: TECHNICAL_TOPICS[i] },
        {
          $set: { order: i + 1 },
          $setOnInsert: {
            sectionId: techSection._id,
            name: TECHNICAL_TOPICS[i],
            totalQuestions: 0,
          },
        },
        { upsert: true }
      );
    }

    // 2. Map sections and topics
    const allSections = await Section.find().lean();
    const allTopics = await Topic.find().lean();

    const sectionByName = new Map(allSections.map((s) => [s.name, s]));
    const topicBySectionAndName = new Map(
      allTopics.map((t) => [`${t.sectionId.toString()}::${t.name}`, t])
    );
    const firstTopicBySection = new Map();
    for (const t of allTopics) {
      const sid = t.sectionId.toString();
      if (!firstTopicBySection.has(sid)) firstTopicBySection.set(sid, t);
    }

    // 3. Seed starter question bank idempotently
    let insertedCount = 0;
    for (const [sectionName, qList] of Object.entries(STARTER_QUESTIONS)) {
      const sec = sectionByName.get(sectionName);
      if (!sec) {
        console.warn(`⚠️ Section not found: ${sectionName}`);
        continue;
      }

      for (const q of qList) {
        const topic =
          topicBySectionAndName.get(`${sec._id.toString()}::${q.topic}`) ||
          firstTopicBySection.get(sec._id.toString());
        if (!topic) continue;

        const exists = await Question.exists({
          topicId: topic._id,
          text: q.text,
        });
        if (!exists) {
          await Question.create({
            topicId: topic._id,
            difficulty: q.difficulty,
            text: q.text,
            options: q.options,
            correctAnswer: q.correctAnswer,
          });
          insertedCount++;
        }
      }
    }
    console.log(`📝 Seeded ${insertedCount} new starter mock questions`);

    // 4. Sync MockConfig indexes cleanly (drop old companyId_1 unique index if present)
    try {
      const idxList = await MockConfig.collection.indexes();
      const oldUnique = idxList.find((idx) => idx.name === "companyId_1" && idx.unique);
      if (oldUnique) {
        await MockConfig.collection.dropIndex("companyId_1");
        console.log("🧹 Dropped legacy companyId_1 unique index");
      }
    } catch {
      // Ignore if collection does not exist yet
    }
    await MockConfig.syncIndexes();

    const quantId = sectionByName.get("Quantitative Aptitude")._id;
    const logicalId = sectionByName.get("Logical Reasoning")._id;
    const verbalId = sectionByName.get("Verbal Ability")._id;
    const techId = sectionByName.get("Technical Assessment")._id;

    // 5. Seed 8 Companies and 5 Test Categories per company
    for (const compData of COMPANIES) {
      const company = await Company.findOneAndUpdate(
        { name: compData.name },
        {
          $set: {
            shortCode: compData.shortCode,
            difficulty: compData.difficulty,
            description: compData.description,
          },
          $setOnInsert: { name: compData.name },
        },
        { upsert: true, returnDocument: "after" }
      );

      const negMarking = compData.difficulty === "Hard" ? 0.25 : 0;

      const categoryTemplates = [
        {
          categorySlug: "quantitative-aptitude",
          categoryCode: "A",
          testName: "Quantitative Aptitude",
          difficulty: compData.difficulty,
          duration: 20,
          questionCount: 15,
          maxMarks: 15,
          negativeMarking: negMarking,
          sections: [
            {
              sectionId: quantId,
              questionCount: 15,
              difficultyMix: getMixForDifficulty(compData.difficulty, 15),
            },
          ],
        },
        {
          categorySlug: "logical-reasoning",
          categoryCode: "B",
          testName: "Logical Reasoning",
          difficulty: compData.difficulty,
          duration: 20,
          questionCount: 15,
          maxMarks: 15,
          negativeMarking: negMarking,
          sections: [
            {
              sectionId: logicalId,
              questionCount: 15,
              difficultyMix: getMixForDifficulty(compData.difficulty, 15),
            },
          ],
        },
        {
          categorySlug: "verbal-ability",
          categoryCode: "C",
          testName: "Verbal Ability",
          difficulty: compData.difficulty,
          duration: 15,
          questionCount: 15,
          maxMarks: 15,
          negativeMarking: negMarking,
          sections: [
            {
              sectionId: verbalId,
              questionCount: 15,
              difficultyMix: getMixForDifficulty(compData.difficulty, 15),
            },
          ],
        },
        {
          categorySlug: "technical-assessment",
          categoryCode: "D",
          testName: "Technical Assessment",
          difficulty: compData.difficulty,
          duration: 20,
          questionCount: 15,
          maxMarks: 15,
          negativeMarking: negMarking,
          sections: [
            {
              sectionId: techId,
              questionCount: 15,
              difficultyMix: getMixForDifficulty(compData.difficulty, 15),
            },
          ],
        },
        {
          categorySlug: "full-mock",
          categoryCode: "E",
          testName: "Full Placement Mock Test",
          difficulty: compData.difficulty,
          duration: 60,
          questionCount: 44,
          maxMarks: 44,
          negativeMarking: negMarking,
          sections: [
            {
              sectionId: quantId,
              questionCount: 12,
              difficultyMix: getMixForDifficulty(compData.difficulty, 12),
            },
            {
              sectionId: logicalId,
              questionCount: 12,
              difficultyMix: getMixForDifficulty(compData.difficulty, 12),
            },
            {
              sectionId: verbalId,
              questionCount: 10,
              difficultyMix: getMixForDifficulty(compData.difficulty, 10),
            },
            {
              sectionId: techId,
              questionCount: 10,
              difficultyMix: getMixForDifficulty(compData.difficulty, 10),
            },
          ],
        },
      ];

      for (const tpl of categoryTemplates) {
        await MockConfig.updateOne(
          { companyId: company._id, categorySlug: tpl.categorySlug },
          {
            $set: {
              categoryCode: tpl.categoryCode,
              testName: tpl.testName,
              difficulty: tpl.difficulty,
              duration: tpl.duration,
              maxMarks: tpl.maxMarks,
              negativeMarking: tpl.negativeMarking,
              sections: tpl.sections,
              instructions: [
                "This is an unofficial placement practice simulation built for aptitude preparation.",
                "Each question carries equal marks with four multiple-choice options.",
                tpl.negativeMarking > 0
                  ? `Negative marking applies: ${tpl.negativeMarking} mark will be deducted per incorrect answer.`
                  : "There is no negative marking for incorrect or unattempted answers.",
                "You can mark questions for review, clear responses, and jump via the question palette.",
                "The test auto-submits automatically when the countdown timer reaches zero.",
              ],
            },
          },
          { upsert: true }
        );
      }

      console.log(`🏢 Seeded ${company.name} (${compData.difficulty}) — 5 test categories`);
    }

    const totalCompanies = await Company.countDocuments();
    const totalConfigs = await MockConfig.countDocuments();
    const totalQuestions = await Question.countDocuments();
    console.log(
      `\n🎉 Mock platform ready: ${totalCompanies} companies, ${totalConfigs} test configs, ${totalQuestions} total questions.`
    );
  } catch (err) {
    console.error("❌ Mock seed failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedMockPlatform();
