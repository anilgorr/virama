import type { Metadata } from "next";
import Events from "@/views/Events";

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Farm Events at Virama Farm Stay",
  provider: { "@id": "https://virama.in/#business" },
  areaServed: { "@type": "City", name: "Bangalore" },
  description:
    "Farm weddings, corporate retreats, birthday parties, and family reunions on an exclusive 3-acre property 45 km from Bangalore. Up to 28 guests. Hosted by Radha K.",
  offers: {
    "@type": "Offer",
    price: "42000",
    priceCurrency: "INR",
    description: "Saturday stay for up to 20 guests, minimum 4, plus ₹1,200/person food. For 21–28 guests: ₹2,000/person stay + ₹1,200/person food.",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What types of events can be hosted at Virama Farm Stay near Bangalore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama Farm Stay hosts farm weddings, birthday parties, corporate retreats, and family reunions. All events are exclusively on the private 3-acre property — no other guests during your event.",
      },
    },
    {
      "@type": "Question",
      name: "How many guests can Virama Farm Stay accommodate for an event?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama Farm Stay can comfortably host up to 28 guests. For weekend events the entire property is exclusively yours — 5 king rooms, 1 bunker room (10 beds), pool, bonfire area, gazebo and open farm.",
      },
    },
    {
      "@type": "Question",
      name: "Is the property exclusive during events at Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. When you book Virama Farm Stay for an event, the entire 3-acre property is exclusively yours for the duration of your stay. There are no other guests or strangers on the property.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Virama Farm Stay from Bangalore for events?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama Farm Stay is located 45km from Bangalore city centre in Thorechannohalli, Magadi Taluk, Karnataka — approximately 1 to 1.5 hours by road.",
      },
    },
    {
      "@type": "Question",
      name: "What facilities are available for events at Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Event facilities include: 24-hour sand-filtered pool, evening bonfire, gazebo, outdoor movie projector, 5 rope activity stations, badminton, foosball, in-house cook for catered meals, and AC rooms for overnight stays.",
      },
    },
    {
      "@type": "Question",
      name: "How do I enquire about hosting an event at Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact host Radha K directly on WhatsApp at +91 9886 523 779. She personally handles every event inquiry — no middlemen, no booking manager. She'll help you plan dates, guest count and catering.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Farm Events Near Bangalore — Weddings, Birthdays, Corporate & Family",
  description:
    "Host your event at Virama Farm Stay near Bangalore. Farm weddings, birthday parties, corporate retreats, family reunions — private 3-acre property, up to 28 guests. 45km from Bangalore.",
  alternates: { canonical: "https://virama.in/events" },
  openGraph: {
    title: "Farm Events Near Bangalore — Weddings, Birthdays, Corporate & Family | Virama",
    description: "Private 3-acre farm near Bangalore for weddings, birthday parties, corporate retreats and family reunions. Up to 28 guests.",
    url: "https://virama.in/events",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <Events />
    </>
  );
}
