"use client";

import Link from "next/link";
import { MapPin, MessageCircle, Star, ChevronRight, Clock, Check, Camera } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
const farmStairsImg = "/images/farm-stay-bangalore_1773400177306.webp";
const poolImg = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799.webp";
const farmWideImg = "/images/farm-stay-with-swimming-pool_1773400593714.webp";
const farmPathImg = "/images/Gazebo-washroom-virama-farm-stay_1773400190782.webp";
const farmEntranceImg = "/images/farm-stay-entrance_1773400174119.webp";
const roomImg = "/images/room_1_1773394010338.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore#post",
      "headline": "Pre-Wedding Photoshoot Near Bangalore — Farm & Nature Backdrops at Virama",
      "description": "Book a pre-wedding photoshoot at Virama Farm Stay — areca nut groves, mango orchards, rustic farm architecture and a private pool. 45km from Bangalore. Book with Radha K.",
      "url": "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore",
      "datePublished": "2025-04-01",
      "dateModified": "2026-03-14",
      "author": { "@type": "Person", "name": "Radha K", "url": "https://virama.in/about" },
      "publisher": { "@type": "Organization", "name": "Virama Farm Stay", "url": "https://virama.in", "logo": { "@type": "ImageObject", "url": "https://virama.in/logo-dark.png" } },
      "image": "https://virama.in/images/og-virama-farm-stay.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore" },
      "about": { "@type": "Resort", "@id": "https://virama.in/#resort" },
      "keywords": ["pre wedding photoshoot near Bangalore", "farm photoshoot Bangalore", "outdoor wedding photography Karnataka"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://virama.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "Pre-Wedding Photoshoot Near Bangalore", "item": "https://virama.in/blog/pre-wedding-photoshoot-near-bangalore" }
      ]
    }
  ]
};

const QUICK_FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Shooting backdrops", "6 distinct backdrops on one 3-acre property"],
  ["Best morning window", "6:00am–8:00am — soft light through Areca Nut and Melia Dubia canopy"],
  ["Best evening window", "4:00pm–6:00pm — golden hour in open farm fields"],
  ["Private property", "No public access, no other guests on weekend exclusive booking"],
  ["Photoshoot fee", "₹10,000/day · access to all 6 backdrops"],
  ["Check-in / Check-out", "1:00 PM check-in · 11:00 AM check-out"],
  ["Stay (extra)", "Sun–Friday groups of 3–28: ₹3,100/person; couple package ₹11,000 including food for 2"],
  ["Food (extra)", "₹1,200/person · all meals; already included for 2 in the Sun–Friday couple package"],
  ["Photographer-friendly", "No restrictions on equipment, lighting rigs or drone (check local regs)"],
  ["Host", "Radha K · +91 9886-523-779"],
  ["Google rating", "4.8★ · 217 reviews"],
  ["Direct booking", "WhatsApp or call Radha K — no platform fees"],
];

