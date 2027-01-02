"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Lock } from "lucide-react";
import type { CaseStudy } from "@/lib/content";

interface CaseStudyPreviewProps {
  study: CaseStudy;
}

export function CaseStudyPreview({ study }: CaseStudyPreviewProps) {
  const [mode, setMode] = useState<"after" | "before">("after");
  const isDarkAfter = study.afterTone === "dark";

  return (
    <div className="flex flex-col gap-gutter-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-mono-sm text-muted-text">
          Visual page comparison
        </span>
        <div
          className="inline-flex rounded bg-cream-warm p-1 border border-outline"
          role="tablist"
          aria-label="Compare before and after page layouts"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            onClick={() => setMode("after")}
            className={`px-3 py-1 rounded-sm font-label text-label-sm cursor-pointer transition-colors whitespace-nowrap ${
              mode === "after"
                ? "bg-burnt-orange text-on-burnt-orange"
                : "text-muted-text hover:text-on-cream"
            }`}
          >
            After: Monoversal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`px-3 py-1 rounded-sm font-label text-label-sm cursor-pointer transition-colors whitespace-nowrap ${
              mode === "before"
                ? "bg-dark-brown text-on-dark-brown"
                : "text-muted-text hover:text-on-cream"
            }`}
          >
            Before: Old Setup
          </button>
        </div>
      </div>

      {/* Browser Preview Frame */}
      <div className="rounded-md border border-outline overflow-hidden bg-surface-card">
        <div className="px-3 py-2 bg-cream-warm border-b border-outline flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-outline" />
            <span className="w-2.5 h-2.5 rounded-full bg-outline" />
            <span className="w-2.5 h-2.5 rounded-full bg-outline" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-cream border border-outline-subtle font-mono text-[11px] text-muted-text truncate max-w-[240px]">
            <Lock size={10} className="shrink-0" aria-hidden="true" />
            <span className="truncate">
              {mode === "after" ? study.domain : "old-link-menu.example"}
            </span>
          </div>
          <span
            className={`font-mono text-[11px] tabular-nums shrink-0 ${
              mode === "after" ? "text-sage-dark" : "text-error"
            }`}
          >
            {mode === "after" ? study.after : study.before}
          </span>
        </div>

        {mode === "after" ? (
          <div
            className={`p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center ${
              isDarkAfter
                ? "bg-dark-brown text-on-dark-brown"
                : "bg-cream text-on-cream"
            }`}
          >
            <div className="sm:col-span-7 flex flex-col gap-2.5">
              <span
                className={`font-mono text-[11px] tracking-wide uppercase ${
                  isDarkAfter ? "text-burnt-orange" : "text-sage-dark"
                }`}
              >
                {study.tag}
              </span>
              <h4 className="font-display text-headline-sm sm:text-headline-md leading-tight text-balance">
                {study.afterHeadline}
              </h4>
              <p
                className={`font-body text-body-sm leading-snug ${
                  isDarkAfter ? "text-outline" : "text-muted-text"
                }`}
              >
                {study.afterSub}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-sm">
                  <span>{study.afterCta}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isDarkAfter ? "text-outline" : "text-muted-text"
                }`}
              >
                {study.afterProof}
              </span>
            </div>

            <div className="sm:col-span-5">
              <div className="rounded overflow-hidden border border-outline/40 aspect-[4/3] bg-cream-warm relative">
                <Image
                  src={study.previewImage}
                  alt={study.previewAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-5 bg-error-container/30 flex flex-col gap-3 min-h-[212px] justify-center">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-error/25 pb-2">
              <span className="font-headline text-headline-sm text-on-error-container">
                {study.beforeHeading}
              </span>
              <span className="font-mono text-[11px] text-error">
                Attention split
              </span>
            </div>

            {study.beforeKind === "bio" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {study.beforeItems.map((item, idx) => {
                  const isBuried = idx === study.beforeItems.length - 1;
                  return (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded border text-center font-label text-label-sm ${
                        isBuried
                          ? "border-error/40 bg-error-container/60 text-on-error-container"
                          : "border-outline bg-cream/90 text-muted-text"
                      }`}
                    >
                      {item}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5 border border-outline bg-cream p-2 rounded">
                  {study.beforeItems.map((tab) => (
                    <span
                      key={tab}
                      className="px-2 py-1 rounded-sm bg-cream-warm border border-outline-subtle font-label text-[11px] text-muted-text"
                    >
                      {tab}
                    </span>
                  ))}
                </div>
                <div className="rounded border border-dashed border-error/40 bg-cream/70 p-3 flex flex-col gap-1.5">
                  <div className="h-3 w-2/3 rounded-sm bg-outline/50" />
                  <div className="h-2.5 w-full rounded-sm bg-outline/30" />
                  <div className="h-2.5 w-5/6 rounded-sm bg-outline/30" />
                  <span className="font-mono text-[11px] text-on-error-container pt-1">
                    Warm buyers leave before finding the single booking link.
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
