"use client";

import { ReactNode, useEffect, useRef } from 'react';
import { useSeo } from "@/lib/useSeo";
import { MessageCircle, CheckCircle2, Users, Star, Dumbbell, Flame, Projector, Utensils, MapPin, Phone, TreePine, ChevronDown } from "lucide-react";
import { useState } from "react";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20am%20interested%20in%20a%20corporate%20retreat%20at%20Virama%20Farm%20Stay";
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

const ACTIVITIES = [
  {
    icon: TreePine,
    label: "5 Rope Activities",
    sub: "Burma bridge · tyre traverse · rope ladder · balance beam",
    detail: "Takes 1.5–2 hours for a team of 20 to rotate through all 5 stations. No facilitator required — the course is self-guided. Natural trust-building through mild physical challenge. Suitable for all fitness levels; the rope ladder and balance beam work well for competitive team scoring.",
    capacity: "Up to 28 participants · No facilitator needed",
  },
  {
    icon: Dumbbell,
    label: "Badminton",
    sub: "Full-sized outdoor court with equipment",
    detail: "Doubles and singles formats. Works well as a knockout tournament across 20–28 players over 2 hours. Equipment provided. The court is surfaced and lit for evening play.",
    capacity: "2–4 players per match · Tournament format for full team",
  },
  {
    icon: Star,
    label: "Foosball Table",
    sub: "Great tournament-format icebreaker",
    detail: "Ideal as a warm-up icebreaker during the first 30 minutes of arrival. Run a round-robin of 2v2 pairs — a team of 20 can complete a full round-robin in under 90 minutes. Creates unexpected bonding between team members who don't usually interact.",
    capacity: "4 players per game · Round-robin for 20+ works well",
  },
  {
    icon: Flame,
    label: "Team Bonfire",
    sub: "Evening campfire for informal bonding",
    detail: "Lit every evening as a complimentary feature of the stay. The bonfire area is set in the farm — surrounded by trees, open sky, no city noise. This is where teams report the most honest and useful conversations happening. Teams of 28 easily gather around it. Bring your own snacks or use Virama's kitchen for chai and roasted snacks.",
    capacity: "Up to 28 guests · Complimentary every evening",
  },
  {
    icon: Projector,
    label: "Outdoor Projector",
    sub: "Presentations, retrospectives, movie screenings",
    detail: "Available for any use — roadmap presentations, team retrospectives, award nights or movie screenings under the open sky. Screen size is approximately 120 inches. Connects via HDMI. Best used after dark for highest visibility. Confirm your laptop connector (USB-C adapter recommended). No AV technician on-site; straightforward plug-and-play.",
    capacity: "Visible for up to 40 viewers · HDMI connection",
  },
  {
    icon: Users,
    label: "Nature Walk — 3 Acres",
    sub: "Guided walk through the working farm",
    detail: "A 30–45 minute guided walk through the Areca Nut plantation, Melia Dubia canopy, Mahogany grove and fruit tree sections. Works well as a morning activity before breakfast — the early light through the Areca Nut rows is genuinely striking. Can be combined with a silent walk format for reflective team check-ins.",
    capacity: "Up to 28 participants · 30–45 minutes",
  },
];

