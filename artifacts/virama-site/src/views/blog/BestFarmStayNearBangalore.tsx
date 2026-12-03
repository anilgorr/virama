"use client";

import Link from "next/link";
import { MapPin, Phone, MessageCircle, Star, ChevronRight, Clock, Check } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
import { PRICING_SUMMARY } from "@/lib/pricing";
const heroImg = "/images/farm-stay-wide-virama.webp";
const poolImg = "/images/farm-stay-with-swimming-pool_1773400593714.webp";
const roomImg = "/images/room_1_1773394010338.webp";
const farmImg = "/images/farm-stay-entrance_1773400174119.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const eventImg = "/images/events-virama-farm-stay.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://virama.in/blog/best-farm-stay-near-bangalore#post",
      "headline": "Best Farm Stay Near Bangalore 2025 — Complete Honest Guide",
      "description": "Our complete guide to the best farm stays near Bangalore in 2025 — what to look for, distances, pricing, pool quality, meals and what sets Virama apart.",
      "url": "https://virama.in/blog/best-farm-stay-near-bangalore",
      "datePublished": "2025-01-15",
      "dateModified": "2026-03-14",
      "author": { "@type": "Person", "name": "Radha K", "url": "https://virama.in/about" },
      "publisher": { "@type": "Organization", "name": "Virama Farm Stay", "url": "https://virama.in", "logo": { "@type": "ImageObject", "url": "https://virama.in/logo-dark.png" } },
      "image": "https://virama.in/images/og-virama-farm-stay.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://virama.in/blog/best-farm-stay-near-bangalore" },
      "about": { "@type": "Resort", "@id": "https://virama.in/#resort" },
      "keywords": ["farm stay near Bangalore", "Virama farm stay", "best farm stay Bangalore 2025"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://virama.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "Best Farm Stay Near Bangalore", "item": "https://virama.in/blog/best-farm-stay-near-bangalore" }
      ]
    }
  ]
};

const FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Coordinates", "13.0978°N, 77.3933°E"],
  ["Host", "Radha K (personally oversees every stay)"],
  ["Property size", "3 acres · 4,000 trees"],
  ["Capacity", "Up to 28 guests"],
  ["Google rating", "4.8★ · 217 reviews"],
  ["Check-in / out", "1:00 PM / 11:00 AM"],
  ["Sun–Friday price", "Couple ₹11,000 including food for 2; groups of 3–28: ₹3,100/person stay + ₹1,200/person food"],
  ["Saturday price", "₹42,000 stay for up to 20 guests (min 4); 21–28 guests: ₹2,000/person stay. Food ₹1,200/person extra"],
  ["Pool", "24hr, sand-filtered, private, gazebo beside pool"],
  ["Bonfire", "Complimentary every evening"],
  ["Food", "In-house cook · South & North Indian · 3 meals daily"],
  ["Pet-friendly", "₹1,000/pet · not in pool or on beds"],
  ["Direct booking", "+91 9886-523-779 · WhatsApp"],
];

const CHECKLIST = [
  {
    num: "1",
    title: "Distance — under 60km",
    body: "Anything beyond 60km adds 2–3 hours of traffic on a Friday evening. The sweet spot is 45–55km — close enough to leave after work, far enough to genuinely feel like you've left the city. Virama Farm Stay is 45km from Bangalore — one of the closest private farm stays in Karnataka.",
  },
  {
    num: "2",
    title: "Exclusive use of the property",
    body: "The best farm stays let your group have the entire property — no shared pool timeslots, no strangers at the bonfire, no dining room you share with other guests. Virama offers full exclusive property use, especially on weekends.",
  },
  {
    num: "3",
    title: "Enough activities for 2 full days",
    body: "Two days go faster than you expect. Good farm stays near Bangalore have at least 4–5 distinct activities so the group stays engaged without needing to leave the property. Virama has 9: pool, bonfire, rope activities, foosball, badminton, outdoor projector, nature walk, yoga spaces and pet-friendly open grounds (₹1,000/pet · not in pool or on beds).",
  },
  {
    num: "4",
    title: "Real, home-cooked food",
    body: "Resort buffets exist everywhere. A farm stay should have food that tastes like someone actually cooked it for you. Virama has an in-house cook who prepares fresh South and North Indian meals daily — breakfast, lunch and dinner.",
  },
  {
    num: "5",
    title: "Direct booking — no OTA fees",
    body: "Booking through OTAs (MakeMyTrip, Airbnb) adds 15–20% to the cost. The best farm stays near Bangalore let you book directly with the host. Radha K is reachable on +91 9886-523-779 and WhatsApp — no booking fees.",
  },
];

