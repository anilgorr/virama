"use client";

import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'up' | 'right' | 'none';
  style?: CSSProperties;
}

export function Reveal({ children, className = '', delay = 0, from = 'up', style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add('reveal-in');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delay > 0 ? setTimeout(show, delay * 1000) : show();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal reveal-${from} ${className}`} style={style}>
      {children}
    </div>
  );
}
