import type { Metadata } from "next";
import FarmStaysInAndAroundBangalore from "@/views/FarmStaysInAndAroundBangalore";
import { PAGE_METADATA } from "@/lib/pageMetadata";

export function generateMetadata(): Metadata {
  return PAGE_METADATA.farmStaysInAndAroundBangalore;
}

export default function Page() {
  return <FarmStaysInAndAroundBangalore />;
}
