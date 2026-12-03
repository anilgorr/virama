import type { Metadata } from "next";
import RelaxingGetaway from "@/views/RelaxingGetaway";
import { PAGE_METADATA } from "@/lib/pageMetadata";

export function generateMetadata(): Metadata {
  return PAGE_METADATA.relaxingGetaway;
}

export default function Page() {
  return <RelaxingGetaway />;
}
