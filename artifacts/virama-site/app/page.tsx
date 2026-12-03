import type { Metadata } from "next";
import { PRICING_SUMMARY, COUPLE_DESCRIPTION, SATURDAY_DESCRIPTION } from "@/lib/pricing";
import { preload } from "react-dom";
import Home from "@/views/Home";

// LodgingBusiness schema — scoped to homepage where star ratings are visually
// displayed. Includes aggregateRating, maximumAttendeeCapacity, makesOffer and
// sameAs so AI engines can cite structured facts correctly.
const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": "https://virama.in/#business",
  name: "Virama Farm Stay",
  url: "https://virama.in",
  telephone: "+919886523779",
  email: "anilgorraladaku@gmail.com",
  description:
    "Virama Farm Stay is a private 3-acre farm stay in Thorechannohalli, Magadi Taluk, Karnataka, 45 km from Bangalore. Hosted by Radha K. Up to 28 guests. 4.8 stars across 217 Google reviews.",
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
  priceRange: "₹₹₹",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "217",
    bestRating: "5",
    worstRating: "1",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "24hr Sand-Filtered Swimming Pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Gazebo", value: true },
    { "@type": "LocationFeatureSpecification", name: "Complimentary Bonfire Every Evening", value: true },
    { "@type": "LocationFeatureSpecification", name: "Outdoor Movie Projector", value: true },
    { "@type": "LocationFeatureSpecification", name: "5 Rope Activities", value: true },
    { "@type": "LocationFeatureSpecification", name: "Foosball", value: true },
    { "@type": "LocationFeatureSpecification", name: "Badminton", value: true },
    { "@type": "LocationFeatureSpecification", name: "Nature Walk — 3 Acres, 4000 Trees", value: true },
    { "@type": "LocationFeatureSpecification", name: "Yoga and Meditation Spaces", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "South and North Indian Meals", value: true },
    { "@type": "LocationFeatureSpecification", name: "Pet Friendly", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      name: "Weekday Couple Stay (Sun–Friday)",
      price: "11000",
      priceCurrency: "INR",
      description: COUPLE_DESCRIPTION,
    },
    {
      "@type": "Offer",
      name: "Weekend Entire Property (Saturday)",
      price: "42000",
      priceCurrency: "INR",
      description: SATURDAY_DESCRIPTION,
    },
  ],
  sameAs: [
    "https://www.instagram.com/virama.farmstay/",
    "https://www.facebook.com/virama.farmstay/",
    "https://www.airbnb.co.in/rooms/1273768168877249915",
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore?", acceptedAnswer: { "@type": "Answer", text: "45km from Bangalore city centre, in Thorechannohalli, Magadi Taluk, Karnataka. About 1 hour via Mysore Road or Magadi Road." } },
    { "@type": "Question", name: "What is the price at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: PRICING_SUMMARY } },
    { "@type": "Question", name: "Does Virama have a swimming pool?", acceptedAnswer: { "@type": "Answer", text: "Yes — 24hr private sand-filtered pool, crystal-clear water. Gazebo beside the pool. No timeslots — swim any time, day or night." } },
    { "@type": "Question", name: "Is Virama Farm Stay pet friendly?", acceptedAnswer: { "@type": "Answer", text: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." } },
    { "@type": "Question", name: "What activities are available at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "24hr pool, complimentary bonfire, outdoor projector, 5 rope activities, foosball, badminton, nature walk among 4,000 trees, yoga spaces." } },
    { "@type": "Question", name: "How do I book Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Call or WhatsApp Radha K at +91 9886-523-779. No booking fees, direct booking only." } },
  ],
};

export const metadata: Metadata = {
  title: "Farm Stay Near Bangalore | Virama Farm Stay | Pool, Meals & Bonfire",
  description:
    "Virama Farm Stay near Bangalore — up to 28 guests, 24hr sand-filtered pool, AC rooms, South & North Indian meals, complimentary bonfire, rope activities & outdoor projector. 45km from Bangalore. Book with Radha K.",
  alternates: { canonical: "https://virama.in" },
  openGraph: {
    title: "Farm Stay Near Bangalore | Virama Farm Stay | Pool, Meals & Bonfire",
    description: "Private 3-acre farm stay 45km from Bangalore. Pool, bonfire, home-cooked meals. 4.8★ · 217 reviews. Book directly with Radha K.",
    url: "https://virama.in",
    type: "website",
  },
};

export default function Page() {
  preload("/images/hero-mobile.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 767px)",
  });
  preload("/images/hero-farm-stay-near-bangalore.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 768px)",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <Home />
    </>
  );
}
