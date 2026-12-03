"use client";

import { usePathname } from "next/navigation";

const VIDEO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Virama Farm Stay Near Bangalore – 30 Second Tour",
  description: "A 30-second tour of Virama, a farm stay near Bangalore, 45 km from the city in Magadi Taluk: private pool, boho rooms, garden swings, home-cooked meals and bonfire nights.",
  thumbnailUrl: "https://virama.in/videos/farm-stay-near-bangalore-virama-poster.jpg",
  uploadDate: "2026-10-12T22:30:00+05:30",
  duration: "PT30S",
  contentUrl: "https://virama.in/videos/farm-stay-near-bangalore-virama.mp4",
  embedUrl: "https://virama.in/#virama-video",
  publisher: {
    "@type": "Organization",
    name: "Virama Farm Stay",
    url: "https://virama.in",
  },
};

// SSR includes this separate script in <head> on the homepage only.
export function HomeVideoSchema() {
  const pathname = usePathname();
  if (pathname !== "/") return null;

  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(VIDEO_SCHEMA) }} />;
}
