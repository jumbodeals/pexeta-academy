// DILR › Logical reasoning › Linear and circular arrangements. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-18", by: "Pexeta Academy (drafted with AI assistance, every answer checked by a computer search of all possible seatings)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const dilrArrangements: ChapterContent = {
  section: "dilr",
  chapter: "arrangements",
  note: {
    title: "Linear and circular arrangements for CAT: how to read the clues and draw the seating",
    titleTag: "Seating arrangements for CAT DILR: linear and circular, with examples",
    metaDescription: "A short, original CAT note on linear and circular seating arrangements: left and right when people face north or the centre, fixing the definite clues first, opposite seats, counting between people, and the common traps, with worked examples and practice sets.",
    intro: "Arrangement puzzles ask you to place people in a row or around a table from a handful of clues. They come up in CAT DILR on their own and inside bigger sets. Most mistakes come from reading left and right the wrong way, so this note starts there, then shows the order in which to use the clues.",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    body: [
      { kind: "h2", text: "Left and right" },
      { kind: "table", headers: ["Setting", "Facing", "Their right is", "Their left is"], rows: [
        ["Straight row", "The same way as you", "Your right", "Your left"],
        ["Straight row", "Towards you", "Your left", "Your right"],
        ["Round table", "The centre", "Anticlockwise", "Clockwise"],
        ["Round table", "Outwards", "Clockwise", "Anticlockwise"],
      ] },
      { kind: "tip", text: "In this chapter's practice sets, a straight row is described from left to right as you read it, with everyone facing the same way as the reader, and people at a round table face the centre. Check the facing direction in every CAT set before you draw." },

      { kind: "h2", text: "Linear arrangements" },
      { kind: "p", text: "Draw a row of numbered blanks, left to right. Fill **definite clues** first: ends, the middle, a fixed position such as \"third from the left\". Then place **pairs** (\"A sits immediately right of B\") as blocks that move together, and use **negative clues** (\"C is not at an end\") last to cut down the options." },
      {
        kind: "example",
        title: "Worked example",
        text: "Five people A, B, C, D, E sit in a row. B is at the left end. D is in the middle. A sits immediately to the right of D. C does not sit next to B. Who is at the right end?",
        solution: "Seats 1 to 5: B _ D A _.\nThe empty seats are 2 and 5. C can't be in seat 2 (next to B), so C is in seat 5 and E in seat 2.\nB E D A C: **C** is at the right end.",
      },

      { kind: "h2", text: "Circular arrangements" },
      { kind: "p", text: "Around a table there is no fixed start, so seat the person in the most clues first and build out from them. With an **even** number of seats, everyone has someone directly **opposite**: with six seats, that is three places away either way." },
      { kind: "formula", text: "With n people at a round table, the seat opposite is n/2 places away (n even)", note: "Six people: 3 away. Eight people: 4 away. With an odd number, no one sits exactly opposite." },
      {
        kind: "example",
        title: "Worked example",
        text: "Six people A to F sit around a round table facing the centre. C sits opposite A. E sits to the immediate left of A. B sits to the immediate right of C. D sits next to A. Who sits to the immediate left of F?",
        solution: "Put A at the bottom. Facing the centre, A's left is clockwise: E is one place clockwise from A, and C is opposite A.\nB is to C's right, which is anticlockwise from C, so B sits between E and C.\nD is next to A, so D takes A's other side (A's right). F takes the last seat, between C and D.\nGoing clockwise from A: A, E, B, C, F, D. The person to F's left (clockwise) is **D**.",
      },

      { kind: "h2", text: "Counting between people" },
      { kind: "p", text: "\"How many sit between X and Y\" in a row is the difference of their seat numbers minus one. Around a table, count both ways and check which way the question asks for; if it doesn't say, use the shorter way." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Note which way people face before reading any clue.",
          "Place fixed positions and ends first, then blocks of two, then \"not\" clues.",
          "Around a table, start from the person named in the most clues.",
          "If two seatings still work, re-read the clues: one usually rules one out.",
          "Answer only what is asked; you don't always need the full seating.",
        ],
      },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "dilr-arr-001", type: "mcq", difficulty: "easy", log: LOG, stem: "Five people A, B, C, D and E sit in a row, facing the same way as you, and are listed from left to right.\nB sits at the left end. D sits in the middle. A sits immediately to the right of D. C does not sit next to B.\nWho sits at the right end?", options: ["A", "C", "E", "D"], answer: 1, solution: "B _ D A _. C can't be next to B, so C takes the right end and E the second seat.\nB E D A C: **C**." },
        { id: "dilr-arr-002", type: "mcq", difficulty: "easy", log: LOG, stem: "Five people A, B, C, D and E sit in a row, facing the same way as you, and are listed from left to right.\nC sits second from the left. E sits immediately to the right of C. A sits at one of the ends. B does not sit at an end. A sits to the left of B.\nWho sits at the right end?", options: ["A", "B", "D", "E"], answer: 2, solution: "_ C E _ _. B isn't at an end, so B is fourth. A is at an end and left of B, so A is first. D takes the right end.\nA C E B D: **D**." },
        { id: "dilr-arr-003", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people P, Q, R, S, T and U sit in a row, facing the same way as you, and are listed from left to right.\nP sits at the left end and Q at the right end. R sits third from the left. S sits immediately to the left of T. U sits next to P.\nWho sits immediately to the right of R?", options: ["S", "T", "U", "Q"], answer: 0, solution: "P U R _ _ Q (U must be next to P). S and T fill seats 4 and 5 with S on the left.\nP U R S T Q: **S**." },
        { id: "dilr-arr-004", type: "mcq", difficulty: "easy", log: LOG, stem: "Five people A, B, C, D and E sit in a row, facing the same way as you, and are listed from left to right.\nA sits at the left end and D at the right end. C sits fourth from the left. B sits immediately to the left of C.\nWho sits second from the left?", options: ["B", "C", "E", "D"], answer: 2, solution: "A _ B C D. The only seat left is the second one, for E.\nA E B C D: **E**." },
        { id: "dilr-arr-005", type: "mcq", difficulty: "easy", log: LOG, stem: "Five people A, B, C, D and E sit in a row, facing the same way as you, and are listed from left to right.\nE sits at the right end. B sits somewhere to the left of C. C sits somewhere to the left of A. A sits somewhere to the left of D.\nWho sits in the middle?", options: ["A", "B", "C", "D"], answer: 0, solution: "The order from left is B, C, A, D, and E is at the right end.\nB C A D E: **A** is in the middle." },
        { id: "dilr-arr-006", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people P, Q, R, S, T and U sit in a row, facing the same way as you, and are listed from left to right.\nT sits fourth from the left. Q sits immediately to the left of T. P sits at one end, to the right of T. R sits next to P. U sits somewhere to the left of S.\nWho sits second from the right?", options: ["Q", "R", "S", "T"], answer: 1, solution: "P is at an end to the right of T, so P is sixth; R, next to P, is fifth. Q is third.\nU and S take seats 1 and 2, with U on the left.\nU S Q T R P: **R**." },
        { id: "dilr-arr-007", type: "tita", difficulty: "easy", log: LOG, stem: "Five people A, B, C, D and E sit in a row, facing the same way as you, and are listed from left to right.\nC sits at the left end. A and B sit next to each other, with A to the left of B. E sits two places to the right of B.\nCounting from the left, in which position does D sit?", answer: 4, solution: "C is first. The block A B followed, two places later, by E needs four seats: A, B, _, E in seats 2 to 5.\nC A B D E: D is in position **4**." },
        { id: "dilr-arr-008", type: "mcq", difficulty: "easy", log: LOG, stem: "Seven people A, B, C, D, E, F and G sit in a row, facing the same way as you, and are listed from left to right.\nA sits at the left end and G at the right end. B sits two places to the right of A. C sits two places to the left of G. D sits immediately to the right of B. E sits somewhere to the left of F.\nWho sits in the middle?", options: ["B", "C", "D", "E"], answer: 2, solution: "A _ B D C _ G. E and F take seats 2 and 6, with E on the left.\nA E B D C F G: the middle (fourth) seat is **D**." },
        { id: "dilr-arr-009", type: "tita", difficulty: "easy", log: LOG, stem: "Five people A, B, C, D and E sit in a row, facing the same way as you, and are listed from left to right.\nE sits second from the left. D sits immediately to the right of E. A does not sit at an end. C sits somewhere to the right of B.\nHow many people sit to the right of B?", answer: 4, solution: "_ E D _ _. A isn't at an end, so A is fourth. B and C take seats 1 and 5, with B on the left.\nB E D A C: **4** people sit to the right of B." },
        { id: "dilr-arr-010", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people P, Q, R, S, T and U sit in a row, facing the same way as you, and are listed from left to right.\nR sits at the left end and P at the right end. Exactly two people sit between R and U. S and T sit next to each other, with S to the left of T. Q sits somewhere to the right of U.\nWho sits immediately to the left of U?", options: ["Q", "S", "T", "R"], answer: 2, solution: "R _ _ U _ P. Q must be right of U, so Q is fifth. S and T fill seats 2 and 3.\nR S T U Q P: **T** is immediately left of U." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "dilr-arr-011", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nB sits to the immediate right of A. D sits opposite B. C sits to the immediate left of D. E does not sit next to A.\nWho sits opposite A?", options: ["C", "D", "E", "F"], answer: 0, solution: "Going clockwise (each person's left) from A: A, then F, D, C, E, B.\nB is to A's right, D is opposite B, C is D's left, and E is not next to A.\nOpposite A is **C**." },
        { id: "dilr-arr-012", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nC sits opposite A. E sits to the immediate left of A. B sits to the immediate right of C. D sits next to A.\nWho sits to the immediate left of F?", options: ["A", "C", "D", "E"], answer: 2, solution: "Clockwise from A: A, E, B, C, F, D.\nE is A's left, C opposite A, B is C's right (between E and C), D takes A's other side, F the last seat.\nF's left (clockwise) is **D**." },
        { id: "dilr-arr-013", type: "tita", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nB sits opposite F. A sits to the immediate right of F. D sits to the immediate left of B. C sits next to B.\nHow many people sit between B and E, counting the shorter way round?", answer: 1, solution: "Clockwise from A: A, F, E, C, B, D.\nA is F's right, B opposite F, D is B's left, so C (next to B) is on B's right. E takes the last seat.\nBetween E and B the shorter way there is only C: **1**." },
        { id: "dilr-arr-014", type: "mcq", difficulty: "easy", log: LOG, stem: "Five people P, Q, R, S and T sit around a round table, facing the centre.\nQ sits to the immediate left of P. T sits to the immediate right of P. R does not sit next to P. S sits next to Q.\nWho sits to the immediate right of S?", options: ["P", "Q", "R", "T"], answer: 1, solution: "Clockwise from P: P, Q, S, R, T.\nQ is P's left and T is P's right. S is next to Q, so R takes the seat between S and T.\nS's right (anticlockwise) is **Q**." },
        { id: "dilr-arr-015", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nA sits opposite E. F sits to the immediate left of E. C sits opposite F. D sits to the immediate right of A.\nWho sits second to the left of D?", options: ["A", "B", "C", "F"], answer: 2, solution: "Clockwise from A: A, C, B, E, F, D.\nF is E's left; C is opposite F, so C is A's left; D is A's right; B takes the last seat.\nTwo places to D's left (clockwise): A, then **C**." },
        { id: "dilr-arr-016", type: "mcq", difficulty: "easy", log: LOG, stem: "Eight people A, B, C, D, E, F, G and H sit around a round table, facing the centre.\nE sits opposite A. B sits to the immediate left of A, and C to the immediate left of B. D sits to the immediate right of E, and F to the immediate left of E. H sits to the immediate right of A.\nWho sits opposite G?", options: ["B", "C", "D", "H"], answer: 1, solution: "Clockwise from A: A, B, C, D, E, F, G, H.\nOnly one seat is left after placing the others, between F and H, for G.\nWith eight seats, opposite is four places away: opposite G is **C**." },
        { id: "dilr-arr-017", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nB sits to the immediate right of A. C sits next to B. D sits opposite A. E sits to the immediate right of D.\nWho sits opposite C?", options: ["A", "D", "E", "F"], answer: 3, solution: "Clockwise from A: A, F, E, D, C, B.\nB is A's right and C is next to B on the other side. D is opposite A, E is D's right, and F takes the last seat.\nOpposite C is **F**." },
        { id: "dilr-arr-018", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nC sits second to the left of A. E sits to the immediate left of C. D sits to the immediate right of A. F sits next to E.\nWho sits between A and C?", options: ["B", "D", "E", "F"], answer: 0, solution: "Clockwise from A: A, B, C, E, F, D.\nC is two places to A's left, E is C's left, D is A's right, and F (next to E) takes the seat between E and D. B fills the gap.\nBetween A and C is **B**." },
        { id: "dilr-arr-019", type: "mcq", difficulty: "easy", log: LOG, stem: "Six people A, B, C, D, E and F sit around a round table, facing the centre.\nD sits opposite A. C sits to the immediate left of A, and F to the immediate left of C. E sits to the immediate right of A. B sits next to D.\nWho sits to the immediate right of D?", options: ["B", "C", "E", "F"], answer: 3, solution: "Clockwise from A: A, C, F, D, B, E.\nB is next to D on the seat left after placing the rest.\nD's right (anticlockwise) is **F**." },
        { id: "dilr-arr-020", type: "mcq", difficulty: "easy", log: LOG, stem: "Five people P, Q, R, S and T sit around a round table, facing the centre.\nT sits to the immediate right of P, and R to the immediate left of P. S does not sit next to R.\nWho sits second to the right of Q?", options: ["P", "R", "S", "T"], answer: 0, solution: "Clockwise from P: P, R, Q, S, T.\nS can't be next to R, so S sits next to T and Q next to R.\nTwo places to Q's right (anticlockwise): R, then **P**." },
      ],
    },
  ],
};
