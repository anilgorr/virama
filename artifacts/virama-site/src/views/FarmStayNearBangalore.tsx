// Target cluster: farm stay near bangalore (~47k impressions/month, currently pos 9.2 — goal is top 3)
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Waves,
  Flame,
  TreePine,
  Coffee,
  Bird,
  Stars,
  MapPin,
  ChevronDown,
  Phone,
} from "lucide-react";

// Hero: swap /images/farm-stay-wide-virama.webp for any preferred hero image
const HERO_IMG = "/images/farm-stay-wide-virama.webp";
const HERO_MOBILE = "/images/farm-stay-wide-virama-mobile.webp";

const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_LISTING_URL ||
  "https://www.airbnb.co.in/rooms/1273768168877249915";

const DISTANCES = [
  { from: "MG Road", time: "45 min", km: "32 km" },
  { from: "Whitefield", time: "55 min", km: "38 km" },
  { from: "Electronic City", time: "1 hr", km: "42 km" },
  { from: "Hebbal", time: "50 min", km: "35 km" },
  { from: "Kempegowda Bus Stand", time: "48 min", km: "33 km" },
];

const EXPERIENCES = [
  { icon: Flame,    title: "Bonfire Nights",        desc: "Every evening, wood fire, open sky.",                   href: undefined },
  { icon: TreePine, title: "Morning Nature Walks",  desc: "3 acres, 4,000 trees, total quiet.",                   href: undefined },
  { icon: Waves,    title: "Private Pool",          desc: "Sand-filtered, open 24 hours. Yours alone.",           href: "/farm-stay-with-pool-near-bangalore" },
  { icon: Coffee,   title: "Home-Cooked Breakfast", desc: "Made fresh for your group each morning.",               href: undefined },
  { icon: Bird,     title: "Bird Watching",         desc: "Over 30 species spotted on the property.",              href: undefined },
  { icon: Stars,    title: "Stargazing",            desc: "No city light pollution. Proper dark skies.",           href: undefined },
];

const AUDIENCE_TAGS = [
  "Couples getaway",
  "Family weekend",
  "Friends trip",
  "Corporate offsite",
  "Pre-wedding stay",
  "Solo retreat",
];

