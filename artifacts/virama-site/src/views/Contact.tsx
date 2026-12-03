"use client";

import { HeroHeader } from "@/components/ui/HeroHeader";
import { MapPin, Phone, Mail, Map } from "lucide-react";
import { useSeo } from "@/lib/useSeo";
const contactHero = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799.webp";
const contactHeroMobile = "/images/farm-stay-with-swimming-pool-bangalore_1773400662799-mobile.webp";
import { motion } from "framer-motion";

export default function Contact() {
  useSeo({
    title: "Contact Virama Farm Stay — Book Direct with Radha K | Near Bangalore",
    description: "Book Virama Farm Stay directly — call or WhatsApp Radha K at +91 9886-523-779. No booking fees. Sy no 5/2, Thorechannohalli, Magadi, Karnataka 562120. 45km from Bangalore.",
    canonicalPath: "/contact",
  });
  return (
    <main className="w-full pb-24 bg-background">
      <HeroHeader
        title="Get in Touch"
        subtitle="We're here to help you plan your perfect escape."
        imageSrc={contactHero}
        mobileSrc={contactHeroMobile}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card p-8 rounded-2xl shadow-md border border-border hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Call Radha K</h3>
              <p className="text-muted-foreground mb-4">Available 9 AM to 8 PM</p>
              <a href="tel:+919886523779" className="text-xl font-medium text-foreground hover:text-accent block transition-colors">+91 9886 523 779</a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-md border border-border hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-4">We reply within 24 hours</p>
              <a href="mailto:anilgorraladaku@gmail.com" className="text-lg font-medium text-foreground hover:text-accent break-all transition-colors">
                anilgorraladaku@gmail.com
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-md"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">
                Sy no 5/2, Thorechannohalli,<br />
                Magadi, Karnataka 562120
              </p>
              <a 
                href="https://maps.google.com/?q=13.0011, 77.2723" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-bold hover:text-white transition-colors"
              >
                <Map className="w-4 h-4" /> Open in Google Maps
              </a>
            </motion.div>
          </div>

          {/* Map Embed Container */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="h-full min-h-[500px] w-full bg-secondary rounded-2xl overflow-hidden shadow-lg border border-border relative group"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5424680205283!2d77.2722678!3d13.001089499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3366de867dab%3A0xec2139fc270d2a4a!2sVirama%20Farm%20Stay!5e0!3m2!1sen!2sin!4v1773400797001!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Virama Farm Stay Location"
                className="w-full h-full"
              />
            </motion.div>
          </div>
          
        </div>
      </div>
    </main>
  );
}
