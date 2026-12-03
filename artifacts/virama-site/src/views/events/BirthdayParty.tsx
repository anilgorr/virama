"use client";

import { ReactNode, useEffect, useRef } from 'react';
import { useSeo } from "@/lib/useSeo";
import { MessageCircle, CheckCircle2, Star, Flame, Projector, Utensils, MapPin, Phone, PartyPopper, Waves, Dumbbell } from "lucide-react";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20a%20birthday%20party%20at%20Virama%20Farm%20Stay";
const TEL = "tel:+919886523779";

function FadeIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const s = () => el.classList.add('reveal-in');
          delay > 0 ? setTimeout(s, delay * 1000) : s();
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <div ref={ref} className={`reveal reveal-up ${className}`}>{children}</div>;
}

function WACta({ label = "WhatsApp Radha K to Enquire", secondary = false }) {
  return (
    <a
      href={WA}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all ${secondary ? "bg-white text-primary border border-primary/30 hover:bg-primary/5" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      {label}
    </a>
  );
}

const HIGHLIGHTS = [
  { icon: Waves, label: "Pool party", sub: "24hr sand-filtered pool lit for evening parties" },
  { icon: Flame, label: "Birthday bonfire", sub: "Complimentary bonfire every evening" },
  { icon: Projector, label: "Movie night", sub: "Outdoor projector — stream your favourite film under the stars" },
  { icon: Star, label: "Rope activities", sub: "5 activities on the farm for an adventurous group" },
  { icon: Dumbbell, label: "Foosball & badminton", sub: "Classic party games in a farm setting" },
  { icon: PartyPopper, label: "Exclusive venue", sub: "The entire farm is yours — no strangers, no hotel chaos" },
];

const WHYLIST = [
  "Private 3-acre farm — the whole property is exclusively yours",
  "Pool lit at night for post-sunset swimming and photos",
  "Bonfire every evening — no extra charge",
  "Outdoor projector for a movie night or a birthday highlight reel",
  "5 rope activities to keep the group energised through the day",
  "Foosball and badminton for casual group play",
  "South & North Indian home-cooked meals — not outsourced catering",
  "Pet-friendly — bring your dogs to the party",
  "45km from Bangalore — close enough that no one declines the invite",
  "Book directly with Radha K — honest pricing, no platform markup",
];

const VIBE = [
  {
    title: "Pool Party Morning",
    desc: "Start the day with the pool fully to yourselves. 24hr sand-filtered water means it is clean and ready whenever you arrive. The pool area opens to the farm lawn — perfect for group games and photos.",
  },
  {
    title: "Bonfire & Cake Evening",
    desc: "As the sun sets over the areca nut trees, the bonfire comes alive. Cut the cake around the fire, play music from a Bluetooth speaker, or watch a movie on the outdoor projector screen.",
  },
  {
    title: "Adventure Afternoon",
    desc: "Rope activities on the farm. Then a foosball tournament and badminton rally before the evening's main event.",
  },
  {
    title: "Farm Morning After",
    desc: "For overnight birthday bookings, wake up to a farm morning: idli, poha, eggs and fresh fruit. Quiet walks through 4,000 trees before heading home. The kind of birthday weekend that actually feels different.",
  },
];

export default function BirthdayParty() {
  useSeo({
    title: "Birthday Party Venue Near Bangalore | Private Farm Party | Virama",
    description: "Celebrate your birthday at Virama Farm Stay near Bangalore — private pool, bonfire, outdoor projector, farm-fresh meals. Exclusive farm venue 45km from Bangalore.",
    canonicalPath: "/events/birthday-party",
  });
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Birthday Party at Virama Farm Stay",
      "description": "Private birthday party venue near Bangalore at Virama Farm Stay. Pool party, bonfire, movie night, rope activities, foosball and exclusive farm property for up to 28 guests.",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@type": "Place",
        "name": "Virama Farm Stay",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Sy no 5/2, Thorechannohalli",
          "addressLocality": "Magadi",
          "addressRegion": "Karnataka",
          "postalCode": "562120",
          "addressCountry": "IN"
        }
      },
      "organizer": {
        "@type": "Person",
        "name": "Radha K",
        "telephone": "+919886523779"
      }
    };
    let tag = document.querySelector("#event-schema") as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement("script");
      tag.id = "event-schema";
      tag.type = "application/ld+json";
      document.head.appendChild(tag);
    }
    tag.text = JSON.stringify(schema);
    return () => { tag?.remove(); };
  }, []);

  return (
    <main className="w-full overflow-x-hidden pb-24 bg-background">
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center bg-primary overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1920&q=80')" }}
        />
        <div className="relative z-10 text-center px-4 py-28 max-w-4xl mx-auto">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-semibold tracking-widest uppercase mb-6">
              Birthday Parties · Farm Stay Near Bangalore
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Birthday Party<br />
              <span className="text-accent italic font-light">Near Bangalore</span> — Virama Farm Stay
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Pool party · Bonfire · Movie night · Rope activities · Foosball · Exclusive farm venue · Home-cooked meals — 45km from Bangalore.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <WACta label="Plan My Birthday at Virama" />
          </FadeIn>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Entity Anchor */}
        <FadeIn className="mt-20 mb-16">
          <div className="bg-secondary/50 border border-border rounded-3xl p-8 sm:p-12">
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-medium">
              <strong className="text-primary">Virama Farm Stay</strong> is a private birthday party venue near Bangalore in Magadi Taluk, Karnataka, 45km from the city. The exclusive 3-acre farm accommodates up to 28 guests with a 24hr sand-filtered pool, complimentary bonfire, outdoor projector for movie nights, five rope activities, foosball, badminton and full-property exclusivity — giving your group the run of a real working farm for your birthday celebration.
            </p>
          </div>
        </FadeIn>

        {/* Why different */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Why Your Birthday Deserves a Farm, Not a Restaurant</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Birthday parties at restaurants in Bangalore mean sharing a corner with strangers, rushing the dessert because another booking is waiting, and ending the night at 10pm because the venue closes. A birthday at Virama means the farm is entirely yours, there is no closing time until you decide to sleep, the bonfire keeps going, and the pool is still warm at midnight.
            </p>
            <p>
              Virama Farm Stay, 45km from Bangalore in Magadi Taluk, has quietly become one of the most popular birthday venues for groups in the 25–40 age range who want something genuinely memorable — not just a venue with balloons on the table. The combination of a pool, bonfire, outdoor projector, rope activities and honest farm food creates a full-day experience that no restaurant or hotel can replicate.
            </p>
            <p>
              Because Virama is booked exclusively — the entire 3-acre property is yours for the duration — your group is entirely free to move between swimming, rope activities, badminton, foosball and the bonfire without queues, without strangers, and without the social anxiety of a shared venue. The farm setting adds an element of novelty that makes photos genuinely interesting.
            </p>
            <p>
              For milestone birthdays — 25th, 30th, 40th, 50th — the overnight format is particularly popular. Guests arrive on a Friday evening, spend Saturday on the farm, and leave Sunday morning after a leisurely farm breakfast. The unhurried pace is exactly what milestone birthdays deserve.
            </p>
          </div>
        </FadeIn>

        {/* Highlights */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-10">What Makes Virama Birthdays Special</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {HIGHLIGHTS.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex gap-4 items-start bg-card border border-border rounded-2xl p-6 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-primary">{label}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Vibe / Itinerary */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-10">How Your Birthday Weekend Flows</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VIBE.map(({ title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-2xl p-7 shadow-sm">
                <h3 className="text-lg font-semibold text-primary mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Mid-page CTA */}
        <FadeIn className="mb-20">
          <div className="bg-primary rounded-3xl p-10 text-center">
            <h3 className="text-2xl font-display font-bold text-white mb-3">Make this birthday unforgettable</h3>
            <p className="text-white/75 mb-8 max-w-md mx-auto">Tell Radha K your date and group size — she'll confirm availability and walk you through the options.</p>
            <WACta label="Check My Birthday Date" />
          </div>
        </FadeIn>

        {/* Why list */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-8">Everything That Makes Virama the Right Choice</h2>
          <ul className="space-y-3">
            {WHYLIST.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Catering */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Food & Catering</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Virama's kitchen prepares every meal fresh and on-site. For birthday bookings, the team can customise the menu to your preferences — a celebratory North Indian dinner, a South Indian feast, or a mix that covers your group's tastes. Birthday cakes can be brought from Bangalore (suggest bakeries on request) and the team will help with candles, cutting and serving.
            </p>
            <p>
              Evening snacks and chai are served around the bonfire as a matter of course. For overnight birthday stays, the following morning's breakfast is a relaxed farm spread — the kind of meal that extends the celebration a few extra hours before the group heads back to the city.
            </p>
          </div>
        </FadeIn>

        {/* Location */}
        <FadeIn className="mb-20">
          <div className="flex flex-wrap gap-4 items-start bg-secondary/40 border border-border rounded-3xl p-8">
            <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-primary mb-1">Virama Farm Stay — 45km from Bangalore</p>
              <p className="text-muted-foreground text-sm">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</p>
              <p className="text-muted-foreground text-sm mt-1">GPS: 13.0978, 77.3933 · On a paved road, accessible by car in under 1.5 hours</p>
            </div>
          </div>
        </FadeIn>

        {/* Blog guide link */}
        <FadeIn className="mb-8">
          <div className="bg-secondary/40 border border-border rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-primary mb-1">Planning a birthday party near Bangalore?</p>
              <p className="text-sm text-muted-foreground">Read our complete guide — venue checklist, timeline, decoration ideas, catering and pricing explained.</p>
            </div>
            <a href="/blog/birthday-party-near-bangalore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors whitespace-nowrap shadow-md">
              Read the Guide →
            </a>
          </div>
        </FadeIn>

        {/* Final CTA */}
        <FadeIn className="mb-8">
          <div className="bg-accent/10 border border-accent/20 rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Ready to Plan Your Birthday?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Message Radha K directly with your birthday date and group size. She'll confirm if the date is open and share all the details.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <WACta label="WhatsApp Radha K Now" />
              <a href={TEL} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border border-primary/30 text-primary hover:bg-primary/5 transition-all">
                <Phone className="w-4 h-4" /> +91 98865 23779
              </a>
            </div>
          </div>
        </FadeIn>

      </div>
    </main>
  );
}
