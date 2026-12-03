"use client";

import Link from "next/link";
import { MapPin, Phone, MessageCircle, Star, ChevronRight, Clock, Check } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
const farmPathImg = "/images/Gazebo-washroom-virama-farm-stay_1773400190782.webp";
const farmWideImg = "/images/farm-stay-wide-virama.webp";
const poolImg = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799.webp";
const farmEntranceImg = "/images/farm-stay-entrance_1773400174119.webp";
const farmStairsImg = "/images/farm-stay-bangalore_1773400177306.webp";
const foodImg = "/images/farm-stay-food_1773400107822.webp";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore#post",
      "headline": "Pet-Friendly Farm Stay Near Bangalore — Dogs Welcome at Virama",
      "description": "Bring your dog to Virama Farm Stay — 3 acres of open farm space, ₹1,000 per pet, private pool (humans only), bonfire every night. Best pet-friendly stay near Bangalore. 45km away.",
      "url": "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore",
      "datePublished": "2025-03-15",
      "dateModified": "2026-03-14",
      "author": { "@type": "Person", "name": "Radha K", "url": "https://virama.in/about" },
      "publisher": { "@type": "Organization", "name": "Virama Farm Stay", "url": "https://virama.in", "logo": { "@type": "ImageObject", "url": "https://virama.in/logo-dark.png" } },
      "image": "https://virama.in/images/og-virama-farm-stay.jpg",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore" },
      "about": { "@id": "https://virama.in/#business" },
      "keywords": ["pet friendly farm stay near Bangalore", "dog friendly stay Bangalore", "farm stay dogs welcome Karnataka"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://virama.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://virama.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "Pet-Friendly Farm Stay Near Bangalore", "item": "https://virama.in/blog/pet-friendly-farm-stay-near-bangalore" }
      ]
    }
  ]
};

const QUICK_FACTS = [
  ["Location", "Thorechannohalli, Magadi Taluk, Karnataka 562120"],
  ["Distance from Bangalore", "45km · ~1 hour via Mysore Road or Magadi Road"],
  ["Pet policy", "₹1,000/pet · not in pool or on beds"],
  ["Space for dogs", "3 acres of open farm · 4,000 trees to explore"],
  ["Leash requirement", "No mandatory leash rule on the property grounds"],
  ["Size restriction", "None — all breeds welcome"],
  ["Indoor access", "Dogs allowed in outdoor areas of rooms"],
  ["Pool access for dogs", "Pool is for human guests — dogs have the farm"],
  ["Host", "Radha K — personally welcomes pets at every stay"],
  ["Google rating", "4.8★ · 217 reviews"],
  ["Saturday price", "₹42,000 stay for up to 20 guests (min 4); 21–28 guests: ₹2,000/person stay. Food ₹1,200/person extra"],
  ["Sun–Friday price", "Couple ₹11,000 including food for 2; groups of 3–28: ₹3,100/person stay + ₹1,200/person food"],
  ["Direct booking", "+91 9886-523-779 · WhatsApp Radha K"],
];

const TREES = [
  { name: "Areca Nut (Supari)", count: "1,000+", note: "Tall, straight rows — natural corridors dogs love to sprint through." },
  { name: "Melia Dubia", count: "500+", note: "Fast-growing canopy trees — dense shade, cool microclimate underneath." },
  { name: "Teak", count: "200+", note: "Thick-trunked, open-spaced — good for dogs to investigate and rest under." },
  { name: "Mahogany", count: "100+", note: "Dense leaf litter — a sensory treasure trove for any dog." },
  { name: "Jackfruit, Coconut, Banana, Guava", count: "Mixed", note: "Fruit trees — fallen fruit on the ground, rich smells, shaded spots." },
  { name: "Lemon, Drumstick, Neem", count: "Mixed", note: "Aromatic plants — the scent profile alone makes dogs visibly animated." },
];

const PACKING_LIST = [
  { item: "Your dog's regular food", reason: "The farm does not provide pet food. Bring enough for the full stay." },
  { item: "Travel bowl (water + food)", reason: "Collapsible bowls work well. Water is available throughout the property." },
  { item: "Familiar blanket or bed", reason: "Familiar smells help dogs settle in a new environment overnight." },
  { item: "Favourite toy", reason: "Open space + familiar toy = one extremely tired, happy dog by evening." },
  { item: "Poop bags", reason: "Clean up after your dog on the farm paths and lawn areas." },
  { item: "Leash (for travel + arrival)", reason: "Keep your dog leashed for the drive and first 15 minutes at the property." },
  { item: "Tick & flea prevention", reason: "Apply 48 hours before arrival. Farm environments mean more exposure than city parks." },
  { item: "Towel for your dog", reason: "After a morning walk through dew-wet grass, dogs will be damp and muddy." },
];

