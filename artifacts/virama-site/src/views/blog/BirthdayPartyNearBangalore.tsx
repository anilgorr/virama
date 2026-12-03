"use client";

import Link from "next/link";
import { MapPin, Phone, MessageCircle, Star, ChevronRight, Clock, Check } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
import { PRICING_SUMMARY, SATURDAY_DESCRIPTION } from "@/lib/pricing";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const poolImg = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799.webp";
const farmImg = "/images/farm-stay-entrance_1773400174119.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";
const eventImg = "/images/events-virama-farm-stay.webp";
const birthdayImg = "/images/birthday-party-virama.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://virama.in/blog/birthday-party-near-bangalore#post",
      "headline": "Birthday Party Near Bangalore — Private Farm Venue Ideas 2025",
      "description": "Plan the perfect birthday party near Bangalore at Virama Farm Stay — private pool, bonfire, outdoor projector, farm-fresh meals for up to 35 guests. 45km from Bangalore.",
      "url": "https://virama.in/blog/birthday-party-near-bangalore",
      "datePublished": "2025-03-01",
      "dateModified": "2026-03-14",
      "author": { "@type": "Person", "name": "Radha K", "url": "https://virama.in/about" },
      "publisher": { "@type": "Organization", "name": "Virama Farm Stay", "url": "https://virama.in", "logo": { "@type": "ImageObject", "url": "https://virama.in/logo-dark.png" } },
      "image": "https://virama.in/images/og-virama-farm-stay.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://virama.in/blog/birthday-party-near-bangalore" },
      "about": { "@type": "Resort", "@id": "https://virama.in/#resort" },
      "keywords": ["birthday party near Bangalore", "private farm venue Bangalore", "birthday celebration farm stay"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://virama.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "Birthday Party Near Bangalore", "item": "https://virama.in/blog/birthday-party-near-bangalore" }
      ]
    }
  ]
};

const QUICK_FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Saturday property booking", SATURDAY_DESCRIPTION],
  ["Food cost", "₹1,200 per person (meals by in-house cook); included for 2 in the Sun–Friday couple package"],
  ["Saturday total for 20 guests", "₹66,000 · ₹3,300 per person including stay and food"],
  ["Pool", "24hr sand-filtered private pool · no timeslots"],
  ["Bonfire", "Complimentary every evening — no extra charge"],
  ["Outdoor projector", "Included — movie night, playlist or slideshows"],
  ["Rope activities", "5 stations — included in booking"],
  ["Capacity", "Up to 28 guests"],
  ["Parking", "Free on-site parking for 10+ vehicles"],
  ["Pet-friendly", "Dogs welcome — ₹1,000 additional per pet · not in pool/beds · no pet food provided"],
  ["Contact", "+91 9886-523-779 · WhatsApp Radha K directly"],
];

const ACTIVITIES = [
  {
    icon: "🏊",
    title: "24hr Sand-Filtered Pool",
    body: "Open all night and all day — no timeslots, no shared access with other guests. For birthday groups, the pool is the anchor activity. Most groups spend 3–4 hours in the pool across two days. Night swims with the bonfire lit nearby are a consistent highlight in guest reviews.",
    img: poolImg,
    imgAlt: "24hr sand-filtered pool at Virama Farm Stay — private pool for birthday groups near Bangalore",
  },
  {
    icon: "🔥",
    title: "Complimentary Bonfire Every Evening",
    body: "Set up in the farm every evening at no extra charge. Surrounded by trees, open sky, no city noise. This is where birthday speeches happen. Where old friends catch up. Where the birthday cake comes out. Multiple guests specifically mention the bonfire as the best part of their stay.",
    img: bonfireImg,
    imgAlt: "Evening bonfire at Virama Farm Stay near Bangalore — birthday party celebration with guests around fire",
  },
  {
    icon: "📽️",
    title: "Outdoor Projector / Movie Night",
    body: "Set up the projector with a birthday playlist, a movie the group loves, or a photo slideshow of the birthday person. The outdoor projector under an open sky hits differently than any banquet hall setup. Birthday groups often run it for 2–3 hours after dinner.",
    img: null,
    imgAlt: null,
  },
  {
    icon: "🪢",
    title: "5 Rope Activities",
    body: "Five challenge stations across the farm — rope bridges, climbs, balance beams and team activities. Good for the morning of day one to break the ice, or as a competition between teams. Usually takes 1.5–2 hours for a full group of 15–20. Works for all fitness levels.",
    img: null,
    imgAlt: null,
  },
  {
    icon: "🏓",
    title: "Foosball and Badminton",
    body: "Foosball and badminton. Both generate friendly competition without any planning. Foosball tournaments are a reliable way to keep energy up in the afternoon hours between pool and bonfire.",
    img: null,
    imgAlt: null,
  },
  {
    icon: "🌳",
    title: "Nature Walk — 3 Acres, 4,000 Trees",
    body: "Walk through the farm in the morning — Areca Nut rows, Melia Dubia canopy, jackfruit, coconut and banana trees. Quiet, birdsong-heavy and completely unlike the city. Most groups do one walk and are surprised at how genuinely refreshed they feel.",
    img: farmImg,
    imgAlt: "Farm entrance at Virama Farm Stay near Bangalore — 3-acre nature walk through 4,000 trees in Magadi Taluk",
  },
];

