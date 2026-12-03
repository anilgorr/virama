import type { Metadata } from "next";
import Photoshoots from "@/views/Photoshoots";

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Photography & Photoshoots at Virama Farm Stay",
  provider: { "@id": "https://virama.in/#business" },
  areaServed: { "@type": "City", name: "Bangalore" },
  description:
    "Pre-wedding, portrait, lifestyle and brand photoshoots on a private 3-acre farm with 4,000 trees, a crystal pool and gazebo, 45 km from Bangalore.",
  offers: {
    "@type": "Offer",
    price: "40000",
    priceCurrency: "INR",
    description: "Full exclusive property booking for photoshoots — up to 28 guests.",
  },
};

export const metadata: Metadata = {
  title: "Pre-Wedding & Portrait Photoshoots Near Bangalore — Virama Farm Stay",
  description:
    "Stunning outdoor photography at Virama Farm Stay — areca nut groves, mango orchards, pool, rustic veranda and forest trails. 45km from Bangalore. Book with Radha K.",
  alternates: { canonical: "https://virama.in/photoshoots" },
  openGraph: {
    title: "Pre-Wedding & Portrait Photoshoots Near Bangalore — Virama Farm Stay",
    description: "Areca nut groves, mango orchards, pool and rustic farm architecture — stunning outdoor photography backdrops 45km from Bangalore.",
    url: "https://virama.in/photoshoots",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <Photoshoots />
    </>
  );
}
