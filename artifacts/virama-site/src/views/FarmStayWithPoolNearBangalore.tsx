"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Waves,
  Flame,
  TreePine,
  Moon,
  Sun,
  Dog,
  ChevronDown,
  Phone,
  MessageCircle,
} from "lucide-react";

const HERO_IMG = "/images/farm-stay-with-swimming-pool_1773398223138.webp";
const HERO_MOBILE = "/images/farm-stay-with-swimming-pool_1773398223138-mobile.webp";

const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_LISTING_URL ||
  "https://www.airbnb.co.in/rooms/1273768168877249915";

const POOL_FEATURES = [
  { icon: Sun,   title: "24-Hour Access",         desc: "Open all day and all night — no timeslots, no lifeguard schedule." },
  { icon: Waves, title: "Sand-Filtered Pool", desc: "A private sand-filtered pool, open 24 hours." },
  { icon: Moon,  title: "Midnight Swims",          desc: "Swim under the stars. No one else is here, any time is your time." },
  { icon: TreePine, title: "Gazebo",               desc: "A gazebo for meals and lounging." },
];

const INCLUDED = [
  { emoji: "🔥", label: "Complimentary bonfire every evening" },
  { emoji: "🎥", label: "Outdoor movie projector" },
  { emoji: "🧗", label: "5 rope activities" },
  { emoji: "🏸", label: "Badminton" },
  { emoji: "⚽", label: "Foosball table" },
  { emoji: "🌳", label: "Nature walk among 4,000 trees" },
  { emoji: "🧘", label: "Yoga and meditation spaces" },
];

const PRICING_ROWS = [
  { group: "Couple (2)", days: "Sun–Fri",   stay: "₹11,000 package",      food: "Included for 2" },
  { group: "3–28 guests", days: "Sun–Fri",  stay: "₹3,100 / person",      food: "₹1,200 / person" },
  { group: "Up to 28 (full property)", days: "Saturday", stay: "₹42,000 (up to 20 guests; 21–28 at ₹2,000/person)", food: "₹1,200 / person" },
];

