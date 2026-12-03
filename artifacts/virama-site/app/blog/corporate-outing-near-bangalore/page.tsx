import type { Metadata } from "next";
import { PRICING_SUMMARY } from "@/lib/pricing";
import CorporateOuting from "@/views/blog/CorporateOutingNearBangalore";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Corporate Outing Near Bangalore 2025: Complete Planning Guide for Teams",
    description: "Planning a corporate outing near Bangalore? Virama Farm Stay offers a private 3-acre farm — rope activities, bonfire, pool, foosball, badminton and catered meals for your team.",
    url: "https://virama.in/blog/corporate-outing-near-bangalore",
    datePublished: "2024-11-12",
    dateModified: "2026-04-04",
    author: { "@type": "Person", name: "Radha K", url: "https://virama.in/about" },
    publisher: { "@type": "Organization", name: "Virama Farm Stay" },
    image: "https://virama.in/images/og-virama-farm-stay.jpg",
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://virama.in/blog" },
      { "@type": "ListItem", position: 3, name: "Corporate Outing Near Bangalore", item: "https://virama.in/blog/corporate-outing-near-bangalore" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Where can we go for a corporate outing near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay in Magadi Taluk, Karnataka is a popular corporate outing venue near Bangalore — 45km from the city, exclusively bookable for teams. It offers 5 rope activities for team building, an outdoor projector for presentations or movie nights, complimentary bonfire, foosball, badminton, 24hr pool and South and North Indian meals by an in-house cook. Rated 4.8 stars across 221 Google reviews." } },
      { "@type": "Question", name: "How much does a corporate outing near Bangalore cost at Virama?", acceptedAnswer: { "@type": "Answer", text: PRICING_SUMMARY + " For 20 guests on Saturday: ₹66,000 including food (₹3,300/person)." } },
      { "@type": "Question", name: "What team building activities are available at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay has 5 rope activity stations, foosball, badminton, an outdoor projector (for presentations, group games or movie nights), a complimentary bonfire, a nature walk through 3 acres and 4,000 trees, and yoga spaces. The rope activities take 1.5–2 hours for a full team rotation." } },
      { "@type": "Question", name: "How many people can attend a corporate outing at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay accommodates up to 28 guests. The property has 5 king-size rooms and 1 ten-bed bunker room. For teams larger than 28, call Radha K at +91 9886-523-779 to discuss." } },
      { "@type": "Question", name: "Is there a projector available for a corporate outing at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Yes. Virama Farm Stay has an outdoor projector available for all bookings. It can be used for presentations, team activities, quizzes, group games or movie nights under the open sky. Confirm requirements with Radha K when booking." } },
      { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore for a corporate trip?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. For a corporate team, this means leaving the office by 2pm and arriving by 3pm with a full afternoon of activities ahead." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Corporate Outing Near Bangalore — Team Retreat Planning Guide",
  description:
    "Planning a corporate outing near Bangalore? Virama Farm Stay offers a private 3-acre farm — rope activities, bonfire, pool, foosball, badminton and catered meals for your team.",
  alternates: { canonical: "https://virama.in/blog/corporate-outing-near-bangalore" },
  openGraph: {
    title: "Corporate Outing Near Bangalore — Team Retreat Planning Guide | Virama",
    description: "Private 3-acre farm — rope activities, bonfire, pool, foosball, badminton, catered meals for your team near Bangalore.",
    url: "https://virama.in/blog/corporate-outing-near-bangalore",
    type: "article",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <CorporateOuting />
    </>
  );
}
