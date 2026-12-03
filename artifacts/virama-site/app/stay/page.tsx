import type { Metadata } from "next";
import Stay from "@/views/Stay";
import { PAGE_METADATA } from "@/lib/pageMetadata";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
    { "@type": "ListItem", position: 2, name: "Stay & Accommodation", item: "https://virama.in/stay" },
  ],
};

export function generateMetadata(): Metadata {
  return PAGE_METADATA.farmhouseStayInBangalore;
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Stay />
    </>
  );
}
