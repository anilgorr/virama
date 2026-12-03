import type { Metadata } from "next";
import BirthdayParty from "@/views/events/BirthdayParty";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Events", item: "https://virama.in/events" },
    { "@type": "ListItem", position: 3, name: "Birthday Party", item: "https://virama.in/events/birthday-party" },
  ],
};

export const metadata: Metadata = {
  title: "Birthday Party Venue Near Bangalore | Private Farm Party",
  description:
    "Celebrate your birthday at Virama Farm Stay near Bangalore — private pool, bonfire, outdoor projector, farm-fresh meals. Exclusive farm venue 45km from Bangalore.",
  alternates: { canonical: "https://virama.in/events/birthday-party" },
  openGraph: {
    title: "Birthday Party Venue Near Bangalore | Private Farm Party | Virama",
    description: "Private pool, bonfire, outdoor projector and farm-fresh meals for your birthday party near Bangalore. 45km away.",
    url: "https://virama.in/events/birthday-party",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <BirthdayParty />
    </>
  );
}
