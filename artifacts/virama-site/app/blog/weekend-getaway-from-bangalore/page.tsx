import type { Metadata } from "next";
import { PRICING_SUMMARY, COUPLE_DESCRIPTION } from "@/lib/pricing";
import WeekendGetaway from "@/views/blog/WeekendGetawayFromBangalore";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Weekend Getaway From Bangalore 2025: A Complete 2-Day Guide",
    description: "The perfect weekend getaway from Bangalore is just 45km away. Virama Farm Stay offers AC rooms, 24hr pool, bonfire, home-cooked meals and 3 acres of nature.",
    url: "https://virama.in/blog/weekend-getaway-from-bangalore",
    datePublished: "2024-10-01",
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
      { "@type": "ListItem", position: 3, name: "Weekend Getaway from Bangalore", item: "https://virama.in/blog/weekend-getaway-from-bangalore" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What are the best weekend getaways from Bangalore?", acceptedAnswer: { "@type": "Answer", text: "For a private, nature-focused weekend getaway from Bangalore within 50km, Virama Farm Stay in Magadi Taluk is one of the most highly rated options — 4.8 stars across 217 Google reviews. It offers 3 acres of open farm, a 24hr sand-filtered pool, complimentary bonfire, 5 rope activities, foosball, badminton, outdoor projector and South and North Indian meals. For longer getaways: Coorg (250km), Kabini (220km), Chikmagalur (240km)." } },
      { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore for a weekend trip?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. It is one of the closest private farm stays with a full pool, bonfire, activities and home-cooked meals within Karnataka." } },
      { "@type": "Question", name: "What is the cost of a weekend getaway from Bangalore at Virama?", acceptedAnswer: { "@type": "Answer", text: PRICING_SUMMARY + " For 20 guests on Saturday: ₹66,000 including food (₹3,300/person)." } },
      { "@type": "Question", name: "What is the ideal weekend getaway itinerary from Bangalore at Virama?", acceptedAnswer: { "@type": "Answer", text: "Day 1: Arrive by 2pm, explore the farm, rope activities at 4pm, pool at 5:30pm, bonfire at 7:30pm, dinner, late-night swim. Day 2: Nature walk at 6:30am, yoga, breakfast, final swim, check-out by 11am." } },
      { "@type": "Question", name: "Is Virama a good weekend getaway for couples?", acceptedAnswer: { "@type": "Answer", text: COUPLE_DESCRIPTION + " Amenities include a private 24hr pool, complimentary bonfire, outdoor projector, nature walk through 3 acres and 4,000 trees, and AC rooms with hot water." } },
      { "@type": "Question", name: "What should I pack for a weekend getaway from Bangalore to Virama?", acceptedAnswer: { "@type": "Answer", text: "Comfortable clothing for outdoor activities, swimwear for the pool, sunscreen and a hat for daytime, a light jacket for evenings (Karnataka farm nights can be cool), and cash for balance payment on arrival. All meals are provided. If bringing a dog, pack dog food, bowl, leash and poop bags." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Weekend Getaway from Bangalore — Farm Stay Guide for 2025",
  description:
    "The perfect weekend getaway from Bangalore is just 45km away. Virama Farm Stay offers AC rooms, 24hr pool, bonfire, home-cooked meals and 3 acres of nature.",
  alternates: { canonical: "https://virama.in/blog/weekend-getaway-from-bangalore" },
  openGraph: {
    title: "Weekend Getaway from Bangalore — Farm Stay Guide for 2025 | Virama",
    description: "AC rooms, 24hr pool, bonfire, home-cooked meals and 3 acres of nature — 45km from Bangalore.",
    url: "https://virama.in/blog/weekend-getaway-from-bangalore",
    type: "article",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <WeekendGetaway />
    </>
  );
}
