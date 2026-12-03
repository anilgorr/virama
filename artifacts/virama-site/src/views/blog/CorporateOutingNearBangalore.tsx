"use client";

import Link from "next/link";
import { MapPin, MessageCircle, Star, ChevronRight, Clock, Check, Phone, Users } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
import { PRICING_SUMMARY, FOOD_POLICY, SATURDAY_DESCRIPTION } from "@/lib/pricing";
const farmWideImg = "/images/farm-stay-wide-virama.webp";
const poolImg = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799.webp";
const bonfireImg = "/images/bonfire-virama-farm-stay.webp";
const farmPathImg = "/images/Gazebo-washroom-virama-farm-stay_1773400190782.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";
const farmEntranceImg = "/images/farm-stay-entrance_1773400174119.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://virama.in/blog/corporate-outing-near-bangalore#post",
      "headline": "Corporate Outing Near Bangalore — Team Retreat at Farm Stay",
      "description": "Plan your corporate team outing near Bangalore at Virama Farm Stay — private property, bonfire, pool, rope activities, foosball, badminton, and catered meals.",
      "url": "https://virama.in/blog/corporate-outing-near-bangalore",
      "datePublished": "2025-05-01",
      "dateModified": "2026-03-14",
      "author": { "@type": "Person", "name": "Radha K", "url": "https://virama.in/about" },
      "publisher": { "@type": "Organization", "name": "Virama Farm Stay", "url": "https://virama.in", "logo": { "@type": "ImageObject", "url": "https://virama.in/logo-dark.png" } },
      "image": "https://virama.in/images/og-virama-farm-stay.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://virama.in/blog/corporate-outing-near-bangalore" },
      "about": { "@type": "Resort", "@id": "https://virama.in/#resort" },
      "keywords": ["corporate outing near Bangalore", "team retreat farm stay Bangalore", "corporate offsite Bangalore"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://virama.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "Corporate Outing Near Bangalore", "item": "https://virama.in/blog/corporate-outing-near-bangalore" }
      ]
    }
  ]
};

const QUICK_FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Property type", "Exclusive booking — entire property for your team only"],
  ["Capacity", "Up to 28 guests"],
  ["Team building activities", "5 rope activity stations · foosball · badminton · outdoor projector · nature walk · bonfire"],
  ["Outdoor projector", "Available for presentations, group games, quizzes, movie nights"],
  ["Pool", "24hr sand-filtered pool — no timeslots on exclusive booking"],
  ["Bonfire", "Complimentary every evening — set up by the Virama team"],
  ["Food", FOOD_POLICY],
  ["Rooms", "6 rooms total: 2 AC king + 3 king + 1 bunker room (10 beds) + balcony"],
  ["Parking", "Free on-site parking for 10+ vehicles / minibus"],
  ["Check-in / Check-out", "2pm / 11am · flexible for corporate groups with prior arrangement"],
  ["Host", "Radha K · +91 9886-523-779"],
  ["Google rating", "4.8★ · 217 reviews"],
  ["Saturday price", SATURDAY_DESCRIPTION],
  ["Sun–Friday price", "Couple ₹11,000 including food for 2; groups of 3–28: ₹3,100/person stay + ₹1,200/person food"],
];

