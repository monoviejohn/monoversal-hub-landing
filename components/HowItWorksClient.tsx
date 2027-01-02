"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ANATOMY_LAYERS, SPRINT_PHASES, WARRANTY_ITEMS } from "@/lib/content";
import { textReveal01 } from "@/lib/textReveal01";
import { StudioFooter } from "@/components/StudioFooter";
import { PricingSection } from "@/components/PricingSection";
import { ProblemStatementStrip } from "@/components/ProblemStatementStrip";
import { CaseStudyShowcase } from "@/components/CaseStudyShowcase";
import { TestimonialParallaxCarousel } from "@/components/TestimonialParallaxCarousel";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";

export function HowItWorksClient() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [previewMode, setPreviewMode] = useState<"after" | "before">("after");
  const [activeSprint, setActiveSprint] = useState(0);

  const selectedLayer = ANATOMY_LAYERS[activeLayer];
  const selectedSprint = SPRINT_PHASES[activeSprint];

  useEffect(() => {
    const cleanup = textReveal01(document);
    return () => cleanup();
  }, []);

  return (
    <>
      {/* Outcome Header */}
      <section className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl pt-section-sm lg:pt-section-lg pb-section-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end border-b border-outline pb-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h1
              data-reveal-01="words"
              className="font-display text-display-xl-mobile sm:text-display-lg lg:text-display-xl text-on-cream text-balance"
            >
              From leaking links to booked calls in 14 days.
            </h1>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <p
              data-reveal-01="lines"
              data-delay="0.15"
              className="font-body text-body-lg text-muted-text text-pretty"
            >
              See the exact problem we fix, the four-part page and sprint that
              solve it, illustrative before-and-after concepts, and how to start
              your own build.
            </p>
            <div className="flex flex-col gap-2 items-start">
              <Link
                href="/assessment"
                className="btn-tactile group whitespace-nowrap inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-md hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-brown"
              >
                <span>Get My Conversion Plan</span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <span className="font-mono text-mono-sm text-muted-text">
                Fixed $2,500 upfront · 100% ownership · 2 revisions · 30-day
                warranty
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl pb-section-lg">
        <ProblemStatementStrip />
      </section>

      {/* Interactive Page Anatomy */}
      <section className="border-t border-outline py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2
                data-reveal-01="lines"
                data-scroll=""
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream"
              >
                How we solve it: what goes on your page
              </h2>
              <p className="font-body text-body-md text-muted-text">
                Select any layer to inspect how a single conversion path
                replaces a competing link menu.
              </p>
            </div>
            <div
              className="flex items-center gap-6 border-b border-outline"
              role="tablist"
              aria-label="Preview comparison mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === "after"}
                onClick={() => setPreviewMode("after")}
                className={`pb-2.5 -mb-px border-b-2 font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors ${
                  previewMode === "after"
                    ? "border-burnt-orange text-on-cream"
                    : "border-transparent text-muted-text hover:text-on-cream"
                }`}
              >
                Monoversal Page
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === "before"}
                onClick={() => setPreviewMode("before")}
                className={`pb-2.5 -mb-px border-b-2 font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors ${
                  previewMode === "before"
                    ? "border-dark-brown text-on-cream"
                    : "border-transparent text-muted-text hover:text-on-cream"
                }`}
              >
                Link Menu (Before)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div
              className="lg:col-span-5 divide-y divide-outline border-y border-outline"
              role="tablist"
              aria-label="Page anatomy sections"
            >
              {ANATOMY_LAYERS.map((layer) => {
                const isActive = layer.index === activeLayer;
                return (
                  <button
                    key={layer.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setPreviewMode("after");
                      setActiveLayer(layer.index);
                    }}
                    className="w-full py-5 text-left flex flex-col gap-1.5 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-headline text-headline-sm transition-colors ${
                          isActive
                            ? "text-burnt-orange"
                            : "text-on-cream group-hover:text-burnt-orange-hover"
                        }`}
                      >
                        {layer.title}
                      </h3>
                      <span className="font-mono text-mono-sm text-muted-text shrink-0 tabular-nums">
                        {layer.timing}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-muted-text leading-relaxed">
                      {layer.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-md bg-cream-warm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg min-w-0">
              <div className="flex items-center justify-between gap-3 pb-gutter-sm border-b border-outline">
                <span className="font-mono text-mono-sm text-muted-text">
                  yourdomain.com
                </span>
                <span className="font-body text-body-sm text-muted-text">
                  {previewMode === "after"
                    ? selectedLayer.goal
                    : "Attention scattered"}
                </span>
              </div>

              {previewMode === "after" ? (
                <div className="flex flex-col divide-y divide-outline">
                  {[
                    {
                      idx: 0,
                      title: "“Stop losing YouTube viewers to a 7-link bio.”",
                      body: "Headline mirrors the exact topic of your latest video or podcast.",
                      large: true,
                    },
                    {
                      idx: 1,
                      title: "Why your current site leaks warm buyers",
                      body: "Two calm paragraphs naming the real friction—no fluff or hype.",
                      large: false,
                    },
                    {
                      idx: 2,
                      title: "Proof & what happens in 14 days",
                      body: "Before-and-after clarity, clear timeline, and fit criteria side by side.",
                      large: false,
                    },
                  ].map((item) => {
                    const isFocused = activeLayer === item.idx;
                    return (
                      <div
                        key={item.idx}
                        onClick={() => setActiveLayer(item.idx)}
                        className={`py-4 px-3 -mx-3 rounded-sm transition-colors cursor-pointer ${
                          isFocused ? "bg-cream" : "hover:bg-cream/60"
                        }`}
                      >
                        <div
                          className={
                            item.large
                              ? "font-headline text-headline-md text-on-cream"
                              : "font-label text-label-md text-on-cream"
                          }
                        >
                          {item.title}
                        </div>
                        <p className="font-body text-body-sm text-muted-text mt-1">
                          {item.body}
                        </p>
                      </div>
                    );
                  })}

                  <div
                    onClick={() => setActiveLayer(3)}
                    className={`py-4 px-3 -mx-3 rounded-sm flex flex-wrap items-center justify-between gap-3 transition-colors cursor-pointer ${
                      activeLayer === 3 ? "bg-cream" : "hover:bg-cream/60"
                    }`}
                  >
                    <span className="font-label text-label-md text-on-cream">
                      One clear next step
                    </span>
                    <Link
                      href="/assessment"
                      onClick={(e) => e.stopPropagation()}
                      className="px-4 py-2 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-sm hover:bg-burnt-orange-hover"
                    >
                      Get My Conversion Plan →
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <div className="font-headline text-headline-sm text-error">
                      Six competing links, zero context
                    </div>
                    <p className="font-body text-body-sm text-muted-text mt-1">
                      Visitors have to guess which button matches what they came
                      for.
                    </p>
                  </div>
                  <div className="divide-y divide-outline border-y border-outline">
                    {[
                      "YouTube Channel",
                      "Free Newsletter",
                      "Podcast Episodes",
                      "My Gear List",
                      "About Me",
                      "Work With Me (buried)",
                    ].map((label) => (
                      <div
                        key={label}
                        className="py-3 font-body text-body-sm text-muted-text"
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 14-Day Sprint Timeline */}
      <section className="bg-cream-warm border-y border-outline py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              data-reveal-01="lines"
              data-scroll=""
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream-warm"
            >
              Two weeks from kickoff to live domain
            </h2>
            <p className="font-body text-body-md text-muted-text">
              Select a phase to inspect deliverables and your time needed.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg"
            role="tablist"
            aria-label="14-day sprint phases"
          >
            {SPRINT_PHASES.map((phase) => {
              const isSelected = phase.index === activeSprint;
              return (
                <button
                  key={phase.index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSprint(phase.index)}
                  className={`pt-gutter-md border-t-2 text-left flex flex-col gap-2 cursor-pointer transition-colors ${
                    isSelected
                      ? "border-burnt-orange"
                      : "border-outline hover:border-dark-brown"
                  }`}
                >
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      isSelected ? "text-burnt-orange" : "text-muted-text"
                    }`}
                  >
                    {phase.days}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-cream-warm">
                    {phase.title}
                  </h3>
                  <p className="font-body text-body-sm text-muted-text leading-relaxed">
                    {phase.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-gutter-lg border-t border-outline grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-8 flex flex-col gap-1.5">
              <h4 className="font-headline text-headline-sm text-on-cream-warm">
                {selectedSprint.detailTitle}
              </h4>
              <p className="font-body text-body-md text-muted-text max-w-[60ch]">
                {selectedSprint.detailDesc}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right flex flex-col gap-1">
              <span className="font-body text-body-sm text-muted-text">
                Your time needed
              </span>
              <span className="font-headline text-headline-sm text-on-cream-warm">
                {selectedSprint.timeNeeded}
              </span>
            </div>
          </div>
        </div>
      </section>

      <CaseStudyShowcase
        surface="cream"
        heading="Concept teardowns: how one page replaces clutter"
        subhead="Open any illustrative concept to inspect the before-and-after structure. Figures shown are representative benchmarks."
      />
      <TestimonialParallaxCarousel />
      <PricingSection variant="cream" />

      {/* Guarantee & Warranty */}
      <section className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl py-section-lg border-t border-outline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <h2
              data-reveal-01="lines"
              data-scroll=""
              className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-cream text-balance"
            >
              Guarantee, ownership &amp; 30-day warranty
            </h2>
            <p className="font-body text-body-md text-muted-text text-pretty max-w-[42ch]">
              The 14-day on-time pledge starts once onboarding is complete.
              Everything built is 100% yours at launch, backed by 24-hour defect
              fixes for 30 days.
            </p>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-4">
            {WARRANTY_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  size={17}
                  className="text-sage-dark mt-1 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-on-cream leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCtaBand
        heading="Ready to solve your own conversion leak?"
        subhead="Answer four quick questions about your audience and offer to get your custom page plan—before you book a call."
      />
      <StudioFooter />
    </>
  );
}
