import type { Metadata } from "next";
import Gallery from "@/views/Gallery";

export const metadata: Metadata = {
  title: "Virama Farm Stay Photo Gallery — Pool, Rooms, Food & Farm",
  description:
    "Browse photos of Virama Farm Stay near Bangalore — 24hr sand-filtered pool, gazebo, AC rooms, farm-fresh meals, bonfire, and 3 acres of nature. 4.8★ on Google.",
  alternates: { canonical: "https://virama.in/gallery" },
  openGraph: {
    title: "Virama Farm Stay Photo Gallery — Pool, Rooms, Food & Farm | Near Bangalore",
    description: "Photos of Virama Farm Stay — pool, rooms, food, farm, bonfire, and 3 acres of nature. 45km from Bangalore.",
    url: "https://virama.in/gallery",
    type: "website",
  },
};

export default function Page() {
  return <Gallery />;
}
