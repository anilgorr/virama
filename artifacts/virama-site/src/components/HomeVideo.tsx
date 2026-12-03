"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function HomeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;

    const syncPlayback = () => {
      if (disposed) return;
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (reducedMotion.matches) return;
      // Autoplay may be blocked by browser policy; native controls remain usable.
      void video.play().then(() => {
        if (disposed || !visible || document.hidden || reducedMotion.matches) video.pause();
      }).catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      syncPlayback();
    }, { threshold: [0, 0.5] });

    const onMotionChange = () => {
      if (reducedMotion.matches) video.pause();
      else syncPlayback();
    };

    observer.observe(video);
    reducedMotion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      disposed = true;
      observer.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <section id="virama-video" aria-labelledby="virama-video-heading"
      className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="virama-video-heading" className="font-display text-3xl font-bold text-primary sm:text-4xl">
          See the farm stay near Bangalore in 30 seconds
        </h2>
        <p className="mx-auto mb-8 mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          Private pool, boho rooms, swings, home-cooked meals and bonfire nights, 45 km from Bangalore in Magadi.
        </p>
        <video
          ref={videoRef}
          src="/videos/farm-stay-near-bangalore-virama.mp4"
          poster="/videos/farm-stay-near-bangalore-virama-poster.jpg"
          width={720}
          height={1280}
          controls
          muted
          playsInline
          loop
          preload="none"
          title="Virama farm stay near Bangalore – 30 second tour"
          aria-label="Video tour of Virama farm stay near Bangalore: private pool, boho rooms, swings and bonfire"
          className="mx-auto block w-full max-w-[380px] rounded-2xl bg-black"
          style={{ aspectRatio: "9 / 16" }}
        >
          Your browser does not support inline video.{" "}
          <a href="/videos/farm-stay-near-bangalore-virama.mp4">Watch the Virama video tour</a>.
        </video>
        <Link href="/book"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          Book your weekend escape
        </Link>
      </div>
    </section>
  );
}