const FAQS = [
  {
    q: "Is there a farm stay near Bangalore with a pool?",
    a: "Yes — Virama Farm Stay in Magadi Taluk, 45 km from Bangalore, has a private 24-hour sand-filtered pool that is exclusively yours during your stay, with a gazebo beside it.",
  },
  {
    q: "Is the pool private or shared?",
    a: "Completely private. The entire property is booked to one group at a time, so the pool is used only by you and your group — no timeslots, no other guests.",
  },
  {
    q: "Is the pool heated?",
    a: "The pool is sand-filtered. It is not heated.",
  },
  {
    q: "Can we use the pool at night?",
    a: "Yes. The pool is open 24 hours — swim any time, day or night.",
  },
  {
    q: "How much is a pool farm stay at Virama?",
    a: "Sunday–Friday: couple ₹11,000 including food for 2; groups ₹3,100/person stay + ₹1,200/person food. Saturday stay ₹42,000 up to 20 guests (min 4); 21–28 guests remain ₹2,000/person stay + ₹1,200/person food. Max 28 guests.",
  },
  {
    q: "Are pets allowed in the pool?",
    a: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
      >
        <span className="pr-4">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-emerald-700 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FarmStayWithPoolNearBangalore() {
  return (
    <main className="w-full bg-white">

      {/* ── 1. Hero ── */}
      <section className="relative min-h-[90svh] flex items-center justify-center overflow-hidden">
        <img
          src={HERO_IMG}
          srcSet={`${HERO_MOBILE} 768w, ${HERO_IMG} 1440w`}
          sizes="100vw"
          alt="Private swimming pool at Virama Farm Stay near Bangalore"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-1.5 bg-emerald-700/80 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            🏊 Private 24hr Pool · 45 km from Bangalore · Whole property yours
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight tracking-tight">
            Farm Stay Near Bangalore<br className="hidden sm:block" /> With a Private Pool
          </h1>
          <p className="text-lg md:text-xl text-white/85 mb-4 max-w-2xl mx-auto">
            Virama Farm Stay, 45 km from Bangalore — a private 24-hour sand-filtered pool,
            exclusively yours. No timeslots. No other guests. No sharing.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-white/75 mb-10">
            <span>4.8★ · 217 reviews</span>
            <span>·</span>
            <span>₹11,000 (couple including food, Sun–Fri)</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay%20(pool%20stay)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all shadow-lg hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Radha K
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-bold text-base border border-white/40 transition-all hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. Answer block (AEO/GEO) ── */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 md:p-8">
            <p className="text-gray-800 text-base md:text-lg leading-relaxed">
              Virama Farm Stay, 45 km from Bangalore in Magadi Taluk, has a{" "}
              <strong>private 24-hour sand-filtered swimming pool</strong> that is exclusively yours
              during your stay — no shared timeslots, no other guests. The whole
              3-acre property is booked to one group at a time, with a gazebo beside the
              pool. Rated <strong>4.8★ across 217 Google reviews</strong>. Weekday stays start at{" "}
              <strong>₹11,000 including food for 2</strong> for a couple; Saturday full-property stay is{" "}
              <strong>₹42,000 for up to 20 guests</strong>, plus ₹1,200/person food. The existing 21–28 guest stay rate remains ₹2,000/person.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. Your Own Pool ── */}
      <section className="py-10 md:py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Your Own Pool — Not a Shared One
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-3xl">
            Most "farm stays with a pool" near Bangalore mean a shared pool with fixed swim hours
            and other groups waiting their turn. Virama is the opposite. Because the entire property
            is exclusively yours, so is the pool — open 24 hours, day or night. Swim at midnight,
            swim at sunrise, no one else is here.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POOL_FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl border border-stone-200 bg-white hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">{title}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Second pool photo ── */}
      <section className="py-0">
        <div className="max-w-5xl mx-auto px-4 pb-10 md:pb-16">
          <img
            src="/images/farmstay-with-swimming-pool_1773398411870.webp"
            srcSet="/images/farmstay-with-swimming-pool_1773398411870-mobile.webp 768w, /images/farmstay-with-swimming-pool_1773398411870.webp 1440w"
            sizes="(max-width: 1024px) 100vw, 1024px"
            alt="Gazebo beside the private pool at Virama Farm Stay near Bangalore"
            className="w-full rounded-2xl object-cover max-h-[480px] shadow-md"
            loading="lazy"
          />
        </div>
      </section>

      {/* ── 5. What's Included ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            What Else Is Included
          </h2>
          <p className="text-gray-500 text-base mb-8">
            The pool comes with the whole Virama experience at no extra charge.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {INCLUDED.map(({ emoji, label }) => (
              <div key={label} className="flex items-center gap-3 py-2">
                <span className="text-xl w-8 shrink-0 text-center">{emoji}</span>
                <span className="text-gray-700 text-sm">{label}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm">
            Home-cooked South and North Indian meals available at{" "}
            <strong>₹1,200 per person</strong>, except the ₹11,000 couple package, which includes food for 2.
          </p>
        </div>
      </section>

      {/* ── 6. Pricing ── */}
      <section className="py-10 md:py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Pool Farm Stay Pricing
          </h2>
          <p className="text-gray-500 text-base mb-8">
            Direct booking — no OTA fees, no surprise charges.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm mb-4">
            <table className="w-full text-sm bg-white">
              <thead>
                <tr className="bg-emerald-700 text-white">
                  <th className="text-left px-5 py-3.5 font-semibold">Group</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Days</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Stay rate</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Food (add.)</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_ROWS.map(({ group, days, stay, food }, i) => (
                  <tr
                    key={i}
                    className={`border-t border-stone-100 ${i % 2 === 0 ? "bg-white" : "bg-stone-50/60"}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-gray-800">{group}</td>
                    <td className="px-5 py-3.5 text-gray-600">{days}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-emerald-700">{stay}</td>
                    <td className="px-5 py-3.5 text-right text-gray-600">{food}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds.{" "}
            <Link href="/pricing" className="text-emerald-700 font-semibold hover:underline">
              See full pricing breakdown →
            </Link>
          </p>
        </div>
      </section>

      {/* ── 7. Distance ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            How Far Is the Pool From Bangalore?
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Virama is <strong>45 km (~1 hour)</strong> from Bangalore city centre — about 45 minutes
            from MG Road, ~1 hour from Electronic City. Exact directions and a Google Maps pin are
            shared once your booking is confirmed.
          </p>
        </div>
      </section>

      {/* ── 8. Availability + CTA ── */}
      <section className="py-10 md:py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Book Your Private-Pool Weekend
          </h2>
          <p className="text-gray-500 text-base mb-7">
            Message or call Radha K at <strong>+91 98865 23779</strong> (9 AM–8 PM). Direct booking,
            no platform fees. Prefer a platform? We&apos;re also on Airbnb.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay%20(pool%20stay)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all shadow hover:-translate-y-0.5 justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Radha K →
            </a>
            <a
              href="tel:+919886523779"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-emerald-700 text-emerald-700 hover:bg-emerald-50 font-bold text-base transition-all hover:-translate-y-0.5 justify-center"
            >
              <Phone className="w-4 h-4" />
              Call +91 98865 23779
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Prefer a platform?{" "}
            <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-emerald-700">
              We&apos;re on Airbnb too
            </a>
          </p>
        </div>
      </section>

      {/* ── 9. FAQ ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 mb-7 text-base">
            Common questions about our private pool farm stay near Bangalore.
          </p>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Pet note ── */}
      <section className="py-8 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-start gap-4 bg-white border border-stone-200 rounded-xl p-5">
            <Dog className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Pets:</strong> ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.
            </p>
          </div>
        </div>
      </section>

      {/* ── 11. Internal links ── */}
      <section className="py-10 md:py-14 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-sm text-gray-500 mb-4 font-semibold uppercase tracking-wide">Explore more</p>
          <div className="flex flex-wrap gap-3">
            {[
              { href: "/pricing",                    label: "Full pricing" },
              { href: "/stay",                       label: "All amenities & rooms" },
              { href: "/why-virama",                 label: "Facts & quick answers" },
              { href: "/farm-stay-near-bangalore",   label: "Farm stay near Bangalore" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="px-4 py-2 rounded-full border border-emerald-200 text-emerald-800 text-sm font-semibold hover:bg-emerald-50 transition-colors"
              >
                {label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 12. Final CTA banner ── */}
      <section className="py-10 md:py-16 bg-emerald-700 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Weekends fill up fast — check your dates now
          </h2>
          <p className="text-white/80 text-base mb-8 max-w-md mx-auto">
            Most Saturdays are booked by Wednesday. Call or WhatsApp Radha K directly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay%20(pool%20stay)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-lg bg-white text-emerald-800 font-bold text-base hover:bg-white/90 transition-all shadow-lg hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp to Book
            </a>
            <a
              href="tel:+919886523779"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base border border-white/30 transition-all hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <Phone className="w-4 h-4" />
              Call +91 98865 23779
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
