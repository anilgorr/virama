"use client";

import Link from "next/link";
import { MapPin, Waves, Flame, Coffee, Users } from "lucide-react";

const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_LISTING_URL ||
  "https://www.airbnb.co.in/rooms/1273768168877249915";

const FEATURES = [
  {
    icon: Waves,
    title: "Private Pool",
    desc: "24-hour sand-filtered pool — no shared timeslots, no strangers.",
  },
  {
    icon: Flame,
    title: "Bonfire Every Evening",
    desc: "Complimentary wood fire every night. Sits by the open field.",
  },
  {
    icon: Coffee,
    title: "Home-Cooked Meals",
    desc: "South and North Indian cooking prepared fresh for your group.",
  },
  {
    icon: Users,
    title: "Exclusive Property",
    desc: "The entire farm is yours — no other guests, ever.",
  },
];

const DISTANCES = [
  { from: "MG Road", time: "45 min", km: "32 km" },
  { from: "Whitefield", time: "55 min", km: "38 km" },
  { from: "Electronic City", time: "1 hr", km: "42 km" },
  { from: "Hebbal", time: "50 min", km: "35 km" },
];

export default function FarmStaysInAndAroundBangalore() {
  return (
    <main className="w-full bg-white pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">

        {/* Hero */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-semibold px-4 py-1.5 rounded-full mb-5 border border-emerald-200">
            <MapPin className="w-3.5 h-3.5" />
            45 minutes from Bangalore
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Farm Stays In &amp; Around Bangalore
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            If you&apos;re comparing farm stays around Bangalore, Virama is worth looking at closely.
            It&apos;s not a resort with a vegetable patch — it&apos;s a working farm, a private property,
            and a genuinely different way to spend a weekend.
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

        {/* What sets Virama apart */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            What Makes Virama the Standout Farm Stay Around Bangalore
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Most farm stays around Bangalore share the property with multiple groups.
            At Virama, the entire farm is booked exclusively — only your people,
            the whole weekend.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">{title}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Distance */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            How Far Are These Farm Stays from Bangalore?
          </h2>
          <p className="text-gray-500 mb-7">
            Virama is in Thorechannohalli, Magadi Taluk — well within the &ldquo;in
            and around Bangalore&rdquo; belt, with a straightforward highway drive.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm bg-white">
              <thead>
                <tr className="bg-emerald-700 text-white">
                  <th className="text-left px-5 py-3.5 font-semibold">From</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Distance</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Drive Time</th>
                </tr>
              </thead>
              <tbody>
                {DISTANCES.map(({ from, km, time }, i) => (
                  <tr
                    key={i}
                    className={`border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-stone-50/60"}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-gray-800">{from}</td>
                    <td className="px-5 py-3.5 text-right text-gray-500">{km}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-emerald-700">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-10 md:py-14 border-t border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Pricing for Farm Stays Around Bangalore
          </h2>
          <p className="text-gray-600 leading-relaxed mb-2">
            Sunday–Friday: couple ₹11,000 including food for 2.
            Other groups: ₹3,100/person stay + ₹1,200/person food. Saturday: ₹42,000 stay up to 20 guests (min 4); 21–28 guests remain ₹2,000/person stay. Saturday food: ₹1,200/person additional.
            Max 28 guests.
          </p>
          <p className="text-gray-500 text-sm mb-6">
            No OTA platform fees. Direct booking with host Radha K.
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
            Book Your Stay
          </h2>
          <p className="text-gray-500 mb-7">
            Weekends around Bangalore fill up fast. Message Radha K directly to confirm your preferred dates.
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

        {/* Footer CTA */}
        <section className="py-10 md:py-14 border-t border-gray-100 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Ready to Book Your Farm Stay Near Bangalore?
          </h2>
          <p className="text-gray-500 mb-7 max-w-md mx-auto">
            Call or WhatsApp host Radha K directly. No booking platform, no fees.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all w-full sm:w-auto justify-center"
            >
              Get in Touch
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
