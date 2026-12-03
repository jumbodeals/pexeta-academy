import type { Metadata } from "next";
import Link from "next/link";
import { EDITOR, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <div className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <h1 className="headline text-4xl font-bold">About {SITE_NAME}</h1>
      <p>{SITE_NAME} helps students prepare for competitive exams in India with a clear plan: a topic map for the whole exam, a short note for each chapter, chapter-wise practice tests and a weekly study calendar.</p>
      <p>We are starting with CAT. Bank exams (SBI and IBPS PO) come next, followed by UPSC.</p>
      <h2>What we promise</h2>
      <ul>
        <li><strong>Original material.</strong> Every question and note is written by us. We do not copy past papers, coaching material or &ldquo;memory-based&rdquo; questions.</li>
        <li><strong>Official facts, linked.</strong> Exam dates, fees and rules come from the conducting body&rsquo;s notice, with a link.</li>
        <li><strong>A named editor.</strong> Content is written and reviewed by <Link href={`/author/${EDITOR.slug}`}>{EDITOR.name}</Link>, {EDITOR.credentials}.</li>
      </ul>
      <p>{SITE_NAME} is run by Pexeta Analytics Solutions. It is not affiliated with the Indian Institutes of Management or any exam body.</p>
    </div>
  );
}
