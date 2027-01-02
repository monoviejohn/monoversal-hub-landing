"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import NumberFlow from "@number-flow/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS, SPRINT_PRICING } from "@/lib/content";
import { hero01 } from "@/lib/hero01";
import { textReveal01 } from "@/lib/textReveal01";
import { StudioFooter } from "@/components/StudioFooter";
import { TestimonialParallaxCarousel } from "@/components/TestimonialParallaxCarousel";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingSection } from "@/components/PricingSection";
import { MeetTheBuilder } from "@/components/MeetTheBuilder";
import { ProblemStatementStrip } from "@/components/ProblemStatementStrip";
import { CaseStudyShowcase } from "@/components/CaseStudyShowcase";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";

export function HomeClient() {
  const [simMode, setSimMode] = useState<"leak" | "focus">("focus");
  const [visitors, setVisitors] = useState(1000);
  const [offerPrice, setOfferPrice] = useState(1500);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  const leakConv = Math.round(visitors * 0.014);
  const focusConv = Math.round(visitors * 0.068);
  const displayedBookings = simMode === "focus" ? focusConv : leakConv;
  const displayedRate = simMode === "focus" ? "6.8%" : "1.4%";
  const extraBookings = Math.max(0, focusConv - leakConv);
  const safeOfferPrice = Math.max(0, Math.round(offerPrice));
  const extraMonthlyRevenue = Math.round(extraBookings * 0.25 * safeOfferPrice);
  const clientsToBreakEven =
    safeOfferPrice > 0 ? Math.ceil(SPRINT_PRICING.priceValue / safeOfferPrice) : 0;

  useEffect(() => {
    let cancelled = false;
    let heroCtx: gsap.Context | undefined;
    let cleanupReveal: (() => void) | undefined;

    const fontsReady =
      typeof document.fonts?.ready?.then === "function"
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => window.setTimeout(resolve, 300)),
          ])
        : Promise.resolve();

    void fontsReady.then(() => {
      if (cancelled) return;
      heroCtx = gsap.context(() => {
        const timeline = hero01(document);
        if (timeline) {
          cleanupReveal = textReveal01(document, timeline.labels.content);
        } else {
          cleanupReveal = textReveal01(document);
        }
      });
    });

    return () => {
      cancelled = true;
      cleanupReveal?.();
      heroCtx?.revert();
    };
  }, []);

  useEffect(() => {
    const elements = stepRefs.current.filter(Boolean) as HTMLElement[];
    if (elements.length === 0 || typeof IntersectionObserver === "undefined")
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          const idx = Number(visible.target.getAttribute("data-step-idx"));
          if (!Number.isNaN(idx)) setActiveStepIdx(idx);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="hero-01" data-hero-01>
        <div className="hero-01__media" data-hero-01-media aria-hidden="true">
          <Image
            className="hero-01__image"
            src="/images/hero_studio_backdrop_1798814112737.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-01__overlay" data-hero-01-overlay />
        </div>

        <div className="hero-01__content max-w-[1440px] mx-auto">
          <div className="hero-01__upper">
            <div className="hero-01__title-wrap">
              <h1 data-reveal-01="lines" data-duration="0.45">
                Turn warm attention into booked calls in 14 days.
              </h1>
            </div>
          </div>

          <div className="hero-01__bottom">
            <p data-reveal-01="lines" data-duration="0.45">
              For creators, coaches, and solo operators. Replace scattered bio
              links with one calm page built around a single paid offer.
            </p>
            <div className="flex flex-col lg:items-end gap-2.5 shrink-0">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/assessment"
                  className="btn-tactile group whitespace-nowrap inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-md hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                >
                  <span>Get My Conversion Plan</span>
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/how-it-works"
                  className="font-label text-label-md text-cream underline underline-offset-4 decoration-cream/50 hover:decoration-cream min-h-[44px] inline-flex items-center whitespace-nowrap transition-colors"
                >
                  See how it works
                </Link>
              </div>
              <span className="font-mono text-mono-sm text-cream/80">
                Fixed $2,500 upfront · 14-day on-time pledge · 100% ownership
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Conversion Gap Estimator */}
      <section
        id="problem"
        className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl py-section-lg scroll-mt-24"
      >
        <div className="pb-section-sm border-b border-outline">
          <ProblemStatementStrip />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end pt-section-sm">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2
                data-reveal-01="lines"
                data-scroll=""
                className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-cream text-balance"
              >
                What a cluttered bio link quietly costs you
              </h2>
              <p className="font-body text-body-md text-muted-text max-w-[46ch] text-pretty">
                Slide your monthly warm traffic to compare a typical multi-link
                bio menu against a single conversion path.
              </p>
            </div>

            <div className="flex flex-col gap-3 max-w-md">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="visitor-range"
                  className="font-label text-label-sm text-on-cream"
                >
                  Monthly warm visitors
                </label>
                <span className="font-mono text-mono-md text-on-cream tabular-nums">
                  <NumberFlow
                    value={visitors}
                    format={{ maximumFractionDigits: 0 }}
                    trend={0}
                    willChange
                    className="nf-number"
                  />
                </span>
              </div>
              <input
                id="visitor-range"
                type="range"
                min={500}
                max={10000}
                step={500}
                value={visitors}
                onChange={(e) => setVisitors(Number(e.target.value))}
                className="monoversal-range cursor-pointer my-1"
              />
            </div>

            <div
              className="flex items-center gap-6 border-b border-outline w-fit"
              role="tablist"
              aria-label="Traffic routing comparison"
            >
              <button
                type="button"
                role="tab"
                aria-selected={simMode === "focus"}
                onClick={() => setSimMode("focus")}
                className={`pb-2.5 -mb-px border-b-2 font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors ${
                  simMode === "focus"
                    ? "border-burnt-orange text-on-cream"
                    : "border-transparent text-muted-text hover:text-on-cream"
                }`}
              >
                One-page sprint (6.8%)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={simMode === "leak"}
                onClick={() => setSimMode("leak")}
                className={`pb-2.5 -mb-px border-b-2 font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors ${
                  simMode === "leak"
                    ? "border-dark-brown text-on-cream"
                    : "border-transparent text-muted-text hover:text-on-cream"
                }`}
              >
                Link-in-bio menu (1.4%)
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-gutter-xl lg:border-l lg:border-outline flex flex-col gap-gutter-md">
            <div className="flex items-baseline gap-4 flex-wrap">
              <span
                className={`font-display text-display-xl tabular-nums leading-none ${
                  simMode === "focus" ? "text-burnt-orange" : "text-on-cream"
                }`}
              >
                <NumberFlow
                  value={displayedBookings}
                  format={{ maximumFractionDigits: 0 }}
                  trend={0}
                  willChange
                  className="nf-number"
                />
              </span>
              <span className="font-headline text-headline-sm text-on-cream">
                bookings / month
              </span>
            </div>

            <p className="font-body text-body-md text-muted-text max-w-[46ch] text-pretty">
              {simMode === "focus" ? (
                <>
                  At{" "}
                  <span className="tabular-nums text-on-cream">
                    {displayedRate}
                  </span>{" "}
                  conversion, that is{" "}
                  <span className="tabular-nums font-medium text-on-cream">
                    +{extraBookings} extra bookings
                  </span>{" "}
                  a month from the exact same audience.
                </>
              ) : (
                <>
                  Competing downloads, podcast links, and social profiles
                  scatter attention, leaving roughly{" "}
                  <span className="tabular-nums font-medium text-on-cream">
                    {displayedRate}
                  </span>{" "}
                  of warm visitors on your main offer.
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 pt-gutter-sm border-t border-outline-subtle font-body text-body-sm text-muted-text">
              <label htmlFor="offer-price-input" className="shrink-0">
                Avg. offer ($)
              </label>
              <input
                id="offer-price-input"
                type="number"
                min={100}
                max={50000}
                step={100}
                value={offerPrice || ""}
                onChange={(e) => {
                  const raw = Number(e.target.value);
                  setOfferPrice(Number.isFinite(raw) ? Math.max(0, raw) : 0);
                }}
                aria-label="Average offer price in US dollars"
                className="w-[82px] px-2 py-1 border-b border-outline bg-transparent font-mono text-mono-sm text-on-cream tabular-nums focus:outline-none focus:border-burnt-orange"
              />
              {safeOfferPrice > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="font-medium text-on-cream tabular-nums">
                      {clientsToBreakEven}{" "}
                      {clientsToBreakEven === 1 ? "client" : "clients"}
                    </strong>{" "}
                    covers the {SPRINT_PRICING.price} sprint
                  </span>
                  {extraMonthlyRevenue > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-sage-dark font-medium">
                        +${extraMonthlyRevenue.toLocaleString()}/mo est. upside
                      </span>
                    </>
                  )}
                </>
              )}
            </div>
            <p className="font-body text-body-sm text-muted-text">
              Illustrative estimate comparing typical link-in-bio menus (1.4%)
              against focused single-offer pages (6.8%). Actual results vary by
              audience and offer.
            </p>
          </div>
        </div>
      </section>

      {/* 4-Step Sprint */}
      <section className="bg-cream border-t border-outline py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-gutter-md">
              <h2
                data-reveal-01="lines"
                data-scroll=""
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream text-balance"
              >
                How we solve it in four focused steps
              </h2>
              <p className="font-body text-body-md text-muted-text max-w-[38ch] text-pretty">
                Strategy, copy, design, and launch handled in one 14-day
                sprint—no agency retainer.
              </p>
              <Link
                href="/how-it-works"
                className="group w-fit inline-flex items-center gap-gutter-xs font-label text-label-md text-on-cream hover:text-burnt-orange-hover underline underline-offset-4 min-h-[44px] transition-colors"
              >
                <span>See the full 14-day breakdown</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="lg:col-span-7 divide-y divide-outline border-y border-outline">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <article
                    key={step.number}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    data-step-idx={idx}
                    onClick={() => setActiveStepIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveStepIdx(idx);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="py-7 flex items-baseline gap-gutter-lg cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded-sm"
                  >
                    <span
                      className={`shrink-0 font-mono text-mono-md tabular-nums transition-colors ${
                        isActive
                          ? "text-burnt-orange font-medium"
                          : "text-muted-text group-hover:text-on-cream"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm text-on-cream group-hover:text-burnt-orange-hover transition-colors">
                        {step.title}
                      </h3>
                      <p className="font-body text-body-md text-muted-text max-w-[54ch] text-pretty">
                        {step.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CaseStudyShowcase surface="warm" />
      <TestimonialParallaxCarousel />
      <MeetTheBuilder />
      <PricingSection variant="warm" />
      <FaqAccordion />
      <ClosingCtaBand />
      <StudioFooter />
    </>
  );
}
