// QA › Arithmetic › Percentages. Note and chapter test, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-03", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaPercentages: ChapterContent = {
  section: "qa",
  chapter: "percentages",
  note: {
    title: "Percentages for CAT: concepts, shortcuts and worked examples",
    titleTag: "Percentages for CAT: concepts, shortcuts and examples",
    metaDescription: "A short, original CAT note on percentages: fraction equivalents, percentage change, successive change, 'more than' versus 'less than', and percentage points, with worked examples and a 10-question test.",
    intro: "Percentages sit underneath most of CAT arithmetic: profit and discount, interest, mixtures and data interpretation all lean on them. This note covers the ideas you need and the shortcuts that save time, then hands you to a 10-question chapter test.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    body: [
      { kind: "h2", text: "What a percentage is" },
      { kind: "p", text: "A percentage is a fraction with 100 as the denominator. So 35% means 35/100, or 0.35. To find p% of a number, multiply the number by p/100." },
      { kind: "formula", text: "p% of N = N × p / 100", note: "Example: 18% of 450 = 450 × 18 / 100 = 81." },

      { kind: "h2", text: "Fraction equivalents worth memorising" },
      { kind: "p", text: "Most CAT percentage questions get faster when you switch between percentages and simple fractions. These come up again and again:" },
      {
        kind: "table",
        headers: ["Fraction", "Percentage", "Fraction", "Percentage"],
        rows: [
          ["1/2", "50%", "1/7", "14.29% (about)"],
          ["1/3", "33.33%", "1/8", "12.5%"],
          ["1/4", "25%", "1/9", "11.11%"],
          ["1/5", "20%", "1/11", "9.09%"],
          ["1/6", "16.67%", "1/12", "8.33%"],
        ],
      },
      { kind: "tip", text: "Multiples follow directly: 3/8 = 3 × 12.5% = 37.5%, and 5/6 = 5 × 16.67% = 83.33%." },

      { kind: "h2", text: "Percentage change" },
      { kind: "p", text: "Change is always measured against the starting value." },
      { kind: "formula", text: "% change = (new − old) / old × 100", note: "A rise from 80 to 92 is (12 / 80) × 100 = 15%." },
      { kind: "p", text: "A useful habit is to turn a change into a **multiplier**: a 15% rise multiplies by 1.15, and a 15% fall multiplies by 0.85. Multipliers make chains of changes easy." },

      { kind: "h2", text: "Successive changes" },
      { kind: "p", text: "When one change follows another, multiply the multipliers. Do not add the percentages." },
      { kind: "formula", text: "Net change for a% then b% = a + b + (a × b) / 100", note: "Use negative values for falls. A 20% rise followed by a 10% fall: 20 − 10 + (20 × −10) / 100 = 8%." },
      {
        kind: "example",
        title: "Worked example",
        text: "A share price rises 25% in one month and falls 20% the next. What is the overall change?",
        solution: "Multipliers: 1.25 × 0.80 = 1.00. The price is back where it started, a net change of 0%. The formula gives the same answer: 25 − 20 + (25 × −20) / 100 = 0.",
      },

      { kind: "h2", text: "\"More than\" is not the same as \"less than\"" },
      { kind: "p", text: "If A is r% more than B, then B is less than A by a smaller percentage, because the base changes." },
      { kind: "formula", text: "If A is r% more than B, B is (r / (100 + r)) × 100 % less than A", note: "If A is 25% more than B, B is 25/125 = 20% less than A." },
      { kind: "p", text: "The same idea answers a common question: if a price rises by r%, by how much must you cut the quantity you buy to keep spending the same? The answer is r / (100 + r) × 100 %." },

      { kind: "h2", text: "Percentage points versus percent" },
      { kind: "p", text: "If a pass rate moves from 40% to 50%, it has risen by **10 percentage points** but by **25 percent** (10 / 40 × 100). Data interpretation questions often test whether you notice which one is being asked." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Identify the base: change is measured against the original value.",
          "For two or more changes, multiply multipliers instead of adding percentages.",
          "Check whether the question asks for percent or percentage points.",
          "Use fraction equivalents to avoid long division.",
        ],
      },
    ],
    sources: [
      { title: "NCERT textbooks (Class 7 and Class 8 Mathematics, chapter \"Comparing Quantities\")", url: "https://ncert.nic.in/textbook.php", note: "standard definitions of percentage and percentage change" },
    ],
  },
  sets: [
    {
      n: 1,
      questions: [
        {
          id: "qa-pct-001", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The price of cooking oil rises by 25%. By what percentage must a family reduce the quantity it buys so that its spending on oil stays the same?",
          options: ["15%", "20%", "25%", "30%"], answer: 1,
          solution: "Spending = price × quantity. The new price is 1.25 times the old, so the quantity must become 1 / 1.25 = 0.8 times the old.\nThat is a cut of **20%**. Shortcut: 25 / (100 + 25) × 100 = 20%.",
        },
        {
          id: "qa-pct-002", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A gym raises its monthly fee by 10% in January and by a further 20% in July. By what percentage has the fee risen over the year?",
          options: ["30%", "31%", "32%", "33%"], answer: 2,
          solution: "Multiply the multipliers: 1.10 × 1.20 = 1.32.\nThe fee has risen by **32%**. Check with the formula: 10 + 20 + (10 × 20) / 100 = 32%.",
        },
        {
          id: "qa-pct-003", type: "tita", difficulty: "easy", log: LOG,
          stem: "A town has 50,000 residents, and its population grows by 10% each year. What will its population be after 2 years?",
          answer: 60500,
          solution: "Each year multiplies the population by 1.1.\n50,000 × 1.1 × 1.1 = 50,000 × 1.21 = **60,500**.",
        },
        {
          id: "qa-pct-005", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The length of a rectangular plot is increased by 20% and its breadth is decreased by 20%. What happens to its area?",
          options: ["No change", "Decreases by 4%", "Increases by 4%", "Decreases by 2%"], answer: 1,
          solution: "Area multiplier = 1.20 × 0.80 = 0.96.\nThe area **decreases by 4%**. With the formula: 20 − 20 + (20 × −20) / 100 = −4%.",
        },
        {
          id: "qa-pct-008", type: "mcq", difficulty: "easy", log: LOG,
          stem: "x is 40% of y, and y is 150% of z. What percentage of z is x?",
          options: ["50%", "60%", "75%", "90%"], answer: 1,
          solution: "x = 0.4y and y = 1.5z, so x = 0.4 × 1.5z = 0.6z.\nx is **60%** of z.",
        },
        {
          id: "qa-pct-011", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is 35% of 640?",
          answer: 224,
          solution: "35% of 640 = 640 × 35 / 100 = 6.4 × 35 = **224**.\nQuick check: 10% of 640 is 64, so 30% is 192 and 5% is 32; 192 + 32 = 224.",
        },
        {
          id: "qa-pct-012", type: "mcq", difficulty: "easy", log: LOG,
          stem: "45 is what percentage of 180?",
          options: ["20%", "25%", "30%", "40%"], answer: 1,
          solution: "45 / 180 = 1/4, and 1/4 = **25%**.",
        },
        {
          id: "qa-pct-013", type: "tita", difficulty: "easy", log: LOG,
          stem: "A number increased by 15% becomes 391. What was the original number?",
          answer: 340,
          solution: "Increasing by 15% multiplies the number by 1.15.\nOriginal = 391 / 1.15 = **340**.\nCheck: 340 + 15% of 340 = 340 + 51 = 391.",
        },
        {
          id: "qa-pct-014", type: "tita", difficulty: "easy", log: LOG,
          stem: "12.5% of a number is 75. What is the number?",
          answer: 600,
          solution: "12.5% = 1/8, so the number is 75 × 8 = **600**.",
        },
        {
          id: "qa-pct-015", type: "tita", difficulty: "easy", log: LOG,
          stem: "A school has 1,200 students, and 45% of them are girls. How many boys are there?",
          answer: 660,
          solution: "Boys make up 100% − 45% = 55% of the students.\n55% of 1,200 = **660**.",
        },
      ],
    },
    {
      n: 2,
      questions: [
        {
          id: "qa-pct-016", type: "mcq", difficulty: "easy", log: LOG,
          stem: "Which percentage is equal to 3/8?",
          options: ["32.5%", "35%", "37.5%", "38%"], answer: 2,
          solution: "1/8 = 12.5%, so 3/8 = 3 × 12.5% = **37.5%**.",
        },
        {
          id: "qa-pct-017", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The price of a laptop falls from ₹62,500 to ₹55,000. By what percentage has the price fallen?",
          options: ["10%", "12%", "13.6%", "15%"], answer: 1,
          solution: "Fall = 62,500 − 55,000 = 7,500.\nMeasured against the old price: 7,500 / 62,500 × 100 = **12%**.",
        },
        {
          id: "qa-pct-018", type: "tita", difficulty: "easy", log: LOG,
          stem: "After spending 70% of his monthly salary, a clerk has ₹10,800 left. What is his monthly salary in rupees?",
          answer: 36000,
          solution: "He has 30% of his salary left, and that is ₹10,800.\nSalary = 10,800 / 0.30 = **₹36,000**.",
        },
        {
          id: "qa-pct-019", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A college's pass rate rises from 40% to 46%. Which statement is correct?",
          options: ["It rose by 6% and by 6 percentage points", "It rose by 6 percentage points, which is a 15% increase", "It rose by 15 percentage points, which is a 6% increase", "It rose by 46%"], answer: 1,
          solution: "The difference 46 − 40 = 6 is in **percentage points**.\nAs a percentage of the old rate, the rise is 6 / 40 × 100 = **15%**.",
        },
        {
          id: "qa-pct-020", type: "mcq", difficulty: "easy", log: LOG,
          stem: "Anil's income is 20% less than Bina's. By what percentage is Bina's income more than Anil's?",
          options: ["20%", "22.5%", "25%", "30%"], answer: 2,
          solution: "Take Bina's income as 100; Anil's is 80.\nBina's is 20 more than Anil's 80, which is 20 / 80 × 100 = **25%** more.\nShortcut: r / (100 − r) × 100 = 20 / 80 × 100 = 25%.",
        },
        {
          id: "qa-pct-021", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A shop gives a discount of 20% and then a further 10% off the reduced price. What single discount is this equal to?",
          options: ["28%", "30%", "27%", "29%"], answer: 0,
          solution: "Multipliers: 0.80 × 0.90 = 0.72, so the customer pays 72% of the price.\nSingle discount = **28%**. With the formula: −20 − 10 + (−20 × −10) / 100 = −28%.",
        },
        {
          id: "qa-pct-022", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The price of milk rises from ₹56 to ₹63 a litre. What is the percentage increase?",
          options: ["11.1%", "12%", "12.5%", "14%"], answer: 2,
          solution: "Rise = 63 − 56 = 7.\n7 / 56 = 1/8 = **12.5%**.",
        },
        {
          id: "qa-pct-023", type: "mcq", difficulty: "easy", log: LOG,
          stem: "In a class of 40 students, 25% failed a maths test. If 4 of those who failed had passed instead, what percentage of the class would have failed?",
          options: ["10%", "15%", "20%", "21%"], answer: 1,
          solution: "25% of 40 = 10 students failed.\nWith 4 fewer, 6 fail, which is 6 / 40 × 100 = **15%**.",
        },
        {
          id: "qa-pct-024", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A number is decreased by 25% and the result is then increased by 25%. What is the net change?",
          options: ["No change", "A fall of 6.25%", "A rise of 6.25%", "A fall of 5%"], answer: 1,
          solution: "Multipliers: 0.75 × 1.25 = 0.9375.\nThe number ends 6.25% lower, a **fall of 6.25%**.",
        },
        {
          id: "qa-pct-025", type: "tita", difficulty: "easy", log: LOG, unit: "runs",
          stem: "A batter scores 120 runs, and 60% of those runs come from fours and sixes. How many runs did the batter score in other ways?",
          answer: 48,
          solution: "Runs not from fours and sixes = 40% of 120 = **48**.",
        },
      ],
    },
    {
      n: 3,
      questions: [
        {
          id: "qa-pct-004", type: "tita", difficulty: "medium", log: LOG,
          stem: "In an exam, Ravi scores 30% of the maximum marks and fails by 25 marks. Meena scores 42% of the maximum marks and gets 35 marks more than the pass mark. What are the maximum marks?",
          answer: 500,
          solution: "Let the maximum be M. Ravi's score is 25 below the pass mark and Meena's is 35 above it, so the gap between them is 25 + 35 = 60 marks.\nThat gap is 42% − 30% = 12% of M. So 0.12M = 60, giving M = **500**.",
        },
        {
          id: "qa-pct-006", type: "tita", difficulty: "medium", log: LOG,
          stem: "In a ward election with only two candidates, 60% of registered voters cast a vote and every vote was valid. The winner received 55% of the votes cast and won by 3,600 votes. How many registered voters are there in the ward?",
          answer: 60000,
          solution: "The winner got 55% and the loser 45% of votes cast, so the margin is 10% of votes cast.\n10% of votes cast = 3,600, so votes cast = 36,000.\nVotes cast are 60% of registered voters, so registered voters = 36,000 / 0.6 = **60,000**.",
        },
        {
          id: "qa-pct-007", type: "tita", difficulty: "medium", log: LOG, unit: "litres",
          stem: "A tank holds 40 litres of salt water that is 15% salt by volume. How many litres of water must evaporate for the solution to become 20% salt?",
          answer: 10,
          solution: "Salt stays the same: 15% of 40 = 6 litres.\nFor 6 litres to be 20% of the solution, the solution must be 6 / 0.20 = 30 litres.\nSo 40 − 30 = **10 litres** of water must evaporate.",
        },
        {
          id: "qa-pct-009", type: "mcq", difficulty: "medium", log: LOG,
          stem: "Priya spends 75% of her income and saves the rest. Her income rises by 20% and her spending rises by 10%. By what percentage do her savings rise?",
          options: ["30%", "40%", "50%", "60%"], answer: 2,
          solution: "Take her income as 100. She spends 75 and saves 25.\nNew income = 120 and new spending = 75 × 1.1 = 82.5, so new savings = 37.5.\nSavings rise from 25 to 37.5, which is 12.5 / 25 × 100 = **50%**.",
        },
        {
          id: "qa-pct-010", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A café cuts the price of its sandwiches by 10%, and the number of sandwiches it sells rises by 30%. What is the change in its sandwich revenue?",
          options: ["Rises by 17%", "Rises by 20%", "Rises by 23%", "Rises by 27%"], answer: 0,
          solution: "Revenue = price × number sold. Multiplier = 0.90 × 1.30 = 1.17.\nRevenue **rises by 17%**. With the formula: −10 + 30 + (−10 × 30) / 100 = 17%.",
        },
        {
          id: "qa-pct-026", type: "tita", difficulty: "medium", log: LOG,
          stem: "A candidate needs 36% of the maximum marks to pass. She scores 102 marks and fails by 24 marks. What are the maximum marks?",
          answer: 350,
          solution: "The pass mark is 102 + 24 = 126.\n126 is 36% of the maximum, so maximum = 126 / 0.36 = **350**.",
        },
        {
          id: "qa-pct-027", type: "mcq", difficulty: "medium", log: LOG,
          stem: "The price of sugar rises by 20%. A household cuts its consumption so that its spending on sugar rises by only 8%. By what percentage did it cut consumption?",
          options: ["8%", "10%", "12%", "12.5%"], answer: 1,
          solution: "Spending = price × quantity, so the quantity multiplier = 1.08 / 1.20 = 0.90.\nConsumption fell by **10%**.",
        },
        {
          id: "qa-pct-028", type: "mcq", difficulty: "medium", log: LOG,
          stem: "Two numbers are 20% and 50% more than a third number. What percentage of the second number is the first?",
          options: ["70%", "75%", "80%", "85%"], answer: 2,
          solution: "Take the third number as 100. The first is 120 and the second is 150.\n120 / 150 × 100 = **80%**.",
        },
        {
          id: "qa-pct-029", type: "tita", difficulty: "medium", log: LOG,
          stem: "A company's revenue was ₹80 crore in 2024. It grew by 25% in 2025 and then fell by 10% in 2026. What was its revenue in 2026, in ₹ crore?",
          answer: 90,
          solution: "80 × 1.25 = 100 in 2025.\n100 × 0.90 = **90** in 2026.",
        },
        {
          id: "qa-pct-030", type: "mcq", difficulty: "medium", log: LOG,
          stem: "In a firm, 60% of employees are men. 25% of the men and 40% of the women are graduates. What percentage of all employees are graduates?",
          options: ["30%", "31%", "32.5%", "35%"], answer: 1,
          solution: "Take 100 employees: 60 men and 40 women.\nGraduates = 25% of 60 + 40% of 40 = 15 + 16 = 31, which is **31%**.",
        },
      ],
    },
    {
      n: 4,
      questions: [
        {
          id: "qa-pct-031", type: "mcq", difficulty: "medium", log: LOG,
          stem: "Asha's salary is 25% more than Bala's, and Bala's salary is 20% more than Chitra's. If Chitra earns ₹40,000 a month, how much does Asha earn?",
          options: ["₹56,000", "₹58,000", "₹60,000", "₹62,500"], answer: 2,
          solution: "Bala earns 40,000 × 1.20 = ₹48,000.\nAsha earns 48,000 × 1.25 = **₹60,000**.\nIn one step: 40,000 × 1.2 × 1.25 = 60,000.",
        },
        {
          id: "qa-pct-032", type: "tita", difficulty: "medium", log: LOG,
          stem: "A number is increased by 10%, the result is decreased by 10%, and that result is increased by 20%. The final value is 2,376. What was the original number?",
          answer: 2000,
          solution: "Combined multiplier = 1.1 × 0.9 × 1.2 = 1.188.\nOriginal = 2,376 / 1.188 = **2,000**.",
        },
        {
          id: "qa-pct-033", type: "mcq", difficulty: "medium", log: LOG,
          stem: "For a tea stall, milk makes up 60% of the cost of a cup and tea leaves the other 40%. The price of milk rises by 30% and the price of tea leaves falls by 10%. By what percentage does the cost of a cup change?",
          options: ["Rises by 10%", "Rises by 14%", "Rises by 20%", "Rises by 22%"], answer: 1,
          solution: "Take the cost of a cup as 100: milk 60 and tea leaves 40.\nNew cost = 60 × 1.3 + 40 × 0.9 = 78 + 36 = 114.\nThe cost **rises by 14%**. A weighted shortcut: 0.6 × 30 − 0.4 × 10 = 14.",
        },
        {
          id: "qa-pct-034", type: "tita", difficulty: "medium", log: LOG,
          stem: "In a town, 35% of the population are children. Of the adults, 55% are men. If there are 6,435 adult women, what is the town's population?",
          answer: 22000,
          solution: "Adults are 65% of the population, and women are 45% of adults.\nSo adult women = 0.65 × 0.45 = 29.25% of the population.\nPopulation = 6,435 / 0.2925 = **22,000**.",
        },
        {
          id: "qa-pct-035", type: "mcq", difficulty: "medium", log: LOG,
          stem: "Ravi spends 30% of his income on rent, 20% of what remains on food and 25% of what is then left on travel. He saves the remaining ₹16,800. What is his income?",
          options: ["₹36,000", "₹40,000", "₹42,000", "₹48,000"], answer: 1,
          solution: "After rent he has 70% left; after food, 80% of that; after travel, 75% of that.\nSavings = 0.7 × 0.8 × 0.75 = 0.42 of income.\nIncome = 16,800 / 0.42 = **₹40,000**.",
        },
        {
          id: "qa-pct-036", type: "tita", difficulty: "medium", log: LOG,
          stem: "A town's population rises by 5% in the first year, falls by 4% in the second and rises by 10% in the third. At the end of the third year it is 55,440. What was it at the start?",
          answer: 50000,
          solution: "Combined multiplier = 1.05 × 0.96 × 1.10 = 1.1088.\nStarting population = 55,440 / 1.1088 = **50,000**.",
        },
        {
          id: "qa-pct-037", type: "mcq", difficulty: "medium", log: LOG,
          stem: "The radius of a circle is increased by 10%. By what percentage does its area increase?",
          options: ["10%", "20%", "21%", "22%"], answer: 2,
          solution: "Area depends on the square of the radius, so the multiplier is 1.1 × 1.1 = 1.21.\nThe area **increases by 21%**. With the formula: 10 + 10 + (10 × 10) / 100 = 21%.",
        },
        {
          id: "qa-pct-038", type: "mcq", difficulty: "medium", log: LOG,
          stem: "In a quiz, Arjun scores 20% more than Bhavya, and Bhavya scores 20% less than Charu. If Charu scores 250, what does Arjun score?",
          options: ["230", "240", "250", "260"], answer: 1,
          solution: "Bhavya scores 250 × 0.8 = 200.\nArjun scores 200 × 1.2 = **240**.\nNote that +20% and −20% do not cancel: 250 × 0.8 × 1.2 = 240, not 250.",
        },
        {
          id: "qa-pct-039", type: "tita", difficulty: "medium", log: LOG, unit: "%",
          stem: "A shop sold ₹80 lakh of goods in a year, 45% of it online. The next year its online sales rose by 20% and its offline sales fell by 10%. By what percentage did its total sales change?",
          answer: 3.5,
          solution: "Online: 45% of 80 = ₹36 lakh, which becomes 36 × 1.2 = 43.2.\nOffline: 55% of 80 = ₹44 lakh, which becomes 44 × 0.9 = 39.6.\nNew total = 82.8 lakh, a change of 2.8 / 80 × 100 = **3.5%** (a rise).",
        },
        {
          id: "qa-pct-040", type: "mcq", difficulty: "medium", log: LOG,
          stem: "The price of a product is cut by 25%. By what percentage must the new price be raised to bring it back to the original price?",
          options: ["25%", "30%", "33.33%", "40%"], answer: 2,
          solution: "Take the original price as 100; the new price is 75.\nTo get back to 100, it must rise by 25 on a base of 75: 25 / 75 × 100 = **33.33%**.\nShortcut: r / (100 − r) × 100 = 25 / 75 × 100.",
        },
      ],
    },
    {
      n: 5,
      questions: [
        {
          id: "qa-pct-041", type: "tita", difficulty: "hard", log: LOG,
          stem: "Mira earns 40% more than Neel. Mira spends 70% of her income and Neel spends 60% of his. If Mira saves ₹6,000 a year more than Neel, what is Neel's annual income in rupees?",
          answer: 300000,
          solution: "Let Neel's income be N. Mira's income is 1.4N.\nMira saves 30% of 1.4N = 0.42N; Neel saves 40% of N = 0.40N.\nThe difference 0.02N = 6,000, so N = **₹3,00,000**.",
        },
        {
          id: "qa-pct-042", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A 40 kg alloy is 30% copper by weight. How much pure copper must be added to make it 40% copper?",
          options: ["6 kg", "6⅔ kg", "7 kg", "8 kg"], answer: 1,
          solution: "Copper now = 30% of 40 = 12 kg. Let c kg of copper be added.\n(12 + c) / (40 + c) = 0.4, so 12 + c = 16 + 0.4c, which gives 0.6c = 4.\nc = 4 / 0.6 = **6⅔ kg**.",
        },
        {
          id: "qa-pct-043", type: "tita", difficulty: "hard", log: LOG, unit: "%",
          stem: "Two successive discounts, 20% followed by x%, are together equal to a single discount of 32%. What is x?",
          answer: 15,
          solution: "After both discounts the customer pays 68% of the price.\nSo 0.80 × (1 − x/100) = 0.68, giving 1 − x/100 = 0.85.\nx = **15**.",
        },
        {
          id: "qa-pct-044", type: "mcq", difficulty: "hard", log: LOG,
          stem: "In a two-candidate election, 10% of registered voters did not vote and 10% of the votes cast were invalid. The winner received 60% of the valid votes and won by 4,860 votes. How many registered voters are there?",
          options: ["27,000", "30,000", "32,400", "36,000"], answer: 1,
          solution: "Valid votes = 90% of 90% of voters = 0.81V.\nThe winner got 60% and the loser 40% of valid votes, so the margin is 20% of valid votes = 0.162V.\n0.162V = 4,860, so V = **30,000**.",
        },
        {
          id: "qa-pct-045", type: "tita", difficulty: "hard", log: LOG,
          stem: "After a 20% fall in the price of rice, a family can buy 5 kg more rice for ₹600. What was the original price per kg, in rupees?",
          answer: 30,
          solution: "Let the original price be p. The new price is 0.8p.\nKilograms bought: 600 / 0.8p − 600 / p = 5.\n600/p × (1.25 − 1) = 5, so 150/p = 5 and p = **₹30** per kg.\nCheck: at ₹30, ₹600 buys 20 kg; at ₹24 it buys 25 kg.",
        },
        {
          id: "qa-pct-046", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A salary is raised by r% and then by r% again. The total increase is 44%. What is r?",
          options: ["18", "20", "22", "22.5"], answer: 1,
          solution: "(1 + r/100)² = 1.44, so 1 + r/100 = 1.2.\nr = **20**. Check: 20 + 20 + (20 × 20) / 100 = 44%.",
        },
        {
          id: "qa-pct-047", type: "tita", difficulty: "hard", log: LOG, unit: "%",
          stem: "A trader marks goods 40% above cost price and then gives a 15% discount on the marked price. What is the profit as a percentage of cost?",
          answer: 19,
          solution: "Take the cost as 100. Marked price = 140.\nSelling price = 140 × 0.85 = 119.\nProfit = **19%** of cost.",
        },
        {
          id: "qa-pct-048", type: "mcq", difficulty: "hard", log: LOG,
          stem: "In a town, 60% of adults are literate. 70% of the men and 50% of the women are literate. What percentage of the town's adults are men?",
          options: ["40%", "45%", "50%", "55%"], answer: 2,
          solution: "Let the share of men be m. Then 0.7m + 0.5(1 − m) = 0.6.\n0.2m = 0.1, so m = 0.5.\nMen are **50%** of the adults.",
        },
        {
          id: "qa-pct-049", type: "tita", difficulty: "hard", log: LOG, unit: "kg",
          stem: "Fresh grapes are 90% water by weight, and raisins made from them are 20% water. How many kg of raisins can be made from 40 kg of fresh grapes?",
          answer: 5,
          solution: "Only water is lost in drying, so the dry matter stays the same.\nDry matter in the grapes = 10% of 40 = 4 kg.\nIn raisins, dry matter is 80% of the weight, so raisins = 4 / 0.8 = **5 kg**.",
        },
        {
          id: "qa-pct-050", type: "mcq", difficulty: "hard", log: LOG,
          stem: "If x increases by 20% and y decreases by 20%, by what percentage does x²y change?",
          options: ["Increases by 12%", "Increases by 15.2%", "Increases by 16%", "Decreases by 4%"], answer: 1,
          solution: "Multiplier = 1.2² × 0.8 = 1.44 × 0.8 = 1.152.\nx²y **increases by 15.2%**.",
        },
      ],
    },
    {
      n: 6,
      questions: [
        {
          id: "qa-pct-051", type: "tita", difficulty: "hard", log: LOG,
          stem: "Arun's salary was cut by 20% and later raised by 25%. Bina's salary was raised by 20% and later cut by 25%. They now earn the same. If Arun's original salary was ₹45,000, what was Bina's original salary in rupees?",
          answer: 50000,
          solution: "Arun now earns 45,000 × 0.8 × 1.25 = ₹45,000 (the two changes cancel).\nBina's multiplier is 1.2 × 0.75 = 0.9, so 0.9 × B = 45,000.\nB = **₹50,000**.",
        },
        {
          id: "qa-pct-052", type: "mcq", difficulty: "hard", log: LOG,
          stem: "In an exam, 65% of students passed English, 60% passed Maths and 25% failed both. What percentage passed both?",
          options: ["45%", "50%", "55%", "60%"], answer: 1,
          solution: "Failed English = 35%, failed Maths = 40%, failed both = 25%.\nFailed at least one = 35 + 40 − 25 = 50%.\nPassed both = 100 − 50 = **50%**.",
        },
        {
          id: "qa-pct-053", type: "tita", difficulty: "hard", log: LOG, unit: "%",
          stem: "A shop raises the price of a product by 25%, and the number of units it sells falls by 16%. By what percentage does its revenue from the product change?",
          answer: 5,
          solution: "Revenue multiplier = 1.25 × 0.84 = 1.05.\nRevenue **rises by 5%**.",
        },
        {
          id: "qa-pct-054", type: "mcq", difficulty: "hard", log: LOG,
          stem: "20% of a equals 30% of b, and 40% of b equals 50% of c. What percentage of c is a?",
          options: ["150%", "166.67%", "187.5%", "200%"], answer: 2,
          solution: "0.2a = 0.3b gives a = 1.5b. 0.4b = 0.5c gives b = 1.25c.\nSo a = 1.5 × 1.25c = 1.875c.\na is **187.5%** of c.",
        },
        {
          id: "qa-pct-055", type: "tita", difficulty: "hard", log: LOG, unit: "litres",
          stem: "A 60-litre solution is 25% alcohol. How many litres of pure alcohol must be added to make it 40% alcohol?",
          answer: 15,
          solution: "Alcohol now = 15 L. Let x L be added.\n(15 + x) / (60 + x) = 0.4, so 15 + x = 24 + 0.4x and 0.6x = 9.\nx = **15 litres**.",
        },
        {
          id: "qa-pct-056", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A village's population grows by 25% each year, but at the end of each year 4% of the new population moves away. If the population is 15,000 now, what will it be after 2 years?",
          options: ["21,000", "21,600", "22,500", "22,800"], answer: 1,
          solution: "Each year's multiplier = 1.25 × 0.96 = 1.2.\nAfter 2 years: 15,000 × 1.2 × 1.2 = **21,600**.",
        },
        {
          id: "qa-pct-057", type: "tita", difficulty: "hard", log: LOG, unit: "%",
          stem: "Three successive discounts of 10%, 20% and 25% are equal to what single discount (in %)?",
          answer: 46,
          solution: "The buyer pays 0.9 × 0.8 × 0.75 = 0.54 of the price.\nSingle discount = **46%**.",
        },
        {
          id: "qa-pct-058", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A man saves 25% of his income. His income rises by 10% and his spending rises by 20%. What happens to his savings?",
          options: ["Fall by 10%", "Fall by 15%", "Fall by 20%", "Rise by 5%"], answer: 2,
          solution: "Take income as 100: spending 75, savings 25.\nNew income 110, new spending 90, new savings 20.\nSavings **fall by 20%** (5 on a base of 25).",
        },
        {
          id: "qa-pct-059", type: "tita", difficulty: "hard", log: LOG,
          stem: "In a three-candidate election, 10% of the votes cast were invalid. Of the valid votes, A got 45%, B 35% and C the rest. A got 8,100 more votes than C. How many votes were cast?",
          answer: 36000,
          solution: "Valid votes = 0.9V. C got 100 − 45 − 35 = 20% of valid votes.\nA − C = 25% of 0.9V = 0.225V = 8,100.\nV = **36,000**.",
        },
        {
          id: "qa-pct-060", type: "mcq", difficulty: "hard", log: LOG,
          stem: "The length of a rectangle is increased by 20% and its breadth decreased by 10%. By roughly what percentage must the new length now be reduced to bring the area back to the original?",
          options: ["7.41%", "8%", "8.5%", "9.26%"], answer: 0,
          solution: "Area multiplier after the changes = 1.2 × 0.9 = 1.08.\nTo get back to 1, the length must be multiplied by 1/1.08 ≈ 0.9259.\nThat is a cut of about **7.41%**.",
        },
      ],
    },
    {
      n: 7,
      questions: [
        {
          id: "qa-pct-061", type: "tita", difficulty: "medium", log: LOG, unit: "%",
          stem: "A grocer mixes rice costing ₹40 a kg with rice costing ₹60 a kg and sells the mixture at ₹55 a kg, making a 10% profit. What percentage of the mixture is the cheaper rice?",
          answer: 50,
          solution: "Cost price of the mixture = 55 / 1.1 = ₹50 a kg.\nBy alligation, cheaper : costlier = (60 − 50) : (50 − 40) = 1 : 1.\nThe cheaper rice is **50%** of the mixture.",
        },
        {
          id: "qa-pct-062", type: "mcq", difficulty: "medium", log: LOG,
          stem: "In a class, there are 25% more girls than boys. 20% of the boys and 40% of the girls wear spectacles. What percentage of the class wears spectacles?",
          options: ["30%", "31.11%", "32%", "33.33%"], answer: 1,
          solution: "Take 4 boys and 5 girls (25% more girls).\nWith spectacles: 20% of 4 = 0.8 and 40% of 5 = 2, total 2.8 out of 9.\n2.8 / 9 × 100 = **31.11%**.",
        },
        {
          id: "qa-pct-063", type: "tita", difficulty: "easy", log: LOG,
          stem: "An investment rose 30% in its first year and fell 30% in its second. At the end of the second year it was worth ₹45,500. How much was invested, in rupees?",
          answer: 50000,
          solution: "Multiplier = 1.3 × 0.7 = 0.91.\nAmount invested = 45,500 / 0.91 = **₹50,000**.",
        },
        {
          id: "qa-pct-064", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A number is increased by p% and the result is decreased by p%. The net change is a fall of 4%. What is p?",
          options: ["10", "16", "20", "25"], answer: 2,
          solution: "Net change = p − p − p²/100 = −p²/100.\np²/100 = 4, so p² = 400 and p = **20**.",
        },
        {
          id: "qa-pct-065", type: "tita", difficulty: "medium", log: LOG, unit: "%",
          stem: "The price of sugar rises by 25%, and a family's spending on sugar rises by 10%. By what percentage did the family cut its sugar consumption?",
          answer: 12,
          solution: "Quantity multiplier = 1.10 / 1.25 = 0.88.\nConsumption fell by **12%**.",
        },
        {
          id: "qa-pct-066", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A's income is 60% of B's. B spends 75% of his income, and A saves 50% of hers. What is the ratio of A's savings to B's savings?",
          options: ["5 : 6", "6 : 5", "3 : 2", "4 : 5"], answer: 1,
          solution: "Take B's income as 100: B saves 25.\nA's income is 60 and she saves 30.\nRatio = 30 : 25 = **6 : 5**.",
        },
        {
          id: "qa-pct-067", type: "tita", difficulty: "medium", log: LOG,
          stem: "When 20% of a first number is added to a second number, the second number increases by 30%. If the first number is 300, what is the second number?",
          answer: 200,
          solution: "20% of the first number equals 30% of the second: 0.2 × 300 = 0.3 × b.\n60 = 0.3b, so b = **200**.",
        },
        {
          id: "qa-pct-068", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A 20 kg batch of fresh mushrooms is 95% water. After drying, the mushrooms are 75% water. What do they weigh now?",
          options: ["3 kg", "4 kg", "5 kg", "6 kg"], answer: 1,
          solution: "Dry matter = 5% of 20 = 1 kg, and it does not change.\nAfter drying it is 25% of the weight, so the weight = 1 / 0.25 = **4 kg**.",
        },
        {
          id: "qa-pct-069", type: "tita", difficulty: "hard", log: LOG,
          stem: "In a town, 52% of adults are men. 60% of the men and 45% of the women voted, and 13,200 votes were cast in all. How many adults live in the town?",
          answer: 25000,
          solution: "Share of adults who voted = 0.52 × 0.60 + 0.48 × 0.45 = 0.312 + 0.216 = 0.528.\nAdults = 13,200 / 0.528 = **25,000**.",
        },
        {
          id: "qa-pct-070", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A price is raised by 10% and then by 20%. What discount on the new price brings it back to the original price?",
          options: ["24.24%", "25%", "30%", "32%"], answer: 0,
          solution: "After both increases the price is 1.1 × 1.2 = 1.32 times the original.\nThe discount needed is 1 − 1/1.32 = 0.32/1.32 ≈ **24.24%**.",
        },
      ],
    },
  ],
};