const BACKDROPS = [
  {
    num: "1",
    title: "Areca Nut Tree Rows",
    count: "1,000+ trees",
    light: "Morning · Dappled · Cool",
    description: "The Areca Nut plantation is the signature backdrop at Virama. The trees grow in straight, dense rows — tall, slender, with fronds only at the top. Walking down a row, the perspective lines converge and the canopy creates natural dappled light overhead. This works for editorial shoots, candid walking shots, and any frame that benefits from strong leading lines and green-filtered light.",
    tip: "Shoot between 6:30am–8:00am when the low sun filters horizontally through the rows. Backlit shots work particularly well here.",
    img: farmStairsImg,
    imgAlt: "Areca Nut tree rows at Virama Farm Stay near Bangalore — 1,000 slender palms creating natural corridor backdrops for pre-wedding photography",
  },
  {
    num: "2",
    title: "Melia Dubia Canopy",
    count: "500+ trees",
    light: "Morning · Soft · Overhead",
    description: "Melia Dubia is a fast-growing tall tree with a broad canopy. The grove at Virama creates a cathedral-like overhead effect — diffused light coming from above, cooler temperatures, and a sense of depth in every frame. The tree trunks are lighter in colour than most hardwoods, which keeps the frame from becoming too dark. Works well for close portraits and wider environmental shots.",
    tip: "Best before 9am when the light is still low and angled rather than harsh overhead.",
    img: null,
    imgAlt: null,
  },
  {
    num: "3",
    title: "Mahogany Grove",
    count: "400+ trees",
    light: "Any time · Dramatic · Textured",
    description: "The Mahogany trees at Virama have dark, ridged bark — thick trunks with significant character. The grove creates a more dramatic, shadowed mood than the Areca Nut rows or Melia Dubia canopy. For couples who want a more intense, editorial feel to some of their frames, the Mahogany section works at any time of day. The contrast between the dark bark and the couple's clothing tends to be striking.",
    tip: "Overcast days actually work well here — the diffused light softens the drama while preserving the texture.",
    img: null,
    imgAlt: null,
  },
  {
    num: "4",
    title: "Sand-Filtered Pool and Gazebo",
    count: "24hr pool · tiled gazebo",
    light: "Morning · Reflection · Shade",
    description: "The pool at Virama is kidney-shaped, surrounded by stone pathways and tropical planting. A tiled gazebo sits beside it. The pool provides water reflection shots — especially effective in the early morning when the surface is still and the light is directional. The gazebo offers a shaded structure for seated or reclining portraits. Together, the pool and gazebo provide the most 'resort-style' backdrop on the property.",
    tip: "Arrive before 7am for the best pool reflection light. The surface becomes disturbed once guests start swimming.",
    img: poolImg,
    imgAlt: "Sand-filtered pool and gazebo at Virama Farm Stay near Bangalore — water reflections and shaded structure for pre-wedding photoshoots",
  },
  {
    num: "5",
    title: "Open Farm Fields",
    count: "2 open lawn areas",
    light: "Golden hour · Warm · Wide",
    description: "The open grass areas on the property — one near the main entrance, one beside the pool — catch the evening golden hour light directly. These are the widest frames available on the property: sky, open land, trees at the edges. For couples who want the 'running in a field' or wide landscape shots, this is the location. The Karnataka sky at golden hour, with no city haze, is genuinely striking.",
    tip: "4:30pm–5:30pm in most months gives the most directional, warm light. The hour shifts with the season.",
    img: farmWideImg,
    imgAlt: "Open farm fields at Virama Farm Stay near Bangalore — wide golden hour landscape for pre-wedding photography in Magadi Taluk Karnataka",
  },
  {
    num: "6",
    title: "Rustic Farm Structures and Walls",
    count: "Entrance gate · stone walls · steps",
    light: "Any time · Earthy · Textured",
    description: "The farm entrance gate, stone boundary walls, granite boulder formations and tiled-roof structures provide earthy, textured backdrops for close portrait work. These elements feel genuinely rural — not constructed for photography but naturally present. For couples wanting a traditional, grounded feel in some frames, these locations give that without needing props or set dressing.",
    tip: "Works best for half-body and full-body portraits. The colours are warm and earthy — suits traditional Indian wedding wear particularly well.",
    img: farmEntranceImg,
    imgAlt: "Rustic farm entrance and stone structures at Virama Farm Stay near Bangalore — earthy textured backdrops for pre-wedding portrait photography",
  },
];

const MORNING_PLAN = [
  { time: "6:00am", location: "Areca Nut rows", shot: "Walking shots, leading-line portraits, backlit frames as sun rises" },
  { time: "6:30am", location: "Melia Dubia canopy", shot: "Environmental portraits under diffused overhead canopy light" },
  { time: "7:00am", location: "Mahogany grove", shot: "Close editorial portraits against dark ridged bark" },
  { time: "7:30am", location: "Pool and gazebo", shot: "Reflection shots while surface is still; gazebo seated portraits" },
  { time: "8:00am", location: "Open farm fields", shot: "Wide landscape shots before midday haze; sky still blue and soft" },
  { time: "8:30am", location: "Rustic walls and entrance", shot: "Portrait work against earthy textures, stone, tiled-roof structures" },
];

