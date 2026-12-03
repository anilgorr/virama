"use client";

import { useState } from "react";
import { NON_SATURDAY_ROWS, SATURDAY_ROWS, PRICING_SUMMARY, FOOD_POLICY } from "@/lib/pricing";
import { HeroHeader } from "@/components/ui/HeroHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Check, MessageCircle, Calendar, CreditCard, Users, Home, BedDouble, Dog, Baby, ChevronDown, Phone } from "lucide-react";
const gazeboPath = "/images/Gazebo-washroom-virama-farm-stay_1773391760461.webp";
const gazeboMobile = "/images/Gazebo-washroom-virama-farm-stay_1773391760461-mobile.webp";
import { useSeo } from "@/lib/useSeo";

const SUN_FRI_TIERS = NON_SATURDAY_ROWS;
const SAT_SUN_TIERS = SATURDAY_ROWS;

const INCLUDED = [
  "24-hour sand-filtered pool",
  "Gazebo",
  "Evening bonfire every night",
  "Rope activities",
  "Foosball & carrom board",
  "Badminton",
  "Outdoor movie projector",
  "Nature walk through the farm",
  "Open yoga & meditation spaces",
  "AC king rooms (ground floor)",
  "Hot water in all bathrooms",
  "Free Wi-Fi",
  "CCTV surveillance throughout",
];

const POLICIES = [
  {
    icon: Dog,
    title: "Pet Policy",
    points: [
      "₹1,000 per pet",
      "Pets are not allowed in the swimming pool or on the beds",
      "Please bring your own pet food",
    ],
  },
  {
    icon: Baby,
    title: "Kids Policy",
    points: [
      "0–4 years — No charge",
      "5–8 years — Half charge on stay & food",
      "9 years and above — Full charges on stay & food",
    ],
  },
];

const STEPS = [
  {
    icon: MessageCircle,
    step: "1",
    title: "WhatsApp Radha K",
    desc: "Send a message to +91 9886 523 779. Radha K personally responds to every inquiry.",
  },
  {
    icon: Calendar,
    step: "2",
    title: "Discuss Dates & Group",
    desc: "Share your preferred dates, number of guests, and any special requirements. Dates are confirmed on availability.",
  },
  {
    icon: CreditCard,
    step: "3",
    title: "Pay Advance to Confirm",
    desc: "50% advance secures your booking. Balance paid on arrival. No OTA fees, no cancellation surprise.",
  },
];

