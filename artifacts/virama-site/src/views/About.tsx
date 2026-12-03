"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Star, Leaf, Heart, Users } from "lucide-react";
import { useSeo } from "@/lib/useSeo";

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20know%20more%20about%20Virama%20Farm%20Stay";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://virama.in/about#webpage",
  "url": "https://virama.in/about",
  "name": "About Virama Farm Stay — Radha K, Host & Founder",
  "description": "Virama Farm Stay was founded by Radha K in Thorechannohalli, Magadi, Karnataka. A 3-acre private farm stay 45km from Bangalore with 4,000 trees, 24hr pool, and home-cooked meals.",
  "about": {
    "@type": "Resort",
    "@id": "https://virama.in/#resort"
  },
  "author": {
    "@type": "Person",
    "name": "Radha K",
    "jobTitle": "Founder & Host, Virama Farm Stay",
    "telephone": "+919886523779",
    "email": "anilgorraladaku@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Sy no 5/2, Thorechannohalli",
      "addressLocality": "Magadi",
      "addressRegion": "Karnataka",
      "postalCode": "562120",
      "addressCountry": "IN"
    }
  }
};

export default function About() {
  useSeo({
    title: "About Virama Farm Stay — Radha K, Host & Founder | Near Bangalore",
    description: "Meet Radha K, founder of Virama Farm Stay near Bangalore. A 3-acre private farm in Thorechannohalli, Magadi — 4,000 trees, 24hr pool, and home-cooked meals. Rated 4.8★ across 217 reviews.",
    canonicalPath: "/about",
    schema: SCHEMA,
  });

  return (
    <main className="w-full pb-24 bg-background">

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-4">About Virama</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-6">
            A Real Farm Stay, Built by Someone Who Actually Lives on the Land
          </h1>
          <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
            Virama is a 3-acre private farm stay in Thorechannohalli, Magadi, 45km from Bangalore.
            It was built not as a hotel project, but as a working farm that opened its gates to guests.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm">
            <span className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8★ · 217 Google Reviews
            </span>
            <span className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
              <Leaf className="w-4 h-4 text-accent" /> 3 Acres · 4,000 Trees
            </span>
            <span className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
              <Users className="w-4 h-4 text-accent" /> Up to 20 Guests
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Radha K section */}
        <section className="mt-20 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Your Host</p>
              <h2 className="font-display text-3xl font-bold text-primary mb-6">Radha K</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                Radha K is the founder and full-time host of Virama Farm Stay. She manages every booking personally — there is no third-party team, no booking manager, no front desk. When you call or WhatsApp to book, you speak directly to Radha K.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                The farm in Thorechannohalli, Magadi Taluk was her family's agricultural land — 3 acres planted with Areca Nut, Melia Dubia, Mahogany, Teak, Lemon and Jackfruit trees over many years. Opening it as a farm stay was a deliberate decision to share the land with people from Bangalore who rarely get to experience what a real Karnataka farm looks and feels like.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Radha K oversees every aspect of the stay — the food prepared by the in-house cook, the maintenance of the pool, the firewood for the bonfire, the cleanliness of the rooms. The 4.8-star rating across 217 Google reviews reflects that personal involvement.
              </p>
              <div className="space-y-3">
                <a href="tel:+919886523779" className="flex items-center gap-3 text-foreground hover:text-accent transition-colors">
                  <Phone className="w-5 h-5 text-accent shrink-0" />
                  <span className="font-medium">+91 9886 523 779</span>
                  <span className="text-muted-foreground text-sm">(available 9 AM – 8 PM)</span>
                </a>
                <a href="mailto:anilgorraladaku@gmail.com" className="flex items-center gap-3 text-foreground hover:text-accent transition-colors">
                  <Mail className="w-5 h-5 text-accent shrink-0" />
                  <span className="font-medium">anilgorraladaku@gmail.com</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <address className="not-italic text-foreground font-medium leading-relaxed">
                    Sy no 5/2, Thorechannohalli,<br />
                    Magadi, Karnataka 562120
                  </address>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-primary text-lg mb-3 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-accent" /> What Guests Say About Radha K
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Bhavani KC", date: "February 2025", text: "The host was very very sweet, cooperative and very helpful." },
                    { name: "Priya M", date: "November 2024", text: "Radha K was incredibly warm and attentive throughout." },
                    { name: "Ananya T", date: "March 2025", text: "The cook's rasam is unforgettable. Someone clearly cared about the food." },
                  ].map((r) => (
                    <div key={r.name} className="border-l-2 border-accent pl-4">
                      <p className="text-sm text-muted-foreground italic mb-1">"{r.text}"</p>
                      <p className="text-xs font-semibold text-primary">{r.name} · <time>{r.date}</time></p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary text-primary-foreground rounded-2xl p-6">
                <p className="font-semibold mb-1">Open 365 days a year</p>
                <p className="text-primary-foreground/70 text-sm mb-4">Check-in 1:00 PM · Check-out 11:00 AM</p>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent text-white font-bold px-5 py-3 rounded-full hover:bg-accent/90 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Radha K
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* The Farm */}
        <section className="mb-20 border-t border-border pt-16">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">The Property</p>
          <h2 className="font-display text-3xl font-bold text-primary mb-6">The Farm: 3 Acres, 4,000 Trees</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted-foreground leading-relaxed">
            <div>
              <p className="mb-4">
                The farm is planted with Areca Nut rows, Melia Dubia stands, Mahogany, Teak, Lemon, Jackfruit and Coconut trees. Walking through the property — especially early morning — feels genuinely like being inside a forest, not a manicured resort garden.
              </p>
              <p className="mb-4">
                The 24-hour sand-filtered pool sits in the middle of the property with a gazebo beside it. The bonfire area is set in the open farm, surrounded by trees. The rope activity stations are spread across the property. Rooms are on two floors — 5 king-size AC rooms and 1 ten-bed bunker room.
              </p>
            </div>
            <div>
              <p className="mb-4">
                The in-house cook prepares breakfast, lunch, high tea and dinner fresh every day — South Indian (idli, dosa, rasam, sambhar) or North Indian (roti, dal, sabzi) depending on the group's preference. Guests consistently cite the food as one of the highlights of the stay.
              </p>
              <p className="mb-4">
                Virama is 45km from Bangalore city centre via Mysore Road or Magadi Road — approximately a 1-hour drive. GPS coordinates: 13.0978°N, 77.3933°E. Thorechannohalli, Magadi Taluk, Karnataka 562120.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="mb-20 bg-secondary rounded-3xl p-10 border border-border">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Our Philosophy</p>
          <h2 className="font-display text-3xl font-bold text-primary mb-6">Why We Do This</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-5">
            Most Bangalore residents have never spent a night on a real working farm. They know farms from pictures — not from the sound of the Areca Nut plantation at dusk, or the smell of fresh rasam in the morning, or the way a bonfire changes a group's conversation after 9 PM.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-5">
            Virama exists to give that experience to people who live 45km away but have never had access to it. The farm is genuinely productive — it is not a set-piece. The trees you walk through are real plantation trees, not ornamental plantings. The food is cooked by someone who has been cooking this way for years.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We keep the property exclusive-use because we believe the best farm stay experience happens when your group has the whole place to themselves — not when you share a pool timeslot with strangers.
          </p>
        </section>

        {/* FAQs */}
        <section className="mb-20 border-t border-border pt-16">
          <h2 className="font-display text-2xl font-bold text-primary mb-8">Common Questions</h2>
          <dl className="space-y-6">
            {[
              {
                q: "How do I book a stay at Virama?",
                a: "Call or WhatsApp Radha K directly at +91 9886-523-779. There are no booking fees and no third-party platform — you book directly with the host. She will confirm availability, share details for the date you want, and answer any questions.",
              },
              {
                q: "Is Virama Farm Stay open year-round?",
                a: "Yes. Virama is open 365 days a year. Check-in is at 1:00 PM and check-out is at 11:00 AM. All stays are private property — your group gets the entire farm exclusively. See the pricing page for rates.",
              },
              {
                q: "What is the capacity?",
                a: "Up to 28 guests. The property has 5 king-size AC rooms and 1 ten-bed bunker room across two floors. All bookings are for exclusive property use.",
              },
              {
                q: "Can I visit Virama for a day trip?",
                a: "Virama is primarily a stay destination — overnight guests get the full experience including the bonfire and morning on the farm. Day visits are not the standard offering. Contact Radha K to discuss options.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="bg-card rounded-xl p-6 border border-border shadow-sm">
                <dt className="font-bold text-primary mb-2">{q}</dt>
                <dd className="text-muted-foreground leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* CTA */}
        <section className="text-center border-t border-border pt-16">
          <h2 className="font-display text-3xl font-bold text-primary mb-4">Ready to Visit?</h2>
          <p className="text-muted-foreground mb-8 text-lg">Speak directly with Radha K to plan your stay.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <Link href="/stay" className="hover:text-primary transition-colors">The Stay & Rooms</Link>
            <span>·</span>
            <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
            <span>·</span>
            <Link href="/events" className="hover:text-primary transition-colors">Weddings & Events</Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </section>

      </div>
    </main>
  );
}
