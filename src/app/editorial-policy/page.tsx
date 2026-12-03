import type { Metadata } from "next";
import Link from "next/link";
import { EDITOR } from "@/lib/site";

export const metadata: Metadata = { title: "How we write questions and notes", alternates: { canonical: "/editorial-policy" } };

export default function EditorialPolicy() {
  return (
    <div className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <h1 className="headline text-4xl font-bold">How we write questions and notes</h1>
      <h2>Every question is original</h2>
      <ul>
        <li>We write each question from our topic map: our own scenario, numbers, wording and answer options.</li>
        <li>We do not use past exam papers, coaching material or &ldquo;memory-based&rdquo; questions, and we do not reword other people&rsquo;s questions.</li>
        <li>Reading passages are written by us or taken from works whose copyright has expired, with the source credited.</li>
        <li>We keep a record of when and by whom each question was written.</li>
      </ul>
      <h2>Every question is checked</h2>
      <p>Each question and worked solution is checked for accuracy and clarity by our editor before it goes live. If you spot an error, <Link href="/contact">tell us</Link> and we will fix it.</p>
      <h2>Exam facts come from official notices</h2>
      <p>Dates, fees and rules are taken from the conducting body&rsquo;s notice and linked in a Sources section on each page, along with the date we last checked.</p>
      <h2>Who is responsible</h2>
      <p>Content is written and reviewed under <Link href={`/author/${EDITOR.slug}`}>{EDITOR.name}</Link>, {EDITOR.credentials}.</p>
    </div>
  );
}