const SCHEDULE = [
  { time: "Day 1 · 1:00 PM", activity: "Check-in. Settle into rooms, explore the property." },
  { time: "2:00–5:00 PM", activity: "Pool session. Most groups spend the first afternoon in the pool." },
  { time: "5:30 PM", activity: "High tea — evening snacks and chai served by the cook." },
  { time: "6:00–7:00 PM", activity: "Rope activities or badminton. Pre-dinner energy burn." },
  { time: "7:30 PM", activity: "Bonfire lit. Birthday speeches, music, photos around the fire." },
  { time: "8:00 PM", activity: "Dinner served — full South or North Indian meal." },
  { time: "9:30 PM onwards", activity: "Outdoor projector — movie night, birthday slideshow, or playlist." },
  { time: "Late night", activity: "Optional late-night pool swim. Open 24 hours." },
  { time: "Day 2 · 7:30 AM", activity: "Breakfast served." },
  { time: "9:00–11:00 AM", activity: "Nature walk through the farm, yoga, foosball, final pool session." },
  { time: "11:00 AM", activity: "Check-out." },
];

const REVIEWS = [
  {
    name: "Rajesh T",
    date: "January 2025",
    stars: 5,
    text: "100% happening place for bachelor's, family get together. The bonfire, the pool, the food — everything was perfectly organized. Radha K made the whole experience effortless.",
  },
  {
    name: "Priya M",
    date: "November 2024",
    stars: 5,
    text: "We came for a birthday celebration and it was beyond our expectations. The bonfire, the pool at night, the food — everything was perfect. Radha K was incredibly warm and attentive throughout.",
  },
  {
    name: "Sanjana KS",
    date: "January 2025",
    stars: 5,
    text: "Loved our stay here! Completely relaxing, everything was taken care of. Rooms are aesthetically designed, pool area is beautiful and the food is great! A 10/10 experience, must visit!",
  },
  {
    name: "Bhavani KC",
    date: "February 2025",
    stars: 5,
    text: "Virama farm stay is an amazing place. The ambience they have created is so calming and refreshing. The host was very very sweet, cooperative and very helpful.",
  },
  {
    name: "Ananya T",
    date: "March 2025",
    stars: 5,
    text: "Perfect weekend escape from Bangalore. Just 45 minutes away but feels completely different — quiet, green, restorative. The pool is immaculate and the cook's food is unforgettable.",
  },
];

const FAQS = [
  {
    q: "Where can I celebrate a birthday party near Bangalore?",
    a: "Virama Farm Stay in Magadi Taluk, 45km from Bangalore, is a private birthday party venue with one villa, a 24hr sand-filtered pool, bonfire, outdoor projector, rope activities, foosball and badminton. " + SATURDAY_DESCRIPTION,
  },
  {
    q: "How much does a birthday party near Bangalore cost at Virama?",
    a: PRICING_SUMMARY + " For 20 guests on Saturday: ₹66,000 including food (₹3,300/person).",
  },
  {
    q: "How many people can attend a birthday party at Virama Farm Stay?",
    a: "Virama Farm Stay accommodates up to 28 guests. All bookings are for exclusive property use; for more than 28 guests call Radha K at +91 9886-523-779.",
  },
  {
    q: "What activities are available for a birthday party near Bangalore?",
    a: "At Virama Farm Stay: 24hr sand-filtered pool, complimentary bonfire every evening, outdoor projector for movie nights, 5 rope activities, foosball, badminton, nature walk through 3 acres and 4,000 trees, and yoga spaces. All activities are included in the booking.",
  },
  {
    q: "How far is Virama Farm Stay from Bangalore for a birthday party?",
    a: "Virama Farm Stay is 45km from Bangalore city centre, approximately 1 hour via Mysore Road or Magadi Road. Free parking available on-site for 10+ vehicles.",
  },
  {
    q: "Can I bring a birthday cake to Virama Farm Stay?",
    a: "Yes. Virama Farm Stay does not provide a birthday cake, so guests are encouraged to bring their own from Bangalore. Order from your favourite bakery and carry it along — the in-house cook will handle all meals.",
  },
];

