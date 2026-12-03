import type { Metadata } from "next";
import PetFriendly from "@/views/blog/PetFriendlyFarmStayNearBangalore";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Pet Friendly Farm Stay Near Bangalore: The Complete Guide for Dog Owners",
    description: "Virama Farm Stay is Bangalore's best pet-friendly farm stay. Spacious grounds, safe swimming pool, farm animals, and a warm welcome for your dogs and cats.",
    url: "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore",
    datePublished: "2024-08-20",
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
      { "@type": "ListItem", position: 3, name: "Pet-Friendly Farm Stay Near Bangalore", item: "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Is there a pet friendly farm stay near Bangalore?", acceptedAnswer: { "@type": "Answer", text: "Yes. Virama Farm Stay in Magadi Taluk, Karnataka is a pet friendly farm stay located 45km from Bangalore. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food. Rated 4.8 stars across 221 Google reviews." } },
      { "@type": "Question", name: "Is Virama Farm Stay dog friendly?", acceptedAnswer: { "@type": "Answer", text: "Yes. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." } },
      { "@type": "Question", name: "What is the pet policy at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." } },
      { "@type": "Question", name: "How much space is available for dogs at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "3 acres of open farm space with 4,000 trees — Areca Nut rows, Melia Dubia canopy, Mahogany grove, Teak, Lemon and fruit plants. This is genuine open farm land, not a small garden or a designated pet corner." } },
      { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore for a pet friendly weekend?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. Close enough for a stress-free Friday evening departure." } },
      { "@type": "Question", name: "What should I bring for my dog to Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Bring your dog's food, travel bowl, familiar blanket or bed, favourite toy, poop bags, leash for the drive and initial arrival, and tick/flea prevention applied 48 hours before (farm environments mean more exposure than city parks)." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Pet-Friendly Farm Stay Near Bangalore — Bring Your Dog to Virama",
  description:
    "Virama Farm Stay is Bangalore's best pet-friendly farm stay. Spacious grounds, safe swimming pool, farm animals, and a warm welcome for your dogs and cats.",
  alternates: { canonical: "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore" },
  openGraph: {
    title: "Pet-Friendly Farm Stay Near Bangalore — Bring Your Dog to Virama",
    description: "Spacious grounds, safe swimming pool, farm animals — the perfect pet-friendly farm stay near Bangalore.",
    url: "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore",
    type: "article",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <PetFriendly />
    </>
  );
}