const ACTIVITIES = [
  { icon: "🏊", title: "24hr Sand-Filtered Pool", body: "Sand-filtered pool, open 24 hours with no timeslots. A gazebo is also available. Night swims under a clear Karnataka sky are a highlight for most groups." },
  { icon: "🪢", title: "5 Rope Activities", body: "Five rope-based challenge stations across the farm — bridges, climbs and team activities. Works for all fitness levels. Popular with corporate teams for team-building, with birthday groups for competition, and with families for a morning activity. Usually takes 1.5–2 hours for a full group." },
  { icon: "🏓", title: "Foosball and Badminton", body: "Foosball and badminton. Foosball tournaments are surprisingly good at bonding a group quickly. Badminton works for 2–4 players and is best in the evening when the temperature drops." },
  { icon: "🔥", title: "Complimentary Bonfire Every Evening", body: "Every evening, no extra charge. The bonfire area is set up in the farm — surrounded by trees, open sky, no city noise. This is where most guests say the best conversations happen. Multiple guests have specifically mentioned the bonfire in their reviews." },
  { icon: "📽️", title: "Outdoor Projector / Movie Nights", body: "An outdoor projector set up on the farm — you choose the movie, the playlist, or play your own content. Movie nights under the open sky are a consistent favourite, especially for birthday groups and couples." },
  { icon: "🌳", title: "Nature Walk — 3 Acres, 4,000 Trees", body: "Walk through the Areca Nut rows, under the Melia Dubia canopy, past the jackfruit and coconut trees. The farm has been planted over years — it is dense, shaded and genuinely feels like being inside a forest. Early morning walks are quiet, birdsong-heavy and genuinely restorative." },
  { icon: "🧘", title: "Yoga and Open Spaces", body: "Flat, open spaces across the farm work well for yoga or meditation in the morning. No dedicated studio, but the farm itself is the studio. Hosts can arrange mats on request." },
  { icon: "🐾", title: "Pet-Friendly Grounds", body: "3 acres of open space — dogs can run freely. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." },
];

const FOOD_ITEMS = [
  { meal: "Breakfast", items: "Idli, vada, upma, dosa or poha. Filter coffee or chai." },
  { meal: "Lunch", items: "Rice, sambhar, rasam, 2–3 vegetable dishes, curd, papad. Non-veg on request." },
  { meal: "High tea", items: "Evening snacks — pakoda, banana chips, masala chai." },
  { meal: "Dinner", items: "Full South Indian or North Indian meal — roti, dal, sabzi, rice, salad, dessert on occasion." },
];

