// lib/site.ts: site-wide constants.
export const SITE_URL = "https://www.pexeta.academy";
export const SITE_NAME = "Pexeta Academy";
export const SITE_TAGLINE = "Prepare with a plan.";

export const EDITOR = {
  name: "Balasubramanian VA",
  role: "Editor",
  credentials: "MBA (Finance), IIT Madras · B.E., College of Engineering Guindy",
  bio: "Founder & Director of Pexeta Analytics Solutions since 2012. Writes and reviews the exam guides on Pexeta Academy.",
  slug: "balasubramanian-va",
  photo: "/images/balasubramanian-va.jpg",
  education: [
    { what: "MBA (Finance)", where: "Indian Institute of Technology Madras" },
    { what: "B.E., Electronics & Communication", where: "College of Engineering Guindy, Anna University" },
  ],
  roles: ["Founder & Director, Pexeta Analytics Solutions (since December 2012)", "Editor, Pexeta Academy"],
  sameAs: ["https://www.linkedin.com/in/balasubramanian-va/"] as string[],
};
export const AUTHOR_URL = `/author/${EDITOR.slug}`;

export const CONTACT_EMAIL = "hello@pexeta.academy";

export const DISCLAIMER_SHORT =
  "Pexeta Academy is an independent study website. It is not affiliated with, endorsed by or connected to the Indian Institutes of Management or any exam body. Exam dates and rules are taken from official notices and linked; always confirm on the official website before you act.";
