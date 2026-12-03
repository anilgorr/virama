"use client";

import { HeroHeader } from "@/components/ui/HeroHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BedDouble, Wind, Wifi, ShowerHead, Check, Backpack, Star, MapPin, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";
const stayHero = "/images/farm-stay-with-swimming-pool_1773398223138.webp";
const stayHeroMobile = "/images/farm-stay-with-swimming-pool_1773398223138-mobile.webp";
import { useSeo } from "@/lib/useSeo";
const stayBody = "/images/farmstay-with-swimming-pool_1773398411870.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
    { "@type": "ListItem", "position": 2, "name": "Stay & Accommodation", "item": "https://virama.in/stay" }
  ]
};

const FAQS = [
  {
    q: "Is the swimming pool open 24 hours?",
    a: "Yes. The sand-filtered pool at Virama is open 24 hours with no fixed timeslots. It is private — only your group uses it during your stay. A covered gazebo sits beside the pool."
  },
  {
    q: "Are meals included in the stay price?",
    a: "The Sunday–Friday ₹11,000 couple package includes food for 2. For other stays, food is additional at ₹1,200 per person — an in-house cook prepares breakfast, lunch, high tea and dinner. See the pricing page for stay rates."
  },
  {
    q: "Is the property pet friendly?",
    a: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food."
  },
  {
    q: "What is the check-in and check-out time?",
    a: "Check-in is at 1:00 PM and check-out is at 11:00 AM. Virama is open 365 days a year including public holidays."
  },
  {
    q: "How far is Virama Farm Stay from Bangalore?",
    a: "Virama is 45km from Bangalore city centre in Thorechannohalli, Magadi Taluk, Karnataka 562120. The drive takes approximately 1 hour via Mysore Road or Magadi Road."
  },
  {
    q: "Can I book for a couple or a small group?",
    a: "Yes. Virama accepts bookings from 2 guests onwards. All stays are private property — your group gets the entire farm exclusively regardless of size or day. See the pricing page for full details."
  },
];

export default function Stay() {
  useSeo({
    title: "Farm Stay Accommodation Near Bangalore — Rooms, Villa & Bunker | Virama",
    description: "Choose from king-size AC rooms or 10-bed bunker at Virama Farm Stay, 45km from Bangalore. 24hr pool, home-cooked meals & bonfire included. Book directly with Radha K — no booking fees.",
    canonicalPath: "/stay",
    schema: SCHEMA,
  });

  return (
    <main className="w-full pb-24 bg-background">
      <HeroHeader
        title="The Stay Experience"
        subtitle="Rustic charm meets modern comfort. Sleep soundly in our spacious AC rooms."
        imageSrc={stayHero}
        mobileSrc={stayHeroMobile}
      />

      {/* Rating + NAP bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <span className="flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <strong>4.8 / 5</strong>&nbsp;· 221 Google Reviews
          </span>
          <span className="hidden sm:block text-primary-foreground/40">·</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-accent" />
            <address className="not-italic">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</address>
          </span>
          <span className="hidden sm:block text-primary-foreground/40">·</span>
          <a href="tel:+919886523779" className="flex items-center gap-1.5 hover:text-accent transition-colors">
            <Phone className="w-4 h-4 text-accent" /> +91 9886 523 779
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <Reveal className="space-y-6">
            <h2 className="text-4xl font-display font-bold text-primary">Designed for Groups</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Virama, we believe the best memories are made together. Our accommodations feature spacious, clean rooms across 2 floors — 5 king rooms and 1 bunker room — that can comfortably sleep up to 28 guests.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For couples, we provide private partitioned areas to ensure comfort and privacy while still enjoying the full resort experience.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-sm border border-border/50">
                <BedDouble className="text-accent w-6 h-6" />
                <span className="font-bold text-primary">Comfortable Beds</span>
              </div>
              <div className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-sm border border-border/50">
                <Wind className="text-accent w-6 h-6" />
                <span className="font-bold text-primary">AC King Rooms</span>
              </div>
              <div className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-sm border border-border/50">
                <ShowerHead className="text-accent w-6 h-6" />
                <span className="font-bold text-primary">Clean Bathrooms</span>
              </div>
              <div className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-sm border border-border/50">
                <Wifi className="text-accent w-6 h-6" />
                <span className="font-bold text-primary">Free Wi-Fi</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/stay/king-rooms" className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors text-center">
                King Rooms
              </Link>
              <Link href="/stay/bunker-room" className="px-5 py-2.5 rounded-full border border-border text-primary font-semibold text-sm hover:bg-card transition-colors text-center">
                Bunker Room (10-bed)
              </Link>
              <Link href="/stay/6bhk-villa" className="px-5 py-2.5 rounded-full border border-border text-primary font-semibold text-sm hover:bg-card transition-colors text-center">
                6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds)
              </Link>
            </div>
          </Reveal>

          <Reveal from="right" className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={stayBody}
              alt="King room interior at Virama Farm Stay near Bangalore"
              className="w-full h-full object-cover"
              width="1200"
              height="800"
            />
          </Reveal>
        </div>

        {/* What to bring */}
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 relative overflow-hidden mb-20">
          <div className="absolute opacity-10 right-0 bottom-0 pointer-events-none transform translate-x-1/4 translate-y-1/4">
            <Backpack className="w-96 h-96" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl font-display font-bold mb-6">What to Bring</h2>
            <p className="text-lg text-primary-foreground/80 mb-10">
              We provide the essentials, but since we are a nature-first farm stay, here are a few things we recommend packing to make your stay perfect.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Swimwear & extra towels for the pool",
                "Comfortable walking/trekking shoes",
                "Mosquito repellent for the evenings",
                "Light jacket or sweater for the bonfire",
                "Personal toiletries & medications",
                "Your pet's food and bowls"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-accent rounded-full p-1 shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-lg text-primary-foreground/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="font-display text-3xl font-bold text-primary mb-8 text-center">Frequently Asked Questions</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <dt className="font-bold text-primary mb-2">{q}</dt>
                <dd className="text-muted-foreground leading-relaxed text-sm">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* CTA */}
        <div className="text-center border-t border-border pt-12">
          <h2 className="font-display text-2xl font-bold text-primary mb-2">Ready to book?</h2>
          <p className="text-muted-foreground mb-6">Speak directly with Radha K — no booking fees, no middlemen.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-bold text-lg shadow-xl hover:bg-accent hover:text-white transition-all"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Radha K to Book
            </a>
            <a
              href="tel:+919886523779"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-primary text-primary font-bold text-lg hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <Phone className="w-5 h-5" /> Call +91 9886-523-779
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            <Link href="/pricing" className="hover:text-primary transition-colors underline">See full pricing</Link>
            {" · "}
            <Link href="/about" className="hover:text-primary transition-colors underline">About Virama & Radha K</Link>
            {" · "}
            <Link href="/farm-stay-near-bangalore" className="hover:text-primary transition-colors underline">Farm stay near Bangalore guide</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
