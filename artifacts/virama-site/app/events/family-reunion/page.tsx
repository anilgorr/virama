import type { Metadata } from "next";
import FamilyReunion from "@/views/events/FamilyReunion";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Events", item: "https://virama.in/events" },
    { "@type": "ListItem", position: 3, name: "Family Reunion", item: "https://virama.in/events/family-reunion" },
  ],
};

export const metadata: Metadata = {
  title: "Family Reunion Near Bangalore | Farm Stay for Large Families",
  description:
    "Family reunion near Bangalore at Virama Farm Stay — private 3-acre farm, pool, bonfire, outdoor projector, farm-fresh meals. Up to 28 guests. 45km from the city.",
  alternates: { canonical: "https://virama.in/events/family-reunion" },
  openGraph: {
    title: "Family Reunion Near Bangalore | Farm Stay for Large Families | Virama",
    description: "Private 3-acre farm for your family reunion near Bangalore — pool, bonfire, meals, outdoor projector. Up to 28 guests.",
    url: "https://virama.in/events/family-reunion",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <FamilyReunion />
    </>
  );
}