const TIPS = [
  { tip: "Mention your dog when booking", detail: "Let Radha K know your dog's breed and size when you confirm. She can prepare accordingly and make sure your group has the right room allocation." },
  { tip: "Do a slow perimeter walk on arrival", detail: "Walk the full farm boundary with your dog on leash for the first 20 minutes. This lets them map the space before you let them roam. Calmer dogs settle faster after this." },
  { tip: "Keep dogs away from the kitchen area", detail: "Out of courtesy to the cook and kitchen helpers, keep your dog away from the main kitchen entrance and food preparation areas." },
  { tip: "Morning walks are best", detail: "The farm is coolest and quietest between 6:30–8:30am. Take your dog for a walk before breakfast — they will be calmer for the rest of the day." },
  { tip: "Watch for snakes in monsoon season", detail: "Karnataka farms see more snake activity June–September. Keep an eye on your dog in the undergrowth during this period, particularly at dawn and dusk." },
  { tip: "Bring enough food for an extra day", detail: "If plans change and you extend, you do not want to run out of your dog's specific food. There are no pet stores close to the farm." },
];

const ACTIVITIES_FOR_YOU = [
  { icon: "🏊", title: "24hr Sand-Filtered Pool", body: "Virama's sand-filtered pool is open all day and night. While your dog enjoys the farm, you can spend the afternoon in the pool — no timeslots, no shared access with other guests on a weekend booking." },
  { icon: "🔥", title: "Complimentary Bonfire Every Evening", body: "Set up in the farm every evening at no extra charge. Your dog will likely settle near the fire — most dogs are drawn to bonfires. It becomes a naturally communal moment for the whole group." },
  { icon: "📽️", title: "Outdoor Projector / Movie Night", body: "Enjoy a movie night with the outdoor projector." },
  { icon: "🪢", title: "5 Rope Activities", body: "Challenge stations across the farm. Your dog will probably try to join in. Some activities work better with a dog running alongside." },
  { icon: "🏓", title: "Foosball and Badminton", body: "Indoor foosball and outdoor badminton. Dogs are generally fine nearby for badminton. Keep them clear of the foosball table." },
];

const REVIEWS = [
  { name: "Bhavani KC", date: "February 2025", stars: 5, text: "Virama farm stay is an amazing place. The ambience they have created is so calming and refreshing. The host was very very sweet, cooperative and very helpful. Brought our dog and Radha K was absolutely welcoming." },
  { name: "Sachin Jayasheel Chavadi", date: "December 2024", stars: 5, text: "The best place for a relaxing family outing. Good food, clean rooms, friendly service and far from all the hustle and bustle of city life. Our dogs loved the open space." },
  { name: "Sanjana KS", date: "January 2025", stars: 5, text: "Loved our stay here! Completely relaxing, everything was taken care of. Pool area is beautiful and the food is great! A 10/10 experience. Pet friendly and stress-free." },
  { name: "Kiran Raju", date: "October 2024", stars: 5, text: "The farm is genuinely beautiful — 3 acres of trees, very peaceful. Brought our Labrador and she had the time of her life running through the areca rows. Highly recommend for pet owners." },
  { name: "Ananya T", date: "March 2025", stars: 5, text: "Perfect weekend escape from Bangalore. Our dog could finally run free without us worrying. 3 acres is no joke — she was exhausted and happy by evening. The pool and bonfire made it perfect for us too." },
];

