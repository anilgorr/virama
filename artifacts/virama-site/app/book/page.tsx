import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Directly | Virama Farm Stay Near Bangalore",
  description:
    "Book Virama Farm Stay directly with host Radha K on WhatsApp — no platform fees. Check dates, pricing and availability. Also on Airbnb. 45km from Bangalore.",
  alternates: { canonical: "https://virama.in/book" },
  openGraph: {
    title: "Check Availability & Book | Virama Farm Stay Near Bangalore",
    description: "Book with Radha K, no OTA fees. Max 28 guests, 45km from Bangalore. Sun–Friday couple ₹11,000 with food. Saturday stay ₹42,000 up to 20 guests + food.",
    url: "https://virama.in/book",
    type: "website",
  },
};

const AIRBNB_URL =
  process.env.NEXT_PUBLIC_AIRBNB_LISTING_URL ||
  "https://www.airbnb.co.in/rooms/1273768168877249915";

export default function BookPage() {
  return (
    <main className="w-full pt-28 pb-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-3">
            Book Your Stay
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            Contact Radha K directly to confirm your preferred dates
          </p>
          <div className="bg-secondary/50 border border-border rounded-xl px-6 py-4 text-sm text-foreground/80 leading-relaxed max-w-xl mx-auto text-left space-y-1">
            <p>
              Virama Farm Stay is booked directly with host Radha K — message or call{" "}
              <a href="tel:+919886523779" className="font-semibold text-primary hover:underline">+91 98865 23779</a>{" "}
              (9 AM–8 PM) to confirm your dates. Direct bookings have no platform fees. Check-in 1 PM, check-out 11 AM, open 365 days. Virama is also listed on Airbnb.
            </p>
          </div>
        </div>

        <div className="text-center space-y-4">
          <a
            href="https://wa.me/919886523779?text=Hi%20Radha%20K%2C%20I%27d%20like%20to%20confirm%20my%20dates%20at%20Virama"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-xl hover:-translate-y-1"
          >
            WhatsApp Radha K to Book
          </a>

          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            <a
              href="tel:+919886523779"
              className="font-bold text-primary hover:underline"
            >
              Call +91 9886 523 779
            </a>{" "}
            — Radha K responds personally. No booking fees, no middlemen.
          </p>

          <p className="text-muted-foreground text-xs max-w-md mx-auto pt-1">
            Prefer a platform?{" "}
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary"
            >
              We&apos;re also on Airbnb
            </a>
            {" "}(platform fees apply).
          </p>
        </div>
      </div>
    </main>
  );
}