const OVERNIGHT_SCHEDULE = [
  { time: "Day 0 · 6:00pm", event: "Arrive at Virama. Check into AC room, settle in." },
  { time: "7:00pm", event: "Walk the property with your photographer. Scout all 6 backdrops, plan the next morning's sequence." },
  { time: "8:00pm", event: "Dinner prepared by in-house cook. Rest before the early morning." },
  { time: "Day 1 · 5:30am", event: "Wake up. Light breakfast before shoot." },
  { time: "6:00am–9:00am", event: "3-hour shoot covering all 6 backdrops in optimal light." },
  { time: "9:00am", event: "Full breakfast served by the cook." },
  { time: "10:00am", event: "Pool time, relax at the farm, explore the property." },
  { time: "4:00–5:30pm", event: "Optional evening shoot — golden hour in the open fields." },
  { time: "7:30pm", event: "Bonfire. Dinner. Unwind." },
  { time: "Day 2 · 11:00am", event: "Check-out." },
];

const PHOTOGRAPHER_TIPS = [
  { tip: "Scout the evening before", detail: "Walk all 6 backdrops the evening before your shoot. The light changes dramatically between 6am and 9am — knowing the sequence before you start saves 30–45 minutes of on-the-fly decision making." },
  { tip: "Bring a reflector for the Areca Nut rows", detail: "The light filtering through the rows is beautiful but uneven. A collapsible reflector helps fill shadow sides on face close-ups without disturbing the natural background quality." },
  { tip: "Drone use — check permissions first", detail: "Virama has no restriction on drone use on the property. Check current Karnataka drone regulations and obtain any required permissions in advance — the farm is not a restricted zone but regulations change." },
  { tip: "The pool reflection window is narrow", detail: "The optimal pool reflection window is 6:00–7:30am before guests start swimming and before midday light flattens the surface. Plan this first in your sequence." },
  { tip: "Overcast days are not a problem here", detail: "Unlike sunrise-dependent locations (Nandi Hills), Virama's tree backdrops work well on overcast days — diffused light softens skin tones and removes harsh shadows. The golden hour field shots benefit from direct sun, but the 5 tree backdrops do not require it." },
  { tip: "Communication with Radha K on arrival time", detail: "If you need the property before official check-in for early morning shooting, let Radha K know in advance. She can often accommodate 6am starts with prior notice and arrangement." },
];

const REVIEWS = [
  { name: "Sanjana KS", date: "January 2025", stars: 5, text: "Loved our stay here! Rooms are aesthetically designed, pool area is beautiful and the food is great! A 10/10 experience, must visit! The farm backdrops were incredible for our shoot." },
  { name: "Bhavani KC", date: "February 2025", stars: 5, text: "The ambience they have created is so calming and refreshing. Beautiful property with so many naturally photogenic spots. Every corner of the farm has its own character." },
  { name: "Ananya T", date: "March 2025", stars: 5, text: "Perfect weekend escape from Bangalore. Just 45 minutes away but feels completely different — quiet, green, restorative. The areca rows in the morning light are stunning." },
  { name: "Kiran Raju", date: "October 2024", stars: 5, text: "The farm is genuinely beautiful — 3 acres of trees, very peaceful. Multiple distinct areas each with a different feel. Our photographer was thrilled with the variety of backdrops." },
  { name: "Priya M", date: "November 2024", stars: 5, text: "We came for a photoshoot and extended to a full weekend stay — couldn't leave. The pool, the bonfire, Radha K's warmth — everything was perfect." },
];

