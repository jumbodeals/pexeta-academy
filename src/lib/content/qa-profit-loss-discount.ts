// QA › Arithmetic › Profit, loss and discount. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-06", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };
const LOG7 = { ...LOG, written: "2026-12-09" };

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
    {
      n: 3,
      questions: [
        {
          id: "qa-pld-021", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A shopkeeper sells two lamps for ₹990 each, one at a 10% profit and the other at a 10% loss. What is his overall result?",
          options: ["No profit, no loss", "1% loss", "1% profit", "2% loss"], answer: 1,
          solution: "CP of the first = 990 / 1.1 = 900. CP of the second = 990 / 0.9 = 1,100.\nTotal CP = 2,000, total SP = 1,980: a loss of 20, which is 20 / 2,000 = **1% loss**.\nShortcut: x² / 100 = 10² / 100 = 1% loss.",
        },
        {
          id: "qa-pld-022", type: "tita", difficulty: "medium", log: LOG,
          stem: "A trader marks an article 30% above its cost price and allows a discount of 10%. His profit is ₹68. What is the cost price in rupees?",
          answer: 400,
          solution: "SP = CP × 1.30 × 0.90 = 1.17 × CP, so the profit is 17% of CP.\n17% of CP = 68, so CP = 68 / 0.17 = **₹400**.",
        },
        {
          id: "qa-pld-023", type: "tita", difficulty: "medium", log: LOG,
          stem: "A sells a bicycle to B at a 20% profit, and B sells it to C at a 10% profit. C pays ₹1,584. What did the bicycle cost A, in rupees?",
          answer: 1200,
          solution: "Chain the multipliers: C's price = A's cost × 1.20 × 1.10 = 1.32 × A's cost.\nA's cost = 1,584 / 1.32 = **₹1,200**.",
        },
        {
          id: "qa-pld-024", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A dealer buys 80 kg of rice at ₹24 a kg and 120 kg at ₹30 a kg, mixes them and sells the mixture at ₹33 a kg. What is his profit percentage, to two decimal places?",
          options: ["18.00%", "19.57%", "20.00%", "21.50%"], answer: 1,
          solution: "CP = 80 × 24 + 120 × 30 = 1,920 + 3,600 = 5,520.\nSP = 200 × 33 = 6,600. Profit = 1,080.\nProfit % = 1,080 / 5,520 × 100 = **19.57%**.",
        },
        {
          id: "qa-pld-025", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A shop makes a profit of 40% on an item. If the cost price rises by 20% and the selling price stays the same, what is the new profit percentage?",
          options: ["20%", "16.67%", "15%", "18.5%"], answer: 1,
          solution: "Take CP = 100, so SP = 140. New CP = 120.\nNew profit = 20 on a cost of 120 = **16.67%**. The trap is to subtract 20 from 40: the base has changed.",
        },
        {
          id: "qa-pld-026", type: "tita", difficulty: "medium", log: LOG,
          stem: "Selling an item at a 25% discount on its marked price gives a loss of 10%. What would the profit percentage be if it were sold at the marked price?",
          answer: 20, unit: "%",
          solution: "0.75 × MP = 0.90 × CP, so MP = 0.90 / 0.75 × CP = 1.2 × CP.\nSelling at the marked price gives a profit of **20%**.",
        },
        {
          id: "qa-pld-027", type: "tita", difficulty: "medium", log: LOG,
          stem: "A table is sold at an 8% loss. Had it been sold for ₹72 more, there would have been a 4% gain. What is its cost price in rupees?",
          answer: 600,
          solution: "Moving from an 8% loss to a 4% gain is a swing of 12% of CP.\n12% of CP = 72, so CP = **₹600**.",
        },
        {
          id: "qa-pld-028", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A store offers 'buy 4, get 1 free'. What percentage discount is this equal to?",
          options: ["20%", "25%", "16.67%", "15%"], answer: 0,
          solution: "You pay for 4 items and get 5. The free item is 1 out of the 5 you receive.\nDiscount = 1 / 5 = **20%**. The trap is 1 / 4 = 25%: the discount is measured on the full value of what you take home.",
        },
        {
          id: "qa-pld-029", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A trader cheats by 10% both ways: when buying he takes 1,100 g for the price of 1 kg, and when selling he gives 900 g for the price of 1 kg. The price per kg is the same both times. What is his gain percentage?",
          options: ["20%", "21%", "22.22%", "25%"], answer: 2,
          solution: "For the price of 1 kg he gets 1,100 g. He sells it in packs of 900 g, each at the price of 1 kg.\nRevenue = 1,100 / 900 = 1.2222 times what he paid.\nGain = **22.22%**.",
        },
        {
          id: "qa-pld-030", type: "tita", difficulty: "medium", log: LOG,
          stem: "A discount of 20% followed by a second discount of x% is equal to a single discount of 28%. What is x?",
          answer: 10, unit: "%",
          solution: "0.80 × (1 − x/100) = 0.72, so 1 − x/100 = 0.9.\nx = **10**.",
        },
      ],
    },
    {
      n: 4,
      questions: [
        {
          id: "qa-pld-031", type: "tita", difficulty: "medium", log: LOG,
          stem: "A man sells his car at a 12% loss. If he had sold it for ₹21,600 more, he would have gained 6%. What was the cost price in rupees?",
          answer: 120000,
          solution: "The swing from −12% to +6% is 18% of CP.\n18% of CP = 21,600, so CP = 21,600 / 0.18 = **₹1,20,000**.",
        },
        {
          id: "qa-pld-032", type: "tita", difficulty: "medium", log: LOG,
          stem: "After successive discounts of 10% and 15%, a sofa sells for ₹3,060. What is its marked price in rupees?",
          answer: 4000,
          solution: "SP = MP × 0.90 × 0.85 = 0.765 × MP.\nMP = 3,060 / 0.765 = **₹4,000**.",
        },
        {
          id: "qa-pld-033", type: "tita", difficulty: "medium", log: LOG,
          stem: "A shopkeeper gives a 20% discount and still makes a 20% profit. What would his profit percentage be if he sold at the marked price?",
          answer: 50, unit: "%",
          solution: "0.80 × MP = 1.20 × CP, so MP = 1.5 × CP.\nAt the marked price, the profit is **50%**.",
        },
        {
          id: "qa-pld-034", type: "mcq", difficulty: "medium", log: LOG,
          stem: "The selling price of 30 items equals the cost price of 24 items. What is the result?",
          options: ["20% loss", "25% loss", "20% profit", "16.67% loss"], answer: 0,
          solution: "Let each item cost ₹1. Selling 30 items brings in ₹24, while they cost ₹30.\nLoss = 6 on a cost of 30 = **20% loss**. The trap is 6 / 24 = 25%: the loss is measured on cost.",
        },
        {
          id: "qa-pld-035", type: "tita", difficulty: "medium", log: LOG,
          stem: "The profit made by selling a fan for ₹1,248 is four times the loss made by selling it for ₹648. What is the cost price of the fan in rupees?",
          answer: 768,
          solution: "1,248 − CP = 4 × (CP − 648).\n1,248 + 2,592 = 5 × CP, so CP = 3,840 / 5 = **₹768**.\nCheck: profit 480, loss 120, and 480 = 4 × 120.",
        },
        {
          id: "qa-pld-036", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A vendor buys pens at 6 for ₹5 and sells them at 5 for ₹6. What is his profit percentage?",
          options: ["20%", "36%", "44%", "30%"], answer: 2,
          solution: "CP per pen = 5/6. SP per pen = 6/5.\nSP / CP = (6/5) / (5/6) = 36/25 = 1.44, a profit of **44%**.",
        },
        {
          id: "qa-pld-037", type: "tita", difficulty: "medium", log: LOG,
          stem: "A chair marked at ₹1,200 is sold at a discount for ₹1,020, and the seller still makes a 2% profit. What is the cost price in rupees?",
          answer: 1000,
          solution: "SP = 1.02 × CP, so CP = 1,020 / 1.02 = **₹1,000**.\n(The marked price is extra information: the discount is 180, or 15%.)",
        },
        {
          id: "qa-pld-038", type: "tita", difficulty: "medium", log: LOG,
          stem: "A trader marks his goods 40% above cost. What discount percentage should he give to make a profit of 12%?",
          answer: 20, unit: "%",
          solution: "1.40 × (1 − d/100) = 1.12, so 1 − d/100 = 0.8.\nd = **20**.",
        },
        {
          id: "qa-pld-039", type: "tita", difficulty: "medium", log: LOG,
          stem: "Two items cost ₹1,200 together. One is sold at a 20% profit and the other at a 10% loss, and the seller makes neither a profit nor a loss overall. What is the cost price of the first item in rupees?",
          answer: 400,
          solution: "Let the first cost x. Profit on it = 0.2x; loss on the other = 0.1 × (1,200 − x).\nNo overall gain: 0.2x = 120 − 0.1x, so 0.3x = 120 and x = **₹400**.",
        },
        {
          id: "qa-pld-040", type: "mcq", difficulty: "medium", log: LOG,
          stem: "A retailer buys goods at a 25% discount on the marked price and sells them at a 10% discount on the marked price. What is his profit percentage?",
          options: ["15%", "20%", "25%", "35%"], answer: 1,
          solution: "CP = 0.75 × MP and SP = 0.90 × MP.\nSP / CP = 0.90 / 0.75 = 1.2, a profit of **20%**. The trap is 25 − 10 = 15%: profit is measured on cost, not on the marked price.",
        },
      ],
    },
    {
      n: 5,
      questions: [
        {
          id: "qa-pld-041", type: "tita", difficulty: "hard", log: LOG,
          stem: "A trader cheats by 20% at both ends. When buying, he takes 20% more goods than he pays for. When selling, he hands over 20% less than he charges for. What is his overall profit percentage?",
          answer: 50, unit: "%",
          solution: "For the price of 100 g he receives 120 g, so his cost per gram is 100/120.\nFor the price of 100 g he hands over only 80 g, so he earns 100/80 per gram.\nRatio = (100/80) / (100/120) = 120/80 = 1.5, a profit of **50%**.",
        },
        {
          id: "qa-pld-042", type: "tita", difficulty: "hard", log: LOG,
          stem: "A shopkeeper marks an item 50% above cost and then gives two successive discounts, 10% and x%. He still makes a profit of 8%. What is x?",
          answer: 20, unit: "%",
          solution: "1.5 × 0.9 × (1 − x/100) = 1.08.\n1.35 × (1 − x/100) = 1.08, so 1 − x/100 = 0.8.\nx = **20**.",
        },
        {
          id: "qa-pld-043", type: "tita", difficulty: "hard", log: LOG,
          stem: "A dealer sells a lamp at a 15% loss. Had he bought it 20% cheaper and sold it for ₹135 more, he would have made a 40% profit. What did he pay for the lamp, in rupees?",
          answer: 500,
          solution: "Let CP = C. Actual SP = 0.85C.\nNew CP = 0.8C, and new SP = 1.4 × 0.8C = 1.12C.\n1.12C − 0.85C = 0.27C = 135, so C = **₹500**.",
        },
        {
          id: "qa-pld-044", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A store runs 'buy 3, get 1 free' and also takes 10% off the bill. A customer takes 4 identical items. What single discount on the marked price is this equivalent to?",
          options: ["25%", "30%", "32.5%", "35%"], answer: 2,
          solution: "The customer pays for 3 items, less 10%: 3 × 0.9 = 2.7 marked prices for 4 items.\nPaid / marked = 2.7 / 4 = 0.675, a discount of **32.5%**.",
        },
        {
          id: "qa-pld-045", type: "tita", difficulty: "hard", log: LOG,
          stem: "A grocer mixes rice costing ₹40 a kg with rice costing ₹55 a kg in the ratio 2 : 3 by weight, and sells the mixture at ₹61.25 a kg. What is his profit percentage?",
          answer: 25, unit: "%",
          solution: "Cost of 5 kg = 2 × 40 + 3 × 55 = 245, so ₹49 a kg.\n61.25 / 49 = 1.25, a profit of **25%**.",
        },
        {
          id: "qa-pld-046", type: "tita", difficulty: "hard", log: LOG,
          stem: "An article is sold at a 25% profit. If both its cost price and its selling price were ₹100 less, the profit would be 30%. What is the cost price in rupees?",
          answer: 600,
          solution: "SP = 1.25C. Then 1.25C − 100 = 1.30 × (C − 100).\n1.25C − 100 = 1.30C − 130, so 0.05C = 30 and C = **₹600**.\nCheck: 650 / 500 = 1.30.",
        },
        {
          id: "qa-pld-047", type: "mcq", difficulty: "hard", log: LOG,
          stem: "Three successive discounts of 20%, 10% and 5% are equivalent to a single discount of:",
          options: ["35%", "31.6%", "32.4%", "30%"], answer: 1,
          solution: "Multiply what is left after each discount: 0.80 × 0.90 × 0.95 = 0.684.\nSingle discount = 1 − 0.684 = **31.6%**.",
        },
        {
          id: "qa-pld-048", type: "tita", difficulty: "hard", log: LOG,
          stem: "A shopkeeper marks his goods 25% above cost and gives a 20% discount. He also uses an 800 g weight in place of 1 kg. What is his profit percentage?",
          answer: 25, unit: "%",
          solution: "Price charged for '1 kg' = 1.25 × 0.80 = 1.00 × the cost of 1 kg.\nBut he hands over only 800 g, which cost him 0.8 of that.\n1.00 / 0.80 = 1.25, a profit of **25%**. The mark-up and discount cancel; all the profit comes from the weight.",
        },
        {
          id: "qa-pld-049", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A retailer buys at 20% below the list price. He sells at the list price but gives 1 item free with every 9 bought. What is his profit percentage?",
          options: ["10%", "12.5%", "11.11%", "8%"], answer: 1,
          solution: "Take list price = 1 per item. For 10 items handed over, his cost is 10 × 0.8 = 8 and he receives 9.\n9 / 8 = 1.125, a profit of **12.5%**.",
        },
        {
          id: "qa-pld-050", type: "mcq", difficulty: "hard", log: LOG,
          stem: "The selling price of 20 items equals the marked price of 18 items and also the cost price of 25 items. By what percentage is the marked price above the cost price?",
          options: ["35%", "38.89%", "40%", "37.5%"], answer: 1,
          solution: "20 × SP = 18 × MP, so SP = 0.9 × MP.\n20 × SP = 25 × CP, so SP = 1.25 × CP.\nMP = 1.25 / 0.9 × CP = 1.3889 × CP, which is **38.89%** above cost.",
        },
      ],
    },
    {
      n: 6,
      questions: [
        {
          id: "qa-pld-051", type: "mcq", difficulty: "hard", log: LOG,
          stem: "Two watches are sold at the same price. One is sold at a 25% profit and the other at a 20% loss. What is the overall result?",
          options: ["No profit, no loss", "A loss of about 2.44%", "A loss of 2.5%", "A profit of 5%"], answer: 1,
          solution: "Take each SP = 100. CP of the first = 100 / 1.25 = 80; CP of the second = 100 / 0.8 = 125.\nTotal cost 205, total sale 200: a loss of 5 on 205, which is about **2.44%**.\nThe x²/100 shortcut does not apply here, because the two percentages are different.",
        },
        {
          id: "qa-pld-052", type: "tita", difficulty: "hard", log: LOG,
          stem: "A sells a bicycle to B at a 20% profit. B sells it to C at a 10% loss. C pays ₹2,700. How much did A pay for it, in rupees?",
          answer: 2500,
          solution: "C pays A's cost × 1.2 × 0.9 = 1.08 × A's cost.\nA's cost = 2,700 / 1.08 = **₹2,500**.",
        },
        {
          id: "qa-pld-053", type: "tita", difficulty: "hard", log: LOG,
          stem: "A shop cuts the price of an item by 20%, and the number of units sold rises by 40%. Each unit costs the shop 60% of the original price. By what percentage does the shop's total profit fall?",
          answer: 30, unit: "%",
          solution: "Take original price 100, cost 60, units 10: profit = 40 × 10 = 400.\nNew price 80, profit per unit 20, units 14: profit = 280.\nFall = 120 / 400 = **30%**. Revenue rises 12%, but profit falls.",
        },
        {
          id: "qa-pld-054", type: "tita", difficulty: "hard", log: LOG,
          stem: "A trader gives a 10% discount on the marked price and still makes a 17% profit. What would his profit percentage be if he gave a 20% discount instead?",
          answer: 4, unit: "%",
          solution: "0.9 × MP = 1.17 × CP, so MP = 1.3 × CP.\nWith a 20% discount: SP = 0.8 × 1.3 × CP = 1.04 × CP, a profit of **4%**.",
        },
        {
          id: "qa-pld-055", type: "tita", difficulty: "hard", log: LOG,
          stem: "A milkman adds water equal to 25% of the volume of milk, and sells the mixture at 10% above the cost price of pure milk. Water costs him nothing. What is his profit percentage?",
          answer: 37.5, unit: "%",
          solution: "1 litre of milk costs 1. With 0.25 litre of water he has 1.25 litres.\nHe sells each litre at 1.1, so he receives 1.25 × 1.1 = 1.375.\nProfit = **37.5%**.",
        },
        {
          id: "qa-pld-056", type: "tita", difficulty: "hard", log: LOG,
          stem: "The selling price of article A is twice that of article B. A is sold at a 20% profit and B at a 10% loss. What is the overall profit percentage on the two together?",
          answer: 8, unit: "%",
          solution: "Let SP of B = 9, so SP of A = 18 (9 keeps the arithmetic whole).\nCP of A = 18 / 1.2 = 15. CP of B = 9 / 0.9 = 10.\nTotal cost 25, total sale 27: profit 2 / 25 = **8%**.",
        },
        {
          id: "qa-pld-057", type: "mcq", difficulty: "hard", log: LOG,
          stem: "A seller fixes the marked price so that after a 12.5% discount he makes a 5% profit. Later his cost rises by 10%, but he keeps the same marked price and discount. What is the result now?",
          options: ["A loss of 5%", "A loss of about 4.55%", "A loss of about 4.76%", "No profit, no loss"], answer: 1,
          solution: "Old: 0.875 × MP = 1.05 × C, so SP = 1.05C.\nNew cost = 1.1C, and SP is still 1.05C.\nLoss = 0.05C / 1.1C = 1/22, about **4.55%**.",
        },
        {
          id: "qa-pld-058", type: "tita", difficulty: "hard", log: LOG,
          stem: "A book is sold at a 10% profit. Had it been bought for 10% less and sold for ₹33 less, the profit would have been 20%. What is the cost price in rupees?",
          answer: 1650,
          solution: "Actual SP = 1.10C. New CP = 0.9C, new SP = 1.2 × 0.9C = 1.08C.\n1.10C − 1.08C = 0.02C = 33, so C = **₹1,650**.",
        },
        {
          id: "qa-pld-059", type: "tita", difficulty: "hard", log: LOG,
          stem: "Items are marked 50% above cost. A shop offers 'buy 2, get the third at half price' on identical items. A customer buys 3. What is the shop's profit percentage on this sale?",
          answer: 25, unit: "%",
          solution: "The customer pays 2.5 marked prices = 2.5 × 1.5C = 3.75C for 3 items costing 3C.\n3.75 / 3 = 1.25, a profit of **25%**.",
        },
        {
          id: "qa-pld-060", type: "tita", difficulty: "hard", log: LOG,
          stem: "A TV costs a dealer ₹24,000. He marks it up by x% and then gives a discount of (x/2)%, making a profit of ₹2,880. If the mark-up is less than 50%, what is x?",
          answer: 40, unit: "%",
          solution: "Profit = 2,880 / 24,000 = 12%. With y = x/100: (1 + y)(1 − y/2) = 1.12.\n1 + y/2 − y²/2 = 1.12, so y² − y + 0.24 = 0, giving y = 0.4 or 0.6.\nThe mark-up is under 50%, so x = **40**. Check: 1.4 × 0.8 = 1.12.",
        },
      ],
    },
    {
      n: 7,
      questions: [
        {
          id: "qa-pld-061", type: "tita", difficulty: "easy", log: LOG7,
          stem: "A dealer sells a refrigerator for ₹18,400 at a profit of 15%. What did it cost him, in rupees?",
          answer: 16000,
          solution: "SP = CP × 1.15, so CP = 18,400 / 1.15 = **₹16,000**.",
        },
        {
          id: "qa-pld-062", type: "mcq", difficulty: "medium", log: LOG7,
          stem: "Goods are marked 60% above cost and sold after two successive discounts of 25% and 10%. What is the profit percentage?",
          options: ["8%", "10%", "20%", "25%"], answer: 0,
          solution: "SP = CP × 1.60 × 0.75 × 0.90 = 1.08 × CP.\nThe profit is **8%**. The trap is 60 − 35 = 25%: discounts and mark-ups multiply.",
        },
        {
          id: "qa-pld-063", type: "mcq", difficulty: "medium", log: LOG7,
          stem: "A merchant's profit is 30% of his selling price. His cost rises by 26% while the selling price stays the same. What is his profit now, as a percentage of the selling price?",
          options: ["4%", "11.8%", "13.38%", "16.86%"], answer: 1,
          solution: "Take SP = 100, so CP = 70. New CP = 70 × 1.26 = 88.2.\nProfit = 11.8 on a selling price of 100: **11.8%** of SP. (13.38% is the same profit measured on the new cost.)",
        },
        {
          id: "qa-pld-064", type: "tita", difficulty: "medium", log: LOG7,
          stem: "A trader buys 50 kg of sugar for ₹2,000. 10% of it is spoiled and cannot be sold. At what price per kg, in rupees, must he sell the rest to make a profit of 26% on his whole outlay?",
          answer: 56,
          solution: "He needs 2,000 × 1.26 = 2,520 in total.\nHe can sell 50 × 0.9 = 45 kg, so the price must be 2,520 / 45 = **₹56** a kg.",
        },
        {
          id: "qa-pld-065", type: "tita", difficulty: "medium", log: LOG7,
          stem: "A retailer makes a profit of 25% on cost. He raises his selling price by 8%, but his cost goes up by 20%. What is his new profit percentage?",
          answer: 12.5, unit: "%",
          solution: "Take CP = 100, so SP = 125.\nNew SP = 125 × 1.08 = 135. New CP = 120.\nProfit = 15 / 120 = **12.5%**.",
        },
        {
          id: "qa-pld-066", type: "tita", difficulty: "medium", log: LOG7,
          stem: "At a discount of 15% on the marked price, a seller makes a profit of ₹120. At a discount of 25%, he makes a loss of ₹60. What is the cost price in rupees?",
          answer: 1410,
          solution: "0.85M − C = 120 and C − 0.75M = 60. Adding: 0.10M = 180, so M = 1,800.\nC = 0.85 × 1,800 − 120 = 1,530 − 120 = **₹1,410**.\nCheck: 0.75 × 1,800 = 1,350, a loss of 60.",
        },
        {
          id: "qa-pld-067", type: "mcq", difficulty: "hard", log: LOG7,
          stem: "A grocer uses a 960 g weight in place of 1 kg, and also sells at 4% below his cost price per kg. What is his overall result?",
          options: ["No profit, no loss", "A loss of 4%", "A profit of 0.16%", "A profit of about 4.17%"], answer: 0,
          solution: "Take cost = ₹1 a kg, so 960 g costs him 0.96.\nHe charges 0.96 for each 'kilo' (4% below cost) and hands over 960 g, which cost him 0.96.\nRevenue equals cost: **no profit, no loss**.",
        },
        {
          id: "qa-pld-068", type: "mcq", difficulty: "hard", log: LOG7,
          stem: "Two shirts cost ₹2,000 together. One is sold at a 15% profit and the other at a 10% loss, and the two together sell for ₹2,045. What did the first shirt cost, in rupees?",
          options: ["900", "980", "1,020", "1,100"], answer: 1,
          solution: "Let the first cost x. Then 1.15x + 0.90(2,000 − x) = 2,045.\n0.25x + 1,800 = 2,045, so x = **₹980**.\nCheck: 1,127 + 918 = 2,045.",
        },
        {
          id: "qa-pld-069", type: "mcq", difficulty: "hard", log: LOG7,
          stem: "Selling an article after successive discounts of 20% and 10% on its marked price gives a profit of 8%. What would the profit be if a single discount of 25% were given instead?",
          options: ["10%", "12.5%", "13%", "15%"], answer: 1,
          solution: "0.80 × 0.90 × MP = 0.72 MP = 1.08 CP, so MP = 1.5 CP.\nWith 25% off: 0.75 × 1.5 CP = 1.125 CP, a profit of **12.5%**.",
        },
        {
          id: "qa-pld-070", type: "tita", difficulty: "hard", log: LOG7,
          stem: "A shopkeeper buys 120 bulbs at ₹50 each. 20 turn out defective and are sold at half the cost price. By what percentage above cost must he price the other bulbs to make a 20% profit on the whole lot?",
          answer: 34, unit: "%",
          solution: "Total cost = 6,000, so he needs 7,200.\nDefective bulbs bring 20 × 25 = 500.\nThe other 100 must bring 6,700, or ₹67 each: **34%** above the cost of ₹50.",
        },
      ],
    },
  ],
};
