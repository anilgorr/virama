import type { Metadata } from "next";
import VillaBhk from "@/views/stay/VillaBhk";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Stay", item: "https://virama.in/stay" },
    { "@type": "ListItem", position: 3, name: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds)", item: "https://virama.in/stay/6bhk-villa" },
  ],
};

export const metadata: Metadata = {
  title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) Near Bangalore | Virama",
  description:
    "Book the 6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) at Virama Farm Stay. 6 rooms total, up to 28 guests. Private pool, 45km from Bangalore.",
  alternates: { canonical: "https://virama.in/stay/6bhk-villa" },
  openGraph: {
    title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) Near Bangalore | Virama",
    description: "Book the 6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds): 6 rooms total, up to 28 guests. Private farm stay near Bangalore with a 24hr pool.",
    url: "https://virama.in/stay/6bhk-villa",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <VillaBhk />
    </>
  );
}
