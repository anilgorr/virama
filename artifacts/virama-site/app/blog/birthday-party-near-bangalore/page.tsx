import type { Metadata } from "next";
import { PRICING_SUMMARY, SATURDAY_DESCRIPTION } from "@/lib/pricing";
import BirthdayPartyBlog from "@/views/blog/BirthdayPartyNearBangalore";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Birthday Party Near Bangalore: How to Plan a Private Farm Celebration",
    description: "Plan the perfect birthday party near Bangalore at a private farm stay. Pool, bonfire, outdoor projector, fresh food — Virama is the ideal celebration venue.",
    url: "https://virama.in/blog/birthday-party-near-bangalore",
    datePublished: "2024-07-15",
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
      { "@type": "ListItem", position: 3, name: "Birthday Party Near Bangalore", item: "https://virama.in/blog/birthday-party-near-bangalore" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Where can I celebrate a birthday party near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay in Magadi Taluk, 45km from Bangalore, is a private birthday party venue with one villa, a 24hr sand-filtered pool, bonfire, outdoor projector, rope activities, foosball and badminton. " + SATURDAY_DESCRIPTION } },
      { "@type": "Question", name: "How much does a birthday party near Bangalore cost at Virama?", acceptedAnswer: { "@type": "Answer", text: PRICING_SUMMARY + " For 20 guests on Saturday: ₹66,000 including food (₹3,300/person)." } },
      { "@type": "Question", name: "How many people can attend a birthday party at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay accommodates up to 28 guests. All bookings are for exclusive property use; for more than 28 guests call Radha K at +91 9886-523-779." } },
      { "@type": "Question", name: "What activities are available for a birthday party near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "At Virama Farm Stay: 24hr sand-filtered pool, complimentary bonfire every evening, outdoor projector for movie nights, 5 rope activities, foosball, badminton, nature walk through 3 acres and 4,000 trees, and yoga spaces. All activities are included in the booking." } },
      { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore for a birthday party?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is 45km from Bangalore city centre, approximately 1 hour via Mysore Road or Magadi Road. Free parking available on-site for 10+ vehicles." } },
      { "@type": "Question", name: "Can I bring a birthday cake to Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Yes. Virama Farm Stay does not provide a birthday cake, so guests are encouraged to bring their own from Bangalore. Order from your favourite bakery and carry it along — the in-house cook will handle all meals." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Birthday Party Near Bangalore — Farm Stay Celebration Guide",
  description:
    "Plan the perfect birthday party near Bangalore at a private farm stay. Pool, bonfire, outdoor projector, fresh food — Virama is the ideal celebration venue.",
  alternates: { canonical: "https://virama.in/blog/birthday-party-near-bangalore" },
  openGraph: {
    title: "Birthday Party Near Bangalore — Farm Stay Celebration Guide | Virama",
    description: "Pool, bonfire, outdoor projector, fresh food — Virama Farm Stay is the ideal birthday party venue near Bangalore.",
    url: "https://virama.in/blog/birthday-party-near-bangalore",
    type: "article",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <BirthdayPartyBlog />
    </>
  );
}
