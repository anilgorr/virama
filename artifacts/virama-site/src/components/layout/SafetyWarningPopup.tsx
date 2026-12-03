"use client";

import { useEffect, useState } from "react";
import { Ban, Cannabis, Cigarette, Pill, Syringe } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const DISMISSED_KEY = "virama-safety-warning-dismissed";

export function SafetyWarningPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(sessionStorage.getItem(DISMISSED_KEY) !== "true");
  }, []);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      sessionStorage.setItem(DISMISSED_KEY, "true");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="w-[calc(100%-2rem)] max-w-xl gap-0 overflow-hidden border-4 border-white bg-white p-3 shadow-2xl sm:p-5 [&>button:last-child]:right-1 [&>button:last-child]:top-1 [&>button:last-child]:z-20 [&>button:last-child]:flex [&>button:last-child]:h-11 [&>button:last-child]:w-11 [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:rounded-full [&>button:last-child]:border-2 [&>button:last-child]:border-black [&>button:last-child]:bg-white [&>button:last-child]:text-black [&>button:last-child]:opacity-100 [&>button:last-child]:shadow-lg [&>button:last-child]:hover:bg-yellow-300 [&>button:last-child_svg]:h-6 [&>button:last-child_svg]:w-6"
      >
        <div className="overflow-hidden rounded-[2rem] border-[8px] border-black bg-[#ffdc32] text-black shadow-[0_0_0_8px_#ffdc32]">
          <div className="bg-black px-5 py-5 text-center sm:px-8 sm:py-7">
            <DialogTitle className="font-sans text-4xl font-black tracking-[0.08em] text-[#ffdc32] sm:text-6xl">
              WARNING
            </DialogTitle>
          </div>

          <DialogDescription asChild>
            <div className="px-5 pb-7 pt-6 text-center text-black sm:px-10 sm:pb-9 sm:pt-8">
              <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full border-[7px] border-black sm:h-36 sm:w-36">
                <div className="grid grid-cols-2 gap-2">
                  <Cannabis className="h-8 w-8" aria-hidden="true" />
                  <Pill className="h-8 w-8" aria-hidden="true" />
                  <Syringe className="h-8 w-8" aria-hidden="true" />
                  <Cigarette className="h-8 w-8" aria-hidden="true" />
                </div>
                <Ban
                  className="absolute inset-[-8px] h-[calc(100%+16px)] w-[calc(100%+16px)]"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </div>

              <p className="text-lg font-black leading-tight sm:text-2xl">
                Consumption or possession of drugs or any illegal substances on
                this property is strictly prohibited and will be reported to
                the authorities.
              </p>
              <p className="mt-5 text-base font-bold leading-snug sm:text-xl">
                This is a safe, family-friendly environment. Please respect it.
              </p>
              <p className="mt-6 text-sm font-black uppercase tracking-wide sm:text-base">
                — Virama Farm Stay Management
              </p>

              <button
                type="button"
                onClick={() => handleOpenChange(false)}
                className="mt-7 w-full rounded-xl bg-black px-6 py-3.5 text-base font-black uppercase tracking-wide text-[#ffdc32] transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/30"
              >
                I Understand — Close
              </button>
            </div>
          </DialogDescription>
        </div>
      </DialogContent>
    </Dialog>
  );
}