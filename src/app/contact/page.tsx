import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <div className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <h1 className="headline text-4xl font-bold">Contact us</h1>
      <p>For questions, corrections or feedback, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <h2>Found an error in a question?</h2>
      <p>Tell us the page and the question. We check every report and correct the question or its solution where needed.</p>
      <h2>Copyright concerns</h2>
      <p>If you believe something on this site copies your work, email us with the page and the original. We will review it promptly and remove it if the concern is valid.</p>
    </div>
  );
}
