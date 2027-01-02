import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { BUILDER_PROFILE, SOCIAL_LINKS } from "@/lib/content";

export function MeetTheBuilder() {
  return (
    <section
      id="builder"
      className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl py-section-lg scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5">
          <div className="rounded-md overflow-hidden bg-cream-warm aspect-[4/3] relative">
            <Image
              src={BUILDER_PROFILE.portraitSrc}
              alt={BUILDER_PROFILE.portraitAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-muted-text tracking-wide">
              <strong className="font-medium text-on-cream">
                {BUILDER_PROFILE.name}
              </strong>
              {" · "}
              {BUILDER_PROFILE.role}
            </span>
            <h2
              data-reveal-01="lines"
              data-scroll=""
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream text-balance"
            >
              {BUILDER_PROFILE.headline}
            </h2>
          </div>
          <p className="font-body text-body-lg text-muted-text max-w-[58ch] text-pretty leading-relaxed">
            {BUILDER_PROFILE.body}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-outline">
            {BUILDER_PROFILE.commitments.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="font-headline text-headline-sm text-on-cream">
                  {item.value}
                </span>
                <span className="font-body text-body-sm text-muted-text">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-gutter-sm border-t border-outline-subtle">
            <a
              href={`mailto:${BUILDER_PROFILE.email}`}
              className="inline-flex items-center gap-2 font-label text-label-sm text-on-cream hover:text-burnt-orange-hover underline underline-offset-4 min-h-[40px] transition-colors"
            >
              <Mail size={15} aria-hidden="true" />
              <span>{BUILDER_PROFILE.email}</span>
            </a>
            <a
              href={BUILDER_PROFILE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-label-sm text-muted-text hover:text-on-cream underline underline-offset-4 min-h-[40px] transition-colors"
            >
              <span>Book a 15-min call on Calendly</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <nav
            aria-label="Founder and studio profiles"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-mono-sm text-muted-text"
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-on-cream underline underline-offset-4 decoration-outline hover:decoration-on-cream transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
