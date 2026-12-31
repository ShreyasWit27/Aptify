export const DI_TOPICS = [
  {
    slug: "di-tables",
    title: "Tables",
    shortSummary: "Extract figures rapidly from rows and columns, handle missing cells, and compute totals, averages, and ratios.",
    subtopics: [
      { name: "Row & column scanning", explanation: "Reading headers, units (e.g., in thousands or %), and totals without cross-row drift." },
      { name: "Missing-data table completion", explanation: "Back-calculating blank cells from given row/column sums, averages, or percentages." },
      { name: "Percentage & ratio queries", explanation: "Comparing cells across years or departments using approximation shortcuts." },
    ],
    introduction: "Tables are the cleanest yet most calculation-heavy DI format. Every number is visible at a glance—accuracy depends on reading headers and units carefully before approximating.",
    definition: "Tabular Data Interpretation presents numerical datasets organized into rows and columns, requiring aggregation, ratio, percentage, and missing-value deduction.",
    importantConcepts: [
      "Always check the table caption and unit multiplier first (e.g., 'Sales in Rs. Crores' or 'Students in Hundreds').",
      "Check whether a column already reports percentages or absolute counts!",
      "In missing-cell tables, fill guaranteed totals first before tackling conditional rows.",
    ],
    formulas: [
      { name: "Growth % across Years", formula: "% Growth = ((Value_new - Value_old) / Value_old) x 100", note: "Old year value is always the denominator." },
      { name: "Deviation Average", formula: "Avg = Assumed Base + (Sum of deviations / Count)", note: "Avoids adding 5-digit numbers manually." },
    ],
    solvedExamples: [
      {
        problem: "A table shows Company A's revenue: 2023 = Rs. 400 Cr, 2024 = Rs. 500 Cr, 2025 = Rs. 625 Cr. Find the average annual growth rate across the two intervals.",
        steps: [
          "2023 -> 2024 growth = ((500 - 400) / 400) x 100 = 25%.",
          "2024 -> 2025 growth = ((625 - 500) / 500) x 100 = 25%.",
          "Average annual growth rate = (25% + 25%) / 2 = 25%.",
        ],
        answer: "25%",
      },
    ],
    beginnerConcepts: [
      "Read row label and column label carefully with your finger/cursor so lines never slip.",
      "Compute simple row sums, differences, and averages.",
    ],
    intermediateConcepts: [
      "Use approximation (rounding to 2-3 significant digits) whenever MCQ options differ by >3%.",
      "Solve missing-cell tables using given row totals and column averages.",
    ],
    advancedConcepts: [
      "Handle multi-header tables combining absolute counts with pass/fail ratios.",
    ],
    commonMistakes: [
      "Using the wrong year as denominator in percentage increase/decrease questions.",
      "Ignoring unit notes like '(in thousands)' until the final step—or forgetting completely.",
    ],
    examTips: [
      "Peek at the MCQ option spacing BEFORE doing long division—if options are 18%, 24%, 31%, 40%, quick fraction estimation solves it in 4 seconds!",
    ],
  },
  {
    slug: "di-bar-graphs",
    title: "Bar Graphs",
    shortSummary: "Compare single, grouped, and stacked bars across categories and periods without misreading visual scales.",
    subtopics: [
      { name: "Simple & grouped bar comparison", explanation: "Reading multi-series bars side by side to compare companies, products, or regions." },
      { name: "Stacked bar decomposition", explanation: "Subtracting cumulative bottom-to-top segments to isolate middle or top component values." },
    ],
    introduction: "Bar Graphs visualize categorical comparisons. Grouped bars compare multiple series side-by-side, while stacked bars require careful subtraction between boundary lines.",
    definition: "A Bar Graph uses rectangular bars of lengths proportional to numerical values along a labeled horizontal or vertical scale.",
    importantConcepts: [
      "Read the Y-axis interval spacing carefully (each tick might represent 5, 10, 20, or 50 units, and grids may have 5 minor steps).",
      "In a STACKED bar graph, the top segment's value is (Top boundary - Previous segment boundary), NOT the top height directly!",
      "Visually spot tallest, shortest, and sharpest jumps before computing.",
    ],
    formulas: [
      { name: "Stacked Segment Value", formula: "Segment Value = Upper Cumulative Height - Lower Cumulative Height", note: "Critical for stacked bar charts." },
      { name: "Share of Total", formula: "Share % = (Bar Value / Sum of All Bars) x 100", note: "Estimate denominator cleanly." },
    ],
    solvedExamples: [
      {
        problem: "A stacked bar for 2025 shows Total Sales = 900 units, where Offline sits from 0 to 540 and Online sits from 540 to 900. What percentage of 2025 sales was Online?",
        steps: [
          "Online sales = 900 - 540 = 360 units (NOT 900!).",
          "Online share % = (360 / 900) x 100 = (2 / 5) x 100 = 40%.",
        ],
        answer: "40%",
      },
    ],
    beginnerConcepts: [
      "Read Y-axis scale and bar legend colors accurately.",
      "Compare visual bar gaps to estimate largest difference or highest ratio quickly.",
    ],
    intermediateConcepts: [
      "Decompose stacked bars accurately by subtracting cumulative boundary marks.",
      "Compare percentage growth visually by checking ratio of bar heights rather than raw height gap!",
    ],
    advancedConcepts: [
      "Combine grouped bar graphs with percentage-profit tables.",
    ],
    commonMistakes: [
      "Reading the top cumulative mark of a stacked bar as the value of the topmost segment.",
      "Assuming the tallest jump in units equals the highest percentage jump (a jump from 10 to 20 is +100%, bigger in % than 100 to 130!).",
    ],
    examTips: [
      "Notice when the Y-axis starts at a non-zero number (e.g., 50 instead of 0)—never trust raw visual bar height alone if the origin isn't 0!",
    ],
  },
  {
    slug: "di-pie-charts",
    title: "Pie Charts",
    shortSummary: "Convert seamlessly between percentages, central degrees (360 deg), and actual quantities in circular charts.",
    subtopics: [
      { name: "Degree-to-percentage conversion", explanation: "Converting slice angles (out of 360 deg) into percentages (out of 100%) using 1% = 3.6 deg." },
      { name: "Slice ratios & multi-pie links", explanation: "Comparing two slices directly by % or degrees without converting to raw totals." },
    ],
    introduction: "Pie Charts show parts of a single whole (100% or 360 degrees). The smartest shortcut is computing ratios and differences directly in percentages or degrees before multiplying by the total!",
    definition: "A Pie Chart is a circular statistical diagram divided into sectors whose central angles and areas are proportional to each category's share of the whole.",
    importantConcepts: [
      "Full circle = 100% = 360 degrees, so 1% = 3.6 degrees and 10% = 36 degrees.",
      "Ratio of two categories inside the SAME pie chart equals the ratio of their percentages or degrees directly—you don't need the total!",
      "In double pie charts (e.g., Total Students vs Girls), NEVER compare raw percentages across charts unless both charts share the exact same total base!",
    ],
    formulas: [
      { name: "Percentage <-> Degrees", formula: "Degrees = % x 3.6  |  % = Degrees / 3.6  (or multiply by 5/18)", note: "Example: 72 deg = 72 x 5/18 = 20%." },
      { name: "Actual Value from Pie", formula: "Value = (Slice % / 100) x Total  or  (Slice Degrees / 360) x Total", note: "Subtract slices first when finding difference!" },
    ],
    solvedExamples: [
      {
        problem: "In a monthly budget pie chart totaling Rs. 45,000, Rent is 108 degrees and Food is 72 degrees. How much more is spent on Rent than on Food?",
        steps: [
          "Subtract degrees first: 108 - 72 = 36 degrees.",
          "Fraction of circle = 36 / 360 = 1 / 10 (10%).",
          "Difference = (1 / 10) x 45,000 = Rs. 4,500.",
        ],
        answer: "Rs. 4,500",
      },
    ],
    beginnerConcepts: [
      "Convert common degree angles instantly: 18 deg = 5%, 36 deg = 10%, 54 deg = 15%, 72 deg = 20%, 90 deg = 25%, 108 deg = 30%.",
      "Always verify whether slices add up to 100% or 360 deg.",
    ],
    intermediateConcepts: [
      "Subtract percentages or degrees first before multiplying by the total.",
      "Compare two separate pie charts (e.g., 2024 vs 2025 with different totals) carefully by scaling each total.",
    ],
    advancedConcepts: [
      "Solve nested pie-plus-table sets (pie chart shows total distribution, accompanying table shows male:female ratio per slice).",
    ],
    commonMistakes: [
      "Comparing 25% of Chart A directly to 30% of Chart B when Chart A's total is 2,000 and Chart B's total is 1,000 (25% of 2,000 = 500 > 30% of 1,000 = 300!).",
      "Calculating two separate values and subtracting instead of subtracting percentages first.",
    ],
    examTips: [
      "Memorize 5/18 (degrees -> %) and 18/5 (or x 3.6 for % -> degrees)—identical to the km/h <-> m/s conversion factor!",
    ],
  },
  {
    slug: "di-line-graphs",
    title: "Line Graphs",
    shortSummary: "Track time-series trends, steepest percentage slopes, and multi-line intersections or gaps.",
    subtopics: [
      { name: "Time-series trend reading", explanation: "Evaluating rises, dips, and steady intervals across months or years." },
      { name: "Slope vs percentage rate", explanation: "Distinguishing steep absolute increases from highest relative percentage growth." },
    ],
    introduction: "Line Graphs excel at showing how one or more metrics change over time. They test trend spotting, cumulative averages, and percentage change between inflection points.",
    definition: "A Line Graph plots connected data points across continuous intervals (usually time) to illustrate trends, fluctuations, and comparative growth.",
    importantConcepts: [
      "Steepest visual slope = largest ABSOLUTE change, which is NOT necessarily the highest PERCENTAGE change (a smaller starting base yields a larger %).",
      "Watch crossing lines carefully to ensure you follow the right marker symbol (circle vs square vs triangle) to the end!",
      "In Profit% = ((Income - Expenditure) / Expenditure) x 100 line graphs, remember Expenditure is the denominator!",
    ],
    formulas: [
      { name: "Income-Expenditure Profit%", formula: "Profit% = ((Income - Expenditure) / Expenditure) x 100  =>  Income = Expenditure x (1 + P/100)", note: "Very classic placement DI line-graph pattern." },
    ],
    solvedExamples: [
      {
        problem: "A line graph shows Company X's Profit% in 2024 was 25%. If Expenditure in 2024 was Rs. 80 Cr, find Income in 2024.",
        steps: [
          "Profit% is measured on Expenditure: Income = Expenditure x (1 + 25/100).",
          "Income = 80 x 1.25 = Rs. 100 Cr.",
        ],
        answer: "Rs. 100 Cr",
      },
    ],
    beginnerConcepts: [
      "Trace gridlines accurately from data markers to the Y-axis.",
      "Compute period-to-period increases and multi-year averages.",
    ],
    intermediateConcepts: [
      "Compute Income from Expenditure + Profit%, OR Expenditure from Income + Profit% (Income / (1 + P/100)).",
      "Notice when two lines maintain constant gap vs growing gap.",
    ],
    advancedConcepts: [
      "Handle cumulative line graphs (where Y shows total up to Year t, requiring Y(t) - Y(t-1) to get single-year output!).",
    ],
    commonMistakes: [
      "Computing Expenditure = Income x (1 - P/100) instead of dividing Income by (1 + P/100)!",
      "Following the wrong line after two curves cross each other.",
    ],
    examTips: [
      "If a line graph asks 'In which year was percentage increase highest?', skip years where the value dropped or stayed flat immediately before testing candidates.",
    ],
  },
  {
    slug: "di-caselets",
    title: "Caselets",
    shortSummary: "Convert dense paragraph data into structured tables or Venn diagrams to answer multi-part sets quickly.",
    subtopics: [
      { name: "Paragraph-to-table translation", explanation: "Extracting scattered percentages, ratios, and counts from prose into a clean row/column matrix." },
      { name: "Venn & multi-group caselets", explanation: "Mapping overlapping preferences or department splits from verbal clues before tackling questions." },
    ],
    introduction: "Caselets are Data Interpretation without a chart—you must build your own clean table or Venn diagram from 4 to 8 lines of prose before solving the questions.",
    definition: "A Caselet is a paragraph-based DI problem where numerical relationships, ratios, and percentages are embedded in text and must be tabulated for analysis.",
    importantConcepts: [
      "Never jump to Question 1 after skimming half the paragraph—spend 60-90 seconds converting the ENTIRE paragraph into one structured table!",
      "Once your table is complete, all 4-5 questions in the set usually take under 20 seconds each.",
      "Double-check that row sums match grand totals before answering.",
    ],
    formulas: [
      { name: "Caselet Tabulation Workflow", formula: "Identify Categories (rows) & Attributes (columns) -> Fill fixed numbers -> Apply % & ratios -> Verify totals", note: "Use Venn circles instead if clues mention 'both' or 'only'." },
    ],
    solvedExamples: [
      {
        problem: "In a company of 400 employees, 45% are in Tech and the rest in Operations. In Tech, Male:Female = 5:4. In Operations, 60% are Male. Find total Female employees.",
        steps: [
          "Total = 400. Tech = 45% of 400 = 180; Operations = 400 - 180 = 220.",
          "Tech Females = (4 / 9) x 180 = 80.",
          "Operations Females = (100% - 60%) = 40% of 220 = 88.",
          "Total Females = 80 + 88 = 168.",
        ],
        answer: "168",
      },
    ],
    beginnerConcepts: [
      "Decide immediately whether the text describes a 2D Table or a 2/3-circle Venn diagram.",
      "Compute absolute counts from percentages early if totals are clean numbers.",
    ],
    intermediateConcepts: [
      "Handle chained percentages ('30% of the remaining...').",
      "Spot missing links where a ratio bridges two departments.",
    ],
    advancedConcepts: [
      "Solve algebraic caselets where total isn't explicitly given until comparing two conditions.",
    ],
    commonMistakes: [
      "Taking a percentage of the GRAND TOTAL when the sentence says '40% of the remaining' or '40% of Tech employees'.",
      "Rushing to answer questions without verifying every table cell first.",
    ],
    examTips: [
      "Draw a clean box grid with column totals—missing cells automatically check your arithmetic!",
    ],
  },
  {
    slug: "di-mixed-graphs",
    title: "Mixed Graphs",
    shortSummary: "Combine values across paired charts (e.g., Pie + Table or Bar + Line) without mixing units or bases.",
    subtopics: [
      { name: "Pie + Table combination", explanation: "Reading total distribution from a pie chart and sub-ratios or breakdowns from an accompanying table." },
      { name: "Bar + Line combination", explanation: "Pairing production/revenue totals on bars with percentage shares or profit margins on a line." },
    ],
    introduction: "Mixed Graphs mirror real business dashboards where one chart gives high-level volume and a second chart or table provides ratios or percentages.",
    definition: "Mixed Graphs DI pairs two or more distinct data visualizations representing interrelated aspects of the same underlying dataset.",
    importantConcepts: [
      "Always verify how the two visuals link (e.g., Pie gives Total Students per Branch; Table gives Boys:Girls ratio in that branch).",
      "Check if Chart 1 and Chart 2 use DIFFERENT units (e.g., Thousands vs Percentages).",
      "Calculate ONLY the specific category asked—never pre-compute every cell across both charts unless multiple questions reuse it!",
    ],
    formulas: [
      { name: "Chained Extraction", formula: "Target Subgroup = Total x (Chart 1 Share) x (Chart 2 Sub-Share)", note: "Cancel common factors before multiplying!" },
    ],
    solvedExamples: [
      {
        problem: "A pie chart shows 1,200 graduates across branches where CS is 30%. An accompanying table shows CS placement rate is 80%. How many CS students got placed?",
        steps: [
          "CS students from Pie Chart = 30% of 1,200 = 360.",
          "Placed CS students from Table = 80% of 360 = 288.",
          "(Direct chain: 1200 x 0.3 x 0.8 = 288).",
        ],
        answer: "288",
      },
    ],
    beginnerConcepts: [
      "Trace clearly which chart provides the total base and which provides the sub-split.",
      "Chain multipliers (Total x frac1 x frac2) before multiplying out.",
    ],
    intermediateConcepts: [
      "Handle dual-Y-axis combined Bar+Line charts (left axis for bars, right axis for line %!).",
    ],
    advancedConcepts: [
      "Cross-reference three visuals (e.g., 2 pies + 1 table) to solve weighted ratios.",
    ],
    commonMistakes: [
      "Reading a line point off the LEFT Y-axis when its legend says it belongs to the RIGHT Y-axis!",
      "Multiplying a percentage by the wrong branch's total.",
    ],
    examTips: [
      "Write 'Left Axis = Bars | Right Axis = Line' at the top of your rough space on dual-axis charts so you never read the wrong scale.",
    ],
  },
  {
    slug: "di-data-comparison",
    title: "Data Comparison",
    shortSummary: "Compare Quantity I vs Quantity II (Q1 vs Q2) cleanly using estimation, ratios, and inequality logic.",
    subtopics: [
      { name: "Quantity I vs Quantity II comparison", explanation: "Solving two quantitative expressions or data values and choosing <, >, <=, >=, or =." },
      { name: "Fast fraction & ratio benchmarking", explanation: "Comparing fractions like 17/43 vs 23/56 via cross-multiplication or percentage benchmarks without decimals." },
    ],
    introduction: "Data Comparison (Quantity I vs Quantity II and rapid fraction comparisons) rewards structural estimation: often you can prove Quantity I > Quantity II without evaluating exact decimals.",
    definition: "Data Comparison evaluates two independent numerical expressions or dataset summaries to establish their exact relational inequality (<, >, <=, >=, or =).",
    importantConcepts: [
      "Remember all 5 standard relation outcomes: Q1 > Q2, Q1 < Q2, Q1 >= Q2, Q1 <= Q2, or Q1 = Q2 / No relation.",
      "To compare two positive fractions a/b vs c/d, cross-multiply: compare (a x d) vs (c x b)!",
      "When Quantity I has TWO roots (say +4 and -4) and Quantity II is 3, NO fixed inequality holds -> 'No relation can be established'!",
    ],
    formulas: [
      { name: "Cross-Multiplication Fraction Check", formula: "a/b > c/d  <=>  a x d > c x b   (for positive b, d)", note: "Instant exact comparison without division." },
      { name: "Benchmark Approximation", formula: "Compare both values against simple anchors like 25%, 33.3%, 50%, or 1", note: "If A > 50% and B < 50%, A > B immediately." },
    ],
    solvedExamples: [
      {
        problem: "Compare Quantity I: Value of 19/48. Quantity II: Value of 23/55.",
        steps: [
          "Cross-multiply positive fractions: 19 x 55 vs 23 x 48.",
          "19 x 55 = 1045; 23 x 48 = 1104.",
          "Since 1045 < 1104, Quantity I < Quantity II.",
        ],
        answer: "Quantity I < Quantity II",
      },
      {
        problem: "Quantity I: x where x^2 = 25. Quantity II: y where y = 4.",
        steps: [
          "Quantity I yields x = +5 OR x = -5.",
          "+5 > 4, while -5 < 4.",
          "Because both > and < occur, no single relation holds.",
        ],
        answer: "Relationship cannot be determined",
      },
    ],
    beginnerConcepts: [
      "Use cross-multiplication for positive fraction comparison.",
      "Compare against 50% / 25% / 10% benchmarks first.",
    ],
    intermediateConcepts: [
      "Watch for +/- dual roots in quadratic Quantity I vs Quantity II problems.",
      "Use numerator-vs-denominator growth % rule: if numerator grows by more % than denominator, fraction increases!",
    ],
    advancedConcepts: [
      "Compare complex data-set averages or profit margins using estimation bounds.",
    ],
    commonMistakes: [
      "Taking only the positive square root in x^2 = 25 and declaring Quantity I > Quantity II.",
      "Cross-multiplying fractions without checking sign when denominators could be negative.",
    ],
    examTips: [
      "Check if Quantity I < 1 and Quantity II > 1 (or > 50% vs < 50%) before doing any arithmetic at all!",
    ],
  },
];
