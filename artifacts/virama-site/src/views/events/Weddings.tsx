"use client";

import { ReactNode, useEffect, useRef } from 'react';
import { useSeo } from "@/lib/useSeo";
import { MessageCircle, CheckCircle2, Users, Star, Trees, Flame, Projector, Utensils, MapPin, Phone } from "lucide-react";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20hosting%20a%20farm%20wedding%20at%20Virama%20Farm%20Stay";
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

const INCLUDED = [
  { icon: Trees, label: "3-acre lush farm setting", sub: "Areca nut, melia dubia and fruit tree backdrops" },
  { icon: Flame, label: "Complimentary bonfire", sub: "Every evening for your guests" },
  { icon: Projector, label: "Outdoor projector & screen", sub: "Perfect for slideshows and first-dance videos" },
  { icon: Utensils, label: "Full-property catering", sub: "South & North Indian menus, customisable" },
  { icon: Users, label: "20+ guest capacity", sub: "Across 3 accommodation blocks" },
  { icon: Star, label: "24hr sand-filtered pool", sub: "Lit at night for elegant evening photos" },
];

const WHYLIST = [
  "No OTA commission — book directly with Radha K at the real price",
  "Full property exclusivity — only your wedding, no other guests",
  "45 km from Bangalore — close enough for city guests, far enough from city noise",
  "3 acres of farm — areca nut trees, melia dubia grove, open lawns, gazebo",
  "Overnight stay included — guests wake up to a farm morning, not a hotel corridor",
  "Pet-friendly — your fur family is welcome at the ceremony",
  "Flexible catering — South Indian sadya, North Indian thali, custom menus",
  "No corkage fee on flowers, decorators or outside vendors",
];

const PROCESS = [
  { step: "01", title: "WhatsApp Enquiry", desc: "Message Radha K on WhatsApp with your event date, guest count and any specific requirements." },
  { step: "02", title: "Farm Walk & Discussion", desc: "Visit the property for a personal walk-through. Radha K will show you every corner — pool, lawn, tree groves, rooms." },
  { step: "03", title: "Custom Proposal", desc: "Receive a transparent quote with no hidden charges. Discuss catering menu, décor vendor list and logistics." },
  { step: "04", title: "Confirm & Celebrate", desc: "A small advance secures the date. Arrive the evening before, settle in, and let the farm do the rest." },
];

