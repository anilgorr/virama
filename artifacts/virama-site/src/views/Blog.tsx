"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSeo } from "@/lib/useSeo";
import { HeroHeader } from "@/components/ui/HeroHeader";
import { Clock, ArrowRight, Tag } from "lucide-react";
const heroImg = "/images/farm-stay-with-swimming-pool_1773400593714.webp";
const heroImgMobile = "/images/farm-stay-with-swimming-pool_1773400593714-mobile.webp";
const postHero = "/images/farm-stay-wide-virama.webp";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const farmPathImg = "/images/Gazebo-washroom-virama-farm-stay_1773400190782.webp";
const farmStairsImg = "/images/farm-stay-bangalore_1773400177306.webp";
const farmWideImg = "/images/farm-stay-wide-virama.webp";
const farmEntranceImg = "/images/farm-stay-entrance_1773400174119.webp";

const posts = [
  {
    slug: "/blog/best-farm-stay-near-bangalore",
    tag: "Farm Stay Guide",
    title: "Best Farm Stay Near Bangalore 2025: A Complete Guide",
    excerpt:
      "Finding a genuinely good farm stay near Bangalore is harder than it sounds. This guide covers what to look for — distance, exclusivity, activities, food — and why Virama Farm Stay in Magadi Taluk consistently tops the list.",
    author: "Radha K",
    date: "January 15, 2025",
    updated: "March 2025",
    readTime: "11 min read",
    img: postHero,
    alt: "Virama Farm Stay near Bangalore — lush 3-acre property with pool and 4,000 trees",
  },
  {
    slug: "/blog/birthday-party-near-bangalore",
    tag: "Birthday Party Guide",
    title: "Birthday Party Near Bangalore: How to Plan a Private Farm Celebration (2025)",
    excerpt:
      "Most birthday parties near Bangalore look and feel the same. This guide explains why a private farm stay — with an exclusive pool, complimentary bonfire, outdoor projector and home-cooked meals — makes for a genuinely memorable celebration.",
    author: "Radha K",
    date: "March 1, 2025",
    updated: "March 2025",
    readTime: "8 min read",
    img: bonfireImg,
    alt: "Nightly bonfire at Virama Farm Stay near Bangalore — birthday party celebration with guests around fire",
  },
  {
    slug: "/blog/pet-friendly-farm-stay-near-bangalore",
    tag: "Pet Friendly Travel Guide",
    title: "Pet Friendly Farm Stay Near Bangalore 2025: The Complete Guide for Dog Owners",
    excerpt:
      "Most 'pet friendly' stays near Bangalore mean leashes everywhere and a designated pet corner. This guide covers Virama Farm Stay — 3 acres of open farm, ₹1,000 per pet, no size restrictions.",
    author: "Radha K",
    date: "March 15, 2025",
    updated: "March 2025",
    readTime: "8 min read",
    img: farmPathImg,
    alt: "Nature walk path at Virama Farm Stay near Bangalore — shaded farm trail through Areca Nut rows, pet friendly",
  },
  {
    slug: "/blog/pre-wedding-photoshoot-near-bangalore",
    tag: "Pre-Wedding Photography Guide",
    title: "Pre Wedding Photoshoot Near Bangalore 2025: 6 Backdrops on One Private Farm",
    excerpt:
      "Skip the multi-location day of travel. Virama Farm Stay offers 6 distinct shooting backdrops on one 3-acre property — Areca Nut rows, Melia Dubia canopy, Mahogany grove, pool, golden-hour fields — 45km from Bangalore.",
    author: "Radha K",
    date: "April 1, 2025",
    updated: "April 2025",
    readTime: "9 min read",
    img: farmStairsImg,
    alt: "Areca Nut tree rows at Virama Farm Stay near Bangalore — natural corridor backdrops for pre-wedding photography in Magadi Taluk Karnataka",
  },
  {
    slug: "/blog/weekend-getaway-from-bangalore",
    tag: "Weekend Getaway Guide",
    title: "Weekend Getaway From Bangalore 2025: A Complete 2-Day Guide",
    excerpt:
      "45km from Bangalore. 3-acre private farm, 24hr pool, complimentary bonfire, 5 rope activities, in-house cook. Everything you need to plan a proper 2-day weekend reset — itinerary, pricing, comparison table and booking guide.",
    author: "Radha K",
    date: "April 15, 2025",
    updated: "April 2025",
    readTime: "9 min read",
    img: farmWideImg,
    alt: "Weekend getaway from Bangalore — Virama Farm Stay, 3-acre private farm with pool and 4,000 trees in Magadi Taluk Karnataka",
  },
  {
    slug: "/blog/corporate-outing-near-bangalore",
    tag: "Corporate Outing Guide",
    title: "Corporate Outing Near Bangalore 2025: Complete Planning Guide for Teams",
    excerpt:
      "Exclusive property, 35+ capacity, 5 rope activities, outdoor projector, bonfire and home-cooked meals — 45km from Bangalore. Everything HR needs to plan a corporate outing teams actually remember.",
    author: "Radha K",
    date: "May 1, 2025",
    updated: "May 2025",
    readTime: "9 min read",
    img: farmEntranceImg,
    alt: "Virama Farm Stay entrance — private farm venue for corporate outings near Bangalore, 45km from city, exclusive property for teams",
  },
];

export default function Blog() {
  useSeo({
    title: "Farm Stay Blog — Tips, Guides & Travel Ideas Near Bangalore | Virama",
    description: "Read Virama's blog for farm stay tips, travel guides, and inspiration near Bangalore — best farm stays, pet-friendly trips, pre-wedding shoots and weekend getaways.",
    canonicalPath: "/blog",
  });
  return (
    <main className="w-full pb-24 bg-background min-h-screen">
      <HeroHeader
        title="Virama Blog"
        subtitle="Stories, guides and insider tips from our farm in Magadi Taluk, Karnataka."
        imageSrc={heroImg}
        mobileSrc={heroImgMobile}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm tracking-widest uppercase text-muted-foreground font-medium mb-10"
        >
          Latest Articles
        </motion.p>

        <div className="flex flex-col gap-10">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-0 rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow bg-card"
            >
              <Link href={post.slug} className="block overflow-hidden">
                <img
                  src={post.img}
                  alt={post.alt}
                  className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500" width="800" height="450" />
              </Link>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                    <Tag className="w-3 h-3" />
                    {post.tag}
                  </span>
                  <Link href={post.slug}>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4 leading-tight group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium text-primary">By {post.author}</span>
                    <span className="mx-2">·</span>
                    <time>{post.date}</time>
                    <span className="mx-2">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <Link
                    href={post.slug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all"
                  >
                    Read article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