const FAQS = [
  { q: "Is there a pet friendly farm stay near Bangalore?", a: "Yes. Virama Farm Stay in Magadi Taluk, Karnataka is a pet friendly farm stay located 45km from Bangalore. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food. Rated 4.8 stars across 217 Google reviews." },
  { q: "Is Virama Farm Stay dog friendly?", a: "Yes. ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." },
  { q: "What is the pet policy at Virama Farm Stay?", a: "₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food." },
  { q: "How much space is available for dogs at Virama Farm Stay?", a: "3 acres of open farm space with 4,000 trees — Areca Nut rows, Melia Dubia canopy, Mahogany grove, Teak, Lemon and fruit plants. This is genuine open farm land, not a small garden or a designated pet corner." },
  { q: "How far is Virama Farm Stay from Bangalore for a pet friendly weekend?", a: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. Close enough for a stress-free Friday evening departure." },
  { q: "What should I bring for my dog to Virama Farm Stay?", a: "Bring your dog's food, travel bowl, familiar blanket or bed, favourite toy, poop bags, leash for the drive and initial arrival, and tick/flea prevention applied 48 hours before (farm environments mean more exposure than city parks)." },
];

const TOC = [
  { href: "#problem", label: "Why most 'pet friendly' stays fall short" },
  { href: "#quick-facts", label: "Pet friendly facts at a glance" },
  { href: "#space", label: "What the space looks like for dogs" },
  { href: "#trees", label: "The trees — why dogs love them" },
  { href: "#guest-experience", label: "What guests and their dogs experience" },
  { href: "#packing", label: "What to pack for your dog" },
  { href: "#tips", label: "Tips for a smooth trip" },
  { href: "#activities", label: "Activities (for you, while your dog explores)" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-to-book", label: "How to book" },
  { href: "#faq", label: "Frequently asked questions" },
];

export default function PetFriendlyFarmStayNearBangalore() {
  useSeo({
    title: "Pet-Friendly Farm Stay Near Bangalore — Dogs Welcome | Virama",
    description: "Bring your dog to Virama Farm Stay — 3 acres of open farm space, ₹1,000 per pet, private pool (humans only), bonfire every night. Best pet-friendly stay near Bangalore. 45km away.",
    canonicalPath: "/blog/pet-friendly-farm-stay-near-bangalore",
    schema: SCHEMA,
  });
  return (
    <main className="w-full bg-background min-h-screen">
      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img loading="eager"
          src={farmPathImg}
          alt="Nature walk path at Virama Farm Stay near Bangalore — 3 acres of open farm with Areca Nut rows in Magadi Taluk Karnataka, pet friendly farm stay"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high" decoding="async"
          width="1920" height="1080"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        <div className="relative z-10 h-full flex flex-col justify-end max-w-4xl mx-auto px-4 sm:px-6 pb-10">
          <nav className="flex items-center gap-1.5 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/50 truncate">Pet Friendly Farm Stay Near Bangalore</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4 w-fit">
            Pet Friendly Travel Guide
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Pet Friendly Farm Stay Near Bangalore:<br className="hidden sm:block" /> The Complete Guide for Dog Owners
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <Link href="/about" className="font-medium text-white hover:underline transition-colors">By Radha K, Virama Farm Stay</Link>
            <span>·</span>
            <time dateTime="2025-03-15">March 15, 2025</time>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 8 min read</span>
          </div>
        </div>
      </div>

      {/* Rating bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8 / 5 · 217 Google Reviews</span>
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> 45km from Bangalore</span>
          <span>🐾 Dogs Welcome · ₹1,000/pet</span>
          <span>🌳 3 Acres · 4,000 Trees</span>
          <span>🏊 24hr Pool</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-start">

          <article className="min-w-0">

            {/* Intro */}
            <div className="mb-10">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
                A pet-friendly farm stay near Bangalore gives dogs 3 acres of open farmland to run freely —
                not a leash-only corner. <strong>Virama Farm Stay in Magadi Taluk</strong> (45km) welcomes
                dogs at ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds.
                Please bring your own pet food. Rated 4.8★ by 217 guests.
              </p>
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-4 font-serif">
                What dog owners actually want is a property where the dog is a welcome guest — not a liability
                to be managed. <strong>Virama Farm Stay</strong> in Magadi Taluk, Karnataka, 45km from Bangalore,
                is one of the few farm stays near Bangalore that is genuinely pet friendly. ₹1,000 per pet.
                Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.
              </p>
            </div>

            {/* Pet Policy Box */}
            <div className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <h2 className="font-semibold text-gray-900 mb-3 text-base">Our Pet Policy — The Short Version</h2>
              <ul className="space-y-1.5 text-sm text-gray-700">
                <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">•</span><span>₹1,000 per pet, any breed, any size</span></li>
                <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">•</span><span>Full run of 3 fenced acres — no leash required</span></li>
                <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">•</span><span>Not allowed in the swimming pool or on the beds</span></li>
                <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">•</span><span>Pet food not provided — bring your own</span></li>
                <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">•</span><span>Mention your dog's breed and size when booking on WhatsApp</span></li>
              </ul>
            </div>

            {/* Section 1 — The problem */}
            <section id="problem" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Why Most "Pet Friendly" Stays Near Bangalore Fall Short
              </h2>
              <p className="text-muted-foreground mb-6">
                Search for "pet friendly stays near Bangalore" and you will find dozens of options. Most of them
                share the same reality once you arrive:
              </p>
              <div className="space-y-4">
                {[
                  { problem: "The designated pet zone", detail: "A small patch of lawn, often near the parking area, where your dog is technically allowed to exist. Not the pool area, not the dining lawn, not the garden in front of the rooms." },
                  { problem: "The hidden fee", detail: "A 'pet surcharge' of ₹500–₹2,000 per night revealed at check-in or in the fine print. Sometimes refundable, sometimes not." },
                  { problem: "The indoor restriction", detail: "Your dog cannot enter any indoor area — not even the room corridor. On a rainy evening or a cold morning, this makes the stay stressful rather than relaxing." },
                  { problem: "The leash rule", detail: "'Dogs must be on leash at all times on the property.' On a farm, this eliminates most of what makes a farm trip worthwhile for a dog." },
                  { problem: "The size restriction", detail: "'Small dogs only' or 'up to 10kg.' Labradors, Golden Retrievers, Indie dogs, German Shepherds — often simply turned away." },
                ].map((item) => (
                  <div key={item.problem} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="text-destructive font-bold text-lg flex-shrink-0 mt-0.5">✗</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{item.problem}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-5 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-primary">Virama Farm Stay does not operate this way.</strong> Dogs are
                  welcome as guests, with 3 acres of real open space and a host who means it when she says pets are welcome.
                </p>
              </div>
            </section>

            {/* Section 2 — Quick facts */}
            <section id="quick-facts" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Virama Farm Stay — Pet Friendly Facts at a Glance
              </h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <caption className="sr-only">Virama Farm Stay Pet Friendly Key Facts</caption>
                  <tbody>
                    {QUICK_FACTS.map(([label, value], i) => (
                      <tr key={label} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <th className="py-3 px-5 text-left font-semibold text-primary w-2/5 align-top border-b border-border">
                          {label}
                        </th>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* WA CTA 1 */}
              <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Bringing your dog? Let Radha K know.</p>
                  <p className="text-sm text-muted-foreground">WhatsApp with your dog's breed and size when booking.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
              </div>
            </section>

            {/* Section 3 — Space */}
            <section id="space" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                What the Space Actually Looks Like for Dogs
              </h2>
              <figure>
                <img src={farmWideImg}
                  alt="Wide view of 3-acre farm at Virama Farm Stay near Bangalore — open space for dogs, 4,000 trees in Magadi Taluk Karnataka"
                  className="w-full h-64 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="512" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  3 acres of open farm land — not a garden, not a designated pet corner.
                </figcaption>
              </figure>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Virama Farm Stay sits on 3 acres of working farm land in Thorechannohalli, Magadi Taluk. The
                  property is not landscaped like a resort — it is a real working farm with tree rows, open grass
                  patches, stone pathways, natural boulders and fruit trees.
                </p>
                <p>
                  For a dog, this means: varied terrain, multiple smells per square metre, natural shade in most
                  areas, fallen fruit, leaf litter, soil (not concrete), and enough space to sprint at full speed
                  without hitting a fence for 200+ metres.
                </p>
                <p>
                  The boundaries of the farm are fenced — your dog cannot wander off the property. Within the
                  property, the space is genuinely open. Most dogs that come to Virama spend the first hour
                  at a near-constant sprint and the rest of the trip in a relaxed, settled state.
                </p>
              </div>
            </section>

            {/* Section 4 — Trees */}
            <section id="trees" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                The Trees — Why Dogs Love Them
              </h2>
              <figure>
                <img src={farmStairsImg}
                  alt="Areca Nut tree rows at Virama Farm Stay near Bangalore — open corridors ideal for walking dogs on a pet friendly farm stay"
                  className="w-full h-56 object-cover rounded-2xl mb-2" loading="lazy" width="800" height="448" />
                <figcaption className="text-xs text-muted-foreground text-center mb-6">
                  Areca Nut rows — long natural corridors dogs love to sprint through.
                </figcaption>
              </figure>
              <p className="text-muted-foreground mb-6">
                The 4,000 trees on the property are not decorative. They are a working plantation with dense
                planting, varied species and an active ecosystem. Here is what your dog will actually encounter:
              </p>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="py-3 px-5 text-left font-semibold">Tree species</th>
                      <th className="py-3 px-5 text-left font-semibold">Count</th>
                      <th className="py-3 px-5 text-left font-semibold">Why dogs love it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TREES.map((t, i) => (
                      <tr key={t.name} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                        <td className="py-3 px-5 font-semibold text-primary border-b border-border">{t.name}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border whitespace-nowrap">{t.count}</td>
                        <td className="py-3 px-5 text-muted-foreground border-b border-border">{t.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 5 — Guest experience */}
            <section id="guest-experience" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                What Guests and Their Dogs Experience
              </h2>
              <div className="space-y-5">
                {[
                  { time: "Morning", experience: "Dogs wake up to birdsong and open farm smells. A pre-breakfast walk through the Areca Nut rows takes 20–30 minutes. Most dogs are visibly energised — ears up, tail active, nose working constantly." },
                  { time: "Daytime", experience: "Open farm exploration, supervised or independent. Some dogs discover the rock boulders near the pool and spend an hour investigating. Others plant themselves in the shade of the Melia Dubia canopy." },
                  { time: "Evening / Bonfire", experience: "Dogs tend to naturally settle near the bonfire. Most are exhausted from the day and curl up near the group. It is one of the more naturally peaceful moments of any farm stay." },
                  { time: "Night", experience: "Cool Karnataka farm nights — significantly cooler than Bangalore. Dogs sleep deeply. Most owners report this as the best sleep their dog has had in months." },
                ].map((item) => (
                  <div key={item.time} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent w-20 flex-shrink-0 pt-0.5">{item.time}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.experience}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6 — Packing list */}
            <section id="packing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                What to Pack for a Farm Stay with Your Dog
              </h2>
              <div className="space-y-3">
                {PACKING_LIST.map((item) => (
                  <div key={item.item} className="flex gap-4 p-4 rounded-xl bg-card border border-border">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-primary text-sm">{item.item}</span>
                      <span className="text-muted-foreground text-sm"> — {item.reason}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 7 — Tips */}
            <section id="tips" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Tips for a Smooth Pet Friendly Farm Stay
              </h2>
              <div className="space-y-4">
                {TIPS.map((item, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1 text-sm">{item.tip}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8 — Activities for you */}
            <section id="activities" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                Activities at Virama (For You, While Your Dog Explores)
              </h2>
              <p className="text-muted-foreground mb-8">
                While your dog works through 3 acres of farm smells, here is what Virama offers for you.
              </p>
              <figure>
                <img src={poolImg}
                  alt="Gazebo beside the 24hr sand-filtered pool at Virama Farm Stay near Bangalore — pet friendly farm stay in Magadi Taluk Karnataka"
                  className="w-full h-56 object-cover rounded-2xl mb-6" loading="lazy" width="800" height="448" />
              </figure>
              <div className="space-y-4">
                {ACTIVITIES_FOR_YOU.map((a) => (
                  <div key={a.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{a.icon}</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{a.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{a.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 9 — Pricing */}
            <section id="pricing" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                Pricing for a Pet Friendly Stay at Virama
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Sun–Friday · Private Stay", price: "₹11,000", unit: "couple package · food included for 2", perks: ["One private villa", "Groups 3–28: ₹3,100/person stay + ₹1,200/person food", "₹1,000/pet · not in pool or on beds"] },
                  { label: "Saturday · Private Stay", price: "₹42,000", unit: "stay for up to 20 guests (min 4)", perks: ["21–28 guests: ₹2,000/person stay", "Food additional ₹1,200/person", "₹1,000/pet · not in pool or on beds"], highlight: true },
                ].map((card) => (
                  <div key={card.label}
                    className={`rounded-2xl p-6 border flex flex-col gap-3 ${card.highlight ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
                    <p className={`text-xs font-semibold uppercase tracking-widest ${card.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{card.label}</p>
                    <p className={`font-display text-3xl font-bold ${card.highlight ? "text-primary-foreground" : "text-primary"}`}>{card.price}</p>
                    <p className={`text-sm ${card.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{card.unit}</p>
                    <ul className="space-y-1.5 mt-1">
                      {card.perks.map((p) => (
                        <li key={p} className={`flex items-start gap-2 text-sm ${card.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                          <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center">
                🐾 ₹1,000 per pet. Pets are not allowed in the swimming pool or on the beds. Please bring your own pet food.
              </p>

              {/* WA CTA 2 */}
              <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Coming with your dog?</p>
                  <p className="text-sm text-muted-foreground">WhatsApp Radha K — mention breed and size when booking.</p>
                </div>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> WhatsApp to Book
                </a>
              </div>
            </section>

            {/* Section 10 — How to book */}
            <section id="how-to-book" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
                How to Book a Pet Friendly Stay at Virama
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "WhatsApp Radha K", body: "Message +91 9886-523-779 with your preferred dates and a note about your dog (breed, size, temperament). No booking platform, no fees." },
                  { step: "2", title: "Confirm group size and dates", body: "Radha K will confirm availability and room allocation. Weekend bookings fill up early — book at least 2 weeks in advance for Sat–Sun stays." },
                  { step: "3", title: "Pay a partial advance", body: "A partial advance secures the booking. Balance is paid at check-in. No cancellation fee for reasonable advance notice." },
                  { step: "4", title: "Share directions with your group", body: "Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120. GPS: 13.0978°N, 77.3933°E. Free on-site parking for 10+ vehicles." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">{item.step}</span>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WA CTA 3 */}
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">Book directly — no OTA fees</p>
                  <p className="text-sm text-muted-foreground">Call or WhatsApp Radha K on +91 9886-523-779</p>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <a href={WA} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md whitespace-nowrap">
                    <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                  </a>
                  <a href="tel:+919886523779"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full font-semibold text-sm hover:bg-primary/5 transition-colors whitespace-nowrap">
                    <Phone className="w-4 h-4" /> Call Radha K
                  </a>
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
                What Guests (and Their Dogs) Say
              </h2>
              <p className="text-muted-foreground mb-8">4.8★ across 217 Google reviews.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {REVIEWS.map((r) => (
                  <div key={r.name} className="p-5 rounded-2xl bg-card border border-border flex flex-col gap-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: r.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-foreground leading-relaxed italic">"{r.text}"</p>
                    <div className="text-xs text-muted-foreground font-medium">— {r.name} · <time>{r.date}</time></div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="mb-14">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="p-5 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-primary mb-2">{faq.q}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Final CTA */}
            <div className="rounded-2xl bg-primary text-primary-foreground p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
              <div>
                <h3 className="font-display text-xl font-bold mb-1">Your dog deserves a farm holiday too.</h3>
                <p className="text-primary-foreground/80 text-sm">Book directly with Radha K — dogs allowed at ₹1,000/pet, no booking fees.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-full font-semibold text-sm hover:bg-white/90 transition-colors shadow-md whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <Link href="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/40 text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary-foreground/10 transition-colors whitespace-nowrap">
                  See Pricing
                </Link>
              </div>
            </div>

            {/* Related links */}
            <div className="border-t border-border pt-8">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">Explore Virama</p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Farm Stay Guide", "/blog/best-farm-stay-near-bangalore"],
                  ["Birthday Party Guide", "/blog/birthday-party-near-bangalore"],
                  ["Pre-Wedding Shoot Guide", "/blog/pre-wedding-photoshoot-near-bangalore"],
                  ["Weekend Getaway Guide", "/blog/weekend-getaway-from-bangalore"],
                  ["Corporate Outing Guide", "/blog/corporate-outing-near-bangalore"],
                  ["Stay", "/stay"],
                  ["Pricing", "/pricing"],
                  ["Events", "/events"],
                  ["Gallery", "/gallery"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <Link key={href} href={href}
                    className="text-sm px-4 py-2 rounded-full border border-border bg-card text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* Sticky sidebar TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl bg-card border border-border p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">In this guide</p>
              <nav className="space-y-2">
                {TOC.map((item) => (
                  <a key={item.href} href={item.href}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1 border-l-2 border-transparent hover:border-primary pl-3">
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-5 border-t border-border">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors">
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <div className="mt-3 text-center text-xs text-muted-foreground">
                  <a href="tel:+919886523779" className="hover:text-primary transition-colors">+91 9886-523-779</a>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
