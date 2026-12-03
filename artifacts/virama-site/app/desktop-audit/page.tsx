import type { Metadata } from "next";
import DesktopAudit from "@/views/DesktopAudit";

export const metadata: Metadata = {
  title: "Core Web Vitals Audit — Virama Farm Stay",
  description: "Internal audit page showing Core Web Vitals optimisations applied to Virama Farm Stay.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DesktopAudit />;
}
