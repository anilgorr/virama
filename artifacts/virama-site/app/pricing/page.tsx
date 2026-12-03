import type { Metadata } from "next";
import { PRICING_SUMMARY } from "@/lib/pricing";
import Pricing from "@/views/Pricing";

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the price of Virama farm stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: PRICING_SUMMARY,
      },
    },
    {
      "@type": "Question",
      name: "Is breakfast included at Virama farm stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Sunday–Friday ₹11,000 couple package includes food for both guests. Otherwise, all meals are additional at ₹1,200 per person: breakfast, lunch, high tea and dinner. Kids 0–4 eat free, ages 5–8 pay half, and 9+ pay full.",
      },
    },
    {
      "@type": "Question",
      name: "What is the cancellation policy at Virama farm stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Virama Farm Stay requires a 50% advance payment to confirm your booking. The balance is paid on arrival. For specific cancellation and refund terms, contact host Radha K directly on WhatsApp at +91 9886 523 779 before booking.",
      },
    },
    {
      "@type": "Question",
      name: "How much does it cost to book Virama Farm Stay for a group?",
      acceptedAnswer: {
        "@type": "Answer",
        text: PRICING_SUMMARY,
      },
    },
    {
      "@type": "Question",
      name: "Are pets allowed at Virama Farm Stay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
      },
    },
    {
      "@type": "Question",
      name: "What is included in the stay price beyond meals?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All bookings include: 24-hour sand-filtered pool, evening bonfire, rope activities, foosball, carrom, badminton, outdoor movie projector, nature walk, AC king rooms, hot water, free Wi-Fi, and CCTV — all at no extra charge.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Virama Farm Stay Prices | Bangalore Farm Stay Packages",
  description:
    "Transparent pricing for Virama Farm Stay near Bangalore. Weekend packages, weekday rates, group bookings and seasonal offers.",
  alternates: { canonical: "https://virama.in/pricing" },
  openGraph: {
    title: "Virama Farm Stay Prices | Bangalore Farm Stay Packages",
    description: "Transparent pricing for Virama Farm Stay near Bangalore. Weekend packages, weekday rates, group bookings and seasonal offers.",
    url: "https://virama.in/pricing",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <Pricing />
    </>
  );
}
