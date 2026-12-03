"use client";
import { NON_SATURDAY_ROWS, SATURDAY_ROWS, PRICING_SUMMARY, FOOD_POLICY } from "@/lib/pricing";

import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const QUICK_FACTS = [
  "Location: Sy No 5/2, Thorechannohalli, Magadi Taluk, Karnataka 562120 — 45 km / ~1 hour from Bangalore",
  "Capacity: Up to 28 guests (minimum 4 on Saturdays)",
  "Host: Radha K · +91 98865 23779",
  "Rating: 4.8 stars · 217 Google reviews",
  "Check-in: 1:00 PM · Check-out: 11:00 AM · Open 365 days",
  "Pets: ₹1,000 per pet · not in pool or on beds · bring your own pet food",
  "Kids 0–4: No charge · Ages 5–8: Half charge · 9+: Full charge",
  "Booking: Direct WhatsApp/call — no OTA or platform fees",
  "Coordinates: 13.0978, 77.3933",
];

const PRICING_ROWS = [
  ...NON_SATURDAY_ROWS.map((row) => ({ ...row, days: "Sun–Fri" })),
  ...SATURDAY_ROWS.filter((row) => !row.na).map((row) => ({ ...row, days: "Saturday" })),
];

const INCLUDED = [
  "24-hour sand-filtered pool (no timeslots)",
  "Gazebo",
  "Complimentary bonfire every evening",
  "Outdoor movie projector",
  "5 rope activities",
  "Foosball & badminton",
  "Nature walk — 3 acres, 4,000 trees",
  "Yoga and meditation spaces",
  "AC king rooms with hot water",
  "Free Wi-Fi & CCTV",
  "Free parking",
  "In-house cook (meals ₹1,200/person; included in ₹11,000 couple package)",
];

const VS_RESORT = [
  { feature: "Booking fees", virama: "None — direct with host", resort: "OTA / platform surcharge" },
  { feature: "Other guests", virama: "No — full property is yours", resort: "Shared spaces" },
  { feature: "Capacity", virama: "Up to 28 guests, exclusive", resort: "Shared facilities" },
  { feature: "Meals", virama: "Fresh South & North Indian, in-house cook", resort: "Buffet or room service" },
  { feature: "Pool", virama: "Private, 24hr, sand-filtered", resort: "Shared, timed" },
  { feature: "Pets", virama: "₹1,000/pet · not in pool or on beds", resort: "Usually not allowed" },
  { feature: "Host", virama: "Radha K responds personally", resort: "Front desk / manager" },
  { feature: "Weekday couple price", virama: "₹11,000 for 2, including food", resort: "₹8,000–25,000 per person" },
];

