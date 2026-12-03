"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/stay", label: "Stay" },
  { href: "/pricing", label: "Pricing" },
  { href: "/events", label: "Events" },
  { href: "/photoshoots", label: "Photoshoots" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/research", label: "Research" },
  { href: "/contact", label: "Contact" },
];

const WA = "https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%20would%20like%20to%20book%20Virama%20Farm%20Stay";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const solid = isScrolled || isMobileOpen || pathname.startsWith("/research");

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 sm:px-6 lg:px-8",
          solid ? "py-3 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50" : "py-4 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            {/*
              Logo — responsive picture element:
              • Transparent navbar (before scroll): logo-white.png — 12 KB, fine as-is
              • Solid navbar (after scroll / mobile menu): logo-dark.png is 147 KB at 1920px
                → serve logo-dark-mobile.webp (25 KB) on ≤767 px
                → serve logo-dark-desktop.webp (32 KB) on wider screens
              Fallback <img> src is the original PNG for browsers without WebP support.
            */}
            <picture>
              {solid && (
                <source
                  media="(max-width: 767px)"
                  srcSet="/logo-dark-mobile.webp"
                  type="image/webp"
                  width={160}
                  height={48}
                />
              )}
              {solid && (
                <source
                  srcSet="/logo-dark-desktop.webp"
                  type="image/webp"
                  width={200}
                  height={60}
                />
              )}
              <img
                src={solid ? "/logo-dark.png" : "/logo-white.png"}
                alt="Virama Farm Stay — Relax. Refresh."
                className="h-10 sm:h-12 w-auto object-contain transition-all duration-300"
                width={solid ? 200 : 180}
                height={solid ? 60 : 54}
                fetchPriority="high"
                loading="eager"
              />
            </picture>
          </Link>

          <nav className="hidden md:flex items-center space-x-7">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  pathname === link.href
                    ? solid ? "text-accent" : "text-white"
                    : solid ? "text-foreground" : "text-white/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5",
                solid ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-white text-primary hover:bg-white/90"
              )}
            >
              <MessageCircle className="w-4 h-4" />
              Book Now
            </a>
          </div>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={cn("md:hidden p-2 rounded-full transition-colors", solid ? "text-primary" : "text-white hover:bg-white/20")}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden overflow-y-auto transition-all duration-300",
          isMobileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="mb-8">
          {/* Mobile menu logo — always dark, always mobile WebP */}
          <picture>
            <source srcSet="/logo-dark-mobile.webp" type="image/webp" width={160} height={48} />
            <img src="/logo-dark.png" alt="Virama Farm Stay" className="h-12 w-auto" width={160} height={48} />
          </picture>
        </div>
        <nav className="flex flex-col space-y-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn("text-2xl font-display font-medium", pathname === link.href ? "text-accent" : "text-primary")}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-8 border-t border-border">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex justify-center items-center gap-2 px-6 py-4 rounded-xl font-semibold bg-primary text-primary-foreground"
            >
              <MessageCircle className="w-5 h-5" />
              Book Now on WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
