"use client";

import Link from "next/link";
import { MapPin, Phone, MessageCircle, Star, ChevronRight, Clock, Check } from "lucide-react";
import { FAQS } from "@/lib/farmStayFaqs";
const heroImg = "/images/farm-stay-wide-virama.webp";
const poolImg = "/images/farm-stay-with-swimming-pool_1773400593714.webp";
const roomImg = "/images/room_1_1773394010338.webp";
const farmImg = "/images/farm-stay-entrance_1773400174119.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const eventImg = "/images/events-virama-farm-stay.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Coordinates", "13.0011°N, 77.2723°E"],
  ["Host", "Radha K (personally oversees every stay)"],
  ["Property size", "3 acres · 4,000 trees"],
  ["Capacity", "Up to 28 guests"],
  ["Google rating", "4.8★ · 221 reviews"],
  ["Check-in / out", "1:00 PM / 11:00 AM"],
  ["Sun–Friday price", "Couple ₹11,000 including food for 2; groups of 3–28: ₹3,100/person stay + ₹1,200/person food"],
  ["Saturday price", "₹42,000 stay for up to 20 guests (min 4); 21–28 guests: ₹2,000/person stay. Food ₹1,200/person extra"],
  ["Pool", "24hr, sand-filtered, private, gazebo beside pool"],
  ["Bonfire", "Complimentary every evening"],
  ["Food", "In-house cook · South & North Indian · 3 meals daily"],
  ["Pet-friendly", "₹1,000/pet · not in pool or on beds"],
  ["Direct booking", "+91 9886-523-779 · WhatsApp"],
];

// Drive times from the parts of Bangalore most guests come from.
// TODO(Anil): fill in real times from guests or your own drives (e.g. "1 hr 30 min",
// with the time of day). Rows left as null are not shown on the page, so nothing
// unverified goes live. Do not guess these: Google rewards first-hand detail and
// punishes invented facts.
const DRIVE_TIMES: { from: string; weekday: string | null; fridayEvening: string | null }[] = [
  { from: "Whitefield", weekday: null, fridayEvening: null },
  { from: "Electronic City", weekday: null, fridayEvening: null },
  { from: "Hebbal / Airport side", weekday: null, fridayEvening: null },
  { from: "Koramangala / HSR", weekday: null, fridayEvening: null },
  { from: "Rajajinagar / Vijayanagar", weekday: null, fridayEvening: null },
];
const DRIVE_TIMES_FILLED = DRIVE_TIMES.filter((d) => d.weekday || d.fridayEvening);

// TODO(Anil): one or two sentences in your own words about the drive, e.g. the last
// stretch of road, where guests usually stop for breakfast, or when to leave on a
// Friday to beat traffic. Shown under the routes once filled in; empty = hidden.
const DRIVE_NOTE = "";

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

// Recent Google reviews, copied from Virama's Google Business Profile on 3 Dec 2026.
// Excerpts stop where Google truncates the review; wording is unchanged.
const REVIEWS = [
  {
    name: "Prabhu V",
    date: "November 2026",
    stars: 5,
    text: "Overall: 10/10 – An unforgettable group getaway! We recently stayed here as a large group of 23, including several kids…",
  },
  {
    name: "Haritha Harish",
    date: "2026",
    stars: 5,
    text: "We had a great time at Virama Farm Stay. It's a beautiful and quiet place away from the busy city. The atmosphere was really nice, and everything was well taken care of. The staff were friendly and made us feel comfortable. Overall, it was a very good experience and a perfect place for a short break. Would definitely recommend it!",
  },
  {
    name: "Chinmayi Satish",
    date: "2026",
    stars: 5,
    text: "Absolutely loved our stay at Virama Farmstay! The property is beautiful, peaceful, and surrounded by nature. Everything was clean and comfortable, and the hospitality made us feel right at home.",
  },
  {
    name: "Gopi Kumar",
    date: "2026",
    stars: 5,
    text: "We had a very nice stay at Virama Farm Stay. It's a calm and beautiful place, perfect for spending some time with family and friends. The staff was very kind and welcoming, and they took good care of us.",
  },
  {
    name: "Chaithra",
    date: "2026",
    stars: 5,
    text: "Had a lovely time at Virama Farm Stay! The place has a peaceful vibe, surrounded by nature, making it perfect for a relaxing getaway with friends. It's a great spot to unwind, spend quality time, and take a break from the busy city life.",
  },
  {
    name: "anuktha p",
    date: "2026",
    stars: 5,
    text: "We had an amazing time at Virama Farmstay! It was exactly what we were looking for — a beautiful setting, peaceful surroundings, comfortable spaces, and plenty of opportunities to simply relax and enjoy time together.",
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

export default function FarmStayGuide() {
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
            <span className="text-white/50 truncate">Farm Stay Near Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Farm Stay Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Farm Stay Near Bangalore:<br className="hidden sm:block" /> Virama, 45 km from the City
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <span>Updated <time dateTime="2026-12-03">December 2026</time></span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 11 min read</span>
          </div>
        </div>
      </div>

      {/* Rating bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8 / 5 · 221 Google Reviews</span>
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
              221 guests and offers a 24hr sand-filtered pool, home-cooked meals by an in-house cook,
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
                by default, with North Indian options available on request. Food is charged at ₹1,200 per person,
                except the ₹11,000 Sun–Friday couple package, which includes food for both guests.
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
                      ["Pet owners", "3 acres of open space where dogs can roam freely at no extra charge. The only pet fee is ₹1,000 per pet for the stay; pets stay out of the pool and off the beds."],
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
                Virama has a 4.8★ rating across 221 Google Reviews. Here are some of the most recent ones.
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
                  { route: "Via Mysore Road (NH 275)", time: "~55 minutes", steps: "Take Mysore Road from Bangalore. After Bidadi, take the Magadi Road turnoff. Follow signs to Thorechannohalli. GPS: 13.0011, 77.2723." },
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
                {DRIVE_TIMES_FILLED.length > 0 && (
                  <div className="p-5 rounded-xl bg-card border border-border overflow-x-auto">
                    <h3 className="font-semibold text-primary mb-3">Drive time from your part of Bangalore</h3>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-muted-foreground">
                          <th className="py-1 pr-4 font-medium">From</th>
                          <th className="py-1 pr-4 font-medium">Weekday</th>
                          <th className="py-1 font-medium">Friday evening</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DRIVE_TIMES_FILLED.map((d) => (
                          <tr key={d.from} className="border-t border-border">
                            <td className="py-2 pr-4 text-primary">{d.from}</td>
                            <td className="py-2 pr-4 text-muted-foreground">{d.weekday ?? "—"}</td>
                            <td className="py-2 text-muted-foreground">{d.fridayEvening ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {DRIVE_NOTE && <p className="text-sm text-muted-foreground">{DRIVE_NOTE}</p>}
                <div className="p-5 rounded-xl bg-primary/5 border border-primary/20">
                  <h3 className="font-semibold text-primary mb-2">Address & Coordinates</h3>
                  <p className="text-sm text-muted-foreground mb-1">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</p>
                  <p className="text-sm text-muted-foreground mb-3">GPS: 13.0011°N, 77.2723°E · Check-in: 1:00 PM · Check-out: 11:00 AM</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://maps.google.com/?q=13.0011,77.2723"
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
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">On this page</p>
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
