# pexeta.academy

Exam preparation site by Pexeta Analytics Solutions. Starting with CAT, then bank exams, then UPSC.

Next.js (App Router) + Tailwind CSS 4, same setup as pexeta-money.

- `src/lib/cat.ts`: CAT facts, updates timeline and topic map. Add an update row whenever iimcat.ac.in posts a notice, and bump `CAT_CHECKED`.
- Every page that states exam facts shows a Sources box.
- Questions and notes must be original (see /editorial-policy).

```
npm install
npm run dev
```
