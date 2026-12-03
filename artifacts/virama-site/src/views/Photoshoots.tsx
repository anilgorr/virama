"use client";

import { ReactNode, useRef, useEffect } from 'react';
import { useSeo } from "@/lib/useSeo";
import { motion } from "framer-motion";
import { CheckCircle2, Camera, Trees, Sunset, Users, MessageCircle, Phone } from "lucide-react";
const photoshootHero = "/images/virama-recent-photos.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20a%20photoshoot%20at%20Virama%20Farm%20Stay";

const PACKAGES = [
  {
    title: "Pre-Wedding Shoot",
    desc: "3 acres of lush farm, 4,000 trees, a crystal pool and a golden gazebo — an intimate backdrop unlike any resort.",
    features: ["Morning golden hour shoot", "Pool and gazebo access", "Nature trails and orchards", "Full property exclusivity"],
  },
  {
    title: "Portrait & Lifestyle",
    desc: "A serene countryside escape for individual portraits, couples, families or brand lifestyle shoots.",
    features: ["Natural light settings", "Farm and forest backdrops", "Flexible hours", "Pet-friendly sessions"],
  },
  {
    title: "Corporate & Brand Shoots",
    desc: "A unique backdrop for brand content, team photos, product photography and wellness brand shoots.",
    features: ["Half-day and full-day bookings", "Exclusive property access", "Catering available", "Accommodation for team"],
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

export default function Photoshoots() {
  useSeo({
    title: "Pre-Wedding & Portrait Photoshoots Near Bangalore — Virama Farm Stay",
    description: "Stunning outdoor photography at Virama Farm Stay — areca nut groves, mango orchards, pool, rustic veranda and forest trails. 45km from Bangalore. Book with Radha K.",
    canonicalPath: "/photoshoots",
  });
  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[480px] flex items-center justify-center pt-20">
        <div className="absolute inset-0">
          <img
            src={photoshootHero}
            alt="Photoshoot at Virama Farm Stay"
            className="w-full h-full object-cover" width="1200" height="800" />
          <div className="absolute inset-0 bg-primary/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-background" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Camera className="w-4 h-4 text-accent" />
              Photoshoots at Virama Farm Stay
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-5 leading-tight">
              Shoot Among<br />4,000 Trees
            </h1>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Pre-wedding, portraits, lifestyle, brand — Virama's 3-acre farm is a naturally beautiful canvas 45km from Bangalore.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-bold hover:bg-white hover:text-primary transition-all shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire About a Shoot
            </a>
          </motion.div>
        </div>
      </section>

      {/* Factual summary */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-3xl mx-auto">
          <p className="text-muted-foreground text-base leading-relaxed">
            Virama Farm Stay is a 3-acre private property 45 km from Bangalore with 4,000 trees, a 24hr sand-filtered pool and a gazebo — exclusively yours for the duration of the shoot. The full property is bookable at ₹40,000 (up to 28 guests). Enquire directly with host Radha K at +91 98865 23779.
          </p>
        </div>
      </section>

      {/* Why Virama for Shoots */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Why Photographers Love Virama</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A working farm with 4,000 trees, a crystal pool, gazebo, fruit orchards and open farmland — all 45km from Bangalore.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Trees,  title: "4,000 Trees",          desc: "Melia Dubia, Areca, Mahogany, Teak and fruit orchards — a dense, natural backdrop." },
              { icon: Sunset, title: "Golden Hour Magic",    desc: "Open farmland with unobstructed sunrise and sunset light in every direction." },
              { icon: Camera, title: "Pool & Gazebo",        desc: "24hr crystal pool and gazebo — cinematic and unique." },
              { icon: Users,  title: "Exclusive Booking",    desc: "Book the full property for your shoot — no other guests, no interruptions." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-card border border-border rounded-2xl p-7 h-full hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-primary mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Shoot Packages</h2>
            <p className="text-muted-foreground">Pricing on enquiry — contact Radha K directly for rates and availability.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-card border border-border rounded-2xl p-7 h-full flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                  <h3 className="text-xl font-display font-bold text-primary mb-3">{pkg.title}</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed flex-grow">{pkg.desc}</p>
                  <ul className="space-y-2">
                    {pkg.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Blog guide link */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-secondary/40 border border-border rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-primary mb-1">Planning a pre-wedding photoshoot near Bangalore?</p>
            <p className="text-sm text-muted-foreground">Read our complete guide — 6 backdrops, best light windows, 3-hour morning shoot plan and overnight combo pricing.</p>
          </div>
          <a href="/blog/pre-wedding-photoshoot-near-bangalore"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors whitespace-nowrap shadow-md">
            Read the Guide →
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground text-center">
        <FadeIn className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-5">Book Your Shoot Date</h2>
          <p className="text-white/80 mb-8">Contact Radha K directly to check availability, discuss requirements and get a custom quote.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={WA} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-accent text-white font-bold hover:bg-white hover:text-primary transition-all shadow-lg">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Radha K
            </a>
            <a href="tel:+919886523779"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-white/10 border border-white/30 text-white font-bold hover:bg-white/20 transition-all">
              <Phone className="w-5 h-5" />
              +91 9886-523-779
            </a>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