const FAQS = [
  {
    q: "Which is the best farm stay near Bangalore?",
    a: "Virama is consistently rated one of the top farm stays near Bangalore for couples and families. It's 45 minutes from the city, with a private pool, home-cooked breakfast and a genuine farm setting — not a resort dressed up as one.",
  },
  {
    q: "How far is Virama from Bangalore?",
    a: "Virama is approximately 32–42 km from Bangalore depending on where you're starting from — around 45 minutes from MG Road under normal traffic.",
  },
  {
    q: "Is there a farm stay near Bangalore with a pool?",
    a: "Yes — Virama has a private pool available exclusively to guests staying at the property. No shared access, no timeslots.",
  },
  {
    q: "What is the price of Virama farm stay?",
    a: "Sunday–Friday: couple ₹11,000 including food for 2; other groups ₹3,100/person stay + ₹1,200/person food. Saturday stay ₹42,000 up to 20 guests (min 4); 21–28 guests remain ₹2,000/person stay + ₹1,200/person food. See virama.in/pricing.",
  },
  {
    q: "Is Virama pet friendly?",
    a: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
  {
    q: "Can I do a same-day booking?",
    a: "We recommend booking at least 3–5 days in advance, especially for weekends. Message Radha K on WhatsApp to confirm your dates.",
  },
  {
    q: "Is Virama good for couples?",
    a: "It's one of the most popular choices for couples escaping Bangalore for a weekend — private setting, no crowds, bonfire evenings and a pool.",
  },
  {
    q: "How do I get to Virama from Bangalore?",
    a: "We'll send you a Google Maps pin and detailed directions after booking. The drive is mostly highway with the last stretch through village roads.",
  },
  {
    q: "What is a good farm stay near Bangalore for 2 nights?",
    a: "Virama is ideal for a 2-night farm stay near Bangalore — most guests check in Friday evening and check out Sunday morning. You get a full Saturday with the pool, bonfire, nature walks and home-cooked meals. Call Radha K at +91 9886-523-779 to confirm your dates.",
  },
  {
    q: "Which is the best farm stay near Bangalore for families and couples?",
    a: "Virama is one of the highest-rated farm stays near Bangalore for both couples and families — 4.8 stars across 217 Google reviews. The entire property is private (no other guests), which makes it ideal for couples wanting quiet and families needing space for kids to roam freely.",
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

export default function FarmStayNearBangalore() {
  return (
    <main className="w-full bg-white">

      {/* ── 1. Hero ── */}
      <section className="relative min-h-[90svh] flex items-center justify-center overflow-hidden">
        <img
          src={HERO_IMG}
          srcSet={`${HERO_MOBILE} 768w, ${HERO_IMG} 1440w`}
          sizes="100vw"
          alt="Virama Farm Stay near Bangalore — private farm with pool and open skies"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-1.5 bg-emerald-700/80 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5" />
            45 min from Bangalore · 1 hr from Whitefield · 1.5 hrs from Electronic City
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight tracking-tight">
            The Best Farm Stay<br className="hidden sm:block" /> Near Bangalore
          </h1>
          <p className="text-lg md:text-xl text-white/85 mb-10 max-w-xl mx-auto">
            45 minutes from the city. A world away from it.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all shadow-lg hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              Book via WhatsApp →
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-bold text-base border border-white/40 transition-all hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. Why Virama ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-3">
            Not just a farm stay. A proper escape.
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto text-base">
            Most places near Bangalore that call themselves farm stays are resorts with a field. Virama isn't. Curious what people actually look for? Read our study on <Link href="/research/bangalore-farm-stay-review-study-2026" className="text-emerald-700 hover:underline font-medium">what guests mention in farm-stay reviews</Link>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: "🏊",
                title: "Private Pool",
                copy: "Your own pool, no shared timeslots, no strangers. Just you and whoever you bring.",
              },
              {
                emoji: "🍳",
                title: "Home-Cooked Breakfast",
                copy: "A proper breakfast every morning. Not a buffet, not packaged food — made fresh for your group.",
              },
              {
                emoji: "🌳",
                title: "Real Nature",
                copy: "No resort noise. Just birds, open fields and a bonfire after dark.",
              },
            ].map(({ emoji, title, copy }, i) => (
              <div
                key={i}
                className="bg-stone-50 border border-stone-100 rounded-2xl p-7 flex flex-col items-start gap-4"
              >
                <span className="text-4xl">{emoji}</span>
                <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Distance & Directions ── */}
      <section className="py-10 md:py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            How Far is Virama from Bangalore?
          </h2>
          <p className="text-gray-500 mb-8 text-base">
            Distances and drive times from common starting points under normal traffic.
            {/* Update these values with live Google Maps data if needed */}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm">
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
                    className={`border-t border-stone-100 ${i % 2 === 0 ? "bg-white" : "bg-stone-50/60"}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-gray-800">{from}</td>
                    <td className="px-5 py-3.5 text-right text-gray-600">{km}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-emerald-700">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-500 italic">
            We&apos;ll send you exact directions and a Google Maps pin once your booking is confirmed.
          </p>
        </div>
      </section>

      {/* ── 4. Experiences ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            What to Expect at Virama Bangalore Farm Stay
          </h2>
          <p className="text-gray-500 mb-8 text-base">
            A weekend here has its own rhythm. Here&apos;s what a stay typically looks like.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXPERIENCES.map(({ icon: Icon, title, desc, href }, i) => (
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
                  {href && (
                    <Link href={href} className="text-xs text-emerald-700 font-semibold hover:underline mt-1 inline-block">
                      Pool details →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-500">
            <Link href="/stay" className="text-emerald-700 font-semibold hover:underline">
              View our rooms →
            </Link>{" "}
            or{" "}
            <Link href="/" className="text-emerald-700 font-semibold hover:underline">
              learn more about Virama →
            </Link>
          </p>
        </div>
      </section>

      {/* ── 5. Who is This For ── */}
      <section className="py-10 md:py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Perfect For
          </h2>
          <p className="text-gray-500 mb-7 text-base">
            Virama works for almost any group. Here&apos;s who books most often.
          </p>
          <div className="flex flex-wrap gap-3">
            {AUDIENCE_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-5 py-2.5 rounded-full bg-white border border-emerald-200 text-emerald-800 font-semibold text-sm shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Pricing Teaser ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Farm Stay Near Bangalore — Pricing
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-2">
            Virama is priced for the experience it delivers. Weekday stays start from{" "}
            <strong>₹11,000 including food for 2</strong> for a couple (Sunday–Friday).
            Other non-Saturday groups pay ₹3,100/person stay + ₹1,200/person food. Saturday stay: <strong>₹42,000</strong> for the full property,
            up to 28 guests maximum (the ₹42,000 stay rate covers up to 20 guests, min 4; groups of
            21–28 remain <strong>₹2,000 per person</strong> stay). Saturday food is ₹1,200/person additional.
          </p>
          <p className="text-gray-500 text-sm mb-7">
            No OTA fees. No surprise charges. You pay exactly what's listed.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all shadow hover:-translate-y-0.5"
          >
            See Full Pricing →
          </Link>
        </div>
      </section>

      {/* ── 7. Booking ── */}
      <section className="py-10 md:py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Book Your Farm Stay
          </h2>
          <p className="text-gray-500 mb-7 text-base">
            Weekends book out fast — message Radha K with your preferred dates and group size to confirm.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-3">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base transition-all shadow hover:-translate-y-0.5"
            >
              WhatsApp Radha K to Book →
            </a>
            <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-emerald-700 text-emerald-700 hover:bg-emerald-50 font-bold text-base transition-all">
              Book on Airbnb →
            </a>
          </div>
        </div>
      </section>

      {/* ── 8. FAQ ── */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 mb-7 text-base">
            Everything guests usually ask before booking a farmstay near Bangalore.
          </p>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Final CTA ── */}
      <section className="py-10 md:py-16 bg-emerald-700 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to Get Out of Bangalore?
          </h2>
          <p className="text-white/80 text-base mb-8 max-w-md mx-auto">
            Most weekends fill up by Wednesday. Check availability now.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-lg bg-white text-emerald-800 font-bold text-base hover:bg-white/90 transition-all shadow-lg hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              WhatsApp Radha K →
            </a>
            <a
              href="tel:+919886523779"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base border border-white/30 transition-all hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
