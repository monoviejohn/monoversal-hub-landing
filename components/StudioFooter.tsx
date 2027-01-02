import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  BRAND_LOGO_PATH,
  BRAND_SLOGAN,
  CALENDLY_BOOKING_URL,
  SOCIAL_LINKS,
  STUDIO_EMAIL,
} from "@/lib/content";

export function StudioFooter() {
  return (
    <footer className="border-t border-outline bg-cream-warm">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-gutter-md sm:gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <Image
              src={BRAND_LOGO_PATH}
              alt="Monoversal Hub logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded object-cover shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-on-cream-warm leading-tight">
                Monoversal Hub
              </span>
              <span className="font-mono text-mono-sm text-muted-text">
                {BRAND_SLOGAN}
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-xs sm:gap-gutter-lg"
          >
            <Link
              href="/how-it-works"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/#pricing"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/#faq"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/about"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/privacy"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-label text-label-sm text-muted-text hover:text-on-cream-warm min-h-[44px] inline-flex items-center transition-colors"
            >
              Terms
            </Link>
          </nav>
        </div>

        <div className="pt-gutter-md border-t border-outline-subtle flex flex-col gap-3 font-body text-body-sm text-muted-text">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="hover:text-on-cream-warm underline underline-offset-4 transition-colors"
              >
                {STUDIO_EMAIL}
              </a>
              <a
                href={CALENDLY_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-cream-warm underline underline-offset-4 transition-colors"
              >
                <span>Book via Calendly</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <span>© {new Date().getFullYear()} Monoversal Hub</span>
          </div>

          <nav
            aria-label="Social Profiles"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-mono-sm"
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-on-cream-warm underline underline-offset-4 decoration-outline hover:decoration-on-cream-warm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