const FAQS = [
  { q: "Where can I do a pre wedding photoshoot near Bangalore?", a: "Virama Farm Stay in Magadi Taluk, Karnataka is a popular pre-wedding photoshoot location near Bangalore, 45km from the city. It offers 6 distinct backdrops on a single 3-acre property: Areca Nut tree rows, Melia Dubia canopy, Mahogany grove, sand-filtered pool and gazebo, open golden-hour fields, and rustic farm structures." },
  { q: "What are the best pre wedding photoshoot locations near Bangalore?", a: "Popular pre-wedding photoshoot locations near Bangalore include Nandi Hills (60km, sunrise), farm estates in Magadi Taluk (45km, natural tree backdrops), Savandurga (60km, rocky terrain), and coffee estates in Coorg (250km). For private, multi-backdrop shoots within 50km, Virama Farm Stay offers Areca Nut rows, Melia Dubia canopy, pool reflections and golden hour fields on one property." },
  { q: "What are the 6 photoshoot backdrops at Virama Farm Stay?", a: "The 6 backdrops at Virama Farm Stay are: (1) Areca Nut tree rows — 1,000 trees in natural corridors; (2) Melia Dubia canopy — 500 tall trees with dappled morning light; (3) Mahogany grove — 400 dark dramatic trunks; (4) Sand-filtered pool and gazebo — water reflections and shaded structures; (5) Open farm fields — golden hour and wide landscape shots; (6) Rustic farm walls and structures — earthy textures for portrait work." },
  { q: "What is the best time for a pre wedding photoshoot near Bangalore at Virama?", a: "The best times are early morning (6:00am–8:00am) for soft light through the Areca Nut and Melia Dubia canopies, and golden hour (4:00pm–6:00pm) for warm light in the open fields. Arriving the evening before and shooting the next morning is the most efficient way to make use of both windows." },
  { q: "Can we combine a pre wedding photoshoot with an overnight stay at Virama?", a: "Yes. Arrive the evening before your shoot, walk the property with your photographer, rest in the AC rooms, and shoot from 6am the next morning. The photoshoot fee is ₹10,000/day, separate from overnight accommodation. Sun–Friday groups of 3–28: ₹3,100/person stay + ₹1,200/person food. The Sun–Friday couple package is ₹11,000 including food for 2. Check-in is at 1:00 PM and check-out at 11:00 AM." },
  { q: "How do I book a pre wedding photoshoot at Virama Farm Stay?", a: "WhatsApp or call Radha K at +91 9886-523-779. Share your shoot date and group size (couple, photographer, assistants). Confirm whether you need a shoot-only visit or an overnight stay. Pay 30% advance to confirm." },
];

