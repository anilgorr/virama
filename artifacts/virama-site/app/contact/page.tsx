import type { Metadata } from "next";
import Contact from "@/views/Contact";
import { PAGE_METADATA } from "@/lib/pageMetadata";

export function generateMetadata(): Metadata {
  return PAGE_METADATA.contact;
}

export default function Page() {
  return <Contact />;
}