const FAQS = [
  {
    q: "What is the maximum group size for a corporate outing at Virama Farm Stay?",
    a: "Virama Farm Stay accommodates up to 28 guests in a single exclusive booking. The property has 5 king-size AC rooms, 1 ten-bed bunker room and outdoor activity spaces designed for groups of 20–28. For teams larger than 28, call Radha K at +91 9886-523-779 to discuss overflow options.",
  },
  {
    q: "What team activities are included in a corporate outing at Virama?",
    a: "Every booking includes: 5 rope activities, foosball table, badminton, outdoor projector, complimentary bonfire every evening and a nature walk through 3 acres and 4,000 trees. All activities are self-guided — no facilitator required.",
  },
  {
    q: "Is there a projector available for presentations at Virama Farm Stay?",
    a: "Yes. Virama Farm Stay has an outdoor projector (approximately 120-inch screen) available for all bookings at no extra charge. It connects via HDMI and is used for team presentations, retrospectives, roadmap sessions, award nights or movie screenings under the open sky. Confirm your laptop connector — a USB-C to HDMI adapter is recommended.",
  },
  {
    q: "Can we do a day outing at Virama without staying overnight?",
    a: "Yes. Day outings run from 10am to 8pm and include full property access, all team activities (rope course, foosball, badminton, projector, bonfire), lunch, snacks and evening chai. Food is charged at ₹1,200/person additional. A day outing gives a team of 20 approximately 8 hours on the property — enough for rope activities, pool, lunch, group session and bonfire.",
  },
  {
    q: "What is the pricing for a corporate outing for 20 people?",
    a: "For 20 guests on Saturday: ₹42,000 stay + ₹24,000 food = ₹66,000 total (₹3,300/person), including activities, pool, bonfire and meals. Sunday–Friday: 20 × ₹3,100 stay + 20 × ₹1,200 food = ₹86,000 total (₹4,300/person). Call Radha K at +91 9886-523-779 for a custom quote.",
  },
  {
    q: "Is the property exclusively ours during the outing?",
    a: "Yes. Every booking at Virama Farm Stay is an exclusive property booking — no other guests are on the property during your team's stay. This means all 6 rooms, the pool, the rope course, the projector, the bonfire area and the kitchen are used only by your team. This is what makes the format work for corporate teams — there are no strangers at the bonfire.",
  },
  {
    q: "How far is Virama Farm Stay from Bangalore for a corporate outing?",
    a: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. For a corporate team, this means leaving Bangalore by 2pm on a Friday and arriving in time for rope activities at 3:30pm. The route is on paved roads with no mountain passes or difficult terrain.",
  },
  {
    q: "What information should I give Radha K when making an enquiry?",
    a: "Share: (1) your team size, (2) preferred dates (weekday or weekend), (3) day outing or overnight retreat, (4) any dietary requirements (vegetarian/Jain/other), (5) whether you need the projector for presentations. WhatsApp or call Radha K at +91 9886-523-779 — she responds within a few hours and provides a direct quote with no OTA markup.",
  },
];

const COMPARISON = [
  { criterion: "Property exclusivity", virama: "Full — no other guests", hotel: "Shared — strangers in corridors, pool and buffet", farmStay: "Varies — often partial" },
  { criterion: "Team activities", virama: "5 rope activities + foosball + badminton + projector + bonfire + nature walk", hotel: "Conference room + maybe a generic team quiz", farmStay: "Typically 1–2 activities" },
  { criterion: "Cost per head (20 guests, Sat)", virama: "₹3,300/person (stay + activities + meals)", hotel: "₹5,000–12,000/person (conference room + meals)", farmStay: "₹2,500–4,500/person (varies widely)" },
  { criterion: "Drive from Bangalore", virama: "45km · ~1 hour (paved road)", hotel: "20–40km · 45min–1.5hr (city traffic)", farmStay: "50–150km · 1.5–3hr (often hill roads)" },
  { criterion: "Max capacity (single booking)", virama: "28 guests (exclusive)", hotel: "100+ (shared resort)", farmStay: "10–20 typically" },
  { criterion: "Outdoor projector", virama: "Yes — included", hotel: "Conference projector only (indoor)", farmStay: "Rare" },
  { criterion: "Swimming pool", virama: "24hr private sand-filtered pool", hotel: "Shared resort pool with timeslots", farmStay: "Sometimes; shared if yes" },
  { criterion: "Pet friendly", virama: "Yes — ₹1,000/pet · not in pool/on beds", hotel: "No", farmStay: "Rarely" },
];

const DAY_AGENDA = [
  { time: "10:00am", activity: "Team arrives — property walkthrough with Radha K", detail: "15-minute orientation of the 3-acre property. Everyone settles in, changes, drops bags." },
  { time: "10:30am", activity: "Rope activity rotation begins", detail: "Teams of 4–5 rotate through 5 rope stations over 90 minutes. Natural competition, no facilitator." },
  { time: "12:00pm", activity: "Pool break + free time", detail: "24hr sand-filtered pool opens. Foosball table available. Badminton available." },
  { time: "1:00pm", activity: "Lunch — South Indian by the cook", detail: "Rice, sambar, rasam, three sabzis. All prepared fresh on-site." },
  { time: "2:00pm", activity: "Team session — outdoor projector", detail: "Retrospective, roadmap presentation, awards or any structured agenda. ~120-inch screen." },
  { time: "3:30pm", activity: "Badminton knockout + foosball tournament", detail: "Doubles knockout for the full team. Foosball round-robin runs in parallel. ~90 minutes." },
  { time: "5:00pm", activity: "Nature walk — 3 acres, 4,000 trees", detail: "30–45 minute guided farm walk. Early evening light through Areca Nut rows." },
  { time: "6:00pm", activity: "Bonfire — chai, snacks, informal talk", detail: "The complimentary bonfire is lit. No agenda. The best team conversations happen here." },
  { time: "7:30pm", activity: "Dinner — North Indian by the cook", detail: "Roti, dal, main course. Teams typically eat in two sittings around the bonfire." },
  { time: "8:00pm", activity: "Depart for Bangalore", detail: "1 hour back to the city. Route is well-lit and straightforward." },
];

