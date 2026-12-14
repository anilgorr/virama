"use client";
import { PRICING_SUMMARY } from "@/lib/pricing";

import { ReactNode, useEffect, useRef, useState } from 'react';
import Link from "next/link";
import { HomeVideo } from "@/components/HomeVideo";
const gazeboImg = "/images/virama-outdoor-food_1773467879624.webp";
const villaImg = "/images/farm-stay-wide-2-virama.webp";
const kingRoomImg = "/images/Virama-farm-room-new_1773466674313.webp";
const bunkerImg = "/images/virama-farm-stay-bunker-room_1773390082231.webp";
import {
  Star, CheckCircle2, Waves, Flame, Film, Dog, TentTree,
  Users, Dumbbell, Trees, Leaf, Home as HomeIcon, MessageCircle, Phone,
  MapPin, ChevronDown, ChevronUp, Heart, Briefcase, PartyPopper, Handshake, Images, BarChart3, ChevronRight
} from "lucide-react";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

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

const STATS = [
  "Up to 28 Guests",
  "3 Acres, 4,000 Trees",
  "24hr Sand-Filtered Pool",
  "South & North Indian Meals",
  "Pets Allowed",
  "45km Bangalore",
  "4.8★ · 221 Reviews",
];

const EXPERIENCES = [
  { icon: Waves,    title: "24hr Sand-Filtered Pool + Gazebo",      desc: "Crystal-clear pool open round the clock. A gazebo is also available.", href: "/farm-stay-with-pool-near-bangalore" },
  { icon: Flame,    title: "Complimentary Bonfire Every Evening",    desc: "Gather under the stars with music and warmth — included every night.",              href: undefined },
  { icon: Film,     title: "Outdoor Projector / Movie Nights",       desc: "Watch movies or sports with the outdoor projector.",                                href: undefined },
  { icon: Trees,    title: "Nature Walk — 4,000 Trees, 3 Acres",    desc: "Walk through Melia Dubia, Areca Nut, Teak and fruit trees in the working farm.",    href: undefined },
  { icon: Leaf,     title: "Yoga & Meditation Spaces",               desc: "Open spaces on the farm perfect for morning yoga and quiet meditation.",             href: undefined },
  { icon: TentTree, title: "5 Rope Activities",                      desc: "Adventure rope activities right on the property for all skill levels.",              href: undefined },
  { icon: Dumbbell, title: "Foosball & Badminton",                   desc: "Foosball and badminton for friendly competition.",                                  href: undefined },
  { icon: HomeIcon, title: "Gazebo",                                 desc: "A gazebo for relaxing, meals and conversations.",                                   href: undefined },
  { icon: Dog,      title: "Pets Allowed — Dogs Welcome",             desc: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",              href: undefined },
];

const ACCOMMODATION = [
  {
    title: "6BHK Private Villa (5 King Beds + 1 Bunker Room with 10 Beds)",
    sub: "Our only villa · 6 rooms total · Up to 28 guests",
    desc: "The entire villa includes all 5 king rooms and the 10-bed bunker room. One property for your group — not multiple villas.",
    href: "/stay/6bhk-villa",
    tag: "The entire villa",
    img: villaImg,
  },
  {
    title: "King-Size Rooms",
    sub: "5 rooms inside the same villa · 2 guests each",
    desc: "These king-size rooms are part of our one villa, with AC, hot water, garden views and ensuite bathrooms.",
    href: "/stay/king-rooms",
    tag: "Inside the same villa",
    img: kingRoomImg,
  },
  {
    title: "10-Bed Bunker Room",
    sub: "1 room inside the same villa · 10 beds",
    desc: "The villa's sixth room is a single 10-bed bunker room with AC. It is part of the same villa, not a separate property.",
    href: "/stay/bunker-room",
    tag: "Inside the same villa",
    img: bunkerImg,
  },
];

const COMPARISON = [
  { feature: "Pool",        virama: "24hr sand-filtered, gazebo",                            resort: "Fixed timeslots" },
  { feature: "Meals",       virama: "South & North Indian, fresh daily",                     resort: "Buffet" },
  { feature: "Activities",  virama: "Pool · Bonfire · Rope · Foosball · Badminton · Projector", resort: "Limited" },
  { feature: "Nature",      virama: "3 acres, 4,000 trees",                                  resort: "Manicured garden" },
  { feature: "Pets",        virama: "₹1,000/pet · not in pool or on beds",  resort: "No pets" },
  { feature: "Capacity",    virama: "Up to 28 guests · Exclusive use",                       resort: "Shared spaces" },
  { feature: "Booking",     virama: "Direct, zero commission",                               resort: "OTA fees" },
  { feature: "Price",       virama: "Couple ₹11,000 with food · Groups ₹3,100/person stay",    resort: "₹8,000–25,000/person" },
];

const EVENTS = [
  { icon: Heart,       title: "Farm Weddings",         desc: "Intimate farm ceremonies and pre-wedding shoots among 4,000 trees." },
  { icon: Briefcase,   title: "Corporate Retreat",     desc: "Team building, offsite meetings, and bonding in a natural setting." },
  { icon: PartyPopper, title: "Birthday Party",        desc: "Exclusive property bookings for milestone celebrations." },
  { icon: Handshake,   title: "Family Reunion",        desc: "Up to 28 guests — bring the whole family together on a real farm." },
];

const REVIEWS = [
  {
    name: "Priya M., Bangalore",
    context: "Family group",
    text: "Came with the whole family — 15 of us. The pool was perfect, kids had a blast. Food was home-cooked and delicious. The bonfire at night was the highlight. Radha K was so warm and attentive.",
    rating: 5,
  },
  {
    name: "Rahul K., Bangalore",
    context: "Corporate team",
    text: "Booked for our team of 20. The rope activities were a hit, the outdoor projector setup for our evening session was perfect. Accommodation was clean and comfortable. Will definitely book again.",
    rating: 5,
  },
  {
    name: "Meera & Karthik",
    context: "Weekend trip with dogs",
    text: "Brought our two dogs along — they had as much fun as we did! The 3 acres gave them space to run. The pool was crystal clear. Nature walks in the morning were so peaceful. Truly pet friendly.",
    rating: 5,
  },
];

const FAQS = [
  {
    q: "How far is Virama Farm Stay from Bangalore?",
    a: "45km from Bangalore city centre, in Thorechannohalli, Magadi Taluk, Karnataka. About 1 hour via Mysore Road or Magadi Road.",
  },
  {
    q: "What is the price at Virama Farm Stay?",
    a: PRICING_SUMMARY,
  },
  {
    q: "Does Virama have a swimming pool?",
    a: "Yes — 24hr private sand-filtered pool, crystal-clear water. Gazebo beside the pool. No timeslots — swim any time, day or night.",
  },
  {
    q: "Is Virama Farm Stay pet friendly?",
    a: "Yes — ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
  {
    q: "What activities are available?",
    a: "24hr pool, complimentary bonfire, outdoor projector, 5 rope activities, foosball, badminton, nature walk among 4,000 trees, yoga spaces.",
  },
  {
    q: "How do I book?",
    a: "Call or WhatsApp Radha K at +91 9886-523-779. No booking fees, direct booking only.",
  },
];

const PAA = [
  {
    q: "Is Virama's pool open at night?",
    a: "Yes. Virama Farm Stay in Magadi Taluk, 45km from Bangalore, has a 24-hour sand-filtered private pool with a gazebo. Rated 4.8★ by 221 guests.",
  },
  {
    q: "How many people can stay at Virama, and what does a group Saturday cost?",
    a: "Virama accommodates up to 28 guests with rope activities, foosball, badminton, bonfire and outdoor projector. Saturday stay is ₹42,000 for up to 20 guests (minimum 4); 21–28 guests remain ₹2,000/person stay. Saturday food is additional at ₹1,200/person.",
  },
  {
    q: "Can we bring our dog?",
    a: "Virama Farm Stay is pet friendly. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.",
  },
  {
    q: "What is there to do at Virama for two days?",
    a: "At Virama: 24hr sand-filtered pool, complimentary bonfire, outdoor projector, 5 rope activities, foosball, badminton, nature walk among 4,000 trees, yoga spaces.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-card hover:bg-secondary/30 transition-colors"
      >
        <span className="font-semibold text-primary pr-4">{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-accent shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
      </button>
      {open && (
        <div className="px-6 pb-5 pt-2 bg-card border-t border-border">
          <p className="text-muted-foreground leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-[100svh] flex items-center justify-center pt-20">
        {/* Hero image — <picture> with media query ensures mobile gets the small
            mobile image regardless of device pixel ratio (DPR). Using srcSet width
            descriptors would cause 3x-DPR phones to fetch the full 1200w desktop image. */}
        <div className="absolute inset-0">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="/images/hero-mobile.webp"
              type="image/webp"
            />
            <img
              src="/images/hero-farm-stay-near-bangalore.webp"
              alt="Virama Farm Stay — farm house exterior near Bangalore"
              className="w-full h-full object-cover"
              fetchPriority="high"
              loading="eager"
              width="1200"
              height="675"
            />
          </picture>
          {/* Dark overlay for text legibility on all screen sizes */}
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.45)" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-background" />
        </div>
        {/* Bottom fade into page background */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 backdrop-blur-md border border-white/20 text-white mb-8">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span className="text-xs sm:text-sm font-medium tracking-wide sm:hidden">MAGADI TALUK · 45KM FROM BANGALORE</span>
            <span className="text-sm font-medium tracking-wide hidden sm:inline">MAGADI TALUK · 45KM FROM BANGALORE · OPEN 365 DAYS</span>
          </div>

          <h1 className="hero-up-1 text-4xl sm:text-6xl md:text-8xl font-display font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-lg">
            Your Own <span className="text-accent italic font-light">Private</span> Farm,<br />An Hour from Bangalore
          </h1>

          <p className="hero-up-2 text-sm sm:text-lg md:text-xl text-white/90 max-w-3xl mb-10 font-medium px-2 sm:px-0">
            Up to 28 guests · 24hr sand-filtered pool · Fresh meals · Bonfire every night · Pets allowed · 45km Bangalore
          </p>

          <div className="hero-up-3 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-accent hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto"
            >
              WhatsApp Radha K to Book
            </a>
            <Link
              href="/pricing"
              className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all duration-300 w-full sm:w-auto"
            >
              See Pricing →
            </Link>
          </div>

          <div className="hero-up-4 mt-8 inline-flex items-center gap-2 text-white bg-primary px-5 py-3 rounded-full shadow-lg">
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="font-bold ml-1">4.8</span>
            <span className="opacity-50 mx-1">·</span>
            <span className="font-medium">221 Google Reviews</span>
            <span className="hidden sm:inline opacity-50 mx-1">·</span>
            <span className="hidden sm:inline font-medium text-accent">No booking fees</span>
          </div>
        </div>
      </section>
      {/* ── Trust / Stats Bar ── */}
      <HomeVideo />

      <section className="bg-primary text-primary-foreground py-5">
        {/* Mobile: 2-col grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 sm:hidden">
          {STATS.map((stat, i) => (
            <span key={i} className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-accent shrink-0">✦</span>
              <span>{stat}</span>
            </span>
          ))}
        </div>
        {/* Desktop: inline row */}
        <div className="hidden sm:flex items-center justify-center gap-6 px-8 flex-wrap">
          {STATS.map((stat, i) => (
            <span key={i} className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap">
              {i > 0 && <span className="text-accent/40">·</span>}
              <span className="text-accent">✦</span>
              <span>{stat}</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── Research Feature ── */}
      <section className="bg-secondary/30 py-6 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-5xl mx-auto">
          <Link href="/research/bangalore-farm-stay-review-study-2026" className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold text-accent uppercase tracking-wider mb-0.5">Virama Research</p>
                <p className="font-semibold text-primary group-hover:text-accent transition-colors">Bangalore Farm Stay Review Study 2026</p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground font-medium flex items-center pl-14 sm:pl-0">
              Read our analysis of 700 guest reviews <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        </div>
      </section>

      {/* ── About ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">A Real Farm. A Real Host.</h2>

            <p className="text-lg text-foreground leading-relaxed">
              Virama Farm Stay is a private farm stay located in Thorechannohalli, Magadi Taluk, Karnataka, approximately 45km from Bangalore city centre. The property spans 3 acres with 4,000 trees — 400 Melia Dubia, 1,000 Areca Nut, 400 Mahogany, 200 Teak, 200 Lemon, and a variety of fruit plants — run by host Radha K, with an in-house cook, two helpers, and gardener Suresh.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              This is not a resort. There are no corporate check-in desks, no OTA booking fees, and no strangers in your space during your stay. You book directly with Radha K and the whole property is yours.
            </p>

            <ul className="space-y-3">
              {[
                "Book direct — no platform fees, no surcharges",
                "Host Radha K personally ensures every guest is comfortable",
                "In-house cook prepares fresh South and North Indian meals",
                "Property is yours — no other guests during your booking",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-primary font-medium">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <a href={WA} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg hover:-translate-y-0.5">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Radha K
            </a>
          </FadeIn>

          <FadeIn delay={0.2} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src={gazeboImg}
                alt="Outdoor dining at Virama Farm Stay"
                className="w-full h-full object-cover opacity-[1]"
                loading="lazy" width="1200" height="800" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl max-w-xs hidden md:block border border-border">
              <p className="font-display italic text-primary">"The best weekend we've had in years — and we brought our dogs!"</p>
              <p className="text-sm text-muted-foreground mt-2">— Google Review, 5★</p>
            </div>
          </FadeIn>
        </div>
      </section>
      {/* ── Accommodation ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">Where You'll Stay</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              <strong className="text-primary">Virama has only one private villa</strong>, with 6 rooms in total: 5 king rooms and 1 bunker room with 10 beds.
              The cards below show the whole villa and the rooms inside it — not separate villas.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ACCOMMODATION.map((acc, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link href={acc.href} className="group block bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-border/50 transition-all hover:-translate-y-1">
                  {/* Card image — desktop only, saves ~150KB per card on mobile */}
                  <div className="h-52 overflow-hidden hidden sm:block" style={{ aspectRatio: '3/2' }}>
                    <img src={acc.img} alt={acc.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" width="1200" height="800" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full mb-3">{acc.tag}</span>
                    <h3 className="text-xl font-display font-bold text-primary mb-1">{acc.title}</h3>
                    <p className="text-sm text-accent font-semibold mb-3">{acc.sub}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{acc.desc}</p>
                    <p className="mt-4 text-sm font-bold text-primary group-hover:text-accent transition-colors">View details →</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      {/* ── Experiences (9 cards) ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">The Virama Experience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Everything is included. No hidden charges, just pure countryside relaxation.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCES.map((exp, i) => (
              <FadeIn key={i} delay={(i % 3) * 0.1}>
                <div className="bg-card p-7 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full group">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <exp.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{exp.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{exp.desc}</p>
                  {exp.href && (
                    <Link href={exp.href} className="text-xs text-accent font-semibold hover:underline mt-2 inline-block">
                      Pool details →
                    </Link>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      {/* ── Pricing Preview (2 cards) ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 bg-accent rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 bg-accent rounded-full blur-[120px] opacity-20" />

        <div className="max-w-5xl mx-auto relative z-10">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-white/80">Private property every day · Couple package includes food · Other stays: food ₹1,200/person · Zero platform fees</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Sun–Friday */}
            <FadeIn delay={0.1}>
              <div className="bg-background text-foreground p-8 rounded-3xl shadow-xl flex flex-col h-full">
                <h3 className="text-2xl font-display font-bold text-primary mb-1">Sun–Friday</h3>
                <p className="text-muted-foreground mb-6 text-sm">Sunday – Friday · Private property</p>
                <div className="border border-border rounded-xl p-4 mb-8 flex-grow">
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-1">Stay Rates</p>
                  <p className="text-3xl font-bold text-primary">₹11,000 <span className="text-base text-muted-foreground font-normal">couple, including food</span></p>
                  <p className="text-sm text-muted-foreground mt-1">3 persons ₹9,300 stay · Groups ₹3,100/person stay</p>
                  <p className="text-sm text-muted-foreground mt-1">Group food: ₹1,200/person additional · Entire property yours</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="w-full text-center py-3.5 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all">
                  Book Sun–Friday
                </a>
              </div>
            </FadeIn>

            {/* Sat–Sunday */}
            <FadeIn delay={0.2}>
              <div className="bg-accent text-accent-foreground p-8 rounded-3xl shadow-xl flex flex-col h-full relative overflow-hidden">
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-white/10 rounded-full" />
                <span className="inline-block bg-white text-accent text-xs font-bold px-3 py-1 rounded-full mb-4 self-start">Most Popular</span>
                <h3 className="text-2xl font-display font-bold mb-1">Saturday Stay</h3>
                <p className="text-accent-foreground/70 mb-6 text-sm">Saturday check-in · Private property</p>
                <div className="border border-accent-foreground/20 rounded-xl p-4 mb-6 flex-grow">
                  <p className="text-xs font-bold text-accent-foreground/60 uppercase tracking-widest mb-1">Entire Property</p>
                  <p className="text-4xl font-bold">₹42,000</p>
                  <p className="text-sm text-accent-foreground/70 mt-1">Up to 20 guests · Exclusive use</p>
                  <p className="text-sm text-accent-foreground/70 mt-1">21–28 guests: ₹2,000/person stay</p>
                  <p className="text-sm text-accent-foreground/70 mt-2">Food additional ₹1,200/person · Min 4 guests</p>
                </div>
                <p className="text-sm text-accent-foreground/70 mb-4">Call <a href="tel:+919886523779" className="font-bold text-accent-foreground underline">+91 9886-523-779</a> for group & corporate rates</p>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="w-full text-center py-3.5 rounded-full bg-white text-accent font-bold hover:bg-white/90 transition-all">
                  Check Saturday Availability
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="text-center">
            <Link href="/pricing" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-primary font-bold hover:bg-accent hover:text-accent-foreground transition-colors shadow-lg">
              See Full Pricing & Group Table
            </Link>
          </div>
        </div>
      </section>

      {/* ── Plan Your Stay ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-2xl mx-auto">
          <FadeIn className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-3">
              Plan Your Stay
            </h2>
            <p className="text-muted-foreground">
              Tell Radha K your preferred dates and group size to confirm your booking.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="bg-card border border-border rounded-2xl p-7 shadow-sm text-center">
              <p className="text-sm text-muted-foreground mb-5">
                Direct bookings have no platform fees. Radha K responds personally.
              </p>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all"
              >
                WhatsApp Radha K to Book →
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Comparison Table ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Virama vs Typical Resort</h2>
            <p className="text-muted-foreground">See why guests choose a real farm stay over a commercial resort.</p>
          </FadeIn>
          <FadeIn>
            <div className="overflow-x-auto rounded-2xl border border-border shadow-lg">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="text-left px-6 py-4 font-bold w-1/4">Feature</th>
                    <th className="text-left px-6 py-4 font-bold">
                      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-accent" />Virama Farm Stay</span>
                    </th>
                    <th className="text-left px-6 py-4 font-bold text-primary-foreground/60">Typical Resort</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr key={i} className={`border-t border-border ${i % 2 === 0 ? "bg-card" : "bg-secondary/20"}`}>
                      <td className="px-6 py-4 font-bold text-primary">{row.feature}</td>
                      <td className="px-6 py-4 text-foreground font-medium">{row.virama}</td>
                      <td className="px-6 py-4 text-muted-foreground">{row.resort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>
      {/* ── Events ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">Events at Virama</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">The full property is yours. Make it a celebration to remember.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EVENTS.map(({ icon: Icon, title, desc }, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link href="/events"
                  className="group block bg-card border border-border rounded-2xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <Icon className="w-7 h-7 text-primary group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/events" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">
              Enquire About Events
            </Link>
          </div>
        </div>
      </section>
      {/* ── Reviews ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <div className="flex justify-center mb-4 text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-7 h-7 fill-current" />)}
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-3">4.8★ · 221 Google Reviews</h2>
            <p className="text-muted-foreground">What guests say about Virama Farm Stay</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 h-full flex flex-col relative">
                  <div className="text-6xl font-display text-accent/20 absolute top-4 left-6 leading-none select-none">"</div>
                  <div className="flex mb-4 text-accent relative z-10 pt-4">
                    {[...Array(rev.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-foreground italic mb-6 relative z-10 flex-grow leading-relaxed">{rev.text}</p>
                  <div className="border-t border-border pt-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-primary">{rev.name}</p>
                      <p className="text-xs text-accent font-semibold">{rev.context}</p>
                    </div>
                    <span className="text-xs font-medium bg-secondary text-primary px-3 py-1 rounded-full">Google Review</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      {/* ── Location ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-primary mb-3">Getting to Virama</h2>
            <p className="text-muted-foreground">45km from Bangalore city centre · ~1 hour drive</p>
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <FadeIn className="h-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-border h-full min-h-[380px]">
                <iframe
                  title="Virama Farm Stay Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5424680205283!2d77.2722678!3d13.001089499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3366de867dab%3A0xec2139fc270d2a4a!2sVirama%20Farm%20Stay!5e0!3m2!1sen!2sin!4v1773390605847!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="space-y-6">
              <div className="flex items-start gap-4 bg-card border border-border rounded-2xl p-6">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary mb-1">Address</p>
                  <address className="not-italic text-muted-foreground leading-relaxed">
                    Sy no 5/2, Thorechannohalli<br />
                    Magadi, Karnataka 562120
                  </address>
                </div>
              </div>
              <div className="bg-card border border-border rounded-2xl p-6">
                <p className="font-bold text-primary mb-3">Driving Directions</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">→</span> 45km from Bangalore city centre</li>
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">→</span> ~1 hour via Mysore Road or Magadi Road</li>
                  <li className="flex items-start gap-2"><span className="text-accent font-bold">→</span> GPS coordinates: 13.0011°N, 77.2723°E</li>
                </ul>
              </div>
              <div className="bg-primary text-primary-foreground rounded-2xl p-6">
                <p className="font-bold mb-3">Call Radha K for Directions</p>
                <a href="tel:+919886523779" className="flex items-center gap-2 text-accent hover:text-white transition-colors text-xl font-bold">
                  <Phone className="w-5 h-5" />+91 9886-523-779
                </a>
                <p className="text-sm text-primary-foreground/70 mt-2">Available 9 AM – 8 PM · Personal assistance on arrival</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      {/* ── FAQ + People Also Ask side by side ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: FAQ */}
            <div>
              <FadeIn className="mb-10">
                <h2 className="text-4xl font-display font-bold text-primary mb-3">Frequently Asked Questions</h2>
                <p className="text-muted-foreground">Everything you need to know before you book.</p>
              </FadeIn>
              <FadeIn>
                <div className="space-y-3">
                  {FAQS.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
                </div>
              </FadeIn>
            </div>
            {/* Right: People Also Ask */}
            <div>
              <FadeIn className="mb-10">
                <h2 className="text-4xl font-display font-bold text-primary mb-3">People Also Ask</h2>
                <p className="text-muted-foreground">Comparing options? Read our <Link href="/farm-stay-near-bangalore" className="underline hover:text-primary transition-colors">guide to choosing a farm stay near Bangalore</Link>.</p>
              </FadeIn>
              <div className="space-y-6">
                {PAA.map((item, i) => (
                  <FadeIn key={i} delay={i * 0.05}>
                    <div className="border-l-4 border-accent pl-6 py-2">
                      <h3 className="font-bold text-primary mb-2">{item.q}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.a}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ── From our blog ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">From our blog</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">Planning guides &amp; insider tips</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to know before you visit — from choosing dates to what to pack.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: "Farm Stay Near Bangalore", slug: "/farm-stay-near-bangalore", tag: "Farm Stay Guide", blurb: "Drive time, prices, rooms, food, activities — rooms, pricing, food, activities and recent guest reviews." },
              { label: "Weekend Getaway", slug: "/blog/weekend-getaway-from-bangalore", tag: "Weekend Guide", blurb: "Why 45km from Bangalore feels worlds away — the best farm weekend itinerary from Friday evening." },
              { label: "Corporate Outing", slug: "/blog/corporate-outing-near-bangalore", tag: "Corporate Guide", blurb: "Full 2-day offsite plan, team-building activities, projector setup and per-person pricing." },
              { label: "Birthday Party", slug: "/blog/birthday-party-near-bangalore", tag: "Events Guide", blurb: "Farm birthday venues near Bangalore — decoration checklist, timeline and complete pricing table." },
              { label: "Pre-Wedding Photoshoot", slug: "/blog/pre-wedding-photoshoot-near-bangalore", tag: "Photoshoot Guide", blurb: "6 scenic backdrops, golden hour windows and how to combine a shoot with an overnight stay." },
              { label: "Pet-Friendly Farm Stay", slug: "/blog/pet-friendly-farm-stay-near-bangalore", tag: "Pet Guide", blurb: "Bring your dog along — open grounds, ₹1,000/pet additional, and clear pet-friendly house rules." },
            ].map(({ label, slug, tag, blurb }) => (
              <FadeIn key={slug}>
                <a href={slug} className="group block bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all p-6">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent mb-3">{tag}</span>
                  <h3 className="font-display font-bold text-primary text-lg mb-2 group-hover:text-accent transition-colors">{label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{blurb}</p>
                  <span className="inline-block mt-4 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">Read guide →</span>
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop&auto=format&q=60"
            alt=""
            className="w-full h-full object-cover"
            width="1200" height="600"
            loading="lazy" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Ready for a Real<br />Farm Getaway?
            </h2>
            <p className="text-xl text-white/80 mb-10 leading-relaxed">
              Book directly with Radha K — no middlemen, no fees.<br />
              Just a WhatsApp message away.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-accent hover:text-white transition-all shadow-xl hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp Radha K to Book
              </a>
              <a
                href="tel:+919886523779"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-white/10 border border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all w-full sm:w-auto justify-center"
              >
                <Phone className="w-5 h-5" />
                Call +91 9886-523-779
              </a>
            </div>
            <p className="mt-8 text-white/60 text-sm">Check-in: 1:00 PM · Check-out: 11:00 AM · Open 365 days</p>
            <p className="mt-3 text-white/45 text-sm">
              <Link href="/farm-stay-near-bangalore" className="hover:text-white/70 transition-colors underline">Farm stay near Bangalore</Link>
              {" · "}
              <Link href="/pricing" className="hover:text-white/70 transition-colors underline">Pricing</Link>
              {" · "}
              <Link href="/stay" className="hover:text-white/70 transition-colors underline">Rooms & accommodation</Link>
              {" · "}
              <Link href="/why-virama" className="hover:text-white/70 transition-colors underline">Facts & quick answers</Link>
            </p>
          </FadeIn>
        </div>
      </section>
      {/* ── Floating Gallery button — mobile only ── */}
      <Link
        href="/gallery"
        aria-label="View photo gallery"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-primary text-white pl-4 pr-5 py-3 rounded-full shadow-2xl hover:bg-accent hover:scale-105 transition-all duration-300 group sm:hidden"
      >
        <Images className="w-5 h-5 shrink-0" />
        <span className="text-sm font-bold tracking-wide">Gallery</span>
      </Link>
    </main>
  );
}
