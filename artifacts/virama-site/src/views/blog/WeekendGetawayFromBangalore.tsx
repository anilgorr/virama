"use client";

import Link from "next/link";
import { MapPin, MessageCircle, Star, ChevronRight, Clock, Check, Phone } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
import { PRICING_SUMMARY, FOOD_POLICY, SATURDAY_DESCRIPTION, COUPLE_DESCRIPTION } from "@/lib/pricing";
const heroImg = "/images/farm-stay-wide-virama.webp";
const poolImg = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799.webp";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const farmStairsImg = "/images/farm-stay-bangalore_1773400177306.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";
const roomImg = "/images/room_1_1773394010338.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://virama.in/blog/weekend-getaway-from-bangalore#post",
      "headline": "Weekend Getaway from Bangalore — Private Farm Stay 45km Away",
      "description": "Escape the city for a weekend at Virama Farm Stay — 45km from Bangalore, private pool, bonfire, home-cooked meals and 3 acres of forest. Perfect weekend trip from Bangalore.",
      "url": "https://virama.in/blog/weekend-getaway-from-bangalore",
      "datePublished": "2025-04-15",
      "dateModified": "2026-03-14",
      "author": { "@type": "Person", "name": "Radha K", "url": "https://virama.in/about" },
      "publisher": { "@type": "Organization", "name": "Virama Farm Stay", "url": "https://virama.in", "logo": { "@type": "ImageObject", "url": "https://virama.in/logo-dark.png" } },
      "image": "https://virama.in/images/og-virama-farm-stay.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://virama.in/blog/weekend-getaway-from-bangalore" },
      "about": { "@type": "Resort", "@id": "https://virama.in/#resort" },
      "keywords": ["weekend getaway from Bangalore", "weekend trip Bangalore", "farm stay weekend Bangalore"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://virama.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "Weekend Getaway from Bangalore", "item": "https://virama.in/blog/weekend-getaway-from-bangalore" }
      ]
    }
  ]
};

const QUICK_FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Property size", "3 acres · 4,000 trees"],
  ["Pool", "24hr sand-filtered pool — open day and night"],
  ["Bonfire", "Complimentary every evening, set up by the team"],
  ["Activities", "5 rope activities · foosball · badminton · outdoor projector · nature walk"],
  ["Food", FOOD_POLICY],
  ["Rooms", "Ground: 2 AC king rooms · 1st floor: 3 king rooms + 1 bunker room (2 baths) + balcony"],
  ["Capacity", "Up to 28 guests"],
  ["Check-in / Check-out", "Check-in: 2pm · Check-out: 11am (1 night 2 day stay)"],
  ["Pets", "₹1,000/pet · not in pool or on beds"],
  ["Google rating", "4.8★ · 217 reviews"],
  ["Host", "Radha K · +91 9886-523-779"],
  ["Saturday price", SATURDAY_DESCRIPTION],
  ["Sun–Friday price", "Couple ₹11,000 including food for 2; groups of 3–28: ₹3,100/person stay + ₹1,200/person food"],
];

const DAY1 = [
  { time: "2:00pm", event: "Arrive at Virama. Check in, settle into rooms." },
  { time: "2:30pm", event: "Welcome drink from Radha K. Property tour — farm, pool, gazebo, activity area." },
  { time: "3:00pm", event: "Explore the 3-acre farm. Walk the Areca Nut rows, Melia Dubia canopy, Mahogany grove." },
  { time: "4:00pm", event: "Rope activities — 5 challenge stations. Works well in the afternoon before the heat lifts." },
  { time: "5:30pm", event: "Pool time. The 24hr sand-filtered pool. Badminton for those not swimming." },
  { time: "7:30pm", event: "Bonfire set up by the Virama team. Complimentary every evening." },
  { time: "8:00pm", event: "Dinner by in-house cook — South and North Indian menu." },
  { time: "9:30pm", event: "Late-night swim (pool open 24hrs). Outdoor projector / movie night on the farm." },
  { time: "11:00pm+", event: "Rest. Karnataka farm nights are significantly cooler than Bangalore." },
];

