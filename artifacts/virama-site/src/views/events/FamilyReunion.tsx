"use client";

import { ReactNode, useEffect, useRef } from 'react';
import { useSeo } from "@/lib/useSeo";
import { MessageCircle, CheckCircle2, Users, Star, TreePine, Flame, Utensils, MapPin, Phone, Sun, Heart } from "lucide-react";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20a%20family%20reunion%20at%20Virama%20Farm%20Stay";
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

const GENERATIONS = [
  {
    icon: Heart,
    gen: "Children (3–12)",
    title: "Safe, endless adventure",
    desc: "Sand-filtered pool with family swim, open farm lawns to run on, mango and coconut trees to explore, rope activities (supervised), foosball, and farm animals. Children consistently do not want to leave.",
  },
  {
    icon: Star,
    gen: "Young Adults (18–35)",
    title: "Pool, rope course and bonfire",
    desc: "24hr pool access, five rope activities, badminton, foosball, and a bonfire that runs into the night. The outdoor projector turns the lawn into a movie theatre after dinner.",
  },
  {
    icon: Sun,
    gen: "Middle Generation (35–60)",
    title: "Space to breathe",
    desc: "The farm's open lawns and gazebo provide shaded seating where conversations happen naturally. Nature walks through the areca nut and melia dubia trees. Evening chai by the bonfire.",
  },
  {
    icon: TreePine,
    gen: "Elders (60+)",
    title: "Comfort and calm",
    desc: "Comfortable AC rooms, the shaded gazebo with seating, gentle morning walks and a kitchen that can prepare exactly the foods familiar to your family's elders — South Indian tiffin, soft meals on request.",
  },
];

const WHYLIST = [
  "Up to 28 guests across generations in a single exclusive booking",
  "Safe, clean pool — sand-filtered and maintained 24hrs",
  "Open 3-acre farm — natural space for children and elders alike",
  "Shaded gazebo and yoga spaces — elders can relax while others play",
  "South & North Indian meals — Radha K cooks for the whole family",
  "Bonfire every evening — the communal gathering point",
  "Pet-friendly — bring the family dog",
  "AC rooms for elders, bunker dorm for kids and young adults",
  "45km from Bangalore — an easy Friday evening drive",
  "Book directly with Radha K — honest pricing, no hidden charges",
];

const MEALS = [
  { title: "South Indian Breakfast", desc: "Idli, vada, poha, sambar and fresh coconut chutney. Chai and filter coffee." },
  { title: "Family Lunch", desc: "Full South Indian spread with rice, sambar, rasam, kootu and payasam — or North Indian thali by request." },
  { title: "Evening Snacks", desc: "Bajjis, bondas and chai served around the bonfire as the sun sets over the farm." },
  { title: "Farm Dinner", desc: "A hearty mixed meal — roti, dal, sabzi and rice — prepared fresh and served to the whole family together." },
];

