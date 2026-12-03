"use client";

import { HeroHeader } from "@/components/ui/HeroHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Check, Users, ShowerHead, Coffee, TreePine, MessageCircle, Briefcase, GraduationCap } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
const bunkerHero = "/images/virama-farm-stay-bunker-room_1773394096200.webp";
const bunkerHeroMobile = "/images/virama-farm-stay-bunker-room_1773394096200-mobile.webp";
const bunkerBody = "/images/Bunker_room_1_1773394218384.webp";

const FEATURES = [
  "10 individual bunk beds (dormitory style)",
  "2 attached bathrooms with hot water",
  "Full access to 24hr sand-filtered pool",
  "In-house cook — meals charged at ₹1,200/person",
  "Evening bonfire access",
  "Outdoor projector movie nights",
  "Rope activities, foosball, badminton",
  "Nature walk through the working farm",
  "Free Wi-Fi",

  "Pet-friendly — bring your dogs",
];

const WHO_ITS_FOR = [
  { icon: Users,         label: "Friend Groups",      desc: "10 friends, one dorm, zero drama. Best way to travel together on a budget." },
  { icon: Briefcase,     label: "Corporate Teams",    desc: "Team offsite without the hotel price tag. Activities, meals, nature — all sorted." },
  { icon: GraduationCap, label: "College Groups",     desc: "Alumni trips, college fests, class outings — the bunker room fits squads perfectly." },
  { icon: TreePine,      label: "Nature Enthusiasts", desc: "You're here for the farm, the pool, the bonfire — not to spend on accommodation." },
];

const WA =
  "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20booking%20the%2010-Bed%20Bunker%20Room%20at%20Virama%20Farm%20Stay";

export default function BunkerRoom() {
  useSeo({
    title: "10-Bed Bunker Room — Budget Farm Stay Near Bangalore | Virama",
    description: "Affordable farm stay near Bangalore — 10-bed bunker dormitory with full AC, 24hr pool, bonfire and farm-fresh meals included. Best for friend groups and corporate teams.",
  });
  return (
    <main className="w-full pb-24 bg-background">
      <HeroHeader
        title="10-Bed Bunker Room"
        subtitle="Budget Farm Stay Near Bangalore · Dormitory Style · Full Amenity Access · Private Property Stay"
        imageSrc={bunkerHero}
        mobileSrc={bunkerHeroMobile}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

        {/* Overview */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start mb-20"
        >
          <div className="space-y-5">
            <p className="text-lg text-foreground leading-relaxed">
              The <strong>10-Bed Bunker Room at Virama Farm Stay</strong> is a dormitory-style accommodation
              designed for groups who want the full Virama experience without spending on individual rooms.
              10 bunk beds, 2 attached bathrooms with hot water, and access to every amenity on the property.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              It's the most popular option for friend groups, college outings, and corporate team trips.
              The most affordable way to experience Virama's 3-acre farm, sand-filtered pool, and all its outdoor activities —
              with exclusive access to the entire property for your group.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: Users,  text: "10 beds" },
                { icon: ShowerHead, text: "2 Washrooms" },
                { icon: Coffee, text: "Meals included" },
                { icon: TreePine, text: "Farm access" },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-center gap-2 bg-card border border-border px-4 py-2.5 rounded-full shadow-sm">
                  <Icon className="w-4 h-4 text-accent" />
                  <span className="text-sm font-bold text-primary">{text}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground">
                All stays are private property — your group gets the entire farm exclusively.{" "}
                <a href="/pricing" className="font-semibold text-primary hover:underline">See full pricing →</a>
              </p>
            </div>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold text-base hover:bg-primary/90 transition-all shadow-lg hover:-translate-y-1 mt-2"
            >
              <MessageCircle className="w-5 h-5" />
              Book Bunker Room on WhatsApp
            </a>
          </div>

          <Reveal from="right" className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={bunkerBody}
              alt="Dormitory bunk room — Virama Farm Stay"
              className="w-full h-full object-cover" width="1200" height="800" />
          </Reveal>
        </Reveal>

        {/* Features grid */}
        <Reveal className="mb-20"
        >
          <h2 className="text-3xl font-display font-bold text-primary mb-8">What's Included</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-start gap-3 bg-card p-4 rounded-xl border border-border/50 shadow-sm">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground">{f}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Who it's for */}
        <Reveal className="mb-20"
        >
          <h2 className="text-3xl font-display font-bold text-primary mb-8">Perfect For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHO_ITS_FOR.map(({ icon: Icon, label, desc }, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-primary mb-2">{label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Pricing CTA */}
        <Reveal className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 mb-16 text-center"
        >
          <h2 className="text-3xl font-display font-bold mb-4">Private Property · Every Day</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Your group gets the entire Virama farm exclusively — no shared spaces, no other guests on the property.
            Sun–Friday and Sat–Sunday rates available.
          </p>
          <a href="/pricing"
            className="inline-block px-8 py-4 rounded-full bg-white text-primary font-bold hover:bg-white/90 transition-all">
            View Full Pricing
          </a>
        </Reveal>

        {/* Other room types */}
        <div className="bg-secondary/30 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-display font-bold text-primary mb-6">Other Room Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds)", sub: "6 rooms total · Sleeps 20+ · Entire property", href: "/stay/6bhk-villa" },
              { title: "King-Size Rooms",    sub: "5 rooms · 2 guests each · Best for couples",           href: "/stay/king-rooms" },
            ].map(({ title, sub, href }, i) => (
              <a
                key={i}
                href={href}
                className="flex items-center justify-between bg-card border border-border rounded-2xl px-6 py-4 hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div>
                  <p className="font-bold text-primary">{title}</p>
                  <p className="text-sm text-muted-foreground">{sub}</p>
                </div>
                <span className="text-accent font-bold text-lg">→</span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
