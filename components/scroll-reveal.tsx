"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  opacity?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  duration = 0.8,
  y = 40,
  opacity = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y,
        opacity,
        duration,
        delay,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, [delay, duration, y, opacity]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
