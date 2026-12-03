"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-4">
          <img src="/logo-white.png" alt="Virama Farm Stay" className="h-16 w-auto" width="200" height="60" />
          <p className="text-primary-foreground/80 leading-relaxed">
            The real farm stay experience near Bangalore. Disconnect from the city and reconnect with nature.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="https://www.instagram.com/virama.farmstay/" aria-label="Follow Virama Farm Stay on Instagram" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/virama.farmstay/" aria-label="Follow Virama Farm Stay on Facebook" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold mb-6">Explore</h3>
          <ul className="space-y-3">
            <li><Link href="/stay" className="text-primary-foreground/80 hover:text-accent transition-colors">The Stay & Amenities</Link></li>
            <li><Link href="/pricing" className="text-primary-foreground/80 hover:text-accent transition-colors">Pricing & Packages</Link></li>
            <li><Link href="/gallery" className="text-primary-foreground/80 hover:text-accent transition-colors">Photo Gallery</Link></li>
            <li><Link href="/events" className="text-primary-foreground/80 hover:text-accent transition-colors">Weddings & Events</Link></li>
            <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">About Virama</Link></li>
            <li><Link href="/why-virama" className="text-primary-foreground/80 hover:text-accent transition-colors">Facts & Quick Answers</Link></li>
            <li><Link href="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold mb-6">Reach Out</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="text-primary-foreground/80">Radha K (Host)</p>
                <a href="tel:+919886523779" className="hover:text-accent block transition-colors">+91 9886 523 779</a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <a href="mailto:anilgorraladaku@gmail.com" className="text-primary-foreground/80 hover:text-accent transition-colors">
                anilgorraladaku@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold mb-6">Location</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-primary-foreground/80 leading-relaxed">
                Sy no 5/2, Thorechannohalli,<br />
                Magadi, Karnataka 562120<br />
                <span className="text-sm mt-2 block text-accent">45km from Bangalore (1 hr drive)</span>
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-primary-foreground/10 text-center text-primary-foreground/60 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Virama Farm Stay. All rights reserved.</p>
        <p>Open 365 days a year</p>
      </div>
    </footer>
  );
}
