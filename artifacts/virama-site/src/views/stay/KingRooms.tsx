"use client";

import { HeroHeader } from "@/components/ui/HeroHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Check, BedDouble, Wind, ShowerHead, Wifi, Eye, MessageCircle, Sunset } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
const roomHero = "/images/room_2_1773393896457.webp";
const roomHeroMobile = "/images/room_2_1773393896457-mobile.webp";
const roomBody = "/images/room_2_1773394018828.webp";

const FEATURES = [
  "5 king rooms across 2 floors",
  "Balcony space on 1st floor",
  "2 guests per room (double occupancy)",
  "Attached private bathroom with hot water",
  "Garden-facing windows with natural light",
  "Full access to 24hr sand-filtered pool",
  "All meals included (South & North Indian)",
  "Evening bonfire access",
  "Outdoor projector sessions",
  "Rope activities, foosball, badminton",
  "Free Wi-Fi in all rooms",

  "Pet-friendly property",
];

const ROOM_SPECS = [
  { icon: BedDouble, label: "Bed Type",      value: "King-size double bed" },
  { icon: Wind,      label: "Climate",       value: "AC (ground floor rooms)" },
  { icon: ShowerHead,label: "Bathroom",      value: "Ensuite, hot water" },
  { icon: Eye,       label: "View",          value: "Garden & farm views" },
  { icon: Sunset,    label: "Balcony",       value: "1st floor rooms (shared)" },
  { icon: Wifi,      label: "Connectivity",  value: "Free Wi-Fi" },
];

const WA =
  "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20booking%20a%20King%20Room%20at%20Virama%20Farm%20Stay";

export default function KingRooms() {
  useSeo({
    title: "King-Size AC Rooms at Virama Farm Stay Near Bangalore | Garden & Pool Views",
    description: "5 private king-size AC rooms at Virama Farm Stay — hot water, ensuite bathrooms, garden views, full property access including 24hr pool and bonfire. 45km Bangalore.",
  });
  return (
    <main className="w-full pb-24 bg-background">
      <HeroHeader
        title="King-Size AC Rooms"
        subtitle="Farm Stay Near Bangalore · 5 Private Rooms · Garden Views · All Meals Included"
        imageSrc={roomHero}
        mobileSrc={roomHeroMobile}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

        {/* Overview */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start mb-20"
        >
          <div className="space-y-5">
            <p className="text-lg text-foreground leading-relaxed">
              Virama's <strong>5 King Rooms</strong> are spread across 2 floors — 2 on the ground floor
              (air-conditioned, attached bathroom) and 3 on the 1st floor (each with attached bathroom).
              Every king room sleeps 2 guests with garden views and full property access.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're on a couples escape or a small group of friends who each want their own space,
              these rooms strike the right balance. You wake up to the sounds of birds, step out to the farm
              for a morning walk, and return to a fresh breakfast — all included.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {ROOM_SPECS.map(({ icon: Icon, label, value }, i) => (
                <div key={i} className="flex items-start gap-3 bg-card border border-border rounded-xl p-4 shadow-sm">
                  <Icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{label}</p>
                    <p className="text-sm font-bold text-primary">{value}</p>
                  </div>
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
              Check Availability on WhatsApp
            </a>
          </div>

          <Reveal from="right" className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={roomBody}
              alt="King-size room interior — Virama Farm Stay"
              className="w-full h-full object-cover" width="1200" height="800" />
          </Reveal>
        </Reveal>

        {/* Features */}
        <Reveal className="mb-20"
        >
          <h2 className="text-3xl font-display font-bold text-primary mb-8">Room Inclusions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-start gap-3 bg-card p-4 rounded-xl border border-border/50 shadow-sm">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground">{f}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Rooms count visual */}
        <Reveal className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 mb-16"
        >
          <h2 className="text-3xl font-display font-bold mb-4">Capacity at a Glance</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl">
            We have 5 king rooms across 2 floors — 2 ground-floor rooms (AC) and 3 on the 1st floor.
            Each comfortably accommodates 2 guests. For larger groups, combine with the bunker room or book the full 6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds).
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { stat: "5",   label: "King Rooms" },
              { stat: "2",   label: "Guests per room" },
              { stat: "10",  label: "Max guests (rooms)" },
              { stat: "20+", label: "With full property" },
            ].map(({ stat, label }, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-display font-bold text-accent mb-2">{stat}</div>
                <div className="text-sm font-medium text-primary-foreground/80">{label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Other room types */}
        <div className="bg-secondary/30 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-display font-bold text-primary mb-6">Other Room Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds)", sub: "6 rooms total · Sleeps 20+ · Entire property", href: "/stay/6bhk-villa" },
              { title: "10-Bed Bunker Room", sub: "Dormitory · Budget-friendly · Best for friend groups", href: "/stay/bunker-room" },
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
