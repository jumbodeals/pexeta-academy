// QA › Algebra › Quadratic equations. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-28", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaQuadraticEquations: ChapterContent = {
  section: "qa",
  chapter: "quadratic-equations",
  note: {
    title: "Quadratic equations for CAT: roots, sum and product, discriminant and forming equations",
    titleTag: "Quadratic equations for CAT: methods, formulas and examples",
    metaDescription: "A short, original CAT note on quadratic equations: factorising, the quadratic formula, the sum and product of roots, symmetric expressions such as α² + β², the discriminant and the nature of roots, forming an equation from its roots, and minimum or maximum values, with worked examples.",
    intro: "Quadratics turn up in CAT both as direct questions and inside word problems on ages, areas, speeds and numbers. Most questions need only three tools: factorising, the sum and product of roots, and the discriminant. Knowing them well lets you answer many questions without finding the roots at all.",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    body: [
      { kind: "h2", text: "Solving: factorise first" },
      { kind: "p", text: "For ax² + bx + c = 0, look for two numbers that multiply to ac and add to b. Split the middle term and factorise." },
      { kind: "example", title: "Worked example", text: "Solve 2x² − 5x − 3 = 0.", solution: "ac = −6; the numbers −6 and 1 add to −5.\n2x² − 6x + x − 3 = 2x(x − 3) + 1(x − 3) = (2x + 1)(x − 3).\nRoots: **x = 3 or x = −1/2**." },
      { kind: "formula", text: "If factorising is hard: x = [−b ± √(b² − 4ac)] ÷ 2a" },

      { kind: "h2", text: "Sum and product of roots" },
      { kind: "formula", text: "For ax² + bx + c = 0 with roots α and β: α + β = −b/a, αβ = c/a" },
      { kind: "p", text: "Many questions ask for an expression in α and β. Rewrite it using α + β and αβ, and you never need the roots themselves." },
      { kind: "table", headers: ["Expression", "In terms of sum (S) and product (P)"], rows: [
        ["α² + β²", "S² − 2P"],
        ["(α − β)²", "S² − 4P"],
        ["1/α + 1/β", "S ÷ P"],
        ["α³ + β³", "S³ − 3PS"],
      ] },
      { kind: "example", title: "Worked example", text: "If α and β are the roots of x² − 7x + 10 = 0, find α² + β².", solution: "S = 7, P = 10. α² + β² = 49 − 20 = **29**. (Check: roots 5 and 2, 25 + 4 = 29.)" },

      { kind: "h2", text: "The discriminant and the nature of roots" },
      { kind: "formula", text: "D = b² − 4ac" },
      { kind: "table", headers: ["D", "Roots"], rows: [
        ["D > 0", "Two different real roots (rational if D is a perfect square and a, b, c are rational)"],
        ["D = 0", "Two equal real roots, x = −b/2a"],
        ["D < 0", "No real roots"],
      ] },
      { kind: "example", title: "Worked example", text: "For what positive k does x² + kx + 25 = 0 have equal roots?", solution: "D = k² − 100 = 0, so **k = 10**." },

      { kind: "h2", text: "Forming an equation from its roots" },
      { kind: "formula", text: "x² − (sum of roots)x + (product of roots) = 0" },
      { kind: "p", text: "Roots 5 and −2 give x² − 3x − 10 = 0. To get an equation whose roots are k times those of another, find the new sum and product and use this form." },

      { kind: "h2", text: "Minimum and maximum values" },
      { kind: "p", text: "For a > 0, ax² + bx + c is smallest at x = −b/2a; for a < 0 it is largest there. Substitute to find the value, or complete the square." },
      { kind: "example", title: "Worked example", text: "Find the minimum value of x² − 8x + 20.", solution: "x² − 8x + 20 = (x − 4)² + 4. The square is at least 0, so the minimum is **4**, at x = 4." },

      { kind: "h2", text: "Quick checklist before you answer" },
      { kind: "ul", items: [
        "Asked for an expression in the roots? Use sum and product before solving.",
        "Word problem? Reject roots that don't fit (negative lengths, ages or counts).",
        "Check the sign of a before quoting −b/a and c/a.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "qa-quad-001", type: "tita", difficulty: "easy", log: LOG, stem: "What is the larger root of x² − 5x + 6 = 0?", answer: 3, solution: "x² − 5x + 6 = (x − 2)(x − 3). The larger root is **3**." },
        { id: "qa-quad-002", type: "tita", difficulty: "easy", log: LOG, stem: "If α and β are the roots of x² − 9x + 14 = 0, what is α² + β²?", answer: 53, solution: "α + β = 9, αβ = 14.\nα² + β² = 81 − 28 = **53**." },
        { id: "qa-quad-003", type: "tita", difficulty: "easy", log: LOG, stem: "For what positive value of k does x² + kx + 16 = 0 have two equal roots?", answer: 8, solution: "Equal roots need D = k² − 64 = 0, so **k = 8**." },
        { id: "qa-quad-004", type: "mcq", difficulty: "easy", log: LOG, stem: "The roots of x² + x + 1 = 0 are:", options: ["real and different", "real and equal", "not real", "rational and different"], answer: 2, solution: "D = 1 − 4 = −3 < 0, so the roots are **not real**." },
        { id: "qa-quad-005", type: "mcq", difficulty: "easy", log: LOG, stem: "Which equation has roots 4 and −3?", options: ["x² + x − 12 = 0", "x² − x − 12 = 0", "x² − 7x + 12 = 0", "x² + 7x − 12 = 0"], answer: 1, solution: "Sum = 1, product = −12, so x² − (1)x + (−12) = **x² − x − 12 = 0**." },
        { id: "qa-quad-006", type: "tita", difficulty: "easy", log: LOG, stem: "What is the product of the roots of 3x² − 14x + 12 = 0?", answer: 4, solution: "Product = c/a = 12/3 = **4**. (The roots are real, since D = 196 − 144 = 52 > 0.)" },
        { id: "qa-quad-007", type: "tita", difficulty: "easy", log: LOG, stem: "One root of x² − 11x + k = 0 is 4. What is k?", answer: 28, solution: "The roots add to 11, so the other root is 7.\nk = product = 4 × 7 = **28**." },
        { id: "qa-quad-008", type: "tita", difficulty: "easy", log: LOG, stem: "The product of two consecutive positive integers is 132. What is the larger integer?", answer: 12, solution: "n(n + 1) = 132 gives n² + n − 132 = 0 = (n + 12)(n − 11), so n = 11.\nThe larger is **12**." },
        { id: "qa-quad-009", type: "tita", difficulty: "easy", log: LOG, stem: "If α and β are the roots of x² − 6x + 4 = 0, what is 1/α + 1/β?", answer: 1.5, solution: "1/α + 1/β = (α + β)/αβ = 6/4 = **1.5**." },
        { id: "qa-quad-010", type: "tita", difficulty: "easy", log: LOG, stem: "A rectangle's length is 3 cm more than its breadth, and its area is 108 sq cm. What is its breadth, in cm?", answer: 9, solution: "b(b + 3) = 108 gives b² + 3b − 108 = 0 = (b + 12)(b − 9).\nBreadth can't be negative, so b = **9 cm**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "qa-quad-011", type: "tita", difficulty: "easy", log: LOG, stem: "What is the positive root of 2x² − 5x − 3 = 0?", answer: 3, solution: "2x² − 5x − 3 = (2x + 1)(x − 3). The positive root is **3**." },
        { id: "qa-quad-012", type: "tita", difficulty: "easy", log: LOG, stem: "What is the positive difference between the roots of x² − 10x + 21 = 0?", answer: 4, solution: "(α − β)² = S² − 4P = 100 − 84 = 16, so the difference is **4** (roots 7 and 3)." },
        { id: "qa-quad-013", type: "tita", difficulty: "easy", log: LOG, stem: "For what value of k does kx² − 6x + 1 = 0 have two equal roots?", answer: 9, solution: "D = 36 − 4k = 0, so **k = 9**." },
        { id: "qa-quad-014", type: "tita", difficulty: "easy", log: LOG, stem: "The roots of x² + px + 12 = 0 differ by 1, and p is positive. What is p?", answer: 7, solution: "Two numbers with product 12 differing by 1 are 3 and 4, or −3 and −4.\nSum of roots = −p, and p > 0, so the roots are −3 and −4 and **p = 7**." },
        { id: "qa-quad-015", type: "tita", difficulty: "easy", log: LOG, stem: "What is the minimum value of x² − 6x + 13?", answer: 4, solution: "x² − 6x + 13 = (x − 3)² + 4, so the minimum is **4**." },
        { id: "qa-quad-016", type: "mcq", difficulty: "easy", log: LOG, stem: "How many real roots does x² + 4 = 0 have?", options: ["0", "1", "2", "Infinitely many"], answer: 0, solution: "x² = −4 has no real solution: **0** real roots (D = −16 < 0)." },
        { id: "qa-quad-017", type: "tita", difficulty: "easy", log: LOG, stem: "If α and β are the roots of x² − 5x + 3 = 0, what is (α − β)²?", answer: 13, solution: "(α − β)² = S² − 4P = 25 − 12 = **13**." },
        { id: "qa-quad-018", type: "tita", difficulty: "easy", log: LOG, stem: "A positive number exceeds its reciprocal by 15/4. What is the number?", answer: 4, solution: "x − 1/x = 15/4 gives 4x² − 15x − 4 = 0 = (x − 4)(4x + 1).\nThe positive number is **4**." },
        { id: "qa-quad-019", type: "mcq", difficulty: "easy", log: LOG, stem: "Which equation has roots that are double the roots of x² − 3x + 2 = 0?", options: ["x² − 6x + 8 = 0", "x² − 6x + 4 = 0", "x² − 3x + 8 = 0", "2x² − 6x + 4 = 0"], answer: 0, solution: "The original roots are 1 and 2; doubled, 2 and 4.\nSum 6, product 8: **x² − 6x + 8 = 0**." },
        { id: "qa-quad-020", type: "tita", difficulty: "easy", log: LOG, stem: "The sum of a positive number and its square is 90. What is the number?", answer: 9, solution: "x² + x − 90 = 0 = (x + 10)(x − 9). The positive number is **9**." },
      ],
    },
  ],
};
