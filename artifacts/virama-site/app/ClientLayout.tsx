"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SafetyWarningPopup } from "@/components/layout/SafetyWarningPopup";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">
      <SafetyWarningPopup />
      <Navbar />
      <div className="flex-1">{children}</div>
      <WhatsAppFloat />
      <Footer />
    </div>
  );
}
