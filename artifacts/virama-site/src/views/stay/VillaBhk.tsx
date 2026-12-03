"use client";

import { HeroHeader } from "@/components/ui/HeroHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Check, Users, Wind, Waves, Home, BedDouble, MessageCircle } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
const villaHero = "/images/farm-stay-villa-virama.webp";
const villaHeroMobile = "/images/farm-stay-villa-virama-mobile.webp";
const verandaImg = "/images/Veranda-virama-farm-stay_1773392907933.webp";

const FEATURES = [
  "2 floors — ground floor & 1st floor interconnected",
  "Ground floor: 2 king rooms (AC, attached bathroom), living room & dry kitchen",
  "1st floor: 3 king rooms (attached bathroom) + 1 bunker room with 10 beds (2 attached bathrooms)",
  "1st floor has a balcony space",
  "1st floor also accessible separately via external staircase",
  "Sleeps up to 28 guests comfortably",
  "Exclusive 24hr sand-filtered pool access",
  "Private lawn and outdoor living area",
  "Fully equipped gazebo for group dining",
  "Indoor games — foosball, carrom, badminton",
  "Bonfire setup every evening",
  "Outdoor projector for movie nights",
  "Hot water in all bathrooms",
  "Free Wi-Fi throughout the villa",

  "Pet-friendly — all animals welcome",
];

const WHO_ITS_FOR = [
  { icon: Home,    label: "Extended Families",   desc: "Multi-generational getaways with space for everyone." },
  { icon: Users,   label: "Large Friend Groups",  desc: "25–35 friends who want the whole property to themselves." },
  { icon: BedDouble, label: "Celebrations",        desc: "Birthdays, anniversaries, reunions — make it memorable." },
  { icon: Wind,    label: "Corporate Retreats",    desc: "Team bonding in nature, away from city noise." },
];

const WA =
  "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20booking%20the%206BHK%20Private%20Villa%20%285%20King%20Beds%20%2B%201%20Bunker%20Room%20with%2010%20Beds%29%20at%20Virama%20Farm%20Stay";

export default function VillaBhk() {
  useSeo({
    title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) Near Bangalore | Virama",
    description: "Book the 6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) at Virama Farm Stay. 6 rooms total, sleeps up to 28. Private 24hr pool. 45km from Bangalore.",
  });
  return (
    <main className="w-full pb-24 bg-background">
      <HeroHeader
        title="6BHK Private Villa"
        titleNote="(5 King Beds + 1 Bunker Room with 10 Beds)"
        subtitle="Farm Stay Near Bangalore · Sleeps 20+ · Full Property · Exclusive Pool Access"
        imageSrc={villaHero}
        mobileSrc={villaHeroMobile}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

        {/* Entity paragraph + overview */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start mb-20"
        >
          <div className="space-y-5">
            <p className="text-lg text-foreground leading-relaxed">
              The <strong>6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) at Virama Farm Stay</strong> is a 2-floor private property located
              in Thorechannohalli, Magadi Taluk, Karnataka, 45km from Bangalore. It sleeps up to 28 guests
              across 6 rooms total: 5 king rooms and 1 bunker room with 10 beds, with exclusive access to the 24hr sand-filtered pool.
              The ground floor has 2 AC king rooms with attached bathrooms, a living room, and a dry kitchen.
              The 1st floor has 3 king rooms (each with attached bathroom) and 1 bunker room (with 2 attached bathrooms), connected via internal stairs and also accessible separately through an external staircase.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When you book the villa, you get the entire property to yourselves — no other guests, no shared
              common areas, no compromises. It's ideal for families who want privacy, large friend groups who
              want to party without restrictions, and corporate teams who need a real break from the city.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: Users,   text: "Sleeps 20+" },
                { icon: Home,    text: "6 Rooms: 5 King + 1 Bunker (10 Beds)" },
                { icon: Waves,   text: "Private Pool" },
                { icon: Wind,    text: "AC King Rooms" },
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
              Enquire on WhatsApp
            </a>
          </div>

          <Reveal from="right" className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={verandaImg}
              alt="6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) interior — Virama Farm Stay"
              className="w-full h-full object-cover" width="1200" height="800" />
          </Reveal>
        </Reveal>

        {/* Features grid */}
        <Reveal className="mb-20"
        >
          <h2 className="text-3xl font-display font-bold text-primary mb-8">Villa Features & Amenities</h2>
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
          <h2 className="text-3xl font-display font-bold text-primary mb-8">Who Books the Villa</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHO_ITS_FOR.map(({ icon: Icon, label, desc }, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6 shadow-sm text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-primary mb-2">{label}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Other room types */}
        <div className="bg-secondary/30 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-display font-bold text-primary mb-6">Other Room Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "King-Size Rooms", sub: "5 rooms · 2 guests each · Best for couples", href: "/stay/king-rooms" },
              { title: "10-Bed Bunker Room", sub: "Dormitory · Budget-friendly · Best for friend groups", href: "/stay/bunker-room" },
            ].map(({ title, sub, href }, i) => (
              <a
                key={i}
                href={href}
                className="flex items-center justify-between bg-card border border-border rounded-2xl px-6 py-4 hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div>
                  <p className="font-bold text-primary group-hover:text-primary">{title}</p>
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
