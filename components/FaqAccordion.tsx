"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, type FaqCategory } from "@/lib/content";

type FilterValue = "all" | FaqCategory;

const FILTER_TABS: { id: FilterValue; label: string }[] = [
  { id: "all", label: "All" },
  { id: "strategy", label: "Strategy" },
  { id: "process", label: "Process" },
  { id: "technical", label: "Tools & Warranty" },
];

export function FaqAccordion() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "one-page": true,
  });

  const visibleItems =
    filter === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === filter);

  const allVisibleOpen =
    visibleItems.length > 0 && visibleItems.every((item) => !!openIds[item.id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAll = () => {
    setOpenIds((prev) => {
      const next = { ...prev };
      const targetState = !allVisibleOpen;
      visibleItems.forEach((item) => {
        next[item.id] = targetState;
      });
      return next;
    });
  };

  return (
    <section
      id="faq"
      className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl py-section-lg scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Editorial Heading */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-gutter-md">
          <h2
            data-reveal-01="lines"
            data-scroll=""
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream text-balance"
          >
            Common questions
          </h2>
          <p className="font-body text-body-md text-muted-text text-pretty max-w-[32ch]">
            Straight answers before you switch to a single-offer page.
          </p>
          <button
            type="button"
            onClick={handleToggleAll}
            className="w-fit font-label text-label-sm text-on-cream underline underline-offset-4 hover:text-burnt-orange-hover cursor-pointer transition-colors whitespace-nowrap min-h-[40px] inline-flex items-center"
          >
            {allVisibleOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        {/* Underline Filter Tabs & Open Hairline Accordion */}
        <div className="lg:col-span-8 flex flex-col">
          <div
            className="flex flex-wrap items-center gap-6 border-b border-outline pb-0"
            role="tablist"
            aria-label="Filter FAQ by topic"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`pb-3 -mb-px border-b-2 font-label text-label-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[44px] inline-flex items-center ${
                    isActive
                      ? "border-burnt-orange text-on-cream"
                      : "border-transparent text-muted-text hover:text-on-cream"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col divide-y divide-outline border-b border-outline">
            {visibleItems.map((item) => {
              const expanded = !!openIds[item.id];
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-6 flex items-start justify-between gap-gutter-md text-left min-h-[56px] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded-sm"
                  >
                    <span className="font-headline text-headline-sm text-on-cream group-hover:text-burnt-orange-hover transition-colors text-balance">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-muted-text shrink-0 mt-1 transition-transform duration-200 ${
                        expanded
                          ? "rotate-180 text-burnt-orange-hover"
                          : "group-hover:text-on-cream"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-8 font-body text-body-md text-muted-text leading-relaxed max-w-[65ch]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
