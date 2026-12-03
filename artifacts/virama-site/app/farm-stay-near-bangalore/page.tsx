// The single page for "farm stay near Bangalore" searches. The old blog guide
// (/blog/best-farm-stay-near-bangalore) and two thin duplicates were merged into it
// on 3 Dec 2026 and now 301 here (see netlify.toml).

import type { Metadata } from "next";
import FarmStayGuide from "@/views/FarmStayGuide";
import { FAQS } from "@/lib/farmStayFaqs";

const URL = "https://virama.in/farm-stay-near-bangalore";
const TITLE = "Farm Stay Near Bangalore | Virama — 45 km, Private Pool, 4.8★";
const DESCRIPTION =
  "Virama is a private 3-acre farm stay in Magadi, 45 km from Bangalore. 24hr pool, home-cooked meals, bonfire, rope activities. Rated 4.8★ on 221 Google reviews. Book direct.";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: "Farm Stay Near Bangalore: Virama, 45 km from the City",
      description: DESCRIPTION,
      url: URL,
      datePublished: "2025-01-15",
      dateModified: "2026-12-03",
      author: { "@type": "Person", name: "Radha K", url: "https://virama.in/about" },
      publisher: {
        "@type": "Organization",
        name: "Virama Farm Stay",
        url: "https://virama.in",
        logo: { "@type": "ImageObject", url: "https://virama.in/logo-dark.png" },
      },
      image: "https://virama.in/images/og-virama-farm-stay.jpg",
      mainEntityOfPage: { "@type": "WebPage", "@id": URL },
      about: { "@type": "Resort", "@id": "https://virama.in/#resort" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
        { "@type": "ListItem", position: 2, name: "Farm Stay Near Bangalore", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "article" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <FarmStayGuide />
    </>
  );
}
