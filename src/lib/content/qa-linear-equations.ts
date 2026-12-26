// QA › Algebra › Linear equations. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-26", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaLinearEquations: ChapterContent = {
  section: "qa",
  chapter: "linear-equations",
  note: {
    title: "Linear equations for CAT: one, two and three variables, consistency and word problems",
    titleTag: "Linear equations for CAT: methods, conditions and examples",
    metaDescription: "A short, original CAT note on linear equations: elimination and substitution, the add-all trick for three variables, when a pair of equations has one, no or infinitely many solutions, and turning ages, digits, coins and marks problems into equations, with worked examples.",
    intro: "Linear equations are the language of CAT arithmetic and algebra: ages, digits, prices, coins and marking schemes all reduce to two or three equations. The skill is less the solving than the translating, and knowing when a pair of equations has no answer or infinitely many.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    body: [
      { kind: "h2", text: "One variable" },
      { kind: "p", text: "Collect the variable on one side and numbers on the other. With fractions, multiply every term by the LCM of the denominators first." },
      { kind: "example", title: "Worked example", text: "Solve x/2 + x/5 = 21.", solution: "Multiply by 10: 5x + 2x = 210, so 7x = 210 and **x = 30**." },

      { kind: "h2", text: "Two variables: elimination and substitution" },
      { kind: "ul", items: [
        "**Elimination:** scale the equations so one variable has the same coefficient, then add or subtract.",
        "**Substitution:** when one equation gives a variable directly (x = 8 − y), put it into the other.",
        "**Symmetric pairs:** for ax + by = p and bx + ay = q, adding gives (a + b)(x + y) = p + q and subtracting gives (a − b)(x − y) = p − q.",
      ] },
      { kind: "example", title: "Worked example", text: "4 apples and 3 mangoes cost ₹110; 3 apples and 4 mangoes cost ₹100. Find the price of a mango.", solution: "Add: 7(a + m) = 210, so a + m = 30. Subtract: a − m = 10.\nSo a = 20 and the mango costs **₹10**." },

      { kind: "h2", text: "Three variables" },
      { kind: "p", text: "Look for structure before grinding. When the equations give sums of pairs, add all three to get the total, then subtract each pair." },
      { kind: "formula", text: "If x + y = p, y + z = q, z + x = r, then x + y + z = (p + q + r)/2", note: "x + y = 9, y + z = 11, z + x = 10 → total 15, so z = 15 − 9 = 6." },

      { kind: "h2", text: "One, none or infinitely many solutions" },
      { kind: "p", text: "For a₁x + b₁y = c₁ and a₂x + b₂y = c₂, compare the ratios of the coefficients." },
      { kind: "table", headers: ["Condition", "Solutions", "Lines on a graph"], rows: [
        ["a₁/a₂ ≠ b₁/b₂", "Exactly one", "Intersect at one point"],
        ["a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "None", "Parallel"],
        ["a₁/a₂ = b₁/b₂ = c₁/c₂", "Infinitely many", "The same line"],
      ] },
      { kind: "example", title: "Worked example", text: "For what value of k do 3x + ky = 9 and 6x + 4y = 18 have infinitely many solutions?", solution: "Need 3/6 = k/4 = 9/18 = 1/2, so **k = 2**." },

      { kind: "h2", text: "Translating word problems" },
      { kind: "table", headers: ["Type", "Set it up as", "Watch for"], rows: [
        ["Ages", "Present ages a and b; 'n years ago' means a − n and b − n", "Both people age by the same amount"],
        ["Two-digit numbers", "10a + b; reversed is 10b + a; difference is 9(a − b)", "Digits are whole numbers 0 to 9, the first not 0"],
        ["Coins or notes", "Count equation plus value equation", "Keep units the same (rupees, not paise)"],
        ["Negative marking", "Correct c, wrong w: score = (marks)c − (penalty)w, c + w = attempted", "Unattempted questions score zero"],
        ["Fixed plus variable charge", "Cost = F + rate × units; two data points give two equations", "Subtracting removes the fixed part"],
      ] },
      { kind: "example", title: "Worked example", text: "A test gives +3 for a correct answer and −1 for a wrong one. A student attempts 40 questions and scores 80. How many were correct?", solution: "3c − (40 − c) = 80, so 4c = 120 and **c = 30**." },
      { kind: "tip", text: "With answer options, plugging the options back into the conditions is often faster than solving, especially for ages and digits." },

      { kind: "h2", text: "Quick checklist before you answer" },
      { kind: "ul", items: [
        "Name every unknown and write one equation per fact given.",
        "Count: you need as many independent equations as unknowns, unless the question only asks for a combination such as x + y.",
        "Check the answer against the original words, not your equations.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "qa-lin-001", type: "tita", difficulty: "easy", log: LOG, stem: "Solve 3x + 7 = 2x + 19. What is x?", answer: 12, solution: "3x − 2x = 19 − 7, so **x = 12**." },
        { id: "qa-lin-002", type: "tita", difficulty: "easy", log: LOG, stem: "Two numbers add up to 25 and differ by 7. What is their product?", answer: 144, solution: "x + y = 25 and x − y = 7 give x = 16, y = 9.\nProduct = **144**." },
        { id: "qa-lin-003", type: "tita", difficulty: "easy", log: LOG, stem: "The sum of three consecutive integers is 96. What is the largest of them?", answer: 33, solution: "(n − 1) + n + (n + 1) = 3n = 96, so n = 32.\nLargest = **33**." },
        { id: "qa-lin-004", type: "mcq", difficulty: "easy", log: LOG, stem: "2 pens and 3 notebooks cost ₹130. 3 pens and 2 notebooks cost ₹120. What does one notebook cost?", options: ["₹20", "₹25", "₹30", "₹35"], answer: 2, solution: "Add: 5(p + n) = 250, so p + n = 50. Subtract: n − p = 10.\nSo n = **₹30** (and p = ₹20)." },
        { id: "qa-lin-005", type: "tita", difficulty: "easy", log: LOG, stem: "A father is three times as old as his son. In 12 years he will be twice as old as his son. How old is the son now, in years?", answer: 12, solution: "3s + 12 = 2(s + 12), so 3s + 12 = 2s + 24 and **s = 12**." },
        { id: "qa-lin-006", type: "tita", difficulty: "easy", log: LOG, stem: "For what value of k do the equations 2x + 3y = 12 and 4x + 6y = k have infinitely many solutions?", answer: 24, solution: "The coefficients double (2/4 = 3/6 = 1/2), so k must double too: 12/k = 1/2 gives **k = 24**." },
        { id: "qa-lin-007", type: "mcq", difficulty: "easy", log: LOG, stem: "For what value of a do the equations ax + 2y = 5 and 3x + 4y = 7 have no solution?", options: ["1.5", "2", "3", "6"], answer: 0, solution: "No solution needs a/3 = 2/4 ≠ 5/7.\na/3 = 1/2 gives **a = 1.5**, and 1/2 ≠ 5/7, so the lines are parallel." },
        { id: "qa-lin-008", type: "tita", difficulty: "easy", log: LOG, stem: "When a number is doubled and 9 is added, the result is 5 less than three times the number. What is the number?", answer: 14, solution: "2n + 9 = 3n − 5, so **n = 14**." },
        { id: "qa-lin-009", type: "tita", difficulty: "easy", log: LOG, stem: "x + y = 10, y + z = 14 and z + x = 12. What is z?", answer: 8, solution: "Adding all three: 2(x + y + z) = 36, so x + y + z = 18.\nz = 18 − (x + y) = 18 − 10 = **8**." },
        { id: "qa-lin-010", type: "tita", difficulty: "easy", log: LOG, stem: "The digits of a two-digit number add up to 9. Reversing the digits increases the number by 27. What is the number?", answer: 36, solution: "Let the number be 10a + b. a + b = 9 and 9(b − a) = 27, so b − a = 3.\na = 3, b = 6: the number is **36**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "qa-lin-011", type: "tita", difficulty: "easy", log: LOG, stem: "Solve x/3 + x/4 = 14. What is x?", answer: 24, solution: "Multiply by 12: 4x + 3x = 168, so 7x = 168 and **x = 24**." },
        { id: "qa-lin-012", type: "mcq", difficulty: "easy", log: LOG, stem: "5 chairs and 2 tables cost ₹8,000. 3 chairs and 4 tables cost ₹9,000. What does one table cost?", options: ["₹1,000", "₹1,200", "₹1,500", "₹1,800"], answer: 2, solution: "Double the first: 10c + 4t = 16,000. Subtract the second: 7c = 7,000, so c = 1,000.\nThen 2t = 8,000 − 5,000, so t = **₹1,500**." },
        { id: "qa-lin-013", type: "tita", difficulty: "easy", log: LOG, stem: "The ages of A and B add up to 50 years. Five years ago, A was three times as old as B. How old is A now, in years?", answer: 35, solution: "a − 5 = 3(b − 5), so a = 3b − 10.\n3b − 10 + b = 50 gives b = 15, so a = **35**." },
        { id: "qa-lin-014", type: "tita", difficulty: "easy", log: LOG, stem: "3x − 2y = 4 and x + y = 8. What is x + 2y?", answer: 12, solution: "From the second, y = 8 − x. Then 3x − 16 + 2x = 4, so x = 4 and y = 4.\nx + 2y = **12**." },
        { id: "qa-lin-015", type: "tita", difficulty: "easy", log: LOG, stem: "A purse holds 30 coins, all ₹5 or ₹10, worth ₹220 in all. How many ₹10 coins are there?", answer: 14, solution: "f + t = 30 and 5f + 10t = 220. Five times the first is 5f + 5t = 150.\nSubtract: 5t = 70, so t = **14**." },
        { id: "qa-lin-016", type: "mcq", difficulty: "easy", log: LOG, stem: "The equations kx + 3y = 6 and 2x + y = 4 have exactly one solution for every value of k except:", options: ["2", "3", "6", "9"], answer: 2, solution: "One solution needs k/2 ≠ 3/1, so k ≠ 6.\nAt **k = 6**, 6/2 = 3/1 but 6/4 ≠ 3, so the lines are parallel." },
        { id: "qa-lin-017", type: "tita", difficulty: "easy", log: LOG, stem: "A test gives 4 marks for a correct answer and deducts 1 mark for a wrong one. A student attempts 50 questions and scores 130. How many did the student get right?", answer: 36, solution: "4c − (50 − c) = 130, so 5c = 180 and **c = 36**." },
        { id: "qa-lin-018", type: "mcq", difficulty: "easy", log: LOG, stem: "If 1 is added to the numerator of a fraction it becomes 1/2. If instead 1 is added to the denominator it becomes 1/3. What is the fraction?", options: ["3/8", "2/7", "4/9", "3/7"], answer: 0, solution: "(n + 1)/d = 1/2 gives d = 2n + 2. n/(d + 1) = 1/3 gives 3n = d + 1 = 2n + 3, so n = 3 and d = 8.\nThe fraction is **3/8** (check: 4/8 = 1/2, 3/9 = 1/3)." },
        { id: "qa-lin-019", type: "tita", difficulty: "easy", log: LOG, stem: "x + y + z = 15, x − y = 2 and x − z = 4. What is z?", answer: 3, solution: "y = x − 2 and z = x − 4, so 3x − 6 = 15 and x = 7.\nz = 7 − 4 = **3**." },
        { id: "qa-lin-020", type: "tita", difficulty: "easy", log: LOG, stem: "A taxi charges a fixed amount plus a rate per km. A 10 km ride costs ₹180 and a 16 km ride costs ₹270. What does a 25 km ride cost, in rupees?", answer: 405, solution: "6 extra km cost ₹90, so the rate is ₹15 a km and the fixed charge is 180 − 150 = ₹30.\n25 km: 30 + 25 × 15 = **₹405**." },
      ],
    },
  ],
};
