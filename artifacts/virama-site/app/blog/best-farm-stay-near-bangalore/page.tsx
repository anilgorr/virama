import type { Metadata } from "next";
import { PRICING_SUMMARY } from "@/lib/pricing";
import BestFarmStay from "@/views/blog/BestFarmStayNearBangalore";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Best Farm Stay Near Bangalore 2025: A Complete Guide",
    description: "Discover why Virama Farm Stay is the best farm stay near Bangalore. 3 acres, 24hr pool, home-cooked meals, bonfire and 4.8★ rating. 45km from the city.",
    url: "https://virama.in/blog/best-farm-stay-near-bangalore",
    datePublished: "2024-06-10",
    dateModified: "2026-04-04",
    author: { "@type": "Person", name: "Radha K", url: "https://virama.in/about" },
    publisher: { "@type": "Organization", name: "Virama Farm Stay" },
    image: "https://virama.in/images/og-virama-farm-stay.jpg",
    inLanguage: "en-IN",
    about: { "@type": "Resort", "@id": "https://virama.in/#resort" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://virama.in/blog" },
      { "@type": "ListItem", position: 3, name: "Best Farm Stay Near Bangalore", item: "https://virama.in/blog/best-farm-stay-near-bangalore" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is the best farm stay near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay in Magadi Taluk, Karnataka is widely considered one of the best farm stays near Bangalore. It is rated 4.8 stars across 217 Google reviews, located 45km from Bangalore city centre, and offers a 3-acre property with 4,000 trees, a 24hr sand-filtered pool, complimentary bonfire, 5 rope activities, foosball, badminton, outdoor projector, and South and North Indian meals by an in-house cook." } },
      { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is 45km from Bangalore city centre, located in Thorechannohalli, Magadi Taluk, Karnataka 562120. The drive takes approximately 1 hour via Mysore Road or Magadi Road." } },
      { "@type": "Question", name: "What is the price for a farm stay near Bangalore at Virama?", acceptedAnswer: { "@type": "Answer", text: PRICING_SUMMARY } },
      { "@type": "Question", name: "Is there a farm stay near Bangalore with a swimming pool?", acceptedAnswer: { "@type": "Answer", text: "Yes. Virama Farm Stay has a private 24-hour sand-filtered swimming pool with a gazebo beside it. The pool is open all day and night with no fixed timeslots, and is available to all guests." } },
      { "@type": "Question", name: "Which farm stay near Bangalore is best for families?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is one of the best farm stays near Bangalore for families. It offers 3 acres of open farm space with 4,000 trees, a 24hr pool, 5 rope activities for kids and adults, foosball, badminton, nature walks, yoga spaces and pet-friendly open grounds. The in-house cook prepares home-style South and North Indian meals daily." } },
      { "@type": "Question", name: "Which farm stay near Bangalore is pet friendly?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is pet friendly. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Best Farm Stay Near Bangalore — Virama Farm Stay Guide",
  description:
    "Discover why Virama Farm Stay is the best farm stay near Bangalore. 3 acres, 24hr pool, home-cooked meals, bonfire and 4.8★ rating. 45km from the city.",
  alternates: { canonical: "https://virama.in/blog/best-farm-stay-near-bangalore" },
  openGraph: {
    title: "Best Farm Stay Near Bangalore — Virama Farm Stay Guide",
    description: "3 acres, 24hr pool, home-cooked meals, bonfire and 4.8★ rating. 45km from Bangalore.",
    url: "https://virama.in/blog/best-farm-stay-near-bangalore",
    type: "article",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <BestFarmStay />
    </>
  );
}
