import type { Metadata } from "next";
import About from "@/views/About";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://virama.in/about#webpage",
  url: "https://virama.in/about",
  name: "About Virama Farm Stay — Radha K, Host & Founder",
  description: "Virama Farm Stay was founded by Radha K in Thorechannohalli, Magadi, Karnataka. A 3-acre private farm stay 45km from Bangalore with 4,000 trees, 24hr pool, and home-cooked meals.",
  about: { "@type": "Resort", "@id": "https://virama.in/#resort" },
  author: {
    "@type": "Person",
    name: "Radha K",
    jobTitle: "Founder & Host, Virama Farm Stay",
    telephone: "+919886523779",
    email: "anilgorraladaku@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sy no 5/2, Thorechannohalli",
      addressLocality: "Magadi",
      addressRegion: "Karnataka",
      postalCode: "562120",
      addressCountry: "IN",
    },
  },
};

export const metadata: Metadata = {
  title: "About Virama Farm Stay — Radha K, Host & Founder | Near Bangalore",
  description:
    "Meet Radha K, founder of Virama Farm Stay near Bangalore. A 3-acre private farm in Thorechannohalli, Magadi — 4,000 trees, 24hr pool, and home-cooked meals. Rated 4.8★ across 221 reviews.",
  alternates: { canonical: "https://virama.in/about" },
  openGraph: {
    title: "About Virama Farm Stay — Radha K, Host & Founder | Near Bangalore",
    description: "Meet Radha K, founder of Virama Farm Stay near Bangalore. 3-acre farm, 4,000 trees, 4.8★ · 221 reviews.",
    url: "https://virama.in/about",
    type: "profile",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <About />
    </>
  );
}