const DAY2 = [
  { time: "6:30am", event: "Optional nature walk through the Areca Nut plantation and Melia Dubia canopy. Best light of the day." },
  { time: "7:30am", event: "Yoga on the farm lawn — open, quiet, cool." },
  { time: "8:30am", event: "Breakfast by in-house cook." },
  { time: "9:30am", event: "Foosball, badminton, or a second morning swim." },
  { time: "10:30am", event: "Pack, settle any outstanding balance." },
  { time: "11:00am", event: "Check-out. 1-hour drive back to Bangalore." },
];

const ACTIVITIES = [
  { icon: "🏊", title: "24hr Sand-Filtered Pool", body: "The centrepiece of most weekends at Virama. Open day and night with no timeslots or restrictions on a weekend exclusive booking. The pool area includes a shaded gazebo beside the water." },
  { icon: "🔥", title: "Complimentary Bonfire", body: "Set up every evening by the Virama team at no extra charge. The bonfire runs for 2–3 hours typically. Karnataka farm skies at night, away from city light pollution, are genuinely clear." },
  { icon: "🪢", title: "5 Rope Activities", body: "Challenge-style rope activities across the farm. Works for groups who want something physical before the pool and bonfire in the evening. Not a ropes course — individual activity stations spread across the property." },
  { icon: "📽️", title: "Outdoor Projector", body: "A projector set up for outdoor viewing on the farm. Movie nights, cricket, anything you want to screen. Works best after dark." },
  { icon: "🏓", title: "Foosball and Badminton", body: "Foosball and badminton. Good for morning activity or during the day between pool sessions." },
  { icon: "🌿", title: "Nature Walk — 4,000 Trees", body: "The farm has 1,000 Areca Nut trees, 500 Melia Dubia, Mahogany, Teak, Lemon, Jackfruit, Coconut and more. A morning walk before breakfast is genuinely different from a city park stroll." },
];

const FOOD_DETAILS = [
  { meal: "Day 1 · Lunch", desc: "Optional. Confirm with Radha K when booking if arriving before 2pm." },
  { meal: "Day 1 · Evening snacks", desc: "Light snacks or tea served while rope activities and pool time wind down." },
  { meal: "Day 1 · Dinner", desc: "Full South and North Indian dinner by the in-house cook. Served hot, family-style. Menu confirmed with Radha K based on group preferences and dietary needs." },
  { meal: "Day 2 · Breakfast", desc: "Full breakfast before check-out. Typically South Indian — idli, dosa, upma — with tea and coffee." },
];

