import type { Metadata } from "next";
import KingRooms from "@/views/stay/KingRooms";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Stay", item: "https://virama.in/stay" },
    { "@type": "ListItem", position: 3, name: "King Rooms", item: "https://virama.in/stay/king-rooms" },
  ],
};

export const metadata: Metadata = {
  title: "King-Size AC Rooms Near Bangalore | Virama Farm Stay",
  description:
    "Spacious king-size air-conditioned rooms at Virama Farm Stay near Bangalore. Private farm setting, home-cooked meals, 24hr pool and bonfire included. 45km from Bangalore.",
  alternates: { canonical: "https://virama.in/stay/king-rooms" },
  openGraph: {
    title: "King-Size AC Rooms Near Bangalore | Virama Farm Stay",
    description: "Spacious AC rooms at Virama Farm Stay — private farm setting, home-cooked meals, 24hr pool. 45km from Bangalore.",
    url: "https://virama.in/stay/king-rooms",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <KingRooms />
    </>
  );
}
