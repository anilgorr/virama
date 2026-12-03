// Target cluster: farm stay near bangalore (~47k impressions/month, currently pos 9.2 — goal is top 3)

import type { Metadata } from "next";
import FarmStayNearBangalore from "@/views/FarmStayNearBangalore";

const TOURIST_ATTRACTION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  name: "Virama Farm Stay",
  description:
    "Luxury boho farm stay near Bangalore with private pool and home-cooked breakfast",
  url: "https://virama.in/farm-stay-near-bangalore",
  touristType: ["Couples", "Families", "Friends groups"],
  amenityFeature: [
    "Private pool",
    "Home-cooked breakfast",
    "Bonfire",
    "Nature walks",
    "Pet friendly",
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which is the best farm stay near Bangalore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama is consistently rated one of the top farm stays near Bangalore for couples and families. It's 45 minutes from the city, with a private pool, home-cooked breakfast and a genuine farm setting — not a resort dressed up as one.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Virama from Bangalore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama is approximately 32–42 km from Bangalore depending on where you're starting from — around 45 minutes from MG Road under normal traffic.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a farm stay near Bangalore with a pool?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — Virama has a private pool available exclusively to guests staying at the property. No shared access, no timeslots.",
      },
    },
    {
      "@type": "Question",
      name: "What is the price of Virama farm stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sunday–Friday: couple ₹11,000 including food for 2; other groups ₹3,100/person stay + ₹1,200/person food. Saturday stay ₹42,000 up to 20 guests (min 4); 21–28 guests remain ₹2,000/person stay + ₹1,200/person food. See virama.in/pricing.",
      },
    },
    {
      "@type": "Question",
      name: "Is Virama pet friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
      },
    },
    {
      "@type": "Question",
      name: "Can I do a same-day booking at Virama?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend booking at least 3–5 days in advance, especially for weekends. Check live availability at virama.in/book.",
      },
    },
    {
      "@type": "Question",
      name: "Is Virama farm stay good for couples?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's one of the most popular choices for couples escaping Bangalore for a weekend — private setting, no crowds, bonfire evenings and a pool.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get to Virama from Bangalore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We'll send you a Google Maps pin and detailed directions after booking. The drive is mostly highway with the last stretch through village roads.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Best Farm Stay Near Bangalore | Virama — 45 Min from the City",
  description:
    "Virama is a luxury boho farm stay 45 minutes from Bangalore. Private pool, home-cooked breakfast, open skies. Book your weekend escape.",
  alternates: { canonical: "https://virama.in/farm-stay-near-bangalore" },
  openGraph: {
    title: "Best Farm Stay Near Bangalore | Virama — 45 Min from the City",
    description:
      "Virama is a luxury boho farm stay 45 minutes from Bangalore. Private pool, home-cooked breakfast, open skies. Book your weekend escape.",
    url: "https://virama.in/farm-stay-near-bangalore",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(TOURIST_ATTRACTION_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <FarmStayNearBangalore />
    </>
  );
}