const TOC = [
  { href: "#why-farm", label: "Why a farm birthday party beats a venue" },
  { href: "#quick-facts", label: "Birthday party quick facts" },
  { href: "#activities", label: "Activities for a birthday party" },
  { href: "#schedule", label: "Perfect 2-day schedule" },
  { href: "#food", label: "Food and catering" },
  { href: "#pricing", label: "Pricing breakdown" },
  { href: "#reviews", label: "Real guest reviews" },
  { href: "#how-to-book", label: "How to book" },
  { href: "#faq", label: "Frequently asked questions" },
];

export default function BirthdayPartyNearBangalore() {
  useSeo({
    title: "Birthday Party Near Bangalore — Private Farm Venue Ideas 2025 | Virama",
    description: "Plan the perfect birthday party near Bangalore at Virama Farm Stay — private pool, bonfire, outdoor projector, farm-fresh meals for up to 28 guests. 45km from Bangalore.",
    canonicalPath: "/blog/birthday-party-near-bangalore",
    schema: SCHEMA,
  });
  return (
    <main className="w-full bg-background min-h-screen">
      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img loading="eager"
          src={bonfireImg}
          alt="Birthday party bonfire at Virama Farm Stay near Bangalore — evening celebration on 3-acre farm in Magadi Taluk Karnataka"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high" decoding="async"
          width="1920" height="1080"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        <div className="relative z-10 h-full flex flex-col justify-end max-w-4xl mx-auto px-4 sm:px-6 pb-10">
          <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/50 truncate">Birthday Party Near Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Birthday Party Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Birthday Party Near Bangalore:<br className="hidden sm:block" /> How to Plan a Private Farm Celebration
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <time dateTime="2025-03-01">March 1, 2025</time>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 8 min read</span>
          </div>
        </div>
      </div>

      {/* Rating bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8 / 5 · 217 Google Reviews</span>
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> 45km from Bangalore</span>
          <span>🎂 Private Farm Venue</span>
          <span>🏊 24hr Pool</span>
          <span>🔥 Complimentary Bonfire</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

          {/* Main content */}
          <article className="min-w-0">

            {/* Intro */}
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
              A birthday party near Bangalore is best celebrated on a private farm where your group has the
              entire property — no shared spaces, no strangers. <strong>Virama Farm Stay in Magadi Taluk</strong>{" "}
              (45km) hosts up to 28 guests with a 24hr pool, complimentary bonfire, outdoor projector and
              5 rope activities included in every booking.
            </p>
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
              What makes a birthday genuinely memorable is an experience the entire group hasn't had before.
              A private 3-acre farm 45km from Bangalore. A sand-filtered pool open all night. Rope activities
              in the morning. Foosball tournaments after lunch. An outdoor projector under the open sky. And
              a complimentary bonfire every single evening.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-10 italic border-l-4 border-accent pl-4">
              "100% happening place for bachelor's, family get together." — Rajesh T, verified Google review
            </p>

            {/* Section 1 — Why */}
            <section id="why-farm" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Why a Farm Birthday Party Near Bangalore Works Better Than a Venue
              </h2>
              <div className="space-y-5">
                {[
                  {
                    title: "Exclusive property use",
                    body: "On weekends, you book the entire farm. No other guests. No strangers at your bonfire. No pool timeslots. No fixed checkout from the dining area at 11pm. The property is yours from check-in to checkout.",
                  },
                  {
                    title: "Activities for the full 24 hours",
                    body: "Venues give you a space. Virama gives you a 24hr pool, 5 rope activities, foosball, badminton, outdoor projector, complimentary bonfire and 3 acres of nature to walk. Two full days have more than enough to fill.",
                  },
                  {
                    title: "Real food, not a buffet",
                    body: "An in-house cook prepares South and North Indian meals fresh for your group. Breakfast, high tea, lunch and dinner. Food that tastes like someone cooked it for you — because they did.",
                  },
                  {
                    title: "Price per person is lower than most venues",
                    body: "For 20 guests on Saturday: ₹42,000 stay + ₹24,000 food = ₹66,000 total. That's ₹3,300 per person for accommodation, activities, meals and exclusive property use.",
                  },
                  {
                    title: "45km from Bangalore — 1 hour drive",
                    body: "Far enough to feel like a real escape. Close enough to leave Bangalore on a Friday evening and arrive before dinner. Free on-site parking for 10+ vehicles.",
                  },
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
                Virama Farm Stay — Birthday Party Quick Facts
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Virama Farm Stay Birthday Party Key Facts</caption>
                  <tbody>
                    {QUICK_FACTS.map(([label, value], i) => (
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
                  <p className="font-semibold text-primary">Planning a birthday party?</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K to check availability — no booking fees.</p>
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

            {/* Section 3 — Activities */}
            <section id="activities" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                Activities for a Birthday Party at Virama
              </h2>
              <p className="text-muted-foreground mb-8">
                Every activity below is included in your booking — no extra charges, no timeslots.
              </p>
              <div className="space-y-5">
                {ACTIVITIES.map((a) => (
                  <div key={a.title}>
                    <div className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                      <span className="text-2xl flex-shrink-0 mt-0.5">{a.icon}</span>
                      <div>
                        <h3 className="font-semibold text-primary mb-1">{a.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{a.body}</p>
                      </div>
                    </div>
                    {a.img && (
                      <figure className="mt-3">
                        <img
                          src={a.img}
                          alt={a.imgAlt ?? ""}
                          className="w-full h-56 object-cover rounded-xl"
                          loading="lazy" width="800" height="448" />
                      </figure>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4 — Schedule */}
            <section id="schedule" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                The Perfect Birthday Party Schedule at Virama
              </h2>
              <p className="text-muted-foreground mb-8">
                Most birthday groups follow a loose version of this. You don't need to plan it this tightly —
                the activities are self-organizing once the group arrives.
              </p>
              <div className="space-y-2">
                {SCHEDULE.map((item, i) => (
                  <div key={i} className={`flex gap-4 p-4 rounded-xl ${i % 2 === 0 ? "bg-card" : "bg-background"} border border-border`}>
                    <span className="text-xs font-semibold text-accent whitespace-nowrap w-36 flex-shrink-0 pt-0.5">{item.time}</span>
                    <span className="text-sm text-muted-foreground">{item.activity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5 — Food */}
            <section id="food" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Food and Catering for Your Birthday Group
              </h2>
              <figure>
                <img
                  src={foodImg}
                  alt="South Indian and North Indian meals prepared fresh at Virama Farm Stay near Bangalore — birthday party catering"
                  className="w-full h-56 object-cover rounded-2xl mb-2"
                  loading="lazy" width="800" height="448" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  Home-cooked meals by the in-house cook — served fresh for your group throughout the stay.
                </figcaption>
              </figure>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Virama has a permanent in-house cook. All meals are prepared fresh on-site for your group —
                  South Indian by default, with North Indian options on request.
                </p>
                <p>
                  Food for group bookings is additional at ₹1,200 per person for the full
                  day (breakfast + high tea + lunch + dinner). For a group of 20, that's ₹20,000 for all meals —
                  significantly cheaper than any catering service.
                </p>
                <p>
                  <strong className="text-primary">Birthday cake:</strong> Virama does not provide a birthday cake.
                  Bring your own from Bangalore — order from your favourite bakery and carry it. The farm has a
                  refrigerator to store it until the bonfire moment.
                </p>
                <p>
                  <strong className="text-primary">Alcohol:</strong> Virama does not serve alcohol. Guests may
                  bring their own. There are no restrictions on guests consuming their own alcohol on the property.
                </p>
              </div>
            </section>

            {/* Section 6 — Pricing */}
            <section id="pricing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Pricing Breakdown for Birthday Groups
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Item</th>
                      <th className="py-3 px-5 text-left font-semibold">Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Saturday stay — up to 20 guests (min 4)", "₹42,000"],
                      ["Saturday stay — 21–28 guests", "₹2,000 per person"],
                      ["Food — per person", "₹1,200 per person"],
                      ["Activities (all)", "Included"],
                      ["Pool (24hr)", "Included"],
                      ["Bonfire", "Included — complimentary"],
                      ["Outdoor projector", "Included"],
                      ["Parking", "Free on-site"],
                      ["Booking fee", "₹0 — book directly with Radha K"],
                    ].map(([item, cost], i) => (
                      <tr key={item} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-medium text-primary border-b border-border">{item}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { guests: "10 guests", property: "₹42,000", food: "₹12,000", total: "₹54,000", perHead: "₹5,400/person" },
                  { guests: "15 guests", property: "₹42,000", food: "₹18,000", total: "₹60,000", perHead: "₹4,000/person", highlight: true },
                  { guests: "20 guests", property: "₹42,000", food: "₹24,000", total: "₹66,000", perHead: "₹3,300/person" },
                ].map((card) => (
                  <div key={card.guests} className={`rounded-2xl p-5 border text-sm ${card.highlight ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
                    <p className={`font-bold text-lg mb-3 ${card.highlight ? "text-primary-foreground" : "text-primary"}`}>{card.guests}</p>
                    <div className="space-y-1.5">
                      <div className="flex justify-between"><span className={card.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}>Property</span><span className="font-medium">{card.property}</span></div>
                      <div className="flex justify-between"><span className={card.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}>Food</span><span className="font-medium">{card.food}</span></div>
                      <div className={`flex justify-between pt-2 mt-2 border-t ${card.highlight ? "border-primary-foreground/20" : "border-border"}`}>
                        <span className="font-semibold">Total</span><span className="font-bold">{card.total}</span>
                      </div>
                      <p className={`text-xs mt-1 ${card.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{card.perHead}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WA CTA 2 */}
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Check your date</p>
                  <p className="text-sm text-muted-foreground">WhatsApp or call Radha K directly — +91 9886-523-779</p>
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

            {/* Section 7 — Reviews */}
            <section id="reviews" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                What Birthday Groups Say
              </h2>
              <p className="text-muted-foreground mb-8">
                4.8★ across 217 Google reviews. Here is a selection from groups who celebrated at Virama.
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

            {/* Section 8 — How to book */}
            <section id="how-to-book" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                How to Book a Birthday Party at Virama
              </h2>
              <figure>
                <img
                  src={eventImg}
                  alt="Outdoor dining setup at Virama Farm Stay near Bangalore — farm tables with floral arrangements for birthday events"
                  className="w-full h-56 object-cover rounded-2xl mb-6"
                  loading="lazy" width="800" height="448" />
              </figure>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "Check the date", body: "WhatsApp Radha K at +91 9886-523-779 with your preferred dates. Weekend bookings (Sat–Sun) are most popular for birthday groups — confirm early." },
                  { step: "2", title: "Confirm group size", body: "Let Radha K know your headcount. She will confirm room allocation, food quantities and any specific requirements your group has." },
                  { step: "3", title: "Confirm booking", body: "A partial advance confirms the booking. No OTA platforms, no booking fees. Direct booking with the host." },
                  { step: "4", title: "Share the farm address with your group", body: "Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120. GPS: 13.0978°N, 77.3933°E. Free on-site parking for 10+ vehicles." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </span>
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
                  <p className="font-semibold text-primary">Ready to book your birthday?</p>
                  <p className="text-sm text-muted-foreground">Contact Radha K on WhatsApp or call directly.</p>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                  </a>
                  <a
                    href="tel:+919886523779"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full font-semibold text-sm hover:bg-primary/5 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" /> Call Radha K
                  </a>
                </div>
              </div>
            </section>

            {/* Section 9 — FAQ */}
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
                <h3 className="font-display text-xl font-bold mb-1">Make this birthday unforgettable.</h3>
                <p className="text-primary-foreground/80 text-sm">Book the entire farm — direct with Radha K, no fees.</p>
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
                  ["Farm Stay Guide", "/blog/best-farm-stay-near-bangalore"],
                  ["Pet Friendly Guide", "/blog/pet-friendly-farm-stay-near-bangalore"],
                  ["Pre-Wedding Shoot Guide", "/blog/pre-wedding-photoshoot-near-bangalore"],
                  ["Weekend Getaway Guide", "/blog/weekend-getaway-from-bangalore"],
                  ["Corporate Outing Guide", "/blog/corporate-outing-near-bangalore"],
                  ["Stay", "/stay"],
                  ["Pricing", "/pricing"],
                  ["Events", "/events"],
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
