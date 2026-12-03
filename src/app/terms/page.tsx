import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <div className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <h1 className="headline text-4xl font-bold">Terms of use</h1>
      <p>By using {SITE_NAME}, you agree to these terms.</p>
      <h2>Our content</h2>
      <p>The questions, solutions, notes, topic maps and study plans on this site are original works owned by Pexeta Analytics Solutions. You may use them for your own preparation. You may not copy, republish, sell or use them to teach in a commercial course, or feed them into another question bank, without our written permission.</p>
      <h2>Exam information</h2>
      <p>Exam dates and rules are summarised from official notices and linked. Exam bodies can change them at any time; the official notice always prevails. We are not affiliated with any exam body.</p>
      <h2>No guarantee of results</h2>
      <p>Our material is for practice. We do not promise any score, percentile, call or admission.</p>
      <h2>Changes</h2>
      <p>We may update these terms. The latest version is always on this page.</p>
    </div>
  );
}