export default function FamilyReunion() {
  useSeo({
    title: "Family Reunion Near Bangalore | Farm Stay for Large Families | Virama",
    description: "Family reunion near Bangalore at Virama Farm Stay — private 3-acre farm, pool, bonfire, outdoor projector, farm-fresh meals. Up to 28 guests. 45km from the city.",
    canonicalPath: "/events/family-reunion",
  });
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Family Reunion at Virama Farm Stay",
      "description": "Family reunions near Bangalore at Virama Farm Stay. Up to 28 guests across 3 generations, safe pool, open farm, kids activities, gazebo for elders and South & North Indian home-cooked meals.",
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80')" }}
        />
        <div className="relative z-10 text-center px-4 py-28 max-w-4xl mx-auto">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-semibold tracking-widest uppercase mb-6">
              Family Reunions · Farm Stay Near Bangalore
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Family Reunion<br />
              <span className="text-accent italic font-light">Near Bangalore</span> — Virama Farm Stay
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              20+ family members across 3 generations. Safe pool for children, open farm for everyone, shaded gazebo for elders, bonfire for all — with South & North Indian home-cooked meals. 45km from Bangalore.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <WACta label="Enquire About a Family Reunion" />
          </FadeIn>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Entity Anchor */}
        <FadeIn className="mt-20 mb-16">
          <div className="bg-secondary/50 border border-border rounded-3xl p-8 sm:p-12">
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-medium">
              <strong className="text-primary">Virama Farm Stay</strong> is a farm stay near Bangalore for large family reunions, accommodating up to 28 guests across three generations in Magadi Taluk, Karnataka, 45km from the city. The property has a 24hr sand-filtered pool safe for children, open farm lawns for play, a shaded gazebo and yoga spaces where elders can relax, and a kitchen that prepares authentic South & North Indian meals for the whole family — all exclusively yours during your booking.
            </p>
          </div>
        </FadeIn>

        {/* Why a farm for families */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Why Virama Works for Three Generations Together</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Family reunions have a particular challenge that birthday parties and corporate outings do not: the group spans decades. Grandparents need comfort and shade; children need space and stimulation; parents need something in between. Most venues near Bangalore optimise for one of these groups and leave the others underserved.
            </p>
            <p>
              Virama Farm Stay, by its nature as a working 3-acre farm, has distinct spaces that serve each generation without forcing them all into the same activity. Children run on open lawns and splash in the pool while elders sit in the shaded gazebo watching them. Young adults are on the rope course or in the water while the middle generation catches up over chai on the lawn. In the evening, everyone converges naturally at the bonfire — a gathering point that requires no programme and no MC.
            </p>
            <p>
              The exclusivity of Virama — the fact that no other guests are on the property during your booking — removes the anxiety that family gatherings at public hotels carry. Children can move freely without parents having to track them through corridors and lobbies. Elders are not navigating unfamiliar hotel systems. The whole family simply spreads out across a familiar property and relaxes.
            </p>
            <p>
              Because Radha K lives on or near the property and manages it personally, the family reunion experience has a quality of care that is genuinely different from hotel stays. She knows the dietary preferences her kitchen can accommodate, she anticipates what the family needs before it is asked, and she is reachable directly on WhatsApp throughout.
            </p>
          </div>
        </FadeIn>

        {/* For each generation */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-10">Something for Every Generation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {GENERATIONS.map(({ icon: Icon, gen, title, desc }) => (
              <div key={gen} className="bg-card border border-border rounded-2xl p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-accent tracking-wide uppercase">{gen}</span>
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Mid-page CTA */}
        <FadeIn className="mb-20">
          <div className="bg-primary rounded-3xl p-10 text-center">
            <h3 className="text-2xl font-display font-bold text-white mb-3">Bring your whole family together</h3>
            <p className="text-white/75 mb-8 max-w-md mx-auto">Message Radha K with your family size and preferred weekend — she'll check availability and walk you through the options.</p>
            <WACta label="Check Family Reunion Availability" />
          </div>
        </FadeIn>

        {/* Farm & Safety */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Safe, Open Farm for Children and Elders</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Child safety is often the primary concern when choosing a family reunion venue. At Virama, the 24hr sand-filtered pool has gradual steps and is maintained to swimming-pool standards. It is not a natural water body — it is clean, clear and inspectable. The pool area is fenced from the rest of the farm, and adults can supervise from the adjacent lawn.
            </p>
            <p>
              The farm's open spaces have no significant drop-offs, road traffic or hidden hazards. The 4,000 trees — areca nut, melia dubia, mango, coconut and others — create shade throughout the day without dense undergrowth that children could get lost in. It is genuinely the kind of open farm that children can explore safely while adults remain in easy sight and earshot.
            </p>
            <p>
              For elders, Virama's gazebo and yoga spaces provide comfortable shaded seating away from direct sun, and the accommodation rooms are fully air-conditioned. The property is flat and accessible — no significant inclines to navigate. Radha K is attentive to the specific needs of older guests, whether that is softer meal options, lower beds or quieter room assignments.
            </p>
          </div>
        </FadeIn>

        {/* Meals */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-10">Home-Cooked Meals for the Whole Family</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {MEALS.map(({ title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <p className="font-semibold text-primary mb-2">{title}</p>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 prose prose-lg max-w-none text-foreground/75">
            <p>
              Radha K's kitchen is one of the most frequently mentioned highlights in every review of Virama Farm Stay. For large family gatherings, the team scales up the kitchen operation without sacrificing the home-cooked quality. Dietary requirements — Jain, vegan, diabetic-friendly, soft meals for elders — are all accommodated with advance notice. Meals are served at common dining tables where the whole family eats together, which is itself part of the reunion experience.
            </p>
          </div>
        </FadeIn>

        {/* Why list */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-8">Why Families Choose Virama for Their Reunion</h2>
          <ul className="space-y-3">
            {WHYLIST.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Location */}
        <FadeIn className="mb-20">
          <div className="flex flex-wrap gap-4 items-start bg-secondary/40 border border-border rounded-3xl p-8">
            <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-primary mb-1">Virama Farm Stay — 45km from Bangalore</p>
              <p className="text-muted-foreground text-sm">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</p>
              <p className="text-muted-foreground text-sm mt-1">GPS: 13.0978, 77.3933 · Paved road, accessible by car. Bangalore pick-up coordination available on request.</p>
            </div>
          </div>
        </FadeIn>

        {/* Final CTA */}
        <FadeIn className="mb-8">
          <div className="bg-accent/10 border border-accent/20 rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Plan Your Family Reunion at Virama</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Tell Radha K how many family members, their age range, and your preferred dates. She'll take care of the rest.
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