const REVIEWS = [
  {
    name: "Bhavani KC",
    date: "February 2025",
    stars: 5,
    text: "Virama farm stay is an amazing place. The ambience they have created is so calming and refreshing. The staff were friendly and food was yummy and homely. The host was very very sweet, cooperative and very helpful.",
  },
  {
    name: "Sachin Jayasheel Chavadi",
    date: "December 2024",
    stars: 5,
    text: "The best place for a relaxing family outing. Good food, clean rooms, friendly service and far from all the hustle and bustle of city life.",
  },
  {
    name: "Sanjana KS",
    date: "January 2025",
    stars: 5,
    text: "Loved our stay here! Completely relaxing, everything was taken care of. Rooms are aesthetically designed, pool area is beautiful and the food is great! A 10/10 experience, must visit!",
  },
  {
    name: "Priya M",
    date: "November 2024",
    stars: 5,
    text: "We came for a birthday celebration and it was beyond our expectations. The bonfire, the pool at night, the food — everything was perfect. Radha K was incredibly warm and attentive throughout.",
  },
  {
    name: "Kiran Raju",
    date: "October 2024",
    stars: 5,
    text: "The rope activities and outdoor projector made our corporate team outing memorable. The farm is genuinely beautiful — 3 acres of trees, very peaceful. Highly recommend for team outings.",
  },
  {
    name: "Ananya T",
    date: "March 2025",
    stars: 5,
    text: "Perfect weekend escape from Bangalore. Just 45 minutes away but feels completely different — quiet, green, restorative. The pool is immaculate, rooms are clean and the cook's rasam is unforgettable.",
  },
];

