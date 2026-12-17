// QA › Arithmetic › Averages. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-17", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaAverages: ChapterContent = {
  section: "qa",
  chapter: "averages",
  note: {
    title: "Averages for CAT: simple and weighted averages, shortcuts and worked examples",
    titleTag: "Averages for CAT: concepts, shortcuts and examples",
    metaDescription: "A short, original CAT note on averages: the sum method, weighted averages, adding, removing and replacing items, consecutive numbers, correcting a wrong entry and average speed, with worked examples and graded practice sets.",
    intro: "Averages are among the quickest marks in CAT arithmetic, and the same idea sits inside mixtures, data interpretation and time, speed and distance. Almost every question gives way once you switch from the average to the total. This note covers the rules, the shortcuts worth knowing and the common traps, then hands you to the practice sets.",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    body: [
      { kind: "h2", text: "The sum method" },
      { kind: "formula", text: "Average = sum of items ÷ number of items, so sum = average × number", note: "Five numbers average 24, so they add up to 120." },
      { kind: "p", text: "When something is added, removed or changed, work with totals rather than averages. Find the total before, the total after, and the difference is the item you want." },
      {
        kind: "example",
        title: "Worked example",
        text: "Five numbers average 24. One number is removed and the remaining four average 22. Which number was removed?",
        solution: "Total before = 5 × 24 = 120. Total after = 4 × 22 = 88.\nThe removed number is 120 − 88 = **32**.",
      },

      { kind: "h2", text: "Adding or replacing an item" },
      { kind: "formula", text: "New item = old average + (new count × change in average)", note: "30 students average 40 kg; with the teacher the average of 31 people rises by 1 kg. Teacher = 40 + 31 × 1 = 71 kg." },
      { kind: "formula", text: "Replacing one item: new item = old item + (count × change in average)", note: "8 people; one weighing 65 kg is replaced and the average rises 2.5 kg. Newcomer = 65 + 8 × 2.5 = 85 kg." },
      { kind: "tip", text: "When an item joins, multiply the change by the new count. When an item is swapped, the count stays the same." },

      { kind: "h2", text: "Weighted average" },
      { kind: "formula", text: "Weighted average = (n₁a₁ + n₂a₂ + …) ÷ (n₁ + n₂ + …)", note: "40 students averaging 60 and 60 students averaging 70: (2,400 + 4,200) ÷ 100 = 66." },
      { kind: "p", text: "The combined average always lies between the group averages, closer to the bigger group. This is the idea behind alligation, covered in the mixtures chapter." },

      { kind: "h2", text: "Useful results" },
      {
        kind: "table",
        headers: ["Situation", "Result", "Example"],
        rows: [
          ["First n natural numbers", "Average = (n + 1)/2", "First 20 → 10.5"],
          ["Numbers in arithmetic progression", "Average = (first + last)/2 = the middle term", "27 is the average of 25, 27, 29"],
          ["Every item × k, then + c", "New average = k × old average + c", "Average 15, × 3 then + 2 → 47"],
          ["A wrong entry corrected", "New average = old average + (correct − wrong)/count", "60 items, 92 entered as 32 → +1"],
        ],
      },

      { kind: "h2", text: "Average speed" },
      { kind: "formula", text: "Average speed = total distance ÷ total time", note: "For equal distances at speeds a and b, average speed = 2ab/(a + b). 60 km at 30 km/h and 60 km at 60 km/h: 2 × 30 × 60/90 = 40 km/h, not 45." },
      { kind: "tip", text: "Average speed is not the average of the speeds unless the times spent at each speed are equal." },

      { kind: "h2", text: "Overlapping groups" },
      { kind: "p", text: "When two groups share an item, add the group totals and subtract the whole total to find the shared item. If 11 results average 50, the first six average 49 and the last six average 52, the sixth result is 294 + 312 − 550 = 56." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Convert every average into a total first.",
          "Check whether the count changes (item added or removed) or stays the same (item replaced).",
          "For weighted averages, weight by the size of each group, not equally.",
          "For average speed, divide total distance by total time.",
          "Look for an overlap: an item counted in two groups.",
        ],
      },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "qa-avg-001", type: "tita", difficulty: "easy", log: LOG, stem: "The average of five numbers is 24. When one number is removed, the average of the remaining four is 22. What number was removed?", answer: 32, solution: "Total of five = 120; total of four = 88.\nRemoved number = 120 − 88 = **32**." },
        { id: "qa-avg-002", type: "mcq", difficulty: "easy", log: LOG, stem: "What is the average of the first 20 natural numbers?", options: ["10", "10.5", "11", "21"], answer: 1, solution: "Average of 1 to n = (n + 1)/2 = 21/2 = **10.5**." },
        { id: "qa-avg-003", type: "tita", difficulty: "easy", log: LOG, stem: "The average weight of 30 students is 40 kg. When the teacher's weight is included, the average rises by 1 kg. What is the teacher's weight, in kg?", answer: 71, unit: "kg", solution: "New total = 31 × 41 = 1,271; old total = 30 × 40 = 1,200.\nTeacher = 1,271 − 1,200 = **71 kg**." },
        { id: "qa-avg-004", type: "tita", difficulty: "easy", log: LOG, stem: "A batter averages 45 runs over 10 innings. How many runs must she score in the 11th innings to raise her average to 48?", answer: 78, unit: "runs", solution: "Needed total = 11 × 48 = 528; current total = 450.\n11th innings = 528 − 450 = **78**." },
        { id: "qa-avg-005", type: "tita", difficulty: "easy", log: LOG, stem: "Section A has 40 students with an average score of 60, and section B has 60 students with an average of 70. What is the average score of all 100 students?", answer: 66, solution: "(40 × 60 + 60 × 70)/100 = (2,400 + 4,200)/100 = **66**." },
        { id: "qa-avg-006", type: "tita", difficulty: "easy", log: LOG, stem: "The average of three consecutive odd numbers is 27. What is the largest of them?", answer: 29, solution: "For consecutive odd numbers the average is the middle one: 25, 27, 29.\nLargest = **29**." },
        { id: "qa-avg-007", type: "tita", difficulty: "easy", log: LOG, stem: "The average of seven numbers is 30. The average of the first four is 28 and the average of the last four is 33. What is the fourth number?", answer: 34, solution: "The fourth number is in both groups.\n4 × 28 + 4 × 33 − 7 × 30 = 112 + 132 − 210 = **34**." },
        { id: "qa-avg-008", type: "mcq", difficulty: "easy", log: LOG, stem: "A car travels 60 km at 30 km/h and the next 60 km at 60 km/h. What is its average speed for the whole journey?", options: ["45 km/h", "40 km/h", "42 km/h", "50 km/h"], answer: 1, solution: "Time = 2 h + 1 h = 3 h for 120 km.\nAverage speed = 120/3 = **40 km/h**." },
        { id: "qa-avg-009", type: "tita", difficulty: "easy", log: LOG, stem: "When a couple married five years ago, their average age was 25. They now have a 3-year-old child. What is the average age of the family of three today?", answer: 21, unit: "years", solution: "Couple's total then = 50; now = 50 + 10 = 60.\nFamily total = 60 + 3 = 63, so the average = 63/3 = **21 years**." },
        { id: "qa-avg-010", type: "tita", difficulty: "easy", log: LOG, stem: "The average of 11 results is 50. The average of the first six is 49 and the average of the last six is 52. What is the sixth result?", answer: 56, solution: "The sixth result is in both groups.\n6 × 49 + 6 × 52 − 11 × 50 = 294 + 312 − 550 = **56**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "qa-avg-011", type: "tita", difficulty: "easy", log: LOG, stem: "The average of eight numbers is 15. Each number is multiplied by 3 and then 2 is added to it. What is the new average?", answer: 47, solution: "New average = 3 × 15 + 2 = **47**." },
        { id: "qa-avg-012", type: "tita", difficulty: "easy", log: LOG, stem: "The average monthly salary of 20 workers is ₹18,000. When the manager's salary is added, the average rises by ₹1,000. What is the manager's monthly salary, in rupees?", answer: 39000, solution: "New total = 21 × 19,000 = 3,99,000; old total = 3,60,000.\nManager = **₹39,000**." },
        { id: "qa-avg-013", type: "tita", difficulty: "easy", log: LOG, stem: "The average of four consecutive even numbers is 41. What is the smallest of them?", answer: 38, solution: "The numbers sit evenly around 41: 38, 40, 42, 44.\nSmallest = **38**." },
        { id: "qa-avg-014", type: "tita", difficulty: "easy", log: LOG, stem: "The average weight of eight people rises by 2.5 kg when one of them, who weighs 65 kg, is replaced by a new person. How much does the new person weigh, in kg?", answer: 85, unit: "kg", solution: "The total rises by 8 × 2.5 = 20 kg.\nNew person = 65 + 20 = **85 kg**." },
        { id: "qa-avg-015", type: "tita", difficulty: "easy", log: LOG, stem: "The average mark of 60 students was worked out as 64. Later it was found that one mark of 92 had been entered as 32. What is the correct average?", answer: 65, solution: "The total was short by 92 − 32 = 60, so the average rises by 60/60 = 1.\nCorrect average = **65**." },
        { id: "qa-avg-016", type: "mcq", difficulty: "easy", log: LOG, stem: "What is the average of the first 10 multiples of 7?", options: ["35", "38.5", "42", "38"], answer: 1, solution: "The multiples 7, 14, …, 70 form an arithmetic progression.\nAverage = (7 + 70)/2 = **38.5**." },
        { id: "qa-avg-017", type: "tita", difficulty: "easy", log: LOG, stem: "Three numbers are in the ratio 2 : 3 : 5 and their average is 40. What is the largest number?", answer: 60, solution: "Sum = 120 = 10x, so x = 12.\nLargest = 5 × 12 = **60**." },
        { id: "qa-avg-018", type: "tita", difficulty: "easy", log: LOG, stem: "The average of a and b is 40, of b and c is 45, and of c and a is 50. What is a?", answer: 45, solution: "a + b = 80, b + c = 90, c + a = 100. Adding: 2(a + b + c) = 270, so a + b + c = 135.\na = 135 − 90 = **45**." },
        { id: "qa-avg-019", type: "tita", difficulty: "easy", log: LOG, stem: "A shop's average daily sales from Monday to Saturday are ₹5,000. How much must it sell on Sunday for the week's daily average to be ₹5,500, in rupees?", answer: 8500, solution: "Week total needed = 7 × 5,500 = 38,500; six days = 30,000.\nSunday = **₹8,500**." },
        { id: "qa-avg-020", type: "mcq", difficulty: "easy", log: LOG, stem: "2 kg of tea costing ₹300 a kg is mixed with 3 kg costing ₹400 a kg. What is the average cost of the mixture per kg?", options: ["₹350", "₹360", "₹370", "₹340"], answer: 1, solution: "Total cost = 600 + 1,200 = 1,800 for 5 kg.\nAverage = 1,800/5 = **₹360** a kg." },
      ],
    },
  ],
};
