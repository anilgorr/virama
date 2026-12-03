import type { Metadata } from "next";
import ResearchStudy from "@/views/ResearchStudy";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Report",
      "@id": "https://virama.in/research/bangalore-farm-stay-review-study-2026#report",
      "name": "Bangalore Farm Stay Review Study 2026",
      "headline": "What Guests Mention Most About Farm Stays Near Bangalore",
      "description": "Analysis of 700 written Google reviews across seven Bangalore-area farm stays examining the themes reviewers mention most frequently.",
      "url": "https://virama.in/research/bangalore-farm-stay-review-study-2026",
      "datePublished": "2026-09-22",
      "dateModified": "2026-09-22",
      "author": {
        "@type": "Organization",
        "name": "Virama Farm Stay",
        "url": "https://virama.in/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Virama Farm Stay",
        "url": "https://virama.in/"
      }
    },
    {
      "@type": "Dataset",
      "@id": "https://virama.in/research/bangalore-farm-stay-review-study-2026#dataset",
      "name": "Bangalore Farm Stay Review Dataset 2026",
      "description": "Aggregate thematic analysis of 700 written public Google reviews across seven Bangalore-area farm stays.",
      "url": "https://virama.in/research/bangalore-farm-stay-review-study-2026",
      "datePublished": "2026-09-22",
      "creator": {
        "@type": "Organization",
        "name": "Virama Farm Stay",
        "url": "https://virama.in/"
      },
      "isAccessibleForFree": true,
      "spatialCoverage": {
        "@type": "Place",
        "name": "Bengaluru, Karnataka, India"
      },
      "measurementTechnique": "Rule-based thematic analysis of written public Google reviews",
      "variableMeasured": [
        "Hospitality and service",
        "Food and meals",
        "Peace and relaxation",
        "Family and group experiences",
        "Rooms and comfort",
        "Nature and greenery",
        "Cleanliness",
        "Weekend getaway language",
        "Pet friendliness",
        "Swimming pools",
        "Activities",
        "Accessibility",
        "Value",
        "Privacy"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://virama.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Research",
          "item": "https://virama.in/research"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Bangalore Farm Stay Review Study 2026",
          "item": "https://virama.in/research/bangalore-farm-stay-review-study-2026"
        }
      ]
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: "Farm Stay Near Bangalore: Guest Review Study 2026 | Virama" },
  description: "Virama analyzed 700 written guest reviews across 7 farm stays near Bangalore to identify what guests mention most: hospitality, food, peace and more.",
  authors: [{ name: "Virama Farm Stay", url: "https://virama.in/" }],
  creator: "Virama Farm Stay",
  publisher: "Virama Farm Stay",
  alternates: { canonical: "https://virama.in/research/bangalore-farm-stay-review-study-2026" },
  openGraph: {
    title: "700 Farm Stay Reviews Reveal What Bangalore Guests Talk About Most",
    description: "Virama analyzed 700 written reviews across seven farm stays near Bangalore. Hospitality, food and peaceful escapes emerged as the most frequently discussed themes.",
    url: "https://virama.in/research/bangalore-farm-stay-review-study-2026",
    type: "article",
    publishedTime: "2026-09-22T00:00:00.000Z",
    images: [{ url: "/images/og-bangalore-farm-stay-review-study-2026.jpg", width: 1200, height: 630, alt: "Bangalore Farm Stay Review Study 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "700 Farm Stay Reviews Reveal What Bangalore Guests Talk About Most",
    description: "Virama analyzed 700 written reviews across seven farm stays near Bangalore. Hospitality, food and peaceful escapes emerged as the most frequently discussed themes.",
    images: ["/images/og-bangalore-farm-stay-review-study-2026.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
      <ResearchStudy />
    </>
  );
}
