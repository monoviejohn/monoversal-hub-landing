"use client";

import { useEffect, useRef } from "react";
import Core from "smooothy";

const slides = [
  {
    number: "01",
    title: "Warm interest arrives",
    body: "Instagram, WhatsApp, YouTube, or referral",
    variant: "dark",
  },
  {
    number: "02",
    title: "The gap opens",
    body: "Link trees, generic sites, or scattered DMs split attention",
    variant: "orange",
  },
  {
    number: "03",
    title: "One focused destination",
    body: "One page. One offer. One clear next step.",
    variant: "cream",
  },
];

export function HeroSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const slider = new Core(track, {
      infinite: true,
      snap: true,
      variableWidth: true,
      dragSensitivity: 1,
      lerpFactor: 0.15,
      scrollInput: true,
    });

    slider.init();

    return () => {
      slider.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full max-w-md sm:max-w-lg lg:max-w-xl rounded-2xl border border-[hsl(var(--brand-muted))]/20 bg-[hsl(var(--brand-cream))]/[0.04] p-6 sm:p-8 overflow-hidden"
    >
      <div className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--brand-muted))] mb-6 sm:mb-8">
        Where interest stalls
      </div>
      <div ref={trackRef} className="flex gap-6 sm:gap-8">
        {slides.map((slide) => (
          <div
            key={slide.number}
            className="shrink-0 w-[280px] sm:w-[340px] rounded-xl border p-6 sm:p-8 flex flex-col gap-3"
            style={{
              borderColor:
                slide.variant === "dark"
                  ? "hsl(var(--brand-muted)) / 20"
                  : slide.variant === "orange"
                    ? "hsl(var(--brand-orange)) / 40"
                    : "hsl(var(--brand-cream)) / 20",
              backgroundColor:
                slide.variant === "dark"
                  ? "hsl(var(--brand-dark))"
                  : slide.variant === "orange"
                    ? "hsl(var(--brand-orange)) / 10"
                    : "hsl(var(--brand-cream))",
              color:
                slide.variant === "cream"
                  ? "hsl(var(--brand-dark))"
                  : slide.variant === "dark"
                    ? "hsl(var(--brand-cream))"
                    : "hsl(var(--brand-cream)) / 90",
            }}
          >
            <div className="text-xs font-medium tracking-wider">
              {slide.number} · {slide.title}
            </div>
            <div className="mt-1 font-display text-sm sm:text-base font-medium leading-relaxed">
              {slide.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
