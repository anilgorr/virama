import type { Metadata } from "next";
import Blog from "@/views/Blog";

export const metadata: Metadata = {
  title: "Farm Stay Blog — Tips, Guides & Travel Ideas Near Bangalore",
  description:
    "Read Virama's blog for farm stay tips, travel guides, and inspiration near Bangalore — best farm stays, pet-friendly trips, pre-wedding shoots and weekend getaways.",
  alternates: { canonical: "https://virama.in/blog" },
  openGraph: {
    title: "Farm Stay Blog — Tips, Guides & Travel Ideas Near Bangalore | Virama",
    description: "Farm stay tips, travel guides, and inspiration near Bangalore from Virama Farm Stay.",
    url: "https://virama.in/blog",
    type: "website",
  },
};

export default function Page() {
  return <Blog />;
}
