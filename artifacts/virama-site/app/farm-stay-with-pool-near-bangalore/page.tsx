import type { Metadata } from "next";
import FarmStayWithPoolNearBangalore from "@/views/FarmStayWithPoolNearBangalore";

const PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://virama.in/farm-stay-with-pool-near-bangalore#webpage",
      url: "https://virama.in/farm-stay-with-pool-near-bangalore",
      name: "Farm Stay Near Bangalore With a Pool | Virama Farm Stay",
      about: { "@id": "https://virama.in/#business" },
      primaryImageOfPage: "https://virama.in/images/og-virama-farm-stay.jpg",
      description:
        "Virama Farm Stay has a private 24-hour sand-filtered pool, 45km from Bangalore. Exclusive use, no timeslots, no sharing.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is there a farm stay near Bangalore with a pool?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Virama Farm Stay in Magadi Taluk, 45 km from Bangalore, has a private 24-hour sand-filtered pool that is exclusively yours during your stay, with a gazebo beside it.",
          },
        },
        {
          "@type": "Question",
          name: "Is the pool private or shared?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Completely private. The entire property is booked to one group at a time, so the pool is used only by you and your group — no timeslots, no other guests.",
          },
        },
        {
          "@type": "Question",
          name: "Is the pool heated?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The pool is sand-filtered. It is not heated.",
          },
        },
        {
          "@type": "Question",
          name: "Can we use the pool at night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The pool is open 24 hours — swim any time, day or night.",
          },
        },
        {
          "@type": "Question",
          name: "How much is a pool farm stay at Virama?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sunday–Friday: couple ₹11,000 including food for 2; groups ₹3,100/person stay + ₹1,200/person food. Saturday stay ₹42,000 up to 20 guests (min 4); 21–28 guests remain ₹2,000/person stay + ₹1,200/person food. Max 28 guests.",
          },
        },
        {
          "@type": "Question",
          name: "Are pets allowed in the pool?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
          },
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: "Farm Stay Near Bangalore With a Pool | Virama — Private 24hr Pool",
  description:
    "Virama Farm Stay has a private 24-hour sand-filtered pool, 45km from Bangalore. No timeslots, no sharing — the whole pool is yours. 4.8★, 221 reviews. Book direct.",
  alternates: { canonical: "https://virama.in/farm-stay-with-pool-near-bangalore" },
  openGraph: {
    title: "Farm Stay Near Bangalore With a Pool | Virama Farm Stay",
    description:
      "Private 24hr pool, 45km from Bangalore. Sun–Friday couple ₹11,000 including food for 2. Saturday stay ₹42,000 up to 20 guests + food. 4.8★ · 221 reviews.",
    url: "https://virama.in/farm-stay-with-pool-near-bangalore",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }}
      />
      <FarmStayWithPoolNearBangalore />
    </>
  );
}