const TEAM_ACTIVITIES = [
  {
    icon: "🪢",
    title: "5 Rope Activity Stations",
    duration: "1.5–2 hours for full team",
    description: "The rope activities are the centrepiece of most corporate outings at Virama. 5 challenge stations spread across the farm property — each designed for groups rather than individuals. Teams typically rotate through the stations in sub-groups of 5–8. The physical challenge component plus the team rotation format makes this the activity that drives the most interaction between colleagues who don't typically work together.",
    teamValue: "Cross-team interaction, physical challenge, competitive element without hierarchy",
  },
  {
    icon: "📽️",
    title: "Outdoor Projector",
    duration: "Flexible — used across the day",
    description: "Most corporate teams use the outdoor projector for 2–3 different purposes across the outing: a brief presentation or team address in the afternoon, a quiz or team game in the evening, and a movie or sports screening at night. The open-air setting changes the dynamic of a presentation significantly — the same content lands differently under an open sky than in a conference room.",
    teamValue: "Formal and informal group communication, team quiz / game formats",
  },
  {
    icon: "🔥",
    title: "Bonfire Debrief",
    duration: "2–3 hours, complimentary",
    description: "The bonfire is the unstructured social anchor of the evening. Most HR teams plan the formal activities for afternoon and let the bonfire run informally. The setting — open farm, no lighting other than the fire, Karnataka night sky — produces conversations that simply do not happen in an office or a conference room.",
    teamValue: "Informal relationship building, debrief conversations, team cohesion",
  },
  {
    icon: "🌿",
    title: "Nature Walk — 3 Acres, 4,000 Trees",
    duration: "30–45 min",
    description: "A guided or self-guided walk through the farm — Areca Nut rows, Melia Dubia canopy, Mahogany grove, fruit trees. Used by many corporate teams as a pre-activity warm-up walk or a post-lunch debrief walk. The change in environment from city to dense plantation is significant enough that people's conversation topics change within the first 10 minutes.",
    teamValue: "Pre-activity warm-up, post-meal debrief, mental reset from city environment",
  },
  {
    icon: "🏓",
    title: "Foosball and Badminton",
    duration: "Ongoing throughout the day",
    description: "Both available throughout the outing. Foosball tends to run in parallel with other activities — small groups break off and play while others are in the pool or at the rope stations. Badminton works well in the morning or as a cooldown after the main activity block.",
    teamValue: "Informal competition, pairs and small-group bonding",
  },
  {
    icon: "🏊",
    title: "24hr Pool",
    duration: "Open all day and night",
    description: "The pool is the recovery anchor of the corporate outing. After the rope activities and before dinner, a pool session is where the energy shifts from structured to social. The pool is also available late evening — often the most popular time for the team once the bonfire is going.",
    teamValue: "Social recovery, informal group activity, evening entertainment",
  },
];

const DAY1 = [
  { time: "2:00pm", event: "Team arrives. Check-in, room allocation." },
  { time: "2:30pm", event: "Property tour. Radha K walks the team through the farm." },
  { time: "3:00pm", event: "Nature walk through the Areca Nut and Melia Dubia plantation. Pre-activity warm-up." },
  { time: "3:45pm", event: "Team address or brief by leadership — outdoor projector on the farm." },
  { time: "4:15pm", event: "Rope activities — 5 stations, rotating sub-groups of 5–8." },
  { time: "6:00pm", event: "Pool time. Badminton. Team unwinds after activities." },
  { time: "7:30pm", event: "Bonfire set up. Evening snacks." },
  { time: "8:00pm", event: "Team quiz / games on the outdoor projector. Optional." },
  { time: "8:30pm", event: "Dinner by in-house cook. South and North Indian." },
  { time: "10:00pm", event: "Bonfire continues. Informal debrief. Late-night swim optional." },
];

const DAY2 = [
  { time: "6:30am", event: "Optional morning walk — farm paths, Areca Nut rows." },
  { time: "7:30am", event: "Yoga on the farm lawn. Optional." },
  { time: "8:30am", event: "Breakfast by in-house cook." },
  { time: "9:30am", event: "Free time — pool, foosball, badminton." },
  { time: "10:30am", event: "Closing session — optional projector address." },
  { time: "11:00am", event: "Check-out. Return to Bangalore." },
];