const QA = [
  {
    q: "How far is Virama Farm Stay from Bangalore?",
    a: "45 km from Bangalore city centre in Thorechannohalli, Magadi Taluk, Karnataka — approximately 1 hour via Mysore Road or Magadi Road.",
  },
  {
    q: "What is the price of Virama Farm Stay?",
    a: PRICING_SUMMARY,
  },
  {
    q: "What is included in every stay?",
    a: "24hr sand-filtered pool, bonfire, rope activities, foosball, badminton, outdoor projector, nature walk, yoga spaces, AC rooms with hot water, Wi-Fi and CCTV — all at no extra charge. " + FOOD_POLICY,
  },
  {
    q: "How do I book Virama Farm Stay?",
    a: "Call or WhatsApp host Radha K at +91 98865 23779. Direct booking — no platform fees, no middlemen. A 50% advance confirms your booking; balance on arrival.",
  },
  {
    q: "Is Virama Farm Stay pet friendly?",
    a: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
  {
    q: "Does Virama have a swimming pool?",
    a: "Yes — a 24-hour private sand-filtered pool. No timeslots. Swim any time day or night. A gazebo is also available.",
  },
  {
    q: "Can couples book on weekends?",
    a: "Saturday bookings require a minimum of 4 guests. Couples (2 persons) and groups of 3 are not accepted for Saturday stays but are welcome Sunday through Friday.",
  },
  {
    q: "What is the cancellation policy?",
    a: "A 50% advance payment is required to confirm your booking. For specific cancellation and refund terms, contact host Radha K on WhatsApp before booking.",
  },
  {
    q: "Is Virama listed on Airbnb?",
    a: "Yes. Virama Farm Stay is also listed on Airbnb. However, direct booking with Radha K on WhatsApp or phone has no platform fees and allows direct communication about dates, group size and requirements.",
  },
];

export default function WhyVirama() {
  return (
    <main className="w-full pb-24 bg-background pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-5 leading-tight">
            Virama Farm Stay — Facts, Pricing & Quick Answers
          </h1>
          <p className="text-lg text-foreground leading-relaxed max-w-3xl">
            Virama Farm Stay is a private 3-acre property 45 km from Bangalore in Magadi Taluk, Karnataka, hosted directly by Radha K (+91 98865 23779). The property accommodates up to 28 guests exclusively — no other guests on-site during your booking. It is rated 4.8 stars across 217 Google reviews, with direct booking available on WhatsApp at no platform fee.
          </p>
        </div>

        {/* Quick Facts */}
        <section className="mb-14">
          <h2 className="text-2xl font-display font-bold text-primary mb-5">Quick Facts</h2>
          <ul className="space-y-3">
            {QUICK_FACTS.map((fact, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pricing Table */}
        <section className="mb-14">
          <h2 className="text-2xl font-display font-bold text-primary mb-2">Pricing</h2>
          <p className="text-sm text-muted-foreground mb-5">
            All stays include exclusive full-property use. {FOOD_POLICY} Saturday minimum 4 guests; couples and groups of 3 not accepted on Saturdays.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="text-left px-4 py-3 font-semibold">Group</th>
                  <th className="text-left px-4 py-3 font-semibold">Days</th>
                  <th className="text-right px-4 py-3 font-semibold">Stay</th>
                  <th className="text-right px-4 py-3 font-semibold">Food</th>
                  <th className="text-right px-4 py-3 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_ROWS.map((row, i) => (
                  <tr key={i} className={`border-t border-border ${i % 2 === 0 ? "bg-card" : "bg-secondary/20"}`}>
                    <td className="px-4 py-3 font-semibold text-foreground">{row.group}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.days}</td>
                    <td className="px-4 py-3 text-right text-foreground">{row.stay}</td>
                    <td className="px-4 py-3 text-right text-muted-foreground">{row.food}</td>
                    <td className="px-4 py-3 text-right font-bold text-primary">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-3 italic">
            No OTA or platform fees on direct bookings. Pets: ₹1,000/pet. Kids 0–4 free, 5–8 half charge.
          </p>
        </section>

        {/* What's Included */}
        <section className="mb-14">
          <h2 className="text-2xl font-display font-bold text-primary mb-5">What's Included in Every Stay</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {INCLUDED.map((item, i) => (
              <div key={i} className="flex items-start gap-2.5 bg-card border border-border/50 rounded-xl p-4">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Virama vs Resort */}
        <section className="mb-14">
          <h2 className="text-2xl font-display font-bold text-primary mb-5">Virama vs. a Resort</h2>
          <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="text-left px-4 py-3 font-semibold">Feature</th>
                  <th className="text-left px-4 py-3 font-semibold">Virama Farm Stay</th>
                  <th className="text-left px-4 py-3 font-semibold">Typical Resort</th>
                </tr>
              </thead>
              <tbody>
                {VS_RESORT.map((row, i) => (
                  <tr key={i} className={`border-t border-border ${i % 2 === 0 ? "bg-card" : "bg-secondary/20"}`}>
                    <td className="px-4 py-3 font-semibold text-foreground">{row.feature}</td>
                    <td className="px-4 py-3 text-accent font-medium">{row.virama}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.resort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Q&A */}
        <section className="mb-14">
          <h2 className="text-2xl font-display font-bold text-primary mb-6">Common Questions & Answers</h2>
          <div className="space-y-6">
            {QA.map(({ q, a }, i) => (
              <div key={i} className="border-l-2 border-accent pl-5">
                <p className="font-semibold text-foreground mb-1.5">{q}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-3">Ready to Book?</h2>
          <p className="text-white/80 mb-6 text-sm">
            Direct booking — no fees, no middlemen. Radha K responds personally.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-primary font-bold text-sm hover:bg-accent hover:text-white transition-all shadow-lg w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Radha K
            </a>
            <a
              href="tel:+919886523779"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/10 border border-white/30 text-white font-bold text-sm hover:bg-white/20 transition-all w-full sm:w-auto justify-center"
            >
              <Phone className="w-4 h-4" />
              Call +91 9886 523 779
            </a>
          </div>
          <p className="mt-5 text-white/50 text-xs">
            <Link href="/pricing" className="underline hover:text-white/80">Full pricing</Link>
            {" · "}
            <Link href="/book" className="underline hover:text-white/80">Check availability</Link>
            {" · "}
            <Link href="/stay" className="underline hover:text-white/80">Rooms & amenities</Link>
          </p>
        </section>

      </div>
    </main>
  );
}