const FAQS = [
  {
    q: "What is the best farm stay near Bangalore?",
    a: "Virama Farm Stay in Magadi Taluk, Karnataka is widely considered one of the best farm stays near Bangalore. It is rated 4.8 stars across 217 Google reviews, located 45km from Bangalore city centre, and offers a 3-acre property with 4,000 trees, a 24hr sand-filtered pool, complimentary bonfire, 5 rope activities, foosball, badminton, outdoor projector, and South and North Indian meals by an in-house cook.",
  },
  {
    q: "How far is Virama Farm Stay from Bangalore?",
    a: "Virama Farm Stay is 45km from Bangalore city centre, located in Thorechannohalli, Magadi Taluk, Karnataka 562120. The drive takes approximately 1 hour via Mysore Road or Magadi Road.",
  },
  {
    q: "What is the price for a farm stay near Bangalore at Virama?",
    a: PRICING_SUMMARY,
  },
  {
    q: "Is there a farm stay near Bangalore with a swimming pool?",
    a: "Yes. Virama Farm Stay has a private 24-hour sand-filtered swimming pool with a gazebo beside it. The pool is open all day and night with no fixed timeslots, and is available to all guests.",
  },
  {
    q: "Which farm stay near Bangalore is best for families?",
    a: "Virama Farm Stay is one of the best farm stays near Bangalore for families. It offers 3 acres of open farm space with 4,000 trees, a 24hr pool, 5 rope activities for kids and adults, foosball, badminton, nature walks, yoga spaces and pet-friendly open grounds (₹1,000/pet · not in pool or on beds). The in-house cook prepares home-style South and North Indian meals daily.",
  },
  {
    q: "Which farm stay near Bangalore is pet friendly?",
    a: "Virama Farm Stay is pet friendly. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
];

const TOC = [
  { href: "#what-makes-best", label: "What makes a great farm stay near Bangalore?" },
  { href: "#virama-overview", label: "Virama Farm Stay — quick overview" },
  { href: "#property-and-nature", label: "The property: 3 acres and 4,000 trees" },
  { href: "#activities", label: "Activities: what to do for 2 days" },
  { href: "#food", label: "Food and meals" },
  { href: "#pricing", label: "Pricing and what's included" },
  { href: "#who-its-for", label: "Who is Virama best for?" },
  { href: "#reviews", label: "What guests say" },
  { href: "#how-to-get-there", label: "How to get there from Bangalore" },
  { href: "#faq", label: "Frequently asked questions" },
];

export default function BestFarmStayNearBangalore() {
  useSeo({
    title: "Best Farm Stay Near Bangalore 2025 — Complete Honest Guide | Virama",
    description: "Our complete guide to the best farm stays near Bangalore in 2025 — what to look for, distances, pricing, pool quality, meals and what sets Virama apart. Read before booking.",
    canonicalPath: "/blog/best-farm-stay-near-bangalore",
    schema: SCHEMA,
  });
  return (
    <main className="w-full bg-background min-h-screen">
      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img loading="eager"
          src={heroImg}
          alt="Virama Farm Stay near Bangalore — 3-acre private farm with 24hr pool, 4,000 trees and open spaces in Magadi Taluk Karnataka"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high" decoding="async"
          width="1920" height="1080"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        <div className="relative z-10 h-full flex flex-col justify-end max-w-4xl mx-auto px-4 sm:px-6 pb-10">
          <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/50 truncate">Best Farm Stay Near Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Farm Stay Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Best Farm Stay Near Bangalore 2025:<br className="hidden sm:block" /> A Complete Guide
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <time dateTime="2025-01-15">January 15, 2025</time>
            <span>·</span>
            <span>Updated March 2025</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 11 min read</span>
          </div>
        </div>
      </div>

      {/* Rating bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8 / 5 · 217 Google Reviews</span>
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> 45km from Bangalore</span>
          <span>🏊 24hr Pool</span>
          <span>🌳 3 Acres · 4,000 Trees</span>
          <span>🔥 Complimentary Bonfire</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

          {/* Main content */}
          <article className="min-w-0">

            {/* Intro */}
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-10 font-serif">
              A farm stay near Bangalore is a private rural retreat on working farmland, typically 45–70km
              from the city. <strong>Virama Farm Stay in Magadi Taluk</strong> (45km) is rated 4.8★ by
              217 guests and offers a 24hr sand-filtered pool, home-cooked meals by an in-house cook,
              complimentary bonfire every evening and 3 acres of open farm with 4,000 trees.
            </p>

            {/* Section 1 */}
            <section id="what-makes-best" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                What Makes a Great Farm Stay Near Bangalore?
              </h2>
              <p className="text-muted-foreground mb-8">
                Not all farm stays near Bangalore are equal. Before shortlisting any property, these are the
                five things worth checking:
              </p>
              <div className="space-y-6">
                {CHECKLIST.map((item) => (
                  <div key={item.num} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2 — Overview */}
            <section id="virama-overview" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Virama Farm Stay Near Bangalore — At a Glance
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Virama Farm Stay — Key Facts</caption>
                  <tbody>
                    {FACTS.map(([label, value], i) => (
                      <tr key={label} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <th className="py-3 px-5 text-left font-semibold text-primary w-2/5 align-top border-b border-border">
                          {label}
                        </th>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* WA CTA 1 */}
              <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Ready to book?</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K directly — no booking fees.</p>
                </div>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
              </div>
            </section>

            {/* Section 3 — Property */}
            <section id="property-and-nature" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                The Property: 3 Acres and 4,000 Trees
              </h2>
              <img
                src={farmImg}
                alt="Virama Farm Stay entrance — 3-acre private farm in Magadi Taluk near Bangalore"
                className="w-full h-64 object-cover rounded-2xl mb-6"
                loading="lazy" width="800" height="512" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Virama Farm Stay sits on a 3-acre plot in Thorechannohalli, Magadi Taluk — 45km from Bangalore
                  city centre. The property has over 4,000 trees: Areca Nut, Melia Dubia, Jackfruit, Coconut,
                  Banana, Guava, Drumstick, Neem, Teak and more.
                </p>
                <p>
                  The density of the tree cover means the property stays significantly cooler than Bangalore —
                  even in summer months. Walking through the farm, the canopy overhead is thick enough to block
                  direct sunlight on most paths.
                </p>
                <p>
                  The farm is a working property — not a theme park version of nature. The trees are planted
                  in rows and managed, the soil is red Karnataka laterite, and the rocks in the landscape are
                  natural granite boulders that have been incorporated into the design of the pool area and
                  garden paths.
                </p>
                <p>
                  The grounds include: the main house (ground and first floor accommodation), the pool and
                  gazebo area, rope activity stations, an outdoor projector screen area, open lawn space,
                  badminton, and walking paths through the trees.
                </p>
              </div>
            </section>

            {/* Section 4 — Activities */}
            <section id="activities" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                Activities: What to Do for 2 Full Days
              </h2>
              <p className="text-muted-foreground mb-8">
                Virama has 8 distinct activities — enough to fill two full days without leaving the property.
              </p>
              <img
                src={poolImg}
                alt="24hr sand-filtered pool at Virama Farm Stay near Bangalore with gazebo and lush greenery"
                className="w-full h-64 object-cover rounded-2xl mb-8"
                loading="lazy" width="800" height="512" />
              <div className="space-y-5">
                {ACTIVITIES.map((a) => (
                  <div key={a.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{a.icon}</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{a.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{a.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5 — Food */}
            <section id="food" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Food and Meals at Virama
              </h2>
              <img
                src={foodImg}
                alt="Home-cooked South Indian meal served at Virama Farm Stay near Bangalore"
                className="w-full h-56 object-cover rounded-2xl mb-6"
                loading="lazy" width="800" height="448" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                Virama has a permanent in-house cook who prepares all meals on-site. Food is South Indian
                by default, with North Indian options available on request. All meals are included in
                all stays; food is additional at ₹1,200 per person, except the ₹11,000 Sun–Friday couple package, which includes food for both guests.
              </p>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Meal</th>
                      <th className="py-3 px-5 text-left font-semibold">What's served</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FOOD_ITEMS.map((f, i) => (
                      <tr key={f.meal} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border">{f.meal}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{f.items}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 6 — Pricing */}
            <section id="pricing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Pricing and What's Included
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { label: "Sun–Friday · Private Stay", price: "₹11,000", unit: "couple package · food included for 2", perks: ["One private villa", "Groups 3–28: ₹3,100/person stay + ₹1,200/person food", "Max 28 guests · All amenities"] },
                  { label: "Saturday · Private Stay", price: "₹42,000", unit: "stay for up to 20 guests (min 4)", perks: ["21–28 guests: ₹2,000/person stay", "Food additional ₹1,200/person", "Exclusive use"], highlight: true },
                ].map((card) => (
                  <div
                    key={card.label}
                    className={`rounded-2xl p-6 border flex flex-col gap-3 ${card.highlight ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}
                  >
                    <p className={`text-xs font-semibold uppercase tracking-widest ${card.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{card.label}</p>
                    <p className={`font-display text-3xl font-bold ${card.highlight ? "text-primary-foreground" : "text-primary"}`}>{card.price}</p>
                    <p className={`text-sm ${card.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{card.unit}</p>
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

              {/* WA CTA 2 */}
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Check availability</p>
                  <p className="text-sm text-muted-foreground">Call or WhatsApp Radha K directly on +91 9886-523-779</p>
                </div>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp to Book
                </a>
              </div>
            </section>

            {/* Section 7 — Who it's for */}
            <section id="who-its-for" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Who Is Virama Best For?
              </h2>
              <img
                src={eventImg}
                alt="Outdoor event dining setup at Virama Farm Stay near Bangalore — farm tables with floral arrangements"
                className="w-full h-56 object-cover rounded-2xl mb-6"
                loading="lazy" width="800" height="448" />
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Group type</th>
                      <th className="py-3 px-5 text-left font-semibold">Why Virama works</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Families with children", "Rope activities, pool, open farm space, pet-friendly. Kids spend the day outdoors; parents relax at the gazebo."],
                      ["Friend groups (8–20 pax)", "Weekend exclusive use — full property, bonfire, projector, pool at night."],
                      ["Couples", "₹11,000 for 2 including stay and food (Sun–Friday). Private, quiet, no shared spaces."],
                      ["Corporate teams", "Rope activity team-building, foosball, outdoor projector for presentations or movie nights."],
                      ["Birthday parties", "Full property exclusive on Sat–Sunday. 3 acres, bonfire, projector, pool — no venue hire needed."],
                      ["Pet owners", "3 acres of open space. Dogs roam freely. No extra charge."],
                      ["Photographers / content creators", "Natural light, lush farm backdrops, pool reflections, golden-hour paths through trees."],
                    ].map(([group, why], i) => (
                      <tr key={group} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border align-top">{group}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 8 — Reviews */}
            <section id="reviews" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                What Guests Say
              </h2>
              <p className="text-muted-foreground mb-8">
                Virama has a 4.8★ rating across 217 Google Reviews. Here is a selection of verified reviews.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {REVIEWS.map((r) => (
                  <div key={r.name} className="p-5 rounded-2xl bg-card border border-border flex flex-col gap-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: r.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-foreground leading-relaxed italic">"{r.text}"</p>
                    <div className="text-xs text-muted-foreground font-medium">
                      — {r.name} · <time>{r.date}</time>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 9 — How to get there */}
            <section id="how-to-get-there" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                How to Get to Virama Farm Stay from Bangalore
              </h2>
              <div className="space-y-5">
                {[
                  { route: "Via Mysore Road (NH 275)", time: "~55 minutes", steps: "Take Mysore Road from Bangalore. After Bidadi, take the Magadi Road turnoff. Follow signs to Thorechannohalli. GPS: 13.0978, 77.3933." },
                  { route: "Via Magadi Road", time: "~60 minutes", steps: "Take Magadi Road west from Bangalore. Pass through Magadi town. 5km after Magadi, take the Thorechannohalli road. Look for Virama Farm Stay signage." },
                ].map((r) => (
                  <div key={r.route} className="p-5 rounded-xl bg-card border border-border">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-semibold text-primary">{r.route}</h3>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full whitespace-nowrap">{r.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.steps}</p>
                  </div>
                ))}
                <div className="p-5 rounded-xl bg-primary/5 border border-primary/20">
                  <h3 className="font-semibold text-primary mb-2">Address & Coordinates</h3>
                  <p className="text-sm text-muted-foreground mb-1">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</p>
                  <p className="text-sm text-muted-foreground mb-3">GPS: 13.0978°N, 77.3933°E · Check-in: 1:00 PM · Check-out: 11:00 AM</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://maps.google.com/?q=13.0978,77.3933"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      <MapPin className="w-4 h-4" /> Open in Google Maps
                    </a>
                    <a
                      href="tel:+919886523779"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      <Phone className="w-4 h-4" /> Call Radha K
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded map */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-border shadow-sm h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5424680205283!2d77.2722678!3d13.001089499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3366de867dab%3A0xec2139fc270d2a4a!2sVirama%20Farm%20Stay!5e0!3m2!1sen!2sin!4v1773400797001!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Virama Farm Stay Location on Google Maps"
                />
              </div>
            </section>

            {/* Section 10 — FAQ */}
            <section id="faq" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Frequently Asked Questions
              </h2>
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
                <h3 className="font-display text-xl font-bold mb-1">Ready to visit Virama?</h3>
                <p className="text-primary-foreground/80 text-sm">Book directly with Radha K — no booking fees, no OTA markup.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-full font-semibold text-sm hover:bg-white/90 transition-colors shadow-md whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/40 text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary-foreground/10 transition-colors whitespace-nowrap"
                >
                  See Pricing
                </Link>
              </div>
            </div>

            {/* Related links */}
            <div className="border-t border-border pt-8">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">Explore Virama</p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Birthday Party Guide", "/blog/birthday-party-near-bangalore"],
                  ["Pet Friendly Guide", "/blog/pet-friendly-farm-stay-near-bangalore"],
                  ["Pre-Wedding Shoot Guide", "/blog/pre-wedding-photoshoot-near-bangalore"],
                  ["Weekend Getaway Guide", "/blog/weekend-getaway-from-bangalore"],
                  ["Corporate Outing Guide", "/blog/corporate-outing-near-bangalore"],
                  ["Stay", "/stay"],
                  ["Pricing", "/pricing"],
                  ["Events", "/events"],
                  ["Photoshoots", "/photoshoots"],
                  ["Gallery", "/gallery"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="text-sm px-4 py-2 rounded-full border border-border bg-card text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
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
                  <a
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1 border-l-2 border-transparent hover:border-primary pl-3"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-5 border-t border-border">
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
                >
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
