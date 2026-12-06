// QA › Arithmetic › Profit, loss and discount. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-06", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaProfitLossDiscount: ChapterContent = {
  section: "qa",
  chapter: "profit-loss-discount",
  note: {
    title: "Profit, loss and discount for CAT: concepts, shortcuts and worked examples",
    titleTag: "Profit, loss and discount for CAT: concepts and examples",
    metaDescription: "A short, original CAT note on profit, loss and discount: cost price, selling price and marked price, profit on cost versus profit on sale, mark-up with discount, successive discounts and false weights, with worked examples and graded practice sets.",
    intro: "Profit, loss and discount is percentages applied to buying and selling. Once you treat every step as a multiplier on the right base, most questions take two lines. This note covers the terms, the relationships CAT tests and the traps, then hands you to the chapter's practice sets.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    body: [
      { kind: "h2", text: "The three prices" },
      {
        kind: "table",
        headers: ["Term", "Meaning"],
        rows: [
          ["Cost price (CP)", "What the seller paid for the item, including any costs the question adds, such as repairs or transport"],
          ["Marked price (MP)", "The price written on the tag, also called the list price"],
          ["Selling price (SP)", "What the buyer actually pays, after any discount"],
        ],
      },
      { kind: "p", text: "**Profit and loss are measured on the cost price. Discount is measured on the marked price.** Most mistakes in this chapter come from using the wrong base." },

      { kind: "h2", text: "Profit and loss" },
      { kind: "formula", text: "Profit % = (SP − CP) / CP × 100", note: "Bought for ₹800 and sold for ₹920: profit = 120, and 120 / 800 × 100 = 15%." },
      { kind: "formula", text: "SP = CP × (1 + p/100) for a profit of p%, and SP = CP × (1 − l/100) for a loss of l%", note: "A 15% profit multiplies the cost by 1.15; a 10% loss multiplies it by 0.90." },
      { kind: "p", text: "Working backwards is the same multiplier, divided: if an item sold for ₹1,380 at a 15% profit, CP = 1,380 / 1.15 = ₹1,200." },
      { kind: "tip", text: "If a question gives profit as a percentage of the selling price, convert it first. A 20% profit on SP means SP = 100, profit = 20 and CP = 80, which is a 25% profit on cost." },

      { kind: "h2", text: "Discount and mark-up" },
      { kind: "formula", text: "SP = MP × (1 − d/100) for a discount of d%", note: "A 15% discount on a marked price of ₹2,400 gives SP = 2,400 × 0.85 = ₹2,040." },
      { kind: "p", text: "Sellers often mark the price above cost and then give a discount. Chain the two multipliers:" },
      { kind: "formula", text: "SP = CP × (1 + m/100) × (1 − d/100)", note: "Marked 40% above cost, then 25% off: 1.40 × 0.75 = 1.05, a 5% profit." },
      {
        kind: "example",
        title: "Worked example",
        text: "A shopkeeper wants a 20% profit after giving a 10% discount. How far above cost should he mark the price?",
        solution: "SP must be 1.20 × CP, and SP = 0.90 × MP. So MP = 1.20 / 0.90 × CP = 1.333 × CP. He must mark the price **33.33%** above cost.",
      },

      { kind: "h2", text: "Successive discounts" },
      { kind: "p", text: "Two discounts one after another are not added. Each applies to the price left after the one before, so multiply." },
      { kind: "formula", text: "Single equivalent of d₁% then d₂% = d₁ + d₂ − (d₁ × d₂) / 100", note: "20% then 10%: 20 + 10 − 2 = 28%, not 30%." },
      { kind: "tip", text: "This is the successive-change formula from the percentages chapter with both changes negative. The order of the discounts does not matter." },

      { kind: "h2", text: "Selling at the same price, one at a profit and one at a loss" },
      { kind: "p", text: "If two items are sold for the same price, one at x% profit and one at x% loss, the seller always makes an overall **loss** of x²/100 %. The item sold at a loss cost more, so the loss outweighs the profit." },
      {
        kind: "example",
        title: "Worked example",
        text: "Two phones are sold for ₹1,200 each, one at a 20% profit and one at a 20% loss. What is the overall result?",
        solution: "CP of the first = 1,200 / 1.2 = 1,000. CP of the second = 1,200 / 0.8 = 1,500. Total cost 2,500, total sale 2,400: a loss of 100, which is **4%** of 2,500. The shortcut gives 20² / 100 = 4%.",
      },

      { kind: "h2", text: "False weights and 'items for the price of items'" },
      { kind: "p", text: "A dealer who gives 900 g while charging for 1 kg at cost price gains on the 100 g he keeps back. His gain is measured on what he actually gave:" },
      { kind: "formula", text: "Gain % = (true weight − weight given) / weight given × 100", note: "(1,000 − 900) / 900 × 100 = 11.11%." },
      { kind: "p", text: "The same logic handles 'the cost of 15 pens equals the selling price of 12 pens': the seller gets the cost of 15 for giving 12, so the profit is 3 / 12 = 25%." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Profit and loss are on cost price; discount is on marked price.",
          "Add any repair or transport costs to the cost price.",
          "Turn every step into a multiplier and chain them.",
          "Successive discounts multiply; they never simply add.",
          "Check whether a profit is quoted on cost or on sale.",
        ],
      },
    ],
    sources: [
      { title: "NCERT textbooks (Class 7 and Class 8 Mathematics, chapter \"Comparing Quantities\")", url: "https://ncert.nic.in/textbook.php", note: "standard definitions of cost price, selling price, profit, loss and discount" },
    ],
  },
  sets: [
    {
      n: 1,
      questions: [
        {
          id: "qa-pld-001", type: "tita", difficulty: "easy", log: LOG,
          stem: "A bookseller buys a set of books for ₹800 and sells it for ₹920. What is his profit percentage?",
          answer: 15, unit: "%",
          solution: "Profit = 920 − 800 = 120.\nProfit % = 120 / 800 × 100 = **15%**.",
        },
        {
          id: "qa-pld-002", type: "tita", difficulty: "easy", log: LOG,
          stem: "A cycle bought for ₹1,250 is sold at a loss of 10%. What is the selling price in rupees?",
          answer: 1125,
          solution: "A 10% loss multiplies the cost by 0.90.\nSP = 1,250 × 0.90 = **₹1,125**.",
        },
        {
          id: "qa-pld-003", type: "tita", difficulty: "easy", log: LOG,
          stem: "A lamp is sold for ₹1,380 at a profit of 15%. What was its cost price in rupees?",
          answer: 1200,
          solution: "SP = CP × 1.15, so CP = 1,380 / 1.15 = **₹1,200**.\nCheck: 15% of 1,200 is 180, and 1,200 + 180 = 1,380.",
        },
        {
          id: "qa-pld-004", type: "tita", difficulty: "easy", log: LOG,
          stem: "A jacket is marked at ₹2,400 and sold at a discount of 15%. What does the customer pay in rupees?",
          answer: 2040,
          solution: "Discount is on the marked price: SP = 2,400 × 0.85 = **₹2,040**.",
        },
        {
          id: "qa-pld-005", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A store gives a discount of 20% followed by a further 10% on the reduced price. What single discount is this equal to?",
          options: ["28%", "30%", "27%", "25%"], answer: 0,
          solution: "Multipliers: 0.80 × 0.90 = 0.72, so the customer pays 72% of the marked price.\nThe single discount is **28%**. With the formula: 20 + 10 − (20 × 10) / 100 = 28%.",
        },
        {
          id: "qa-pld-006", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A trader marks his goods 40% above cost and then allows a discount of 25%. What is his profit percentage?",
          options: ["5%", "10%", "15%", "No profit"], answer: 0,
          solution: "SP = CP × 1.40 × 0.75 = 1.05 × CP.\nHis profit is **5%**.",
        },
        {
          id: "qa-pld-007", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The cost price of 15 pens equals the selling price of 12 pens. What is the profit percentage?",
          options: ["20%", "25%", "30%", "15%"], answer: 1,
          solution: "Let each pen cost ₹1. Then 12 pens sell for ₹15, while they cost ₹12.\nProfit = 3 on a cost of 12, which is 3 / 12 × 100 = **25%**.",
        },
        {
          id: "qa-pld-008", type: "tita", difficulty: "easy", log: LOG,
          stem: "By selling a chair for ₹640, a carpenter loses 20%. At what price in rupees should he sell it to gain 10%?",
          answer: 880,
          solution: "SP = CP × 0.80, so CP = 640 / 0.80 = 800.\nFor a 10% gain, SP = 800 × 1.10 = **₹880**.",
        },
        {
          id: "qa-pld-009", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A shopkeeper wants to make a 20% profit even after giving a 10% discount. By what percentage above cost should he mark his goods?",
          options: ["30%", "33.33%", "32%", "35%"], answer: 1,
          solution: "SP = 1.20 × CP and SP = 0.90 × MP.\nSo MP = 1.20 / 0.90 × CP = 1.3333 × CP: mark the goods **33.33%** above cost.",
        },
        {
          id: "qa-pld-010", type: "tita", difficulty: "easy", log: LOG,
          stem: "Selling a bag for ₹450 gives a loss equal to the profit made when it is sold for ₹610. What is the cost price of the bag in rupees?",
          answer: 530,
          solution: "Loss = CP − 450 and profit = 610 − CP. These are equal, so CP − 450 = 610 − CP.\n2 × CP = 1,060, so CP = **₹530**.",
        },
      ],
    },
    {
      n: 2,
      questions: [
        {
          id: "qa-pld-011", type: "tita", difficulty: "easy", log: LOG,
          stem: "A watch costs a dealer ₹640. At what price in rupees must he sell it to make a profit of 12.5%?",
          answer: 720,
          solution: "12.5% = 1/8, and 1/8 of 640 is 80.\nSP = 640 + 80 = **₹720**.",
        },
        {
          id: "qa-pld-012", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A man buys an old scooter for ₹2,500, spends ₹300 on repairs and sells it for ₹3,150. What is his profit percentage?",
          options: ["12.5%", "26%", "14%", "10%"], answer: 0,
          solution: "Repairs are part of the cost: CP = 2,500 + 300 = 2,800.\nProfit = 3,150 − 2,800 = 350, and 350 / 2,800 × 100 = **12.5%**.",
        },
        {
          id: "qa-pld-013", type: "tita", difficulty: "easy", log: LOG,
          stem: "A pair of shoes marked at ₹1,500 is sold at a discount of 18%. How many rupees of discount does the customer get?",
          answer: 270,
          solution: "Discount = 18% of 1,500 = 1,500 × 18 / 100 = **₹270**.",
        },
        {
          id: "qa-pld-014", type: "tita", difficulty: "easy", log: LOG,
          stem: "A mixer is sold for ₹1,700 at a loss of 15%. What was its cost price in rupees?",
          answer: 2000,
          solution: "SP = CP × 0.85, so CP = 1,700 / 0.85 = **₹2,000**.",
        },
        {
          id: "qa-pld-015", type: "mcq", difficulty: "easy", log: LOG,
          stem: "Three successive discounts of 10% each are equal to a single discount of:",
          options: ["30%", "27.1%", "27%", "28.1%"], answer: 1,
          solution: "The customer pays 0.9 × 0.9 × 0.9 = 0.729 of the marked price.\nThe single discount is 1 − 0.729 = 0.271, or **27.1%**.",
        },
        {
          id: "qa-pld-016", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A seller makes a profit of 20% on the selling price. What is his profit as a percentage of the cost price?",
          options: ["20%", "25%", "16.67%", "24%"], answer: 1,
          solution: "Take SP = 100. Profit = 20, so CP = 80.\nProfit on cost = 20 / 80 × 100 = **25%**.",
        },
        {
          id: "qa-pld-017", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A grocer claims to sell rice at cost price but uses a weight of 900 g in place of 1 kg. What is his gain percentage?",
          options: ["10%", "11.11%", "9.09%", "12.5%"], answer: 1,
          solution: "He is paid for 1,000 g but gives 900 g. His gain is 100 g on 900 g given.\nGain % = 100 / 900 × 100 = **11.11%**.",
        },
        {
          id: "qa-pld-018", type: "tita", difficulty: "easy", log: LOG,
          stem: "A vendor buys 20 kg of grapes at ₹60 a kg and sells all of them at ₹75 a kg. What is his total profit in rupees?",
          answer: 300,
          solution: "Profit per kg = 75 − 60 = 15.\nTotal profit = 20 × 15 = **₹300**.",
        },
        {
          id: "qa-pld-019", type: "tita", difficulty: "easy", log: LOG,
          stem: "A toy costs a shop ₹800. The shop marks it 25% above cost and then gives a discount of 8%. What is the shop's profit in rupees?",
          answer: 120,
          solution: "MP = 800 × 1.25 = 1,000. SP = 1,000 × 0.92 = 920.\nProfit = 920 − 800 = **₹120**.",
        },
        {
          id: "qa-pld-020", type: "mcq", difficulty: "easy", log: LOG,
          stem: "Two phones are sold for ₹1,200 each. One is sold at a 20% profit and the other at a 20% loss. What is the overall result?",
          options: ["No profit, no loss", "4% loss", "4% profit", "2% loss"], answer: 1,
          solution: "CP of the first = 1,200 / 1.2 = 1,000. CP of the second = 1,200 / 0.8 = 1,500.\nTotal CP = 2,500, total SP = 2,400: a loss of 100, which is 100 / 2,500 = **4% loss**.\nShortcut: x² / 100 = 20² / 100 = 4% loss.",
        },
      ],
    },
  ],
};