const PRICING_TABLE = [
  { guests: "10 guests", weekendTotal: "₹54,000", weekendPP: "₹5,400/person", weekdayTotal: "₹43,000", weekdayPP: "₹4,300/person" },
  { guests: "15 guests", weekendTotal: "₹60,000", weekendPP: "₹4,000/person", weekdayTotal: "₹64,500", weekdayPP: "₹4,300/person" },
  { guests: "20 guests", weekendTotal: "₹66,000", weekendPP: "₹3,300/person", weekdayTotal: "₹86,000", weekdayPP: "₹4,300/person" },
  { guests: "35+ guests", weekendTotal: "Contact Radha K", weekendPP: "Custom", weekdayTotal: "Contact Radha K", weekdayPP: "Custom" },
];

const PROJECTOR_USES = [
  { use: "Team address / leadership briefing", when: "Day 1 afternoon, before activities", setup: "Projector + screen on farm. Works for 10–35 people standing or seated outdoors." },
  { use: "Team quiz", when: "Day 1 evening, before dinner", setup: "Quiz master uses laptop connected to projector. Teams of 4–6. 45–60 minutes." },
  { use: "Group games", when: "Evening, alongside bonfire", setup: "Pictionary, virtual games, team challenges — all work on the outdoor screen." },
  { use: "Movie or sports screening", when: "Night, after dinner", setup: "Open-air screening. No fixed seating — blankets and chairs around the screen." },
  { use: "Presentation / retrospective", when: "Day 2 morning, before checkout", setup: "Closing address, team feedback session, year review. Casual outdoor format." },
];

const REVIEWS = [
  { name: "Sachin Jayasheel Chavadi", date: "December 2024", stars: 5, text: "The best place for a relaxing family outing — and we brought our entire team. Good food, clean rooms, friendly service. The rope activities were a genuine highlight — the team talked about them for weeks." },
  { name: "Bhavani KC", date: "February 2025", stars: 5, text: "Virama farm stay is an amazing place. The ambience is so calming and refreshing. Radha K was very cooperative throughout. Our team outing was seamless — she handled everything." },
  { name: "Sanjana KS", date: "January 2025", stars: 5, text: "The bonfire, the pool at night, the open sky — our team hadn't relaxed together like this in months. 10/10. The food was excellent too — South Indian made fresh on-site." },
  { name: "Kiran Raju", date: "October 2024", stars: 5, text: "Genuinely beautiful 3-acre property, very peaceful. Our team of 20 had plenty of space. No crowding. The rope activities kept everyone engaged for nearly 2 hours." },
  { name: "Ananya T", date: "March 2025", stars: 5, text: "Just 45 minutes from Bangalore but feels completely different. Our quarterly team outing was the best we've done. Pool, bonfire, projector for our team quiz — everything landed." },
  { name: "Priya M", date: "November 2024", stars: 5, text: "Came for a 2-day team retreat and left wishing we had booked a third day. Private property, zero interference from other guests, great host. The outdoor projector was perfect for our closing session." },
];

