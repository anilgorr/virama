import type { Metadata } from "next";
import ResearchIndex from "@/views/ResearchIndex";

export const metadata: Metadata = {
  title: { absolute: "Virama Research | Farm Stay & Weekend Travel Insights" },
  description: "Original research and analysis into farm stays, guest experiences and weekend travel around Bangalore.",
  alternates: { canonical: "https://virama.in/research" },
  openGraph: {
    title: "Virama Research | Farm Stay & Weekend Travel Insights",
    description: "Original research and analysis into farm stays, guest experiences and weekend travel around Bangalore.",
    url: "https://virama.in/research",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virama Research | Farm Stay & Weekend Travel Insights",
    description: "Original research and analysis into farm stays, guest experiences and weekend travel around Bangalore.",
  },
};

export default function Page() {
  return <ResearchIndex />;
}
