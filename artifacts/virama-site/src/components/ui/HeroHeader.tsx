"use client";

import { motion } from "framer-motion";

interface HeroHeaderProps {
  title: string;
  titleNote?: string;
  subtitle: string;
  imageSrc: string;
  mobileSrc?: string;
}

export function HeroHeader({ title, titleNote, subtitle, imageSrc, mobileSrc }: HeroHeaderProps) {
  return (
    <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <picture>
          {mobileSrc && (
            <source
              media="(max-width: 767px)"
              srcSet={mobileSrc}
              type="image/webp"
            />
          )}
          <img
            src={imageSrc}
            alt={titleNote ? `${title} ${titleNote}` : title}
            className="w-full h-full object-cover"
            width="1200" height="800"
            fetchPriority="high"
            loading="eager"
          />
        </picture>
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.h1
          initial={{ y: 20, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
        >
          {title}
          {titleNote && (
            <span className="block text-xl md:text-2xl lg:text-3xl font-sans font-normal mt-3">
              {titleNote}
            </span>
          )}
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
