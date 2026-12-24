// QA › Arithmetic › Time, speed and distance. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-24", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaTimeSpeedDistance: ChapterContent = {
  section: "qa",
  chapter: "time-speed-distance",
  note: {
    title: "Time, speed and distance for CAT: average speed, relative speed, trains and boats",
    titleTag: "Time, speed and distance for CAT: formulas, trains, boats and races",
    metaDescription: "An original CAT note on time, speed and distance: unit conversion, average speed, relative speed, trains, boats and streams, meeting and catching up, circular tracks, worked examples and practice sets.",
    intro: "Every question in this chapter comes back to one line: distance = speed × time. The skill is spotting which two of the three you know, keeping units consistent, and using relative speed when two things move at once.",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    body: [
      { kind: "h2", text: "The core formula and units" },
      { kind: "formula", text: "Distance = Speed × Time", note: "Speed = Distance ÷ Time; Time = Distance ÷ Speed." },
      { kind: "formula", text: "km/h × 5/18 = m/s;  m/s × 18/5 = km/h", note: "72 km/h = 20 m/s; 15 m/s = 54 km/h." },
      { kind: "tip", text: "Convert everything to the same units before you calculate. Mixing km/h with metres and seconds is the most common slip in train questions." },

      { kind: "h2", text: "Average speed" },
      { kind: "formula", text: "Average speed = Total distance ÷ Total time", note: "Never the simple average of the speeds." },
      { kind: "formula", text: "Equal distances at x and y: average speed = 2xy ÷ (x + y)", note: "60 and 40 km/h give 4,800 ÷ 100 = 48 km/h, not 50." },

      { kind: "h2", text: "Relative speed" },
      { kind: "ul", items: [
        "**Towards each other (opposite directions):** add the speeds.",
        "**Same direction:** subtract the slower speed from the faster one.",
        "**Meeting:** time = gap ÷ relative speed. **Catching up:** time = head start ÷ relative speed.",
      ] },
      { kind: "example",
        title: "Meeting point",
        text: "Two towns are 100 km apart. A leaves one at 30 km/h and B the other at 20 km/h, towards each other. Where do they meet?",
        solution: "They close the gap at 50 km/h, so they meet after 2 hours. A has gone 30 × 2 = **60 km**." },

      { kind: "h2", text: "Trains" },
      { kind: "ul", items: [
        "**Passing a pole or a person:** distance = length of the train.",
        "**Passing a platform or bridge:** distance = train + platform.",
        "**Two trains:** distance = sum of both lengths, at their relative speed.",
      ] },
      { kind: "example",
        title: "Crossing a platform",
        text: "A 200 m train at 90 km/h crosses a 250 m platform. How long does it take?",
        solution: "90 km/h = 25 m/s. Distance = 450 m. Time = 450 ÷ 25 = **18 seconds**." },

      { kind: "h2", text: "Boats and streams" },
      { kind: "formula", text: "Downstream = b + s;  Upstream = b − s", note: "b = speed in still water, s = speed of the stream." },
      { kind: "formula", text: "b = (down + up) ÷ 2;  s = (down − up) ÷ 2" },

      { kind: "h2", text: "Fixed distance: speed and time are inversely related" },
      { kind: "p", text: "If speeds are in the ratio 3 : 4 over the same distance, times are in the ratio 4 : 3. This saves a lot of algebra in 'late and early' questions." },

      { kind: "h2", text: "Circular tracks" },
      { kind: "p", text: "Two runners going the same way first meet when the faster one gains one full lap: time = track length ÷ (difference of speeds). Going opposite ways, use the sum of the speeds." },

      { kind: "h2", text: "Common traps" },
      { kind: "ul", items: [
        "Averaging speeds instead of dividing total distance by total time.",
        "Forgetting to add the platform length, or the other train's length.",
        "Adding speeds when the objects move in the same direction.",
        "Leaving minutes and hours mixed in one equation.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "qa-tsd-001", type: "tita", difficulty: "easy", log: LOG, stem: "Convert 72 km/h into metres per second.", answer: 20, unit: "m/s", solution: "72 × 5/18 = **20 m/s**." },
        { id: "qa-tsd-002", type: "tita", difficulty: "easy", log: LOG, stem: "A cyclist rides at 15 m/s. What is this speed in km/h?", answer: 54, unit: "km/h", solution: "15 × 18/5 = **54 km/h**." },
        { id: "qa-tsd-003", type: "mcq", difficulty: "easy", log: LOG, stem: "A car travels from A to B at 60 km/h and returns at 40 km/h. What is its average speed for the round trip?", options: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"], answer: 0, solution: "Average speed = 2 × 60 × 40 ÷ (60 + 40) = 4,800 ÷ 100 = **48 km/h**." },
        { id: "qa-tsd-004", type: "tita", difficulty: "easy", log: LOG, stem: "A bus covers 240 km at 40 km/h. How many hours does the journey take?", answer: 6, unit: "hours", solution: "Time = 240 ÷ 40 = **6 hours**." },
        { id: "qa-tsd-005", type: "tita", difficulty: "easy", log: LOG, stem: "Two cars start from the same point on the same road in the same direction at 50 km/h and 40 km/h. After how many hours will they be 30 km apart?", answer: 3, unit: "hours", solution: "Relative speed = 50 − 40 = 10 km/h. Time = 30 ÷ 10 = **3 hours**." },
        { id: "qa-tsd-006", type: "tita", difficulty: "easy", log: LOG, stem: "Two towns are 270 km apart. Two cars start towards each other from the two towns at the same time, at 40 km/h and 50 km/h. After how many hours do they meet?", answer: 3, unit: "hours", solution: "Relative speed = 40 + 50 = 90 km/h. Time = 270 ÷ 90 = **3 hours**." },
        { id: "qa-tsd-007", type: "tita", difficulty: "easy", log: LOG, stem: "A train 150 m long runs at 54 km/h. How many seconds does it take to pass a signal pole?", answer: 10, unit: "seconds", solution: "54 km/h = 15 m/s. Time = 150 ÷ 15 = **10 seconds**." },
        { id: "qa-tsd-008", type: "mcq", difficulty: "easy", log: LOG, stem: "A train 200 m long runs at 90 km/h. How long does it take to cross a platform 250 m long?", options: ["10 seconds", "18 seconds", "20 seconds", "8 seconds"], answer: 1, solution: "90 km/h = 25 m/s. Distance = 200 + 250 = 450 m. Time = 450 ÷ 25 = **18 seconds**." },
        { id: "qa-tsd-009", type: "mcq", difficulty: "easy", log: LOG, stem: "A boat's speed in still water is 12 km/h and the stream flows at 4 km/h. What is its speed upstream?", options: ["8 km/h", "16 km/h", "12 km/h", "4 km/h"], answer: 0, solution: "Upstream speed = 12 − 4 = **8 km/h**. (Downstream would be 12 + 4 = 16 km/h.)" },
        { id: "qa-tsd-010", type: "tita", difficulty: "easy", log: LOG, stem: "A boat goes downstream at 18 km/h and upstream at 10 km/h. What is its speed in still water?", answer: 14, unit: "km/h", solution: "Still-water speed = (18 + 10) ÷ 2 = **14 km/h**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "qa-tsd-011", type: "tita", difficulty: "easy", log: LOG, stem: "A man drives to his office. At 40 km/h he is 15 minutes late; at 60 km/h he is 15 minutes early. How far is his office?", answer: 60, unit: "km", solution: "The two times differ by 30 minutes = 1/2 hour. d/40 − d/60 = 1/2, so d/120 = 1/2 and d = **60 km**." },
        { id: "qa-tsd-012", type: "tita", difficulty: "easy", log: LOG, stem: "A and B cover the same distance. Their speeds are in the ratio 3 : 4. If A takes 2 hours, how long does B take, in minutes?", answer: 90, unit: "minutes", solution: "For a fixed distance, time is inversely proportional to speed. B's time = 2 × 3/4 = 1.5 hours = **90 minutes**." },
        { id: "qa-tsd-013", type: "tita", difficulty: "easy", log: LOG, stem: "Two trains 120 m and 180 m long run on parallel tracks in opposite directions at 50 km/h and 40 km/h. How many seconds do they take to cross each other?", answer: 12, unit: "seconds", solution: "Relative speed = 50 + 40 = 90 km/h = 25 m/s. Total length = 120 + 180 = 300 m. Time = 300 ÷ 25 = **12 seconds**." },
        { id: "qa-tsd-014", type: "mcq", difficulty: "easy", log: LOG, stem: "A train 100 m long at 72 km/h overtakes a train 150 m long running at 54 km/h on a parallel track in the same direction. How long does the overtaking take?", options: ["25 seconds", "50 seconds", "14 seconds", "30 seconds"], answer: 1, solution: "Relative speed = 72 − 54 = 18 km/h = 5 m/s. Distance = 100 + 150 = 250 m. Time = 250 ÷ 5 = **50 seconds**." },
        { id: "qa-tsd-015", type: "mcq", difficulty: "easy", log: LOG, stem: "A boat's speed in still water is 10 km/h and the stream flows at 2 km/h. How long does it take to go 24 km upstream and come back?", options: ["4.8 hours", "5 hours", "4 hours", "6 hours"], answer: 1, solution: "Upstream 8 km/h: 24 ÷ 8 = 3 h. Downstream 12 km/h: 24 ÷ 12 = 2 h. Total = **5 hours**." },
        { id: "qa-tsd-016", type: "tita", difficulty: "easy", log: LOG, stem: "A person covers three equal parts of a journey at 20 km/h, 30 km/h and 60 km/h. What is the average speed for the whole journey?", answer: 30, unit: "km/h", solution: "For equal distances, average speed = 3 ÷ (1/20 + 1/30 + 1/60) = 3 ÷ (6/60) = **30 km/h**." },
        { id: "qa-tsd-017", type: "tita", difficulty: "easy", log: LOG, stem: "Towns P and Q are 100 km apart. A starts from P at 30 km/h and B from Q at 20 km/h, towards each other, at the same time. How far from P do they meet?", answer: 60, unit: "km", solution: "They meet after 100 ÷ (30 + 20) = 2 hours. A has covered 30 × 2 = **60 km** from P." },
        { id: "qa-tsd-018", type: "tita", difficulty: "easy", log: LOG, stem: "A sets off at 40 km/h. One hour later B starts from the same place along the same road at 60 km/h. How many hours after B starts does B catch A?", answer: 2, unit: "hours", solution: "A's head start = 40 km. B gains 60 − 40 = 20 km each hour, so B catches A after 40 ÷ 20 = **2 hours**." },
        { id: "qa-tsd-019", type: "mcq", difficulty: "easy", log: LOG, stem: "A car would take 1 hour less to cover 120 km if its speed were 10 km/h more. What is its usual speed?", options: ["20 km/h", "30 km/h", "40 km/h", "24 km/h"], answer: 1, solution: "Check: at 30 km/h, 120 km takes 4 h; at 40 km/h it takes 3 h, one hour less. So the speed is **30 km/h**.\n(Algebra: 120/v − 120/(v + 10) = 1 gives v² + 10v − 1200 = 0, so v = 30.)" },
        { id: "qa-tsd-020", type: "tita", difficulty: "easy", log: LOG, stem: "Two runners start together from the same point on a 400 m circular track, running in the same direction at 5 m/s and 3 m/s. After how many seconds do they first meet again?", answer: 200, unit: "seconds", solution: "The faster runner must gain one full lap of 400 m at a relative speed of 5 − 3 = 2 m/s. Time = 400 ÷ 2 = **200 seconds**." },
      ],
    },
  ],
};
