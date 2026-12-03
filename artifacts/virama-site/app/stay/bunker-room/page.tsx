import type { Metadata } from "next";
import BunkerRoom from "@/views/stay/BunkerRoom";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Stay", item: "https://virama.in/stay" },
    { "@type": "ListItem", position: 3, name: "10-Bed Bunker Room", item: "https://virama.in/stay/bunker-room" },
  ],
};

export const metadata: Metadata = {
  title: "10-Bed Bunker Room Near Bangalore | Group Farm Stay | Virama",
  description:
    "Virama's 10-bed bunker room is perfect for large groups and corporate teams near Bangalore. Bunk beds, AC, shared bathrooms — great for friends and team getaways.",
  alternates: { canonical: "https://virama.in/stay/bunker-room" },
  openGraph: {
    title: "10-Bed Bunker Room Near Bangalore | Group Farm Stay | Virama",
    description: "10-bed bunker room at Virama Farm Stay — great for large groups and corporate teams near Bangalore.",
    url: "https://virama.in/stay/bunker-room",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <BunkerRoom />
    </>
  );
}