export default function Weddings() {
  useSeo({
    title: "Farm Wedding Venue Near Bangalore | Intimate Farm Weddings | Virama",
    description: "Plan an intimate farm wedding near Bangalore at Virama. Private 3-acre property, gazebo, pool, farm-fresh catering, bonfire. Up to 28 guests. 45km from Bangalore.",
    canonicalPath: "/events/weddings",
  });
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Farm Wedding at Virama Farm Stay",
      "description": "Intimate farm weddings near Bangalore at Virama Farm Stay, Magadi Taluk, Karnataka. 3-acre property with pool, bonfire and farm backdrops for up to 28 guests.",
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=80')" }}
        />
        <div className="relative z-10 text-center px-4 py-28 max-w-4xl mx-auto">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-semibold tracking-widest uppercase mb-6">
              Farm Weddings · Magadi Taluk
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Farm Wedding Venue<br />
              <span className="text-accent italic font-light">Near Bangalore</span> — Virama Farm Stay
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Intimate farm weddings on a 3-acre property, 45km from Bangalore. Areca nut and melia dubia tree backdrops, 24hr pool, bonfire, outdoor projector and full catering — all in one place.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <WACta label="Enquire About Your Wedding Date" />
          </FadeIn>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Entity Anchor */}
        <FadeIn className="mt-20 mb-16">
          <div className="bg-secondary/50 border border-border rounded-3xl p-8 sm:p-12">
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-medium">
              <strong className="text-primary">Virama Farm Stay</strong> is a farm wedding venue near Bangalore in Magadi Taluk, Karnataka, 45km from the city. The 3-acre property accommodates up to 28 guests with a 24hr sand-filtered pool, areca nut and melia dubia tree backdrops, complimentary bonfire and outdoor projector — making it one of the most naturally beautiful and affordable wedding venues on the outskirts of Bangalore.
            </p>
          </div>
        </FadeIn>

        {/* Why a Farm Wedding */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Why Choose a Farm Wedding Over a Banquet Hall?</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              City banquet halls give you four walls, a chandelier and a bill that rarely reflects what you actually get. A farm wedding at Virama gives you three open acres, a night sky unmarked by city lights, the sound of wind through areca nut trees, and a bonfire your grandparents will talk about for years.
            </p>
            <p>
              Intimate farm weddings have grown rapidly in popularity among Bangalore families precisely because they solve what every couple actually wants: a beautiful, exclusive space where the venue itself is the decoration. At Virama, the areca nut grove, the melia dubia stand, the golden morning light across the lawn and the pool glittering at dusk provide a natural backdrop that no banquet hall can replicate with artificial flowers.
            </p>
            <p>
              The property is large enough for up to 28 guests to move freely — ceremony under the trees, dinner on the open lawn, dancing around the bonfire, and a movie night on the outdoor projector — yet small enough to feel entirely personal and unhurried. This is a private property, which means on your wedding day there are no strangers at adjacent tables, no hotel corridors, and no buffet lines shared with conference attendees.
            </p>
            <p>
              Because Virama is booked directly through Radha K (no booking platform, no OTA commission), the pricing is honest and transparent. What you see is what you pay — and you will typically save 15–20% compared to the same night booked through a platform.
            </p>
          </div>
        </FadeIn>

        {/* What's Included */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-10">Everything Included at Virama Farm Wedding</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INCLUDED.map(({ icon: Icon, label, sub }) => (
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

        {/* Capacity & Accommodation */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Capacity & Accommodation</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Virama Farm Stay's 6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) has 6 rooms total: 5 king rooms and 1 bunker room with 10 beds. These make up the entire property's accommodation, with space for up to 28 guests overnight. All rooms are air-conditioned with attached bathrooms.
            </p>
            <p>
              For ceremonies and events, the open lawn and farm spaces comfortably host 60–80 people for a seated dinner under the stars or a standing reception. The property is fenced, gated and privately managed — your guests will have complete exclusivity from the moment they arrive.
            </p>
            <p>
              Parking is available on property for 15+ vehicles. The approach road is paved and accessible for sedans and SUVs. For larger groups arriving from Bangalore, Radha K can help coordinate transport logistics.
            </p>
          </div>
        </FadeIn>

        {/* Mid-page CTA */}
        <FadeIn className="mb-20">
          <div className="bg-primary rounded-3xl p-10 text-center">
            <h3 className="text-2xl font-display font-bold text-white mb-3">Your date might still be open</h3>
            <p className="text-white/75 mb-8 max-w-md mx-auto">Farm weekends book months ahead. Check availability now — it takes 30 seconds to message Radha K.</p>
            <WACta label="Check Wedding Date Availability" />
          </div>
        </FadeIn>

        {/* Catering */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Catering — South & North Indian Menus</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Virama's kitchen is one of the most talked-about aspects of every stay and event. Radha K and the team prepare authentic home-style meals — not the assembly-line catering common at banquet halls. For weddings, the team can prepare:
            </p>
            <ul className="space-y-2">
              <li><strong>South Indian sadya</strong> — served on a banana leaf, this is the traditional Kerala/Karnataka feast format beloved by families across generations</li>
              <li><strong>North Indian wedding thali</strong> — dal makhani, paneer dishes, roti, biryani and desserts prepared fresh</li>
              <li><strong>Mixed menu</strong> — a combination of both cuisines to cater to diverse guest preferences</li>
              <li><strong>Welcome snacks and chai</strong> — for guests arriving the evening before</li>
              <li><strong>Breakfast the morning after</strong> — a farm morning with idli, poha, eggs and fresh fruit</li>
            </ul>
            <p>
              Dietary requirements including Jain, vegan and gluten-free options can be accommodated with advance notice. Radha K prefers to discuss the menu personally over a call or WhatsApp so she can understand your family's specific tastes.
            </p>
          </div>
        </FadeIn>

        {/* Why Virama list */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-8">Why Families Choose Virama for Farm Weddings</h2>
          <ul className="space-y-3">
            {WHYLIST.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Setting Details */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">The Setting — What Makes Virama Different</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Magadi Taluk, Karnataka, sits on the edge of the Deccan plateau — higher than the Bangalore plains, slightly cooler, and significantly quieter. The evenings at Virama are genuinely dark enough to see stars, something that surprises most guests arriving from Bangalore.
            </p>
            <p>
              The 3-acre farm has been cultivated over years: areca nut trees whose tall straight trunks create natural cathedral columns, a dense melia dubia stand that photographs beautifully in golden hour, open lawns with grass underfoot, and a central pool with the farmhouse visible behind it. Every section of the property offers a distinct visual mood — morning light through the orchard, midday shade under the trees, golden hour on the lawn, evening reflections in the pool.
            </p>
            <p>
              The property is not a resort — it is a working farm that has been made comfortable for guests. This gives Virama a texture and authenticity that resort venues rarely achieve. The soil smells real. The air is different. Guests consistently note that they felt genuinely away from the city rather than just staying at a themed venue.
            </p>
          </div>
        </FadeIn>

        {/* How to Enquire */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-10">How to Book Your Farm Wedding</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PROCESS.map(({ step, title, desc }) => (
              <div key={step} className="bg-card border border-border rounded-2xl p-7 shadow-sm">
                <span className="text-4xl font-display font-bold text-accent/40 block mb-3">{step}</span>
                <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Location */}
        <FadeIn className="mb-20">
          <div className="flex flex-wrap gap-4 items-start bg-secondary/40 border border-border rounded-3xl p-8">
            <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-primary mb-1">Virama Farm Stay</p>
              <p className="text-muted-foreground text-sm">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</p>
              <p className="text-muted-foreground text-sm mt-1">45km from Bangalore · GPS: 13.0978, 77.3933 · Google Maps directions available on request</p>
            </div>
          </div>
        </FadeIn>

        {/* Blog guide link */}
        <FadeIn className="mb-8">
          <div className="bg-secondary/40 border border-border rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-primary mb-1">Planning a pre-wedding photoshoot?</p>
              <p className="text-sm text-muted-foreground">Read our complete guide to 6 shooting backdrops on the farm — best light windows, morning shoot plan and overnight combo.</p>
            </div>
            <a href="/blog/pre-wedding-photoshoot-near-bangalore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors whitespace-nowrap shadow-md">
              Read the Guide →
            </a>
          </div>
        </FadeIn>

        {/* Final CTA */}
        <FadeIn className="mb-8">
          <div className="bg-accent/10 border border-accent/20 rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Start Planning Your Farm Wedding</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Message Radha K directly — no forms, no waiting, no sales team. A real conversation about your wedding.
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