const WHO_TABLE = [
  { group: "Friend groups (8–20 people)", fit: "✓ Ideal", why: "Saturday exclusive stay ₹42,000 for up to 20 guests + ₹1,200/person food. Pool, bonfire, rope activities and projector." },
  { group: "Couples", fit: "✓ Ideal", why: COUPLE_DESCRIPTION + " Private property, 24hr pool, bonfire and a quiet farm." },
  { group: "Families with children", fit: "✓ Good", why: "Safe property, no main road exposure, rope activities for kids, farm to explore. Check room configuration with Radha K." },
  { group: "Corporate teams (10–20 people)", fit: "✓ Good", why: "Private property, team activities. No conferencing setup — this is a reset, not a meeting." },
  { group: "Solo travellers", fit: "✗ Not ideal", why: "Minimum couple package on Sun–Friday. Saturday stays are not available for fewer than 4 guests." },
  { group: "Pet owners with dogs", fit: "✓ Ideal", why: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." },
];

const COMPARISON = [
  { dest: "Virama Farm Stay", dist: "45km · 1hr", price: "Saturday ₹42,000 stay (up to 20) + ₹1,200/person food", highlights: "One private villa, pool, bonfire, 6 rooms, activities, pets allowed (₹1,000/pet · not in pool or on beds)", rating: "4.8★ · 217 reviews" },
  { dest: "Nandi Hills", dist: "60km · 1.5hr", price: "Hotel rates vary", highlights: "Sunrise views, cycling, fortress. Public location. No private pool.", rating: "Public site" },
  { dest: "Savandurga", dist: "60km · 1.5hr", price: "Day trip — no stay", highlights: "Rock climbing, trekking, Arkavathi river. No overnight facilities on site.", rating: "Day trip only" },
  { dest: "Coorg", dist: "250km · 5hr", price: "₹8,000–₹25,000/night", highlights: "Coffee estates, Dubare, Abbey Falls. Beautiful but a 5hr drive each way on a 48hr weekend.", rating: "Premium option" },
  { dest: "Kabini", dist: "220km · 4hr", price: "₹12,000–₹40,000/night", highlights: "Nagarhole wildlife, coracle rides, backwater resort. Long drive + premium price.", rating: "Premium option" },
  { dest: "Chikmagalur", dist: "240km · 4.5hr", price: "₹6,000–₹20,000/night", highlights: "Coffee estates, Mullayanagiri, Bababudangiri. Long drive for a short weekend.", rating: "Best for 3-day trips" },
];

const REVIEWS = [
  { name: "Sanjana KS", date: "January 2025", stars: 5, text: "Loved our stay here! Rooms are aesthetically designed, pool area is beautiful and the food is great! A 10/10 experience, must visit! The location was peaceful and just an hour from home." },
  { name: "Bhavani KC", date: "February 2025", stars: 5, text: "Virama farm stay is an amazing place. The ambience they have created is so calming and refreshing. The host was very very sweet and cooperative. Exactly the weekend reset we needed." },
  { name: "Sachin Jayasheel Chavadi", date: "December 2024", stars: 5, text: "The best place for a relaxing family outing. Good food, clean rooms, friendly service and far from all the hustle and bustle of city life. Would highly recommend." },
  { name: "Ananya T", date: "March 2025", stars: 5, text: "Perfect weekend escape from Bangalore. Just 45 minutes away but feels completely different — quiet, green, restorative. The pool and bonfire are everything they promise." },
  { name: "Kiran Raju", date: "October 2024", stars: 5, text: "The farm is genuinely beautiful — 3 acres of trees, very peaceful. Exactly what a Bangalore weekend should look like. Easy drive, great host, no disappointments." },
  { name: "Priya M", date: "November 2024", stars: 5, text: "Came for one night and wished we had booked two. The rope activities, the bonfire, the pool at night — didn't feel like we were only 45km from Bangalore. Will be back." },
];

const FAQS = [
  { q: "What are the best weekend getaways from Bangalore?", a: "For a private, nature-focused weekend getaway from Bangalore within 50km, Virama Farm Stay in Magadi Taluk is one of the most highly rated options — 4.8 stars across 217 Google reviews. It offers 3 acres of open farm, a 24hr sand-filtered pool, complimentary bonfire, 5 rope activities, foosball, badminton, outdoor projector and South and North Indian meals. For longer getaways: Coorg (250km), Kabini (220km), Chikmagalur (240km)." },
  { q: "How far is Virama Farm Stay from Bangalore for a weekend trip?", a: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. It is one of the closest private farm stays with a full pool, bonfire, activities and home-cooked meals within Karnataka." },
  { q: "What is the cost of a weekend getaway from Bangalore at Virama?", a: PRICING_SUMMARY + " For 20 guests on Saturday: ₹66,000 including food (₹3,300/person)." },
  { q: "What is the ideal weekend getaway itinerary from Bangalore at Virama?", a: "Day 1: Arrive by 2pm, explore the farm, rope activities at 4pm, pool at 5:30pm, bonfire at 7:30pm, dinner, late-night swim. Day 2: Nature walk at 6:30am, yoga, breakfast, final swim, check-out by 11am. The full itinerary is in the guide above." },
  { q: "Is Virama a good weekend getaway for couples?", a: COUPLE_DESCRIPTION + " Amenities include a private 24hr pool, complimentary bonfire, outdoor projector, nature walk through 3 acres and 4,000 trees, and AC rooms with hot water." },
  { q: "What should I pack for a weekend getaway from Bangalore to Virama?", a: "Comfortable clothing for outdoor activities, swimwear for the pool, sunscreen and a hat for daytime, a light jacket for evenings (Karnataka farm nights can be cool), and cash for balance payment on arrival. All meals are provided. If bringing a dog, pack dog food, bowl, leash and poop bags." },
];

const TOC = [
  { href: "#why-getaways", label: "Why weekend getaways from Bangalore matter" },
  { href: "#what-to-look-for", label: "What to look for in a weekend getaway" },
  { href: "#quick-facts", label: "Virama — at a glance" },
  { href: "#itinerary", label: "The complete 2-day itinerary" },
  { href: "#property", label: "The property" },
  { href: "#activities", label: "Activities across the weekend" },
  { href: "#food", label: "Food over 2 days" },
  { href: "#who-for", label: "Who is Virama best for?" },
  { href: "#comparison", label: "Comparing options near Bangalore" },
  { href: "#reviews", label: "What guests say" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-to-book", label: "How to book" },
  { href: "#faq", label: "Frequently asked questions" },
];

export default function WeekendGetawayFromBangalore() {
  useSeo({
    title: "Weekend Getaway From Bangalore — Farm Stay 45km Away | Virama",
    description: "The perfect weekend getaway from Bangalore — private farm stay with pool, bonfire, farm-fresh meals and 3 acres of nature at Virama, just 45km from the city.",
    canonicalPath: "/blog/weekend-getaway-from-bangalore",
    schema: SCHEMA,
  });
  return (
    <main className="w-full bg-background min-h-screen">
      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img loading="eager"
          src={heroImg}
          alt="Weekend getaway from Bangalore — Virama Farm Stay, a 3-acre private farm with 24hr pool and 4,000 trees in Magadi Taluk Karnataka, 45km from Bangalore"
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
            <span className="text-white/50 truncate">Weekend Getaway From Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Weekend Getaway Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Weekend Getaway From Bangalore 2025:<br className="hidden sm:block" /> A Complete 2-Day Guide
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <time dateTime="2025-04-15">April 15, 2025</time>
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
          <span>🏊 24hr Pool</span>
          <span>🔥 Complimentary Bonfire</span>
          <span>🌳 3 Acres · 4,000 Trees</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

          <article className="min-w-0">

            {/* Intro */}
            <div className="mb-10">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
                A weekend getaway from Bangalore within 50km means 1 hour by road and 2 full days away
                from the city — no long drive eating into your break.{" "}
                <strong>Virama Farm Stay in Magadi Taluk</strong> (45km) is rated 4.8★ by 217 guests
                and offers a private 3-acre farm with 24hr pool, complimentary bonfire, home-cooked
                meals and 5 rope activities.
              </p>
              <p className="text-lg md:text-xl text-foreground leading-relaxed font-serif">
                The property spans 3 acres with 4,000 trees, 5 king-size AC rooms, a bunker room for up
                to 10, and an in-house cook who prepares South and North Indian meals fresh for each group.
                Foosball, badminton and an outdoor projector are included in every booking.
              </p>
            </div>

            {/* Section 1 — Why getaways matter */}
            <section id="why-getaways" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Why a Weekend Getaway From Bangalore Is Worth Planning Properly
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Distance matters more than destination", body: "The best weekend getaways from Bangalore are under 60km. Beyond that, Friday evening and Sunday afternoon traffic eats 4–6 hours of your 48-hour window. 45km to Virama means leaving at 2pm on Friday and arriving by 3pm — a full afternoon to settle and decompress." },
                  { title: "Activities matter more than amenities", body: "A room with a nice view and nothing to do produces boredom within 4 hours. The best weekend getaways near Bangalore have enough structured and unstructured activity to fill 2 full days without feeling like a schedule. Virama has 9 options across the property." },
                  { title: "Privacy matters more than popularity", body: "Public resorts, hill stations and heritage sites near Bangalore are crowded on weekends. A private farm property means no strangers at the pool, no noise from adjacent guests, no queue for activities." },
                  { title: "Food should not be an afterthought", body: "Ordering in from the nearest town kills the rhythm of a farm stay. An in-house cook who prepares meals from scratch — breakfast, dinner, evening snacks — is what separates a real getaway from a glorified camping trip." },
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

            {/* Section 2 — What to look for */}
            <section id="what-to-look-for" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                What to Look for in a Weekend Getaway Near Bangalore
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Factor</th>
                      <th className="py-3 px-5 text-left font-semibold">Why it matters</th>
                      <th className="py-3 px-5 text-left font-semibold">Virama</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Under 60km", "Keeps drive time under 90 min each way — preserves the weekend", "45km · ~1hr"],
                      ["Private property", "No shared guests, no crowd, full control of space and noise", "Yes — exclusive on weekends"],
                      ["Pool", "Centrepiece of a summer/year-round Karnataka weekend", "24hr sand-filtered"],
                      ["Evening activity", "Bonfire, projector or social space — fills 9pm–midnight naturally", "Bonfire + projector, complimentary"],
                      ["Physical activities", "Burns restlessness, makes the weekend feel full", "5 rope activities + badminton + foosball"],
                      ["In-house cook", "No food logistics, no delivery wait, proper meals", "Yes — South & North Indian"],
                      ["Enough rooms", "Uncomfortable accommodation ruins everything else", "6 rooms — up to 28 guests"],
                      ["Pet friendly", "Increasingly essential for dog owners", "₹1,000/pet · not in pool or on beds"],
                    ].map(([factor, why, virama], i) => (
                      <tr key={factor} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border">{factor}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border text-xs">{why}</td>
                        <td className="py-3 px-5 text-accent font-medium border-b border-border text-xs">{virama}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3 — Quick facts */}
            <section id="quick-facts" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Virama Farm Stay — Weekend Getaway at a Glance
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Virama Farm Stay Weekend Getaway Key Facts</caption>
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
                  <p className="font-semibold text-primary">Check availability for your dates</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K directly — no booking platform.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
              </div>
            </section>

            {/* Section 4 — 2-day itinerary */}
            <section id="itinerary" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                The Complete 2-Day Weekend Itinerary
              </h2>

              <h3 className="font-semibold text-primary text-lg mb-3">Day 1 — Arrive and unwind</h3>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm mb-8">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary/10">
                      <th className="py-3 px-5 text-left font-semibold text-primary w-28 border-b border-border">Time</th>
                      <th className="py-3 px-5 text-left font-semibold text-primary border-b border-border">Activity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DAY1.map((row, i) => (
                      <tr key={row.time} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-accent border-b border-border whitespace-nowrap">{row.time}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{row.event}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="font-semibold text-primary text-lg mb-3">Day 2 — Morning, breakfast, and return</h3>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary/10">
                      <th className="py-3 px-5 text-left font-semibold text-primary w-28 border-b border-border">Time</th>
                      <th className="py-3 px-5 text-left font-semibold text-primary border-b border-border">Activity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DAY2.map((row, i) => (
                      <tr key={row.time} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-accent border-b border-border whitespace-nowrap">{row.time}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{row.event}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 5 — The property */}
            <section id="property" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                The Property: What Makes It a Real Getaway
              </h2>
              <figure>
                <img src={farmStairsImg}
                  alt="Areca Nut tree rows at Virama Farm Stay — 1,000 trees on a 3-acre farm, 45km from Bangalore, morning nature walk"
                  className="w-full h-60 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="480" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  The Areca Nut plantation at Virama — 1,000 trees in natural rows, one of 6 distinct areas on the 3-acre property.
                </figcaption>
              </figure>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Virama Farm Stay is a working farm, not a resort that was built to look like a farm. The property
                  spans 3 acres in Thorechannohalli, Magadi Taluk — 45km from Bangalore on a route that avoids
                  most city traffic after the Kengeri junction.
                </p>
                <p>
                  The ground floor has 2 AC king rooms with attached bathrooms, a living room and a dry kitchen.
                  The first floor has 3 king rooms with attached bathrooms, one bunker room with 2 attached bathrooms,
                  and a balcony with farm views. All rooms have hot water.
                </p>
                <p>
                  The farm has 4,000 trees — Areca Nut (1,000+), Melia Dubia (500+), Mahogany, Teak, Lemon,
                  Jackfruit, Coconut and more. A walk through the plantation in the morning, before the heat of
                  the Karnataka day sets in, is one of the better ways to start a weekend.
                </p>
              </div>
            </section>

            {/* Section 6 — Activities */}
            <section id="activities" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                Activities Across the Full Weekend
              </h2>
              <p className="text-muted-foreground mb-8">
                9 options total — enough to fill 48 hours without any planning or schedule.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {ACTIVITIES.slice(0, 4).map((a) => (
                  <div key={a.title} className="p-5 rounded-xl bg-card border border-border flex gap-4">
                    <span className="text-2xl flex-shrink-0">{a.icon}</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1 text-sm">{a.title}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed">{a.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <figure>
                  <img src={bonfireImg}
                    alt="Evening bonfire at Virama Farm Stay near Bangalore — complimentary every night, open Karnataka sky"
                    className="w-full h-44 object-cover rounded-2xl mb-1" loading="lazy" width="800" height="352" />
                  <figcaption className="text-xs text-muted-foreground text-center">Complimentary bonfire every evening — no booking, no extra charge.</figcaption>
                </figure>
                <figure>
                  <img src={poolImg}
                    alt="24hr sand-filtered pool and gazebo at Virama Farm Stay near Bangalore — weekend getaway for groups and couples"
                    className="w-full h-44 object-cover rounded-2xl mb-1" loading="lazy" width="800" height="352" />
                  <figcaption className="text-xs text-muted-foreground text-center">24hr sand-filtered pool — open day and night, no timeslots.</figcaption>
                </figure>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ACTIVITIES.slice(4).map((a) => (
                  <div key={a.title} className="p-5 rounded-xl bg-card border border-border flex gap-4">
                    <span className="text-2xl flex-shrink-0">{a.icon}</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1 text-sm">{a.title}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed">{a.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 7 — Food */}
            <section id="food" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Food Over 2 Days
              </h2>
              <figure>
                <img src={foodImg}
                  alt="Home-cooked South Indian food at Virama Farm Stay near Bangalore — in-house cook, fresh meals included in stay"
                  className="w-full h-52 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="416" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  All meals are cooked on-site by an in-house cook — no ordering in.
                </figcaption>
              </figure>
              <div className="space-y-3">
                {FOOD_DETAILS.map((f) => (
                  <div key={f.meal} className="flex gap-4 p-4 rounded-xl bg-card border border-border">
                    <span className="font-semibold text-accent text-sm w-44 flex-shrink-0">{f.meal}</span>
                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground p-4 rounded-xl bg-primary/5 border border-primary/20">
                Dietary requirements (vegetarian, no onion/garlic, allergies) are accommodated — confirm when booking with Radha K.
              </p>
            </section>

            {/* Section 8 — Who is it for */}
            <section id="who-for" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Who Is Virama Best For?
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Group type</th>
                      <th className="py-3 px-5 text-left font-semibold">Fit</th>
                      <th className="py-3 px-5 text-left font-semibold">Why</th>
                    </tr>
                  </thead>
                  <tbody>
                    {WHO_TABLE.map((row, i) => (
                      <tr key={row.group} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border">{row.group}</td>
                        <td className={`py-3 px-5 font-bold border-b border-border whitespace-nowrap ${row.fit.startsWith("✓") ? "text-accent" : "text-destructive"}`}>{row.fit}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border text-xs">{row.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 9 — Comparison */}
            <section id="comparison" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Comparing Weekend Getaway Options Near Bangalore
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Destination</th>
                      <th className="py-3 px-5 text-left font-semibold">Distance</th>
                      <th className="py-3 px-5 text-left font-semibold">Weekend price</th>
                      <th className="py-3 px-5 text-left font-semibold">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON.map((row, i) => (
                      <tr key={row.dest} className={i === 0 ? "bg-primary/5" : i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className={`py-3 px-5 border-b border-border ${i === 0 ? "font-bold text-primary" : "font-medium text-foreground"}`}>{row.dest}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border text-xs">{row.dist}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border text-xs">{row.price}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border text-xs">{row.rating}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Coorg, Kabini and Chikmagalur are excellent destinations — best suited for 3-day trips where the
                drive time is proportionate to the length of stay. For a 48-hour window, the 5-hour drive each
                way reduces the actual break to under 36 hours.
              </p>
            </section>

            {/* Section 10 — Reviews */}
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

            {/* Section 11 — Pricing */}
            <section id="pricing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">Pricing</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Sun–Friday · Private Stay", price: "₹3,100", unit: "per person stay · groups of 3–28", perks: ["One private villa", "₹1,200/person food extra", "Couple ₹11,000 including food for 2"] },
                  { label: "Saturday · Private Stay", price: "₹42,000", unit: "stay for up to 20 guests (min 4)", perks: ["21–28 guests: ₹2,000/person stay", "+ ₹1,200/person food", "Exclusive use · Max 28 guests"], highlight: true },
                ].map((card) => (
                  <div key={card.label}
                    className={`rounded-2xl p-6 border flex flex-col gap-3 ${card.highlight ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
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
                  <p className="font-semibold text-primary">Weekend slots fill up 2–3 weeks in advance</p>
                  <p className="text-sm text-muted-foreground">Book directly with Radha K — no OTA fees.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Check Availability
                </a>
              </div>
            </section>

            {/* Section 12 — How to book */}
            <section id="how-to-book" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">How to Book</h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "WhatsApp Radha K", body: "Message +91 9886-523-779 with your preferred dates, group size and whether it's a Sun–Friday or Sat–Sunday booking. No booking platform, no fees." },
                  { step: "2", title: "Confirm availability", body: "Radha K confirms dates. Weekend bookings (Sat–Sun) fill 2–3 weeks in advance. Book early." },
                  { step: "3", title: "Pay a partial advance", body: "A partial advance secures the booking. Balance at check-in. No cancellation fee with reasonable advance notice." },
                  { step: "4", title: "Get directions and arrive", body: "Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120. GPS: 13.0978°N, 77.3933°E. Free on-site parking. Check-in from 2pm." },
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
                  <p className="font-semibold text-primary">Book your weekend directly with Radha K</p>
                  <p className="text-sm text-muted-foreground">Call or WhatsApp +91 9886-523-779</p>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <a href={WA} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                    <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                  </a>
                  <a href="tel:+919886523779"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full font-semibold text-sm hover:bg-primary/5 transition-colors whitespace-nowrap">
                    <Phone className="w-4 h-4" /> Call Radha K
                  </a>
                </div>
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
                <h3 className="font-display text-xl font-bold mb-1">45km. 1 hour. A full 2-day reset.</h3>
                <p className="text-primary-foreground/80 text-sm">Book your Bangalore weekend getaway directly with Radha K.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-full font-semibold text-sm hover:bg-white/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <Link href="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/40 text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary-foreground/10 transition-colors whitespace-nowrap">
                  See Pricing
                </Link>
              </div>
            </div>

            {/* Related links */}
            <div className="border-t border-border pt-8">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">Explore Virama</p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Best Farm Stay Guide", "/blog/best-farm-stay-near-bangalore"],
                  ["Birthday Party Guide", "/blog/birthday-party-near-bangalore"],
                  ["Pet Friendly Guide", "/blog/pet-friendly-farm-stay-near-bangalore"],
                  ["Pre-Wedding Shoot Guide", "/blog/pre-wedding-photoshoot-near-bangalore"],
                  ["Corporate Outing Guide", "/blog/corporate-outing-near-bangalore"],
                  ["Stay", "/stay"],
                  ["Pricing", "/pricing"],
                  ["Gallery", "/gallery"],
                ].map(([label, href]) => (
                  <Link key={href} href={href}
                    className="text-sm px-4 py-2 rounded-full border border-border bg-card text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* Sticky TOC */}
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