const FAQS = [
  { q: "Where can we go for a corporate outing near Bangalore?", a: "Virama Farm Stay in Magadi Taluk, Karnataka is a popular corporate outing venue near Bangalore — 45km from the city, exclusively bookable for teams. It offers 5 rope activities for team building, an outdoor projector for presentations or movie nights, complimentary bonfire, foosball, badminton, 24hr pool and South and North Indian meals by an in-house cook. Rated 4.8 stars across 217 Google reviews." },
  { q: "How much does a corporate outing near Bangalore cost at Virama?", a: PRICING_SUMMARY + " For 20 guests on Saturday: ₹66,000 including food (₹3,300/person)." },
  { q: "What team building activities are available at Virama Farm Stay?", a: "Virama Farm Stay has 5 rope activity stations, foosball, badminton, an outdoor projector (for presentations, group games or movie nights), a complimentary bonfire, a nature walk through 3 acres and 4,000 trees, and yoga spaces. The rope activities take 1.5–2 hours for a full team rotation." },
  { q: "How many people can attend a corporate outing at Virama Farm Stay?", a: "Virama Farm Stay accommodates up to 28 guests. The property has 5 king-size rooms and 1 ten-bed bunker room. For teams larger than 28, call Radha K at +91 9886-523-779 to discuss." },
  { q: "Is there a projector available for a corporate outing at Virama Farm Stay?", a: "Yes. Virama Farm Stay has an outdoor projector available for all bookings. It can be used for presentations, team activities, quizzes, group games or movie nights under the open sky. Confirm requirements with Radha K when booking." },
  { q: "How far is Virama Farm Stay from Bangalore for a corporate trip?", a: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. For a corporate team, this means leaving the office by 2pm and arriving by 3pm with a full afternoon of activities ahead." },
];

const TOC = [
  { href: "#what-works", label: "What makes a corporate outing actually work" },
  { href: "#quick-facts", label: "Corporate outing at a glance" },
  { href: "#activities", label: "Team building activities in detail" },
  { href: "#exclusive", label: "Why exclusive property use matters" },
  { href: "#schedule", label: "The 2-day corporate outing schedule" },
  { href: "#food", label: "Food and catering for teams" },
  { href: "#accommodation", label: "Accommodation for 20–35+ guests" },
  { href: "#projector", label: "The outdoor projector — how teams use it" },
  { href: "#reviews", label: "What guests say" },
  { href: "#pricing", label: "Pricing for corporate groups" },
  { href: "#how-to-book", label: "How to book" },
  { href: "#faq", label: "Frequently asked questions" },
];

export default function CorporateOutingNearBangalore() {
  useSeo({
    title: "Corporate Outing Near Bangalore — Team Retreat at Farm Stay | Virama",
    description: "Plan your corporate team outing near Bangalore at Virama Farm Stay — private property, bonfire, pool, rope activities, foosball, badminton, and catered meals.",
    canonicalPath: "/blog/corporate-outing-near-bangalore",
    schema: SCHEMA,
  });
  return (
    <main className="w-full bg-background min-h-screen">
      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img loading="eager"
          src={farmWideImg}
          alt="Rope activities for corporate team building at Virama Farm Stay near Bangalore — 5 stations on 3-acre farm in Magadi Taluk Karnataka, 45km from Bangalore"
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
            <span className="text-white/50 truncate">Corporate Outing Near Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Corporate Outing Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Corporate Outing Near Bangalore 2025:<br className="hidden sm:block" /> Complete Planning Guide for Teams
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <time dateTime="2025-05-01">May 1, 2025</time>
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
          <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 35+ Capacity</span>
          <span>🪢 5 Rope Activities</span>
          <span>📽️ Outdoor Projector</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

          <article className="min-w-0">

            {/* Intro */}
            <div className="mb-10">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
                A corporate outing near Bangalore works when the team has the entire property to
                themselves — no strangers, no shared buffet, no fixed agenda imposed by the venue.{" "}
                <strong>Virama Farm Stay in Magadi Taluk</strong> (45km) is exclusively bookable for
                teams up to 28, with 5 rope activities, outdoor projector, complimentary bonfire and
                home-cooked meals.
              </p>
              <p className="text-lg md:text-xl text-foreground leading-relaxed font-serif">
                <strong>Virama Farm Stay</strong> in Magadi Taluk, 45km from Bangalore, has become one
                of the most consistently booked corporate outing venues near Bangalore. Not because it
                markets itself as a corporate resort — but because exclusive property use, 5 rope
                activities, outdoor projector, complimentary bonfire, 35+ capacity and home-cooked meals
                creates the conditions for a corporate outing teams actually come back from talking about.
              </p>
            </div>

            {/* Section 1 — What works */}
            <section id="what-works" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                What Makes a Corporate Outing Near Bangalore Actually Work
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Exclusive property — no other guests", body: "A corporate team cannot function in a shared resort. Colleagues will not have the debrief conversation at the pool if there are strangers at the next table. Exclusive property use is the single most important structural requirement for a corporate outing that produces real team benefit." },
                  { title: "Physical activity that scales to groups", body: "Individual gym equipment or a single game of badminton does not create team interaction. Activities that require sub-group rotation, have a competitive element, and involve some physical challenge produce the most cross-team interaction. Rope activities work precisely because of this." },
                  { title: "Time without agenda", body: "The bonfire, the late swim, the morning walk — these unscheduled periods are where the actual benefit of a corporate outing occurs. Teams that plan every minute of the day return with the same relationship dynamics they left with. The venue needs to make unstructured time feel natural." },
                  { title: "Food that doesn't require logistics", body: "Ordering food, waiting for delivery, or driving to a restaurant kills the rhythm of an outing. An in-house cook who serves three meals on-site is not a luxury — it is what allows the team to stay present and the schedule to flow." },
                  { title: "Under 60km from the office", body: "Drives of 3 hours each way add 6 hours of logistics to a 48-hour weekend. Most teams use the drive to recover rather than connect. At 45km, teams arrive fresh, leave calm, and have a full day and a half on the property." },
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
                Virama Farm Stay — Corporate Outing at a Glance
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Virama Farm Stay Corporate Outing Key Facts</caption>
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
                  <p className="font-semibold text-primary">Planning a team outing?</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K with your team size and dates.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
              </div>
            </section>

            {/* Section 3 — Activities */}
            <section id="activities" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                Team Building Activities in Detail
              </h2>
              <p className="text-muted-foreground mb-8">
                6 primary activities — enough to fill a full day without a rigid schedule.
              </p>
              <div className="space-y-5">
                {TEAM_ACTIVITIES.map((a, i) => (
                  <div key={a.title} className="rounded-2xl border border-border overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start gap-4 mb-3">
                        <span className="text-3xl flex-shrink-0">{a.icon}</span>
                        <div>
                          <h3 className="font-bold text-primary">{a.title}</h3>
                          <span className="text-xs text-accent font-semibold">{a.duration}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-3">{a.description}</p>
                      <div className="p-3 bg-primary/5 rounded-lg">
                        <p className="text-xs text-muted-foreground"><strong className="text-primary">Team value: </strong>{a.teamValue}</p>
                      </div>
                    </div>
                    {i === 2 && (
                      <figure>
                        <img src={bonfireImg}
                          alt="Evening bonfire at Virama Farm Stay near Bangalore — corporate team debrief around the bonfire on open farm in Magadi Taluk Karnataka"
                          className="w-full h-48 object-cover" loading="lazy" width="800" height="384" />
                        <figcaption className="text-xs text-muted-foreground text-center py-2">
                          Complimentary bonfire — the most consistent team debrief format at Virama.
                        </figcaption>
                      </figure>
                    )}
                    {i === 5 && (
                      <figure>
                        <img src={poolImg}
                          alt="24hr sand-filtered pool and gazebo at Virama Farm Stay near Bangalore — corporate outing team relaxation after activities"
                          className="w-full h-48 object-cover" loading="lazy" width="800" height="384" />
                        <figcaption className="text-xs text-muted-foreground text-center py-2">
                          24hr pool — open all day and night on exclusive booking.
                        </figcaption>
                      </figure>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4 — Exclusive property */}
            <section id="exclusive" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Why Exclusive Property Use Matters for Teams
              </h2>
              <figure>
                <img src={farmPathImg}
                  alt="Nature walk path at Virama Farm Stay near Bangalore — 3-acre farm used for corporate team debrief walks in Magadi Taluk Karnataka"
                  className="w-full h-52 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="416" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  3 acres of private farm — walking the property is a natural team debrief format.
                </figcaption>
              </figure>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  When a corporate team books Virama, they book the entire property — all 6 rooms, all activity
                  areas, the pool, the farm, the gazebo. No other guests are on the property during that time.
                </p>
                <p>
                  This matters more than it sounds. A team cannot debrief authentically at a pool bar when other
                  tables are occupied. The rope activities run differently when a queue of strangers is watching.
                  The bonfire conversation doesn't happen the same way when the fire is shared with unrelated guests.
                </p>
                <p>
                  Exclusive property use also means the timetable is yours. Breakfast at 8:30am or 9:30am,
                  activities from 4pm or 5pm, bonfire running until midnight — Radha K adjusts the schedule to
                  whatever the team needs. There is no resort timetable to work around.
                </p>
              </div>
            </section>

            {/* Section 5 — Schedule */}
            <section id="schedule" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                The Full 2-Day Corporate Outing Schedule
              </h2>
              <h3 className="font-semibold text-primary text-lg mb-3">Day 1 — Arrive, activities, bonfire</h3>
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
              <h3 className="font-semibold text-primary text-lg mb-3">Day 2 — Morning and check-out</h3>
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
              <p className="mt-4 text-xs text-muted-foreground p-4 rounded-xl bg-primary/5 border border-primary/20">
                This schedule is a template — all timings are flexible. Radha K adjusts the schedule to fit your team's specific needs. Confirm your preferred order of activities when booking.
              </p>
            </section>

            {/* Section 6 — Food */}
            <section id="food" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                Food and Catering for Corporate Groups
              </h2>
              <figure>
                <img src={foodImg}
                  alt="Home-cooked South Indian food at Virama Farm Stay near Bangalore — in-house cook, fresh meals for corporate teams"
                  className="w-full h-52 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="416" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  All meals cooked on-site by an in-house cook — no catering logistics, no delivery.
                </figcaption>
              </figure>
              <div className="space-y-3">
                {[
                  { meal: "Arrival snacks", desc: "Light snacks and beverages on arrival — the team can settle in without waiting for a formal meal time." },
                  { meal: "Dinner (Day 1)", desc: "Full South and North Indian dinner by the in-house cook. Served hot, family-style. Menu is confirmed with Radha K in advance based on dietary requirements." },
                  { meal: "Breakfast (Day 2)", desc: "Full South Indian breakfast — idli, dosa, upma — before the morning session and check-out." },
                  { meal: "Dietary requirements", desc: "Vegetarian, no onion/garlic, specific allergies — confirm when booking. The in-house cook accommodates with advance notice." },
                ].map((f) => (
                  <div key={f.meal} className="flex gap-4 p-4 rounded-xl bg-card border border-border">
                    <span className="font-semibold text-accent text-sm w-40 flex-shrink-0">{f.meal}</span>
                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 7 — Accommodation */}
            <section id="accommodation" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Accommodation for Teams of 20–35+ Guests
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Room</th>
                      <th className="py-3 px-5 text-left font-semibold">Floor</th>
                      <th className="py-3 px-5 text-left font-semibold">Details</th>
                      <th className="py-3 px-5 text-left font-semibold">Capacity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["King Room 1", "Ground", "AC, king bed, attached bath", "2"],
                      ["King Room 2", "Ground", "AC, king bed, attached bath", "2"],
                      ["King Room 3", "1st floor", "King bed, attached bath", "2"],
                      ["King Room 4", "1st floor", "King bed, attached bath", "2"],
                      ["King Room 5", "1st floor", "King bed, attached bath", "2"],
                      ["Bunker Room", "1st floor", "10 bunk beds, 2 attached baths, balcony", "10+"],
                    ].map(([room, floor, details, cap], i) => (
                      <tr key={room} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border">{room}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{floor}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border text-xs">{details}</td>
                        <td className="py-3 px-5 text-accent font-semibold border-b border-border">{cap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-muted-foreground">
                For teams larger than 35, call Radha K at +91 9886-523-779 to discuss overflow accommodation options nearby.
              </p>
            </section>

            {/* Section 8 — Projector */}
            <section id="projector" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                The Outdoor Projector — How Corporate Teams Use It
              </h2>
              <div className="space-y-3">
                {PROJECTOR_USES.map((item) => (
                  <div key={item.use} className="p-5 rounded-xl bg-card border border-border">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-primary">{item.use}</h3>
                      <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">{item.when}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.setup}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 9 — Reviews */}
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

            {/* Section 10 — Pricing */}
            <section id="pricing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Pricing for Corporate Groups
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm mb-6 overflow-x-auto">
                <table className="w-full text-sm min-w-[480px]">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Team size</th>
                      <th className="py-3 px-5 text-left font-semibold">Saturday total</th>
                      <th className="py-3 px-5 text-left font-semibold">Saturday per person</th>
                      <th className="py-3 px-5 text-left font-semibold">Sun–Friday per person</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_TABLE.map((row, i) => (
                      <tr key={row.guests} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border">{row.guests}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{row.weekendTotal}</td>
                        <td className="py-3 px-5 text-accent font-semibold border-b border-border">{row.weekendPP}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{row.weekdayPP}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mb-6">
                Saturday: ₹42,000 stay for up to 20 guests (minimum 4) + ₹1,200/person food; 21–28 guests: ₹2,000/person stay + ₹1,200/person food. Sun–Friday groups of 3–28: ₹3,100/person stay + ₹1,200/person food. Couple package: ₹11,000 including food for 2.
                For teams of 35+, contact Radha K directly for custom pricing.
              </p>
              {/* WA CTA 2 */}
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Get a quote for your team size</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K — no OTA fees, direct booking.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Get a Quote
                </a>
              </div>
            </section>

            {/* Section 11 — How to book */}
            <section id="how-to-book" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                How to Book a Corporate Outing at Virama
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "WhatsApp or call Radha K", body: "Message +91 9886-523-779 with your team size, preferred dates and whether it's a Sun–Friday or Sat–Sunday booking. No booking platform, no admin fee." },
                  { step: "2", title: "Confirm dates and schedule requirements", body: "Tell Radha K your arrival time, any dietary requirements, whether you need the projector for a presentation, and your preferred meal timings. She'll confirm availability and set the schedule." },
                  { step: "3", title: "Pay an advance to secure the booking", body: "A partial advance secures the property exclusively for your team. Balance is paid on arrival. No cancellation fee with reasonable advance notice." },
                  { step: "4", title: "Share logistics with your team", body: "Address: Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120. GPS: 13.0978°N, 77.3933°E. Free on-site parking for 10+ vehicles or a minibus. 1 hour from Bangalore." },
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
                  <p className="font-semibold text-primary">Book your team outing directly with Radha K</p>
                  <p className="text-sm text-muted-foreground">+91 9886-523-779 · WhatsApp or call</p>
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
                <h3 className="font-display text-xl font-bold mb-1">Your team outing. 45km from Bangalore.</h3>
                <p className="text-primary-foreground/80 text-sm">Book directly with Radha K — no OTA fees, exclusive property for your team.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-full font-semibold text-sm hover:bg-white/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <Link href="/events/corporate-retreat"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/40 text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary-foreground/10 transition-colors whitespace-nowrap">
                  Corporate Retreats
                </Link>
              </div>
            </div>

            {/* Related links */}
            <div className="border-t border-border pt-8">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">Explore Virama</p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Weekend Getaway Guide", "/blog/weekend-getaway-from-bangalore"],
                  ["Birthday Party Guide", "/blog/birthday-party-near-bangalore"],
                  ["Pet Friendly Guide", "/blog/pet-friendly-farm-stay-near-bangalore"],
                  ["Pre-Wedding Shoot Guide", "/blog/pre-wedding-photoshoot-near-bangalore"],
                  ["Farm Stay Guide", "/blog/best-farm-stay-near-bangalore"],
                  ["Events", "/events"],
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