const WHYLIST = [
  "Just 45km from Bangalore — under 1 hour, no mountain roads",
  "Up to 28 employees in a single exclusive booking",
  "5 rope activities for structured team-building without a facilitator",
  "24hr sand-filtered pool — a reward the whole team actually wants",
  "Outdoor projector for presentations, retrospectives or award nights under the stars",
  "Full-property exclusivity — no other guests, no hotel noise",
  "Honest pricing direct from host Radha K — no OTA fees",
  "Pet-friendly for teams that want to bring dogs (₹1,000/pet · not in pool/on beds)",
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-2xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-card hover:bg-secondary/30 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-primary text-sm sm:text-base">{q}</span>
        <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-6 pb-5 pt-1 bg-card border-t border-border">
          <p className="text-muted-foreground text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function CorporateRetreat() {
  useSeo({
    title: "Corporate Outing Near Bangalore | Team Retreat & Offsite | Virama",
    description: "Plan your corporate team outing near Bangalore at Virama Farm Stay — private property, bonfire, pool, rope activities, foosball, badminton, and catered meals.",
    canonicalPath: "/events/corporate-retreat",
  });
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Corporate Team Retreat at Virama Farm Stay",
      "description": "Corporate team outings and offsite retreats near Bangalore at Virama Farm Stay, Magadi Taluk. 20+ capacity, rope activities, foosball, badminton, pool, bonfire and outdoor projector.",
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1920&q=80')" }}
        />
        <div className="relative z-10 text-center px-4 py-28 max-w-4xl mx-auto">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-semibold tracking-widest uppercase mb-6">
              Corporate Retreats · Magadi Taluk
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Corporate Team Outing<br />
              <span className="text-accent italic font-light">Near Bangalore</span> — Virama Farm Stay
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Up to 28 employees · 5 rope activities · 24hr pool · Outdoor projector · Bonfire · Farm-fresh meals — 45km from Bangalore. A real offsite, not just a hotel conference room.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <WACta label="Enquire About a Team Outing" />
          </FadeIn>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Entity Anchor */}
        <FadeIn className="mt-20 mb-16">
          <div className="bg-secondary/50 border border-border rounded-3xl p-8 sm:p-12">
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-medium">
              <strong className="text-primary">Virama Farm Stay</strong> is a corporate outing venue near Bangalore, 45km from the city in Magadi Taluk, Karnataka. It accommodates up to 28 employees with team activities including 5 rope activities, foosball, badminton, an outdoor projector, complimentary bonfire and nature walk — all within an exclusively booked 3-acre working farm. Day outings (10am–8pm) and overnight retreats (1–2 nights) are both available. Direct booking through host Radha K means transparent pricing with no OTA fees.
            </p>
          </div>
        </FadeIn>

        {/* Blog guide link — prominent */}
        <FadeIn className="mb-20">
          <div className="bg-primary rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-2">Complete Planning Guide</p>
              <p className="font-display font-bold text-white text-xl sm:text-2xl mb-2">Corporate Outing Near Bangalore — 2025 Guide</p>
              <p className="text-white/75 text-sm">2-day itinerary, team activities breakdown, pricing for 20–28, and booking checklist.</p>
            </div>
            <a href="/blog/corporate-outing-near-bangalore"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary font-semibold text-sm hover:bg-white/90 transition-colors whitespace-nowrap shadow-lg shrink-0">
              Read the Full Guide →
            </a>
          </div>
        </FadeIn>

        {/* Why Virama for Corporate */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Why Bangalore Teams Choose Virama Farm Stay</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Most corporate "offsite" venues near Bangalore are simply hotels with a conference room labelled as a retreat. The team takes the same calls, sits in the same posture, eats from the same buffet line — just in a different postcode. Virama is structurally different.
            </p>
            <p>
              At Virama, there is no conference room. There is an outdoor projector under open sky, a farm with rope courses between trees, a pool that is genuinely inviting, a bonfire that gets lit every evening and a kitchen that produces real home-cooked food. The absence of hotel infrastructure — the lobbies, the brand signage, the strangers in the corridor — is precisely what makes the setting work for teams. People actually talk to each other.
            </p>
            <p>
              For engineering teams doing a quarterly retrospective, product teams doing a roadmap sprint, or sales teams doing an annual kickoff, Virama provides the physical and psychological reset that makes the subsequent conversation sharper. Teams arrive from Bangalore in under 1 hour on a paved road, settle in quickly (no check-in queue, no keycard system) and are in the pool or on the rope course within the hour.
            </p>
            <p>
              Because the entire property is exclusively yours — all 6 rooms, the pool, the farm, all activity areas — team dynamics play out naturally. Spontaneous conversations around the pool, the rope course creating real trust moments, the bonfire enabling the kind of honest post-work conversations that Zoom happy hours never quite manage.
            </p>
          </div>
        </FadeIn>

        {/* Comparison Table */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Virama vs Conference Hotel vs Generic Farm Stay</h2>
          <p className="text-muted-foreground mb-8">How Virama compares on criteria that actually matter for team outings near Bangalore.</p>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="py-3 px-4 text-left font-semibold">Criteria</th>
                  <th className="py-3 px-4 text-left font-semibold text-accent">Virama Farm Stay</th>
                  <th className="py-3 px-4 text-left font-semibold">Conference Hotel</th>
                  <th className="py-3 px-4 text-left font-semibold">Generic Farm Stay</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.criterion} className={i % 2 === 0 ? "bg-card" : "bg-secondary/30"}>
                    <td className="py-3 px-4 font-medium text-foreground border-b border-border">{row.criterion}</td>
                    <td className="py-3 px-4 text-primary font-medium border-b border-border">{row.virama}</td>
                    <td className="py-3 px-4 text-muted-foreground border-b border-border">{row.hotel}</td>
                    <td className="py-3 px-4 text-muted-foreground border-b border-border">{row.farmStay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        {/* Day Outing vs Overnight */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Day Outing vs Overnight Retreat</h2>
          <p className="text-muted-foreground mb-8">Both formats work well at Virama. Here is how to choose.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-3xl p-8 flex flex-col">
              <div className="mb-4">
                <p className="text-lg font-display font-bold text-primary">Day Outing</p>
                <p className="text-xs text-accent font-semibold tracking-wide uppercase mt-1">10am – 8pm · No overnight stay</p>
              </div>
              <ul className="space-y-2 flex-1 mb-6">
                {["Full exclusive property access", "All 5 rope activities", "Pool from 10am – 8pm", "Lunch + snacks + evening chai", "Outdoor projector session (2–3 hours)", "Bonfire at 6pm", "Food at ₹1,200/person additional", "Best for: Quarterly off-sites, kickoffs, team-building days"].map((f) => (
                  <li key={f} className="flex gap-2 items-start text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground bg-secondary/50 rounded-xl px-4 py-3">
                <strong className="text-foreground">When to choose this:</strong> Team is within Bangalore, budget is tighter, or the outing is mid-week. Gives 8–9 hours on-property — enough for a full activity sequence and a working session.
              </p>
            </div>
            <div className="bg-card border-2 border-primary rounded-3xl p-8 flex flex-col relative">
              <span className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
              <div className="mb-4">
                <p className="text-lg font-display font-bold text-primary">Overnight Retreat</p>
                <p className="text-xs text-accent font-semibold tracking-wide uppercase mt-1">1 night · 2 days · Check-out by 11am</p>
              </div>
              <ul className="space-y-2 flex-1 mb-6">
                {["Full property exclusivity across 2 days", "All team activities across both days", "All meals (dinner + breakfast + lunch)", "24hr pool access — late-night swims", "Bonfire + projector both evenings", "AC accommodation for up to 28", "Food at ₹1,200/person additional", "Best for: Annual offsites, leadership retreats, new team formation"].map((f) => (
                  <li key={f} className="flex gap-2 items-start text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground bg-secondary/50 rounded-xl px-4 py-3">
                <strong className="text-foreground">When to choose this:</strong> Team is distributed across Bangalore and commuting twice is friction. The second morning — morning walk, farm breakfast, final swim — consistently produces the best team conversations. Worth it for any team that wants the full reset.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* 1-Day Agenda */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Sample 1-Day Corporate Outing Agenda</h2>
          <p className="text-muted-foreground mb-8">A typical day outing schedule for a team of 20 at Virama. Adjust timings to suit your agenda.</p>
          <div className="space-y-3">
            {DAY_AGENDA.map(({ time, activity, detail }, i) => (
              <div key={i} className="flex gap-4 items-start bg-card border border-border rounded-2xl px-6 py-4">
                <div className="shrink-0 w-20">
                  <span className="text-xs font-bold text-accent tracking-wide">{time}</span>
                </div>
                <div>
                  <p className="font-semibold text-primary text-sm">{activity}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 px-2">Timings are indicative. Radha K works with your HR or event coordinator to customise the agenda before your visit.</p>
        </FadeIn>

        {/* Activities — expanded with participant counts */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Team Activities — Detailed Breakdown</h2>
          <p className="text-muted-foreground mb-8">Participant counts, time required and how each activity works for corporate groups.</p>
          <div className="space-y-4">
            {ACTIVITIES.map(({ icon: Icon, label, sub, detail, capacity }) => (
              <div key={label} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex gap-4 items-start mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed mb-3">{detail}</p>
                <span className="inline-block text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">{capacity}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Mid-page CTA */}
        <FadeIn className="mb-20">
          <div className="bg-primary rounded-3xl p-10 text-center">
            <h3 className="text-2xl font-display font-bold text-white mb-3">Plan your next team outing</h3>
            <p className="text-white/75 mb-8 max-w-md mx-auto">Weekend slots fill up fast. WhatsApp Radha K with your preferred date and team size to get a custom quote.</p>
            <WACta label="Get a Team Outing Quote" />
          </div>
        </FadeIn>

        {/* Accommodation */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Accommodation for Up to 28 Employees</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Virama's 6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds) has 6 rooms total: 5 king rooms and 1 shared bunker room with 10 beds. These are the villa's rooms, not additional accommodation blocks. Your team books the whole property exclusively, with space for up to 28 guests.
            </p>
            <p>
              All rooms are air-conditioned with attached bathrooms, clean linen and 24hr hot water. Wi-Fi is available in the main farmhouse — intentionally limited range, which discourages the impulse to stay on Slack during team activities. The disconnection is part of the retreat's value.
            </p>
            <p>
              For groups larger than 28, Radha K can help arrange accommodation at trusted nearby properties with transport coordinated centrally to Virama.
            </p>
          </div>
        </FadeIn>

        {/* Catering */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-6">Food for Corporate Groups</h2>
          <div className="prose prose-lg max-w-none text-foreground/75 space-y-4">
            <p>
              Virama's in-house cook prepares South Indian and North Indian meals fresh on-site — not outsourced catering from industrial quantity providers. For corporate outings the typical sequence is: South Indian lunch with rice, sambar, rasam and three sabzis; evening chai and snacks around the bonfire; and a North Indian dinner with roti, dal and a main course. Food is charged at ₹1,200/person additional, covering all meals for the day.
            </p>
            <p>
              For overnight stays, breakfast the following morning is a relaxed farm morning: idli, poha, eggs, fresh juice and fruit. Teams consistently rate the food as one of the highlights of their stay — not an afterthought. Vegetarian, Jain and other dietary requirements can be accommodated with 48 hours' advance notice.
            </p>
          </div>
        </FadeIn>

        {/* Why list */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-8">Why Virama Works for Teams</h2>
          <ul className="space-y-3">
            {WHYLIST.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* FAQ */}
        <FadeIn className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground mb-8">Common questions from HR and event planners booking corporate outings near Bangalore.</p>
          <div className="space-y-3">
            {FAQS.map(({ q, a }) => (
              <FAQItem key={q} q={q} a={a} />
            ))}
          </div>
        </FadeIn>

        {/* Location */}
        <FadeIn className="mb-20">
          <div className="flex flex-wrap gap-4 items-start bg-secondary/40 border border-border rounded-3xl p-8">
            <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-primary mb-1">Virama Farm Stay — 45km from Bangalore</p>
              <p className="text-muted-foreground text-sm">Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120</p>
              <p className="text-muted-foreground text-sm mt-1">GPS: 13.0978, 77.3933 · Accessible by road in under 1 hour from most Bangalore locations</p>
            </div>
          </div>
        </FadeIn>

        {/* Final CTA */}
        <FadeIn className="mb-8">
          <div className="bg-accent/10 border border-accent/20 rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary mb-4">Book Your Team's Next Offsite</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Tell Radha K your team size, preferred date and what kind of outing you want. She'll get back with a custom quote within hours.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <WACta label="WhatsApp Radha K for a Quote" />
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
