import type { Metadata } from "next";
import { DISCLAIMER_SHORT } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer", alternates: { canonical: "/disclaimer" } };

export default function Disclaimer() {
  return (
    <div className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <h1 className="headline text-4xl font-bold">Disclaimer</h1>
      <p>{DISCLAIMER_SHORT}</p>
      <p>CAT is conducted by the Indian Institutes of Management. Names of exams and institutions are used only to describe what our material helps you prepare for.</p>
      <p>Practice questions on this site are written to reflect the topics and formats of an exam. They are not past questions and do not reproduce any exam paper.</p>
    </div>
  );
}
