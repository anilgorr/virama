"use client";

import Link from "next/link";
import { Waves, Flame, TreePine, Moon, Coffee } from "lucide-react";

const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_LISTING_URL ||
  "https://www.airbnb.co.in/rooms/1273768168877249915";

const PACE = [
  {
    time: "Morning",
    icon: Coffee,
    title: "Wake up slowly",
    desc: "Home-cooked breakfast ready when you are. No alarm. No agenda.",
  },
  {
    time: "Afternoon",
    icon: Waves,
    title: "In and out of the pool",
    desc: "The pool is yours all day. No timeslots, no crowds, no schedule.",
  },
  {
    time: "Evening",
    icon: Flame,
    title: "Bonfire and open sky",
    desc: "Every evening, a fire is lit. Bring music or just sit quietly.",
  },
  {
    time: "Night",
    icon: Moon,
    title: "Proper dark sky",
    desc: "No city light pollution this far out. The stars are actually visible.",
  },
];

export default function RelaxingGetaway() {
  return (
    <main className="w-full bg-white pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">

        {/* Hero */}
        <div className="text-center mb-14">
          <p className="text-emerald-700 font-semibold text-sm uppercase tracking-widest mb-4">
            45 minutes from Bangalore
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            The Best Farmstay Near Bangalore<br className="hidden sm:block" /> for a Relaxing Weekend
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            If the goal is to actually rest — not just change location — Virama is set up
            for it. Private property, no other guests, no itinerary unless you want one.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all w-full sm:w-auto justify-center"
            >
              Book via WhatsApp →
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-50 font-bold text-base transition-all w-full sm:w-auto justify-center"
            >
              View Pricing
            </Link>
          </div>
        </div>

        {/* What makes it actually relaxing */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            What Makes a Farmstay Near Bangalore Actually Relaxing
          </h2>
          <p className="text-gray-500 leading-relaxed mb-8">
            The difference at Virama is exclusivity. When you book, you get the entire
            property — there are no other groups walking through, no shared dining rooms,
            no strangers at the pool. Just your people and 3 acres of open farm.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                emoji: "🏊",
                title: "Private pool, 24 hours",
                desc: "Sand-filtered pool. Open at 3am if you want.",
              },
              {
                emoji: "🌳",
                title: "4,000 trees, walking distance",
                desc: "Three acres of farmland. A nature walk takes 20 minutes at a slow pace.",
              },
              {
                emoji: "🍳",
                title: "Home-cooked meals",
                desc: "An in-house cook prepares all meals fresh. Breakfast, lunch, high tea, dinner.",
              },
              {
                emoji: "🔥",
                title: "Bonfire every evening",
                desc: "Complimentary wood fire set up outside. No extra charge.",
              },
            ].map(({ emoji, title, desc }, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors"
              >
                <span className="text-3xl shrink-0">{emoji}</span>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">{title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* A day at Virama */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            What a Relaxing Day at Virama Looks Like
          </h2>
          <p className="text-gray-500 mb-8">
            There&apos;s no scheduled programme. Here&apos;s what a typical unplanned day looks like.
          </p>
          <div className="space-y-4">
            {PACE.map(({ time, icon: Icon, title, desc }, i) => (
              <div
                key={i}
                className="flex items-start gap-5 p-5 rounded-xl bg-stone-50 border border-stone-100"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-0.5">
                    {time}
                  </p>
                  <p className="font-semibold text-gray-900 mb-0.5">{title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Nature */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            The Setting
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Virama is in Thorechannohalli, Magadi Taluk — 32 km from MG Road, about 45
            minutes on a clear day. The property sits on 3 acres with 4,000 trees, open
            farmland, and a gazebo by the pool.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            There&apos;s no city noise, no construction, and proper dark skies at night.
            Bird watching, nature walks, and stargazing happen without any planning — they&apos;re
            just part of being there.
          </p>
          <div className="flex items-center gap-3">
            <TreePine className="w-5 h-5 text-emerald-600 shrink-0" />
            <p className="text-sm text-gray-500">
              Nearest town: Magadi (15 min). Nearest major city: Bangalore (45 min).
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Pricing
          </h2>
          <p className="text-gray-600 leading-relaxed mb-2">
            Sunday–Friday: couple ₹11,000 including food for 2.
            Other groups: ₹3,100/person stay + ₹1,200/person food. Saturday: ₹42,000 stay up to 20 guests (min 4); 21–28 guests remain ₹2,000/person stay. Saturday food: ₹1,200/person additional.
          </p>
          <p className="text-gray-500 text-sm mb-6">
            Max 28 guests. Direct booking — no OTA fees.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition-all"
          >
            See Full Pricing →
          </Link>
        </section>

        {/* Booking */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Plan Your Stay
          </h2>
          <p className="text-gray-500 mb-7">
            Weekend dates fill fast. Message Radha K directly to confirm your preferred dates.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-3">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition-all"
            >
              WhatsApp Radha K →
            </a>
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-emerald-700 text-emerald-700 hover:bg-emerald-50 font-bold text-sm transition-all"
            >
              Book on Airbnb →
            </a>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-10 md:py-14 border-t border-gray-100 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Plan Your Weekend Getaway
          </h2>
          <p className="text-gray-500 mb-7 max-w-md mx-auto">
            WhatsApp or call host Radha K to check dates and confirm your booking.
            No platform, no fees.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all w-full sm:w-auto justify-center"
            >
              Contact Radha K
            </Link>
            <a
              href="tel:+919886523779"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-emerald-500 hover:text-emerald-700 font-bold text-base transition-all w-full sm:w-auto justify-center"
            >
              +91 9886 523 779
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}
