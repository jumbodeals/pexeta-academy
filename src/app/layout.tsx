import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import Analytics from "./analytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: "CAT preparation with a plan: an original topic map, concept notes and practice, plus CAT 2026 dates and updates linked to the official notices.",
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="font-sans antialiased">
        <Header />
        <main className="mx-auto max-w-6xl px-4">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
