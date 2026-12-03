"use client";

import { ReactNode, useRef, useEffect } from 'react';
import { useSeo } from "@/lib/useSeo";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
const birthdayImg = "/images/birthday-party-virama.webp";
const familyImg = "/images/family-reunion-virama-farm-stay_1773398807960.webp";
const corporateImg = "/images/corporate-outing-bangalore_1773398987325.webp";
const weddingImg = "/images/farm-weddings-virama.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20enquire%20about%20an%20event%20at%20Virama%20Farm%20Stay";

const EVENTS = [
  {
    href: "/events/weddings",
    title: "Farm Weddings",
    tag: "Intimate · Exclusive · Natural",
    desc: "A 3-acre farm with areca nut tree backdrops, 24hr pool, bonfire, outdoor projector and full catering for up to 28 guests. The most naturally beautiful venue near Bangalore.",
    img: weddingImg,
    alt: "Farm wedding venue near Bangalore",
  },
  {
    href: "/events/corporate-retreat",
    title: "Corporate Retreats",
    tag: "20+ Team · 5 Rope Activities · Offsite",
    desc: "5 rope activities, foosball, badminton, outdoor projector and bonfire — plus farm-fresh meals and AC rooms for 20+ employees, 45km from Bangalore.",
    img: corporateImg,
    alt: "Corporate team outing near Bangalore",
  },
  {
    href: "/events/birthday-party",
    title: "Birthday Parties",
    tag: "Pool Party · Bonfire · Movie Night",
    desc: "Exclusive farm venue for a birthday your group will actually remember — pool, bonfire, outdoor movie night, rope activities and home-cooked meals.",
    img: birthdayImg,
    alt: "Private birthday party venue near Bangalore",
  },
  {
    href: "/events/family-reunion",
    title: "Family Reunions",
    tag: "3 Generations · Safe Pool · Open Farm",
    desc: "20+ family members across generations — children in the pool and open farm, elders in the shaded gazebo, everyone together at the bonfire with home-cooked South & North Indian meals.",
    img: familyImg,
    alt: "Family reunion venue near Bangalore",
  },
];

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

export default function Events() {
  useSeo({
    title: "Farm Events Near Bangalore — Weddings, Birthdays, Corporate & Family | Virama",
    description: "Host your event at Virama Farm Stay near Bangalore. Farm weddings, birthday parties, corporate retreats, family reunions — private 3-acre property, up to 28 guests.",
    canonicalPath: "/events",
  });
  return (
    <main className="w-full overflow-x-hidden pb-24 bg-background">
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-center justify-center bg-primary overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=80')" }}
        />
        <div className="relative z-10 text-center px-4 py-24 max-w-4xl mx-auto">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-semibold tracking-widest uppercase mb-6">
              Events at Virama Farm Stay
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Celebrate at the Farm<br />
              <span className="text-accent italic font-light">45km from Bangalore</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Weddings · Corporate Retreats · Birthday Parties · Family Reunions — all on an exclusive 3-acre farm. Direct booking with host Radha K.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">

        {/* Factual summary */}
        <p className="text-muted-foreground text-base leading-relaxed mb-12 max-w-3xl">
          Virama Farm Stay hosts private events for up to 28 guests on a 3-acre property 45 km from Bangalore. Saturday stay is ₹42,000 for up to 20 guests (minimum 4); for 21–28 guests, stay is ₹2,000/person. Sunday–Friday groups of 3–28 pay ₹3,100/person for stay. Food is ₹1,200/person additional; the Sunday–Friday couple package is ₹11,000 including food for 2. Enjoy exclusive use of the pool, bonfire, gazebo and projector. Contact host Radha K directly on WhatsApp or call +91 98865 23779.
        </p>

        {/* Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {EVENTS.map(({ href, title, tag, desc, img, alt }, i) => (
            <FadeIn key={href} delay={i * 0.1}>
              <Link href={href} className="group block bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="h-52 overflow-hidden" style={{ aspectRatio: '3/2' }}>
                  <img src={img} alt={alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" width="1200" height="800" />
                </div>
                <div className="p-7">
                  <span className="text-xs font-semibold text-accent tracking-widest uppercase">{tag}</span>
                  <h2 className="text-2xl font-display font-bold text-primary mt-2 mb-3">{title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {/* CTA */}
        <FadeIn>
          <div className="bg-accent/10 border border-accent/20 rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Not sure which type of event you need?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              WhatsApp Radha K directly. She'll help you figure out the best format, dates and pricing for your group.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Radha K
            </a>
          </div>
        </FadeIn>

      </div>
    </main>
  );
}