const WA_BASE =
  "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const FAQS = [
  {
    q: "What is the price of Virama farm stay?",
    a: PRICING_SUMMARY,
  },
  {
    q: "Is breakfast included at Virama farm stay?",
    a: "The Sunday–Friday ₹11,000 couple package includes food for both guests. For other stays, food is additional at ₹1,200 per person and covers breakfast, lunch, high tea and dinner. Kids 0–4 eat free, ages 5–8 pay half, 9+ pay full.",
  },
  {
    q: "What is the cancellation policy?",
    a: "A 50% advance payment is required to confirm your booking; the balance is paid on arrival. For specific cancellation and refund terms, contact host Radha K on WhatsApp at +91 9886 523 779 before booking.",
  },
  {
    q: "Are couples allowed on weekends?",
    a: "Saturday bookings require a minimum of 4 guests. Couples (2 persons) and groups of 3 are not accepted for Saturday stays. Couples are welcome Sunday through Friday.",
  },
  {
    q: "What is included in every stay?",
    a: "Every booking includes: 24-hour sand-filtered pool, evening bonfire, rope activities, foosball, carrom, badminton, outdoor movie projector, nature walk, open yoga space, AC king rooms, hot water, free Wi-Fi, and CCTV — all at no extra charge.",
  },
  {
    q: "Are pets allowed?",
    a: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
];

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {FAQS.map(({ q, a }, i) => (
        <div key={i} className="border border-border rounded-xl overflow-hidden bg-card shadow-sm">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left font-display font-semibold text-foreground hover:bg-accent/5 transition-colors"
          >
            <span>{q}</span>
            <ChevronDown className={`w-5 h-5 text-primary shrink-0 ml-4 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && (
            <div className="px-6 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border/50">
              {a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function RateTable({
  title,
  badge,
  badgeColor,
  rows,
}: {
  title: string;
  badge: string;
  badgeColor: string;
  rows: typeof SUN_FRI_TIERS;
}) {
  return (
    <div className="rounded-2xl border border-border shadow-lg overflow-hidden">
      <div className={`px-6 py-4 flex items-center justify-between ${badgeColor}`}>
        <h3 className="font-display text-xl font-bold text-white">{title}</h3>
        <span className="text-xs font-bold uppercase tracking-widest text-white/80">{badge}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/40 border-b border-border">
              <th className="text-left px-5 py-3 font-semibold text-foreground">Group</th>
              <th className="text-right px-5 py-3 font-semibold text-foreground">Stay</th>
              <th className="text-right px-5 py-3 font-semibold text-foreground">Food</th>
              <th className="text-right px-5 py-3 font-semibold text-foreground">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className={`border-t border-border transition-colors ${
                  (row as any).na
                    ? "bg-red-50 dark:bg-red-950/20"
                    : i % 2 === 0
                    ? "bg-card hover:bg-accent/5"
                    : "bg-secondary/20 hover:bg-accent/5"
                }`}
              >
                <td className="px-5 py-3.5 font-semibold text-foreground">{row.group}</td>
                <td className={`px-5 py-3.5 text-right font-medium ${(row as any).na ? "text-red-500" : "text-foreground"}`}>
                  {row.stay}
                </td>
                <td className={`px-5 py-3.5 text-right ${(row as any).na ? "text-muted-foreground" : "text-muted-foreground"}`}>
                  {row.food}
                </td>
                <td className={`px-5 py-3.5 text-right font-bold text-base ${(row as any).na ? "text-muted-foreground" : "text-primary"}`}>
                  {row.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Pricing() {
  useSeo({
    title: "Farm Stay Near Bangalore Pricing — Sun–Friday & Saturday | Virama",
    description:
      "Virama pricing: Sun–Friday couple ₹11,000 including food; groups ₹3,100/person stay + ₹1,200/person food. Saturday stay ₹42,000 up to 20 guests. Max 28 guests.",
    canonicalPath: "/pricing",
  });
  return (
    <main className="w-full pb-24 bg-background">
      <HeroHeader
        title="Virama Farm Stay Prices & Packages"
        subtitle="Private property every day · Transparent pricing · Direct booking · No platform fees"
        imageSrc={gazeboPath}
        mobileSrc={gazeboMobile}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Intro */}
        <Reveal className="text-center max-w-3xl mx-auto mt-16 mb-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Virama is a private property stay every day of the week — your group gets the entire farm exclusively.
            Transparent pricing based on your group size. Food is ₹1,200 per person, except the ₹11,000 couple package, which includes food for both guests.
            Maximum accommodation: <strong className="text-foreground">28 guests</strong>.
          </p>
        </Reveal>

        <Reveal className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full">
            Food: ₹1,200 per person · Included in the ₹11,000 couple package · All meals prepared by in-house cook
          </span>
        </Reveal>

        {/* Rate Tables */}
        <Reveal className="space-y-8 mb-6">
          <RateTable
            title="Sunday to Friday Rates"
            badge="All bookings · Private Property"
            badgeColor="bg-primary"
            rows={SUN_FRI_TIERS}
          />
          <RateTable
            title="Saturday Rates"
            badge="Min 4 guests · Private Property"
            badgeColor="bg-accent"
            rows={SAT_SUN_TIERS}
          />
        </Reveal>

        <Reveal className="mb-10">
          <p className="text-xs text-muted-foreground italic">
            * All stays are private property — your group gets the entire farm exclusively. {FOOD_POLICY} Saturday small groups (couple / 3 persons) are not accepted.
          </p>
        </Reveal>

        {/* Policies — Pets & Kids */}
        <Reveal className="mb-20">
          <h2 className="text-3xl font-display font-bold text-primary mb-8">Policies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POLICIES.map(({ icon: Icon, title, points }, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-primary text-lg">{title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground font-medium">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* What's Included */}
        <Reveal className="mb-20">
          <h2 className="text-3xl font-display font-bold text-primary mb-2">What's Included in Every Stay</h2>
          <p className="text-muted-foreground mb-8">No surprises. Everything below comes with your booking at no extra charge.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {INCLUDED.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-card p-4 rounded-xl border border-border/50 shadow-sm">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="font-medium text-foreground text-sm">{item}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 3-Step Booking */}
        <Reveal className="mb-20">
          <h2 className="text-3xl font-display font-bold text-primary mb-2 text-center">How to Book</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Three simple steps. No registration, no login, no OTA fees. Just a WhatsApp message to Radha K.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-0.5 bg-border z-0" />
            {STEPS.map(({ icon: Icon, step, title, desc }, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <Icon className="w-9 h-9" />
                </div>
                <span className="block text-xs font-bold text-accent uppercase tracking-widest mb-2">Step {step}</span>
                <h3 className="text-xl font-display font-bold text-primary mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WA_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-xl hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Radha K to Book
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full border-2 border-primary text-primary font-bold text-lg hover:bg-primary/5 transition-all shadow hover:-translate-y-1"
            >
              <Phone className="w-5 h-5" />
              Contact Us
            </a>
          </div>
          <p className="text-center mt-4 text-sm text-muted-foreground">or call <a href="tel:+919886523779" className="font-bold text-primary hover:underline">+91 9886 523 779</a></p>
        </Reveal>

        {/* Room Type Links */}
        <Reveal>
          <h2 className="text-3xl font-display font-bold text-primary mb-2">Browse Room Types</h2>
          <p className="text-muted-foreground mb-8">All room types share the same amenities. Choose by group size.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Home, title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds)", sub: "6 rooms total · Sleeps 20+ · Entire villa", href: "/stay/6bhk-villa", tag: "Best for families & large groups" },
              { icon: BedDouble, title: "King-Size Rooms", sub: "5 rooms · 2 guests each", href: "/stay/king-rooms", tag: "Best for couples & small groups" },
              { icon: Users, title: "10-Bed Bunker Room", sub: "10 beds · Dormitory style", href: "/stay/bunker-room", tag: "Best for friend groups & teams" },
            ].map(({ icon: Icon, title, sub, href, tag }, i) => (
              <a
                key={i}
                href={href}
                className="group flex flex-col bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-primary text-lg mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{sub}</p>
                <span className="mt-auto inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* FAQ Section */}
        <Reveal className="mt-20 mb-4">
          <h2 className="text-3xl font-display font-bold text-primary mb-2">Frequently Asked Questions</h2>
          <p className="text-muted-foreground mb-8">Everything you need to know before booking Virama Farm Stay.</p>
          <FaqAccordion />
          <div className="text-center mt-10">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-white font-bold text-base hover:bg-primary/90 transition-all shadow-lg hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              Still have questions? Contact us
            </a>
          </div>
        </Reveal>

      </div>
    </main>
  );
}
