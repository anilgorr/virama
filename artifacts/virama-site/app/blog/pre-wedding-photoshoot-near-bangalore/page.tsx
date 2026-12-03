import type { Metadata } from "next";
import PreWeddingBlog from "@/views/blog/PreWeddingPhotoshootNearBangalore";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Pre Wedding Photoshoot Near Bangalore: 6 Backdrops on One Private Farm",
    description: "Planning a pre-wedding photoshoot near Bangalore? Virama Farm Stay offers areca nut groves, mango orchards, pool reflections and rustic architecture — 45km from the city.",
    url: "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore",
    datePublished: "2024-09-05",
    dateModified: "2026-04-04",
    author: { "@type": "Person", name: "Radha K", url: "https://virama.in/about" },
    publisher: { "@type": "Organization", name: "Virama Farm Stay" },
    image: "https://virama.in/images/og-virama-farm-stay.jpg",
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://virama.in/blog" },
      { "@type": "ListItem", position: 3, name: "Pre-Wedding Photoshoot Near Bangalore", item: "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Where can I do a pre wedding photoshoot near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay in Magadi Taluk, Karnataka is a popular pre-wedding photoshoot location near Bangalore, 45km from the city. It offers 6 distinct backdrops on a single 3-acre property: Areca Nut tree rows, Melia Dubia canopy, Mahogany grove, sand-filtered pool and gazebo, open golden-hour fields, and rustic farm structures." } },
      { "@type": "Question", name: "What are the best pre wedding photoshoot locations near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Popular pre-wedding photoshoot locations near Bangalore include Nandi Hills (60km, sunrise), farm estates in Magadi Taluk (45km, natural tree backdrops), Savandurga (60km, rocky terrain), and coffee estates in Coorg (250km). For private, multi-backdrop shoots within 50km, Virama Farm Stay offers Areca Nut rows, Melia Dubia canopy, pool reflections and golden hour fields on one property." } },
      { "@type": "Question", name: "What are the 6 photoshoot backdrops at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "The 6 backdrops at Virama Farm Stay are: (1) Areca Nut tree rows — 1,000 trees in natural corridors; (2) Melia Dubia canopy — 500 tall trees with dappled morning light; (3) Mahogany grove — 400 dark dramatic trunks; (4) Sand-filtered pool and gazebo — water reflections and shaded structures; (5) Open farm fields — golden hour and wide landscape shots; (6) Rustic farm walls and structures — earthy textures for portrait work." } },
      { "@type": "Question", name: "What is the best time for a pre wedding photoshoot near Bangalore at Virama?", acceptedAnswer: { "@type": "Answer", text: "The best times are early morning (6:00am–8:00am) for soft light through the Areca Nut and Melia Dubia canopies, and golden hour (4:00pm–6:00pm) for warm light in the open fields. Arriving the evening before and shooting the next morning is the most efficient way to make use of both windows." } },
      { "@type": "Question", name: "Can we combine a pre wedding photoshoot with an overnight stay at Virama?", acceptedAnswer: { "@type": "Answer", text: "Yes. Arrive the evening before your shoot, walk the property with your photographer, rest in the AC rooms, and shoot from 6am the next morning. The photoshoot fee is ₹10,000/day, separate from overnight accommodation. Sun–Friday groups of 3–28: ₹3,100/person stay + ₹1,200/person food. The Sun–Friday couple package is ₹11,000 including food for 2. Check-in is at 1:00 PM and check-out at 11:00 AM." } },
      { "@type": "Question", name: "How do I book a pre wedding photoshoot at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "WhatsApp or call Radha K at +91 9886-523-779. Share your shoot date and group size (couple, photographer, assistants). Confirm whether you need a shoot-only visit or an overnight stay. Pay 30% advance to confirm." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Pre-Wedding Photoshoot Near Bangalore — Virama's Farm Location Guide",
  description:
    "Planning a pre-wedding photoshoot near Bangalore? Virama Farm Stay offers areca nut groves, mango orchards, pool reflections and rustic architecture — 45km from the city.",
  alternates: { canonical: "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore" },
  openGraph: {
    title: "Pre-Wedding Photoshoot Near Bangalore — Virama's Farm Location Guide",
    description: "Areca nut groves, mango orchards, pool reflections and rustic farm architecture — 45km from Bangalore.",
    url: "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore",
    type: "article",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <PreWeddingBlog />
    </>
  );
}
