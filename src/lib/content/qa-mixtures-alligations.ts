// QA › Arithmetic › Mixtures and alligations. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-19", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaMixturesAlligations: ChapterContent = {
  section: "qa",
  chapter: "mixtures-alligations",
  note: {
    title: "Mixtures and alligations for CAT: the alligation rule, replacement and worked examples",
    titleTag: "Mixtures and alligations for CAT: rule, shortcuts, examples",
    metaDescription: "A short, original CAT note on mixtures and alligations: the alligation rule, mixing by ratio, adding water or pure substance, repeated replacement, and alligation in interest, speed and profit questions, with worked examples and practice sets.",
    intro: "Mixture questions look different each time: rice at two prices, milk and water, alloys, even money lent at two rates. Underneath, nearly all of them are weighted averages. Once you can find a weighted average quickly, and run it backwards with the alligation rule, this chapter becomes some of the fastest marks in CAT arithmetic.",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    body: [
      { kind: "h2", text: "A mixture is a weighted average" },
      { kind: "formula", text: "Mean = (q₁c₁ + q₂c₂) ÷ (q₁ + q₂)", note: "20 kg at ₹30 and 30 kg at ₹45: (600 + 1,350) ÷ 50 = ₹39 a kg." },
      { kind: "p", text: "Here q is the quantity of each part and c its price, strength or concentration. The mixture's value always lies between the two, closer to the larger quantity." },

      { kind: "h2", text: "The alligation rule" },
      { kind: "formula", text: "Cheaper : dearer = (dearer − mean) : (mean − cheaper)", note: "Rice at ₹40 and ₹60 to make ₹52: (60 − 52) : (52 − 40) = 8 : 12 = 2 : 3." },
      { kind: "p", text: "Use it when you know the two values and the mean, and want the ratio. Write the two values on top, the mean in the middle, and cross-subtract." },
      {
        kind: "example",
        title: "Worked example",
        text: "In a class, boys average 60 marks and girls average 75. The class average is 66. What percentage of the class are boys?",
        solution: "Boys : girls = (75 − 66) : (66 − 60) = 9 : 6 = 3 : 2.\nBoys = 3/5 = **60%**.",
      },
      { kind: "tip", text: "Water costs nothing, so treat it as an ingredient priced at 0. Pure substance is 100% strength." },

      { kind: "h2", text: "Adding water or pure substance" },
      { kind: "p", text: "Keep the part that doesn't change fixed. When water is added, the amount of milk stays the same. When pure acid is added, the amount of water stays the same." },
      {
        kind: "example",
        title: "Worked example",
        text: "30 litres of milk and water are in the ratio 7 : 3. How much water must be added to make the ratio 3 : 2?",
        solution: "Milk = 21 litres and stays fixed. For 3 : 2, water must be 21 × 2/3 = 14 litres.\nWater to add = 14 − 9 = **5 litres**.",
      },

      { kind: "h2", text: "Repeated replacement" },
      { kind: "formula", text: "Pure left after n rounds = initial × (1 − x/C)ⁿ", note: "C is the container's volume and x the amount removed and replaced each time. 40 litres of milk, 4 litres replaced with water twice: 40 × 0.9² = 32.4 litres." },
      { kind: "tip", text: "The formula works only when the same amount is removed each time and the container is topped back up to full." },

      { kind: "h2", text: "Alligation outside mixtures" },
      {
        kind: "table",
        headers: ["Situation", "The two values", "The mean"],
        rows: [
          ["Money lent at two rates", "The two interest rates", "Overall rate on the whole sum"],
          ["Journey at two speeds", "The two speeds", "Average speed (ratio found is of time)"],
          ["Goods sold at two profit rates", "The two profit percentages", "Overall profit percentage"],
          ["Two groups' scores", "The two group averages", "Combined average"],
        ],
      },
      { kind: "tip", text: "With speeds, the alligation ratio is the ratio of times, not distances, because average speed is weighted by time." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Check the mean lies between the two values. If it doesn't, you've mixed up a cost and a selling price.",
          "When there's a profit, convert the selling price to cost price before you allegate.",
          "Fix the quantity that doesn't change when something is added.",
          "For repeated replacement, use (1 − x/C)ⁿ, not a simple subtraction.",
          "For speeds, alligation gives the ratio of times.",
        ],
      },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "qa-mix-001", type: "mcq", difficulty: "easy", log: LOG, stem: "Rice costing ₹40 a kg is mixed with rice costing ₹60 a kg to get a mixture worth ₹52 a kg. In what ratio are the cheaper and dearer rice mixed?", options: ["3 : 2", "2 : 3", "1 : 2", "3 : 4"], answer: 1, solution: "Cheaper : dearer = (60 − 52) : (52 − 40) = 8 : 12 = **2 : 3**." },
        { id: "qa-mix-002", type: "tita", difficulty: "easy", log: LOG, stem: "30 litres of a mixture has milk and water in the ratio 7 : 3. How many litres of water must be added to make the ratio 3 : 2?", answer: 5, unit: "litres", solution: "Milk = 21 L and stays fixed; water now = 9 L.\nFor 3 : 2, water = 21 × 2/3 = 14 L. Add 14 − 9 = **5 litres**." },
        { id: "qa-mix-003", type: "tita", difficulty: "easy", log: LOG, stem: "20 kg of pulses at ₹30 a kg are mixed with 30 kg at ₹45 a kg. What is the cost of the mixture per kg, in rupees?", answer: 39, solution: "(20 × 30 + 30 × 45)/50 = (600 + 1,350)/50 = **₹39**." },
        { id: "qa-mix-004", type: "tita", difficulty: "easy", log: LOG, stem: "A can holds 40 litres of pure milk. 4 litres are taken out and replaced with water. This is done once more. How many litres of milk are now in the can?", answer: 32.4, unit: "litres", solution: "Milk left = 40 × (1 − 4/40)² = 40 × 0.81 = **32.4 litres**." },
        { id: "qa-mix-005", type: "tita", difficulty: "easy", log: LOG, stem: "12 kg of an alloy with copper and zinc in the ratio 3 : 1 is melted with 18 kg of another alloy with copper and zinc in the ratio 1 : 2. What percentage of the new alloy is copper?", answer: 50, unit: "%", solution: "Copper = 12 × 3/4 + 18 × 1/3 = 9 + 6 = 15 kg out of 30 kg.\nCopper = **50%**." },
        { id: "qa-mix-006", type: "mcq", difficulty: "easy", log: LOG, stem: "Milk costs ₹60 a litre. In what ratio must water be mixed with milk so that the mixture is worth ₹45 a litre?", options: ["1 : 4", "1 : 3", "1 : 2", "3 : 4"], answer: 1, solution: "Water costs ₹0. Water : milk = (60 − 45) : (45 − 0) = 15 : 45 = **1 : 3**." },
        { id: "qa-mix-007", type: "tita", difficulty: "easy", log: LOG, stem: "40 litres of a solution is 25% acid. How many litres of pure acid must be added to make it 40% acid?", answer: 10, unit: "litres", solution: "Acid now = 10 L. After adding x: (10 + x)/(40 + x) = 0.4, so 10 + x = 16 + 0.4x, giving 0.6x = 6.\nx = **10 litres**." },
        { id: "qa-mix-008", type: "tita", difficulty: "easy", log: LOG, stem: "In a class, boys average 60 marks and girls average 75. The class average is 66. What percentage of the class are boys?", answer: 60, unit: "%", solution: "Boys : girls = (75 − 66) : (66 − 60) = 9 : 6 = 3 : 2.\nBoys = 3/5 = **60%**." },
        { id: "qa-mix-009", type: "tita", difficulty: "easy", log: LOG, stem: "Tea costing ₹200 a kg and ₹250 a kg is mixed in the ratio 3 : 2 and the mixture is sold at ₹264 a kg. What is the profit percentage?", answer: 20, unit: "%", solution: "Cost = (3 × 200 + 2 × 250)/5 = 1,100/5 = ₹220 a kg.\nProfit = 44/220 = **20%**." },
        { id: "qa-mix-010", type: "tita", difficulty: "easy", log: LOG, stem: "A trader sells 50 kg of sugar, part at a 10% profit and the rest at a 20% profit. His overall profit is 16%. How many kg did he sell at a 10% profit?", answer: 20, unit: "kg", solution: "10% part : 20% part = (20 − 16) : (16 − 10) = 4 : 6 = 2 : 3.\n10% part = 50 × 2/5 = **20 kg**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "qa-mix-011", type: "tita", difficulty: "medium", log: LOG, stem: "A vessel holds 80 litres of pure juice. 8 litres are drawn off and replaced with water, and this is done three times in all. How many litres of juice are left?", answer: 58.32, unit: "litres", solution: "Juice left = 80 × (1 − 8/80)³ = 80 × 0.729 = **58.32 litres**." },
        { id: "qa-mix-012", type: "mcq", difficulty: "medium", log: LOG, stem: "Vessel A has milk and water in the ratio 3 : 1 and vessel B in the ratio 5 : 3. Equal quantities from both are mixed. What is the ratio of milk to water in the result?", options: ["8 : 4", "11 : 5", "15 : 7", "4 : 1"], answer: 1, solution: "Take 1 litre of each. Milk = 3/4 + 5/8 = 11/8; water = 1/4 + 3/8 = 5/8.\nRatio = **11 : 5**." },
        { id: "qa-mix-013", type: "mcq", difficulty: "medium", log: LOG, stem: "Mixture A is 60% milk and mixture B is 35% milk. In what ratio must A and B be mixed to get a mixture that is 50% milk?", options: ["2 : 3", "3 : 2", "1 : 1", "5 : 3"], answer: 1, solution: "A : B = (50 − 35) : (60 − 50) = 15 : 10 = **3 : 2**." },
        { id: "qa-mix-014", type: "tita", difficulty: "medium", log: LOG, stem: "A man covers 100 km in 4 hours, partly by bike at 30 km/h and the rest on foot at 10 km/h. How many km did he cover by bike?", answer: 90, unit: "km", solution: "Average speed = 25 km/h. Time on bike : on foot = (25 − 10) : (30 − 25) = 3 : 1, so 3 hours by bike.\nDistance by bike = 3 × 30 = **90 km**." },
        { id: "qa-mix-015", type: "tita", difficulty: "medium", log: LOG, stem: "60 litres of a mixture has alcohol and water in the ratio 2 : 1. How many litres of water must be added so that alcohol is 50% of the mixture?", answer: 20, unit: "litres", solution: "Alcohol = 40 L and stays fixed. For 50%, total = 80 L.\nWater to add = 80 − 60 = **20 litres**." },
        { id: "qa-mix-016", type: "tita", difficulty: "medium", log: LOG, stem: "₹10,000 is lent, part at 8% and the rest at 12% simple interest a year. The total interest for one year is ₹1,040. How much was lent at 8%, in rupees?", answer: 4000, solution: "Overall rate = 1,040/10,000 = 10.4%.\n8% part : 12% part = (12 − 10.4) : (10.4 − 8) = 1.6 : 2.4 = 2 : 3.\nAt 8% = 10,000 × 2/5 = **₹4,000**." },
        { id: "qa-mix-017", type: "mcq", difficulty: "medium", log: LOG, stem: "A container is full of a 20% sugar solution. Part of it is taken out and replaced with a 40% sugar solution, and the result is 26% sugar. What fraction of the solution was replaced?", options: ["1/4", "3/10", "1/3", "2/5"], answer: 1, solution: "Kept : replaced = (40 − 26) : (26 − 20) = 14 : 6 = 7 : 3.\nReplaced = **3/10**." },
        { id: "qa-mix-018", type: "tita", difficulty: "medium", log: LOG, stem: "Three grades of rice costing ₹50, ₹60 and ₹80 a kg are mixed in the ratio 2 : 3 : 5. The mixture is sold at ₹85 a kg. What is the profit percentage?", answer: 25, unit: "%", solution: "Cost = (2 × 50 + 3 × 60 + 5 × 80)/10 = 680/10 = ₹68 a kg.\nProfit = 17/68 = **25%**." },
        { id: "qa-mix-019", type: "tita", difficulty: "medium", log: LOG, stem: "A milkman sells a milk-and-water mixture at the cost price of pure milk and makes a 25% profit. Water costs him nothing. What percentage of the mixture is water?", answer: 20, unit: "%", solution: "For every 4 litres of milk he pays for, he sells 5 litres (a 25% gain), so 1 litre in 5 is water.\nWater = **20%**." },
        { id: "qa-mix-020", type: "tita", difficulty: "medium", log: LOG, stem: "A container is full of pure milk. 9 litres are removed and replaced with water, and this is done once more. Milk and water are now in the ratio 16 : 9. What is the capacity of the container, in litres?", answer: 45, unit: "litres", solution: "Milk fraction left = 16/25 = (1 − 9/C)², so 1 − 9/C = 4/5 and 9/C = 1/5.\nC = **45 litres**." },
      ],
    },
  ],
};
