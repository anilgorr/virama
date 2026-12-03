import type { Metadata } from "next";
import Weddings from "@/views/events/Weddings";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Events", item: "https://virama.in/events" },
    { "@type": "ListItem", position: 3, name: "Farm Weddings", item: "https://virama.in/events/weddings" },
  ],
};

export const metadata: Metadata = {
  title: "Farm Wedding Venue Near Bangalore — Intimate Farm Weddings",
  description:
    "Plan an intimate farm wedding near Bangalore at Virama. Private 3-acre property, gazebo, pool, farm-fresh catering, bonfire. Up to 28 guests. 45km from Bangalore.",
  alternates: { canonical: "https://virama.in/events/weddings" },
  openGraph: {
    title: "Farm Wedding Venue Near Bangalore | Intimate Farm Weddings | Virama",
    description: "Intimate farm weddings on a private 3-acre farm near Bangalore — gazebo, pool, bonfire, catering. 45km from Bangalore.",
    url: "https://virama.in/events/weddings",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Weddings />
    </>
  );
}
