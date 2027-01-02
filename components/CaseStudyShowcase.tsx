"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/lib/content";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";

interface CaseStudyShowcaseProps {
  id?: string;
  heading?: string;
  subhead?: string;
  surface?: "cream" | "warm";
  compactTop?: boolean;
}

export function CaseStudyShowcase({
  id = "work",
  heading = "Concept teardowns: before-and-after single-offer builds",
  subhead = "Illustrative concepts showing how one calm page replaces cluttered menus. Metrics shown are representative benchmarks, not client guarantees.",
  surface = "cream",
  compactTop = false,
}: CaseStudyShowcaseProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    isDown: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const openRafRef = useRef<number | null>(null);

  const openCaseModal = (cs: CaseStudy) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRafRef.current !== null) {
      window.cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    setSelectedCase(cs);
    setIsModalOpen(false);
    openRafRef.current = window.requestAnimationFrame(() => {
      openRafRef.current = window.requestAnimationFrame(() => {
        setIsModalOpen(true);
        openRafRef.current = null;
      });
    });
  };

  const closeCaseModal = () => {
    if (openRafRef.current !== null) {
      window.cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    setIsModalOpen(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    closeTimerRef.current = window.setTimeout(
      () => {
        setSelectedCase(null);
        closeTimerRef.current = null;
      },
      reducedMotion ? 0 : 250
    );
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null)
        window.clearTimeout(closeTimerRef.current);
      if (openRafRef.current !== null)
        window.cancelAnimationFrame(openRafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!selectedCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCaseModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selectedCase]);

  const handleSliderMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;
    if (!slider) return;
    dragStateRef.current = {
      isDown: true,
      moved: false,
      startX: e.pageX - slider.offsetLeft,
      scrollLeft: slider.scrollLeft,
    };
    slider.classList.add("is-dragging");
  };

  const handleSliderMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;
    if (!slider || !dragStateRef.current.isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    if (Math.abs(x - dragStateRef.current.startX) > 4) {
      dragStateRef.current.moved = true;
    }
    slider.scrollLeft =
      dragStateRef.current.scrollLeft -
      (x - dragStateRef.current.startX) * 1.4;
  };

  const endSliderDrag = () => {
    dragStateRef.current.isDown = false;
    sliderRef.current?.classList.remove("is-dragging");
  };

  const isWarm = surface === "warm";

  return (
    <>
      <section
        id={id}
        className={`scroll-mt-24 ${isWarm ? "bg-cream-warm" : "bg-cream"} ${
          compactTop ? "pt-section-sm pb-section-lg" : "py-section-lg"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2
                data-reveal-01="lines"
                data-scroll=""
                className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-cream text-balance"
              >
                {heading}
              </h2>
              <p className="font-body text-body-md text-muted-text text-pretty">
                {subhead}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous concept card"
                onClick={() =>
                  sliderRef.current?.scrollBy({
                    left: -424,
                    behavior: "smooth",
                  })
                }
                className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm text-on-cream hover:text-burnt-orange-hover hover:bg-cream/60 transition-colors cursor-pointer"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next concept card"
                onClick={() =>
                  sliderRef.current?.scrollBy({ left: 424, behavior: "smooth" })
                }
                className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm text-on-cream hover:text-burnt-orange-hover hover:bg-cream/60 transition-colors cursor-pointer"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            onMouseDown={handleSliderMouseDown}
            onMouseMove={handleSliderMouseMove}
            onMouseUp={endSliderDrag}
            onMouseLeave={endSliderDrag}
            className="slider-track flex gap-gutter-lg overflow-x-auto pb-2"
          >
            {CASE_STUDIES.map((cs) => {
              const isDark = cs.variant === "dark";
              return (
                <article
                  key={cs.id}
                  tabIndex={0}
                  role="button"
                  onClick={() => {
                    if (!dragStateRef.current.moved) openCaseModal(cs);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openCaseModal(cs);
                    }
                  }}
                  className={`group snap-start shrink-0 w-[300px] sm:w-[390px] rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange transition-all duration-200 ${
                    isDark
                      ? "bg-dark-brown text-on-dark-brown"
                      : isWarm
                      ? "bg-cream text-on-cream"
                      : "bg-cream-warm text-on-cream-warm"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-body text-body-sm ${
                        isDark ? "text-outline" : "text-muted-text"
                      }`}
                    >
                      {cs.client}
                    </span>
                    <span
                      className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                        isDark ? "text-burnt-orange" : "text-sage-dark"
                      }`}
                    >
                      {cs.before} → {cs.after}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3
                      className={`font-headline text-headline-sm transition-colors ${
                        isDark
                          ? "text-on-dark-brown group-hover:text-burnt-orange"
                          : "text-on-cream group-hover:text-burnt-orange-hover"
                      }`}
                    >
                      {cs.title}
                    </h3>
                    <p
                      className={`font-body text-body-sm leading-relaxed ${
                        isDark ? "text-outline" : "text-muted-text"
                      }`}
                    >
                      {cs.summary}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 font-label text-label-sm ${
                      isDark ? "text-on-dark-brown" : "text-on-cream"
                    }`}
                  >
                    See before &amp; after
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedCase && (
        <div
          className="case-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
          data-open={isModalOpen}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCaseModal();
          }}
        >
          <div className="case-modal-panel w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-md bg-cream border border-outline p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md border-b border-outline pb-gutter-md">
              <div>
                <span className="font-body text-body-sm text-sage-dark font-medium">
                  {selectedCase.client}
                </span>
                <h3
                  id="case-modal-title"
                  className="font-headline text-headline-md text-on-cream"
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close concept teardown"
                onClick={closeCaseModal}
                className="w-[44px] h-[44px] rounded border border-outline bg-surface-card text-on-surface-card inline-flex items-center justify-center hover:bg-cream-warm cursor-pointer shrink-0"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <CaseStudyPreview key={selectedCase.id} study={selectedCase} />

            <p className="font-body text-body-md text-muted-text leading-relaxed">
              {selectedCase.story}
            </p>
            <div className="grid grid-cols-2 gap-gutter-md bg-cream-warm border border-outline rounded p-gutter-md">
              <div>
                <span className="font-label text-label-sm text-muted-text">
                  Before (illustrative)
                </span>
                <p className="font-mono text-mono-md text-error tabular-nums">
                  {selectedCase.before}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm text-muted-text">
                  After (benchmark)
                </span>
                <p className="font-mono text-mono-md text-sage-dark tabular-nums">
                  {selectedCase.after}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-gutter-xs">
              <button
                type="button"
                onClick={closeCaseModal}
                className="font-label text-label-sm text-muted-text hover:text-on-cream underline underline-offset-4 cursor-pointer min-h-[44px]"
              >
                Close preview
              </button>
              <Link
                href="/assessment"
                onClick={closeCaseModal}
                className="btn-tactile inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-lg py-2.5 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-md hover:bg-burnt-orange-hover"
              >
                <span>Get My Conversion Plan</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
