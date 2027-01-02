"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { SPRINT_PRICING } from "@/lib/content";
import { ViewportNumber } from "@/components/ViewportNumber";

interface PricingSectionProps {
  variant?: "cream" | "warm";
}

export function PricingSection({ variant = "cream" }: PricingSectionProps) {
  const isWarm = variant === "warm";

  return (
    <section
      id="pricing"
      className={`scroll-mt-24 py-section-lg ${
        isWarm ? "bg-cream-warm border-y border-outline" : "bg-cream"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Price Anchor Column */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2
                data-reveal-01="lines"
                data-scroll=""
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream text-balance"
              >
                One fixed fee. No retainer.
              </h2>
              <p className="font-body text-body-md text-muted-text max-w-[38ch] text-pretty">
                {SPRINT_PRICING.summary}
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-gutter-md border-t border-outline">
              <span className="font-display text-display-lg sm:text-display-xl text-on-cream tabular-nums leading-none">
                <ViewportNumber
                  startValue={Math.max(1000, SPRINT_PRICING.priceValue - 500)}
                  value={SPRINT_PRICING.priceValue}
                  format={{
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }}
                  trend={1}
                  className="nf-number"
                />
              </span>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-body-sm text-muted-text">
                <span className="font-medium text-on-cream">
                  {SPRINT_PRICING.label}
                </span>
                <span aria-hidden="true">·</span>
                <span>{SPRINT_PRICING.turnaround}</span>
                <span aria-hidden="true">·</span>
                <span>{SPRINT_PRICING.warranty}</span>
              </div>
            </div>

            <div className="pt-gutter-xs flex flex-col gap-2.5 items-start">
              <Link
                href="/assessment"
                className="btn-tactile group whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                <span>Get My Conversion Plan</span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <span className="font-body text-body-sm text-muted-text">
                2 minutes · Honest fit check · No sales pitch
              </span>
            </div>
          </div>

          {/* Open Editorial Scope Ledger */}
          <div className="lg:col-span-7 lg:pl-gutter-xl lg:border-l lg:border-outline flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pb-gutter-lg border-b border-outline">
              {SPRINT_PRICING.guarantees.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-muted-text">
                    {item.label}
                  </span>
                  <span className="font-headline text-headline-sm text-on-cream">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-on-cream">
                Included in the 14-day sprint
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-3.5">
                {SPRINT_PRICING.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      size={17}
                      className="text-sage-dark shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-on-cream leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-gutter-lg border-t border-outline flex flex-col gap-gutter-sm">
              <h3 className="font-label text-label-sm text-muted-text">
                Not included
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-2.5">
                {SPRINT_PRICING.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Minus
                      size={15}
                      className="text-muted-warm-grey shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-muted-text">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