const TOC = [
  { href: "#what-makes-great", label: "What makes a great pre-wedding location?" },
  { href: "#quick-facts", label: "Pre-wedding shoot at a glance" },
  { href: "#backdrops", label: "The 6 backdrops at Virama" },
  { href: "#light", label: "Light windows — when to shoot" },
  { href: "#morning-plan", label: "The 2-location morning shoot plan" },
  { href: "#overnight", label: "Combining with an overnight stay" },
  { href: "#photographer-tips", label: "Tips for photographers" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-to-book", label: "How to book" },
  { href: "#reviews", label: "What guests say" },
  { href: "#faq", label: "Frequently asked questions" },
];

export default function PreWeddingPhotoshootNearBangalore() {
  useSeo({
    title: "Pre-Wedding Photoshoot Near Bangalore — Farm & Nature Backdrops | Virama",
    description: "Book a pre-wedding photoshoot at Virama Farm Stay — areca nut groves, mango orchards, rustic farm architecture and a private pool. 45km from Bangalore. Book with Radha K.",
    canonicalPath: "/blog/pre-wedding-photoshoot-near-bangalore",
    schema: SCHEMA,
  });
  return (
    <main className="w-full bg-background min-h-screen">
      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img loading="eager"
          src={farmStairsImg}
          alt="Areca Nut tree rows at Virama Farm Stay near Bangalore — 1,000 slender palms creating natural corridor backdrops for pre-wedding photography in Magadi Taluk Karnataka"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fetchPriority="high" decoding="async" width="1920" height="1080"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        <div className="relative z-10 h-full flex flex-col justify-end max-w-4xl mx-auto px-4 sm:px-6 pb-10">
          <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/50 truncate">Pre Wedding Photoshoot Near Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Pre-Wedding Photography Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Pre Wedding Photoshoot Near Bangalore:<br className="hidden sm:block" /> 6 Backdrops on One Private Farm
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <time dateTime="2025-04-01">April 1, 2025</time>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 9 min read</span>
          </div>
        </div>
      </div>

      {/* Rating bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8 / 5 · 217 Google Reviews</span>
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> 45km from Bangalore</span>
          <span className="flex items-center gap-1"><Camera className="w-4 h-4" /> 6 Shooting Backdrops</span>
          <span>🌅 Morning + Golden Hour Windows</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

          <article className="min-w-0">

            {/* Intro */}
            <div className="mb-10">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
                A pre-wedding photoshoot near Bangalore works best when the location has multiple natural
                backdrops in a single property, avoiding 3–4 separate drives for different frames.{" "}
                <strong>Virama Farm Stay in Magadi Taluk</strong> (45km) offers 6 distinct shooting
                locations — Areca Nut rows, Melia Dubia canopy, Mahogany grove, pool and gazebo, open
                fields and rustic farm structures — all on one 3-acre property.
              </p>
              <p className="text-lg md:text-xl text-foreground leading-relaxed font-serif">
                Each backdrop is a different mood, a different quality of light, a different type of frame.
                All within a 10-minute walk of each other on the same property — no inter-location travel,
                no wasted shoot time.
              </p>
            </div>

            {/* Section 1 — What makes great */}
            <section id="what-makes-great" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                What Makes a Great Pre-Wedding Shoot Location Near Bangalore?
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Multiple distinct backdrops in one location", body: "Driving between locations kills the energy and adds 2–3 hours of logistics. A single property with 5–6 genuinely different backdrops lets you stay in the zone and shoot continuously." },
                  { title: "Private access — no public intrusion", body: "Public parks and heritage sites near Bangalore have security guards, tourists and restrictions on tripods and lighting. A private farm property means you control the environment completely." },
                  { title: "Good natural light — not engineered", body: "The best farm locations near Bangalore have tree canopies that naturally diffuse, filter and direct light — creating effects that no studio rig can replicate, at no cost." },
                  { title: "Variety of textures and tones", body: "Great pre-wedding photography needs contrast across the set — light and dark, open and enclosed, soft and structured. A single mood across all frames makes the album feel flat." },
                  { title: "The option to stay overnight", body: "Arriving the evening before, scouting the property at dusk, and shooting at 6am the next morning is the most efficient approach. Combines the shoot with a genuine break from the city." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2 — Quick facts */}
            <section id="quick-facts" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Virama Farm Stay — Pre-Wedding Shoot at a Glance
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Virama Farm Stay Pre-Wedding Photoshoot Key Facts</caption>
                  <tbody>
                    {QUICK_FACTS.map(([label, value], i) => (
                      <tr key={label} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <th className="py-3 px-5 text-left font-semibold text-primary w-2/5 align-top border-b border-border">{label}</th>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* WA CTA 1 */}
              <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Planning a shoot at Virama?</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K with your date and group size.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
              </div>
            </section>

            {/* Section 3 — The 6 backdrops */}
            <section id="backdrops" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                The 6 Shooting Backdrops at Virama
              </h2>
              <p className="text-muted-foreground mb-8">
                All 6 backdrops are within a 10-minute walk of each other on the 3-acre property.
              </p>
              <div className="space-y-6">
                {BACKDROPS.map((b) => (
                  <div key={b.num} className="rounded-2xl border border-border overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start gap-4 mb-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                          {b.num}
                        </span>
                        <div className="flex-1">
                          <h3 className="font-display text-lg font-bold text-primary">{b.title}</h3>
                          <div className="flex flex-wrap gap-2 mt-1">
                            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">{b.count}</span>
                            <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">{b.light}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-3">{b.description}</p>
                      <div className="flex gap-2 items-start p-3 bg-primary/5 rounded-lg">
                        <Camera className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-muted-foreground"><strong className="text-primary">Photographer tip: </strong>{b.tip}</p>
                      </div>
                    </div>
                    {b.img && (
                      <figure>
                        <img src={b.img} alt={b.imgAlt ?? ""} className="w-full h-56 object-cover" loading="lazy" width="800" height="448" />
                      </figure>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4 — Light */}
            <section id="light" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                The Light: When to Shoot and Why It Matters
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    window: "Morning Window",
                    time: "6:00am – 8:30am",
                    quality: "Soft, directional, golden-to-white",
                    best: "Areca Nut rows, Melia Dubia canopy, Mahogany grove, pool reflections",
                    why: "The sun is low and angled at this time — light filters through the tree rows horizontally, creating depth and texture that is impossible to replicate later in the day. The pool surface is still. Temperature is cool. These are the best 2.5 hours of the day.",
                    icon: "🌅",
                  },
                  {
                    window: "Golden Hour",
                    time: "4:00pm – 6:00pm",
                    quality: "Warm, orange-amber, directional",
                    best: "Open farm fields, rustic structures, wide landscape frames",
                    why: "The open fields catch the evening light directly. The colour temperature shifts to warm amber — skin tones glow, the background fields go golden. This is the window for the wide, romantic, landscape-style frames. The Karnataka sky at this hour, without city haze, tends to be genuinely beautiful.",
                    icon: "🌇",
                  },
                ].map((w) => (
                  <div key={w.window} className="p-6 rounded-2xl bg-card border border-border">
                    <div className="text-3xl mb-3">{w.icon}</div>
                    <h3 className="font-bold text-primary mb-1">{w.window}</h3>
                    <p className="text-accent text-sm font-semibold mb-3">{w.time}</p>
                    <p className="text-xs text-muted-foreground mb-2"><strong>Light quality:</strong> {w.quality}</p>
                    <p className="text-xs text-muted-foreground mb-3"><strong>Best for:</strong> {w.best}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{w.why}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5 — Morning shoot plan */}
            <section id="morning-plan" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                The 3-Hour Morning Shoot — All 6 Backdrops
              </h2>
              <p className="text-muted-foreground mb-6">
                This is the recommended sequence for covering all 6 backdrops in one morning window. Walk it
                with your photographer the evening before to confirm transitions.
              </p>
              <figure>
                <img src={farmPathImg}
                  alt="Walking path through trees at Virama Farm Stay near Bangalore — farm backdrop for pre-wedding photography near Magadi Taluk"
                  className="w-full h-52 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="416" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  One of many walking paths through the 3-acre farm — each section has a different light and texture character.
                </figcaption>
              </figure>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Time</th>
                      <th className="py-3 px-5 text-left font-semibold">Location</th>
                      <th className="py-3 px-5 text-left font-semibold">Shot type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MORNING_PLAN.map((row, i) => (
                      <tr key={row.time} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-accent border-b border-border whitespace-nowrap">{row.time}</td>
                        <td className="py-3 px-5 font-medium text-primary border-b border-border">{row.location}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{row.shot}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 6 — Overnight + shoot */}
            <section id="overnight" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                Combining the Shoot with an Overnight Stay
              </h2>
              <p className="text-muted-foreground mb-6">
                The most efficient approach: arrive the evening before, scout the farm at dusk, rest in an
                AC room, and shoot from 6am. The photoshoot fee is <strong className="text-primary">₹10,000/day</strong> — this covers
                access to all 6 backdrops. Check-in is at 1:00 PM and check-out at 11:00 AM.
                Overnight accommodation is separate from the shoot fee. Sun–Friday groups of 3–28 pay ₹3,100/person stay +
                ₹1,200/person food, covering all meals. The Sun–Friday couple package is ₹11,000 including food for 2.
              </p>
              <figure>
                <img src={roomImg}
                  alt="AC king room at Virama Farm Stay near Bangalore — overnight stay before pre-wedding photoshoot"
                  className="w-full h-52 object-cover rounded-2xl mb-6" loading="lazy" width="800" height="416" />
              </figure>
              <div className="space-y-2">
                {OVERNIGHT_SCHEDULE.map((item, i) => (
                  <div key={i} className={`flex gap-4 p-4 rounded-xl ${i % 2 === 0 ? "bg-card" : "bg-background"} border border-border`}>
                    <span className="text-xs font-semibold text-accent whitespace-nowrap w-40 flex-shrink-0 pt-0.5">{item.time}</span>
                    <span className="text-sm text-muted-foreground">{item.event}</span>
                  </div>
                ))}
              </div>

              {/* WA CTA 2 */}
              <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Book an overnight + shoot combo</p>
                  <p className="text-sm text-muted-foreground">₹10,000/day shoot · stay & food extra per person · 1 PM check-in · 11 AM check-out</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> WhatsApp to Book
                </a>
              </div>
            </section>

            {/* Section 7 — Photographer tips */}
            <section id="photographer-tips" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Tips for Photographers Shooting at Virama
              </h2>
              <div className="space-y-4">
                {PHOTOGRAPHER_TIPS.map((item, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <Camera className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-primary mb-1 text-sm">{item.tip}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8 — Pricing */}
            <section id="pricing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">Pricing</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                {[
                  { label: "Shoot-only (day visit)", price: "₹10,000/day", note: "Access to all 6 backdrops · 1 PM check-in · 11 AM check-out · stay & food not included", perks: ["Full-day access to all 6 backdrops", "No equipment restrictions", "No booking platform fees"] },
                  { label: "Shoot + overnight stay", price: "₹10,000/day", note: "Shoot fee only · overnight accommodation extra", perks: ["Groups 3–28: ₹3,100/person stay + ₹1,200/person food (Sun–Fri)", "Couple: ₹11,000 including food for 2 (Sun–Fri)", "1 PM check-in · 11 AM check-out"], highlight: true },
                ].map((card) => (
                  <div key={card.label} className={`rounded-2xl p-6 border flex flex-col gap-3 ${card.highlight ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
                    <p className={`text-xs font-semibold uppercase tracking-widest ${card.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{card.label}</p>
                    <p className={`font-display text-2xl font-bold ${card.highlight ? "text-primary-foreground" : "text-primary"}`}>{card.price}</p>
                    <p className={`text-sm ${card.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{card.note}</p>
                    <ul className="space-y-1.5 mt-1">
                      {card.perks.map((p) => (
                        <li key={p} className={`flex items-start gap-2 text-sm ${card.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                          <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 9 — How to book */}
            <section id="how-to-book" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">How to Book</h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "WhatsApp Radha K", body: "Message +91 9886-523-779 with your shoot date, group size (couple + photographer + assistants), and whether you need an overnight stay or a shoot-only visit." },
                  { step: "2", title: "Confirm timing", body: "Decide if you want the morning window (6am–9am), golden hour (4pm–6pm), or both. Overnight stays make morning shoots significantly easier." },
                  { step: "3", title: "Pay 30% advance", body: "A 30% advance confirms the booking. Balance at check-in or on the day of the shoot. No OTA platform, no booking fees." },
                  { step: "4", title: "Arrive and scout the evening before (if staying)", body: "Walk all 6 backdrops with your photographer in the evening light. Plan the sequence. Set your alarm for 5:30am." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">{item.step}</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* WA CTA 3 */}
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Ready to shoot at Virama?</p>
                  <p className="text-sm text-muted-foreground">Contact Radha K directly — +91 9886-523-779</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
              </div>
            </section>

            {/* Reviews */}
            <section id="reviews" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">What Guests Say</h2>
              <p className="text-muted-foreground mb-8">4.8★ across 217 Google reviews.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {REVIEWS.map((r) => (
                  <div key={r.name} className="p-5 rounded-2xl bg-card border border-border flex flex-col gap-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: r.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-foreground leading-relaxed italic">"{r.text}"</p>
                    <div className="text-xs text-muted-foreground font-medium">— {r.name} · <time>{r.date}</time></div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="p-5 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-primary mb-2">{faq.q}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Final CTA */}
            <div className="rounded-2xl bg-primary text-primary-foreground p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
              <div>
                <h3 className="font-display text-xl font-bold mb-1">6 backdrops. One farm. 45km from Bangalore.</h3>
                <p className="text-primary-foreground/80 text-sm">Book your pre-wedding shoot directly with Radha K.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-full font-semibold text-sm hover:bg-white/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <Link href="/photoshoots"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/40 text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary-foreground/10 transition-colors whitespace-nowrap">
                  Photoshoots Page
                </Link>
              </div>
            </div>

            {/* Related links */}
            <div className="border-t border-border pt-8">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">Explore Virama</p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Photoshoots", "/photoshoots"],
                  ["Farm Stay Guide", "/blog/best-farm-stay-near-bangalore"],
                  ["Birthday Party Guide", "/blog/birthday-party-near-bangalore"],
                  ["Pet Friendly Guide", "/blog/pet-friendly-farm-stay-near-bangalore"],
                  ["Weekend Getaway Guide", "/blog/weekend-getaway-from-bangalore"],
                  ["Corporate Outing Guide", "/blog/corporate-outing-near-bangalore"],
                  ["Stay", "/stay"],
                  ["Pricing", "/pricing"],
                  ["Gallery", "/gallery"],
                  ["Events", "/events"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <Link key={href} href={href}
                    className="text-sm px-4 py-2 rounded-full border border-border bg-card text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* Sticky sidebar TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl bg-card border border-border p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">In this guide</p>
              <nav className="space-y-2">
                {TOC.map((item) => (
                  <a key={item.href} href={item.href}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1 border-l-2 border-transparent hover:border-primary pl-3">
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-5 border-t border-border">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <div className="mt-3 text-center text-xs text-muted-foreground">
                  <a href="tel:+919886523779" className="hover:text-primary transition-colors">+91 9886-523-779</a>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
