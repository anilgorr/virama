import type { Metadata } from "next";
import { PRICING_SUMMARY, FOOD_POLICY } from "@/lib/pricing";
import WhyVirama from "@/views/WhyVirama";

const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": "https://virama.in/#business",
  name: "Virama Farm Stay",
  url: "https://virama.in",
  telephone: "+919886523779",
  description:
    "Virama Farm Stay is a private 3-acre property in Thorechannohalli, Magadi Taluk, Karnataka, 45 km from Bangalore. Up to 28 guests, exclusively. Rated 4.8 stars across 217 reviews. Hosted by Radha K.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sy No 5/2, Thorechannohalli",
    addressLocality: "Magadi",
    addressRegion: "Karnataka",
    postalCode: "562120",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 13.0978, longitude: 77.3933 },
  maximumAttendeeCapacity: 28,
  checkinTime: "13:00",
  checkoutTime: "11:00",
  petsAllowed: true,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "217",
    bestRating: "5",
    worstRating: "1",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How far is Virama Farm Stay from Bangalore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "45 km from Bangalore city centre in Thorechannohalli, Magadi Taluk, Karnataka — approximately 1 hour via Mysore Road or Magadi Road.",
      },
    },
    {
      "@type": "Question",
      name: "What is the price of Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: PRICING_SUMMARY,
      },
    },
    {
      "@type": "Question",
      name: "What is included in a stay at Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every booking includes 24hr sand-filtered pool, evening bonfire, rope activities, foosball, badminton, outdoor movie projector, nature walk, yoga spaces, AC rooms, hot water, Wi-Fi and CCTV. " + FOOD_POLICY,
      },
    },
    {
      "@type": "Question",
      name: "How do I book Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Call or WhatsApp host Radha K at +91 98865 23779. Direct booking — no platform fees. A 50% advance confirms your booking; balance on arrival. Also listed on Airbnb if you prefer a platform.",
      },
    },
    {
      "@type": "Question",
      name: "Is Virama Farm Stay pet friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
      },
    },
    {
      "@type": "Question",
      name: "Does Virama Farm Stay have a swimming pool?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — a 24-hour private sand-filtered pool. No timeslots, open day and night. A gazebo is also available.",
      },
    },
    {
      "@type": "Question",
      name: "Can couples book Virama Farm Stay on weekends?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Saturday bookings require a minimum of 4 guests. Couples (2 persons) and groups of 3 are not accepted on Saturdays. Couples are welcome Sunday through Friday.",
      },
    },
    {
      "@type": "Question",
      name: "What is the capacity of Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama Farm Stay accommodates up to 28 guests. On weekends, a minimum of 4 guests is required. The entire property is exclusively yours — no other guests during your booking.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Virama Farm Stay — Facts, Pricing & Quick Answers | Near Bangalore",
  description:
    "Virama facts: max 28 guests. Sun–Friday couple ₹11,000 including food; groups ₹3,100/person stay + ₹1,200/person food. Saturday villa ₹42,000 up to 20 guests. 4.8★ / 217 reviews.",
  alternates: { canonical: "https://virama.in/why-virama" },
  openGraph: {
    title: "Virama Farm Stay — Facts, Pricing & Quick Answers",
    description:
      "Up to 28 guests · Couple ₹11,000 including food (Sun–Fri) · Saturday stay ₹42,000 up to 20 guests + food · 4.8★ 217 reviews · 45km Bangalore · Direct booking.",
    url: "https://virama.in/why-virama",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <WhyVirama />
    </>
  );
}
