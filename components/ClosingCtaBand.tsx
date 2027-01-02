import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CALENDLY_BOOKING_URL } from "@/lib/content";

interface ClosingCtaBandProps {
  heading?: string;
  subhead?: string;
}

export function ClosingCtaBand({
  heading = "Your next step: find out where your page loses buyers.",
  subhead = "Answer four quick questions about your audience and offer. Get a clear plan to fix it before you book.",
}: ClosingCtaBandProps) {
  return (
    <section className="bg-dark-brown text-on-dark-brown py-section-lg">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <h2
            data-reveal-01="words"
            data-scroll=""
            className="font-display text-display-lg-mobile lg:text-display-lg text-on-dark-brown text-balance"
          >
            {heading}
          </h2>
          <p className="font-body text-body-md text-outline text-pretty">
            {subhead}
          </p>
        </div>
        <div className="flex flex-col lg:items-end gap-3 shrink-0">
          <Link
            href="/assessment"
            className="btn-tactile group whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3.5 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            <span>Get My Conversion Plan</span>
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          <span className="font-mono text-mono-sm text-outline">
            2 minutes · No obligation · 30-day warranty
          </span>
          <a
            href={CALENDLY_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-cream underline underline-offset-4 decoration-cream/50 hover:decoration-cream hover:text-burnt-orange transition-colors min-h-[40px]"
          >
            <span>Already ready? Book a 15-min call on Calendly</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
