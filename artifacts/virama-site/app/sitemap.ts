import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://virama.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── Core pages ──────────────────────────────────────────────────────────
    { url: `${BASE}/`,         lastModified: "2026-07-12", changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/pricing`,  lastModified: "2026-04-23", changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/book`,     lastModified: "2026-06-30", changeFrequency: "daily",   priority: 0.9 },
    { url: `${BASE}/stay`,     lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/stay/king-rooms`,   lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/stay/bunker-room`,  lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/stay/6bhk-villa`,   lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`,  lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`,    lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/gallery`,  lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/photoshoots`, lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.6 },

    // ── Events ───────────────────────────────────────────────────────────────
    { url: `${BASE}/events`,                   lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/events/weddings`,          lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/events/birthday-party`,    lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/events/corporate-retreat`, lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/events/family-reunion`,    lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.6 },

    // ── Blog ─────────────────────────────────────────────────────────────────
    { url: `${BASE}/blog`,                                         lastModified: "2026-04-23", changeFrequency: "weekly",  priority: 0.7 },
    { url: `${BASE}/blog/best-farm-stay-near-bangalore`,           lastModified: "2026-07-12", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blog/weekend-getaway-from-bangalore`,          lastModified: "2026-07-12", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/corporate-outing-near-bangalore`,         lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/pet-friendly-farm-stay-near-bangalore`,   lastModified: "2026-07-12", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/pre-wedding-photoshoot-near-bangalore`,   lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/birthday-party-near-bangalore`,           lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.6 },

    // ── GEO / AEO Pages ──────────────────────────────────────────────────────
    { url: `${BASE}/why-virama`,   lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.8 },

    // ── Research ─────────────────────────────────────────────────────────────
    { url: `${BASE}/research`, lastModified: "2026-09-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/research/bangalore-farm-stay-review-study-2026`, lastModified: "2026-09-22", changeFrequency: "yearly", priority: 0.9 },

    // ── SEO Landing Pages ─────────────────────────────────────────────────────
    { url: `${BASE}/farm-stay-near-bangalore`,                          lastModified: "2026-06-30", changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/farm-stay-with-pool-near-bangalore`,                lastModified: "2026-06-30", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/farm-stays-in-and-around-bangalore`,                lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/a-relaxing-getaway-best-farmstay-near-bangalore`,   lastModified: "2026-04-23", changeFrequency: "monthly", priority: 0.7 },
  ];
}
