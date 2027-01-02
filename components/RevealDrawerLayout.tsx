"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  BRAND_LOGO_PATH,
  BRAND_SLOGAN,
  STUDIO_EMAIL,
} from "@/lib/content";

interface RevealDrawerLayoutProps {
  isHome: boolean;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function RevealDrawerLayout({ isHome, children }: RevealDrawerLayoutProps) {
  const pathname = usePathname() || "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);
  const restoreFocusOnCloseRef = useRef(true);

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) {
        setScrollPct(Math.min(100, (window.scrollY / h) * 100));
      } else {
        setScrollPct(0);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const getDrawerFocusables = (): HTMLElement[] => {
      if (!drawerRef.current) return [];
      return Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getAttribute("aria-hidden") !== "true");
    };

    const getTrapElements = (): HTMLElement[] => {
      const items: HTMLElement[] = [];
      if (toggleRef.current) items.push(toggleRef.current);
      items.push(...getDrawerFocusables());
      return items;
    };

    if (isOpen) {
      restoreFocusOnCloseRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const focusFrame = window.requestAnimationFrame(() => {
        const focusables = getDrawerFocusables();
        if (focusables.length === 0) return;
        const activeLink = focusables.find(
          (el) => el.getAttribute("aria-current") === "page"
        );
        (activeLink ?? focusables[0]).focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          restoreFocusOnCloseRef.current = true;
          setIsOpen(false);
          return;
        }

        if (e.key === "Tab") {
          const trapElements = getTrapElements();
          if (trapElements.length === 0) {
            e.preventDefault();
            return;
          }
          const first = trapElements[0];
          const last = trapElements[trapElements.length - 1];
          const active = document.activeElement as HTMLElement | null;

          if (!active || !trapElements.includes(active)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          } else if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
          }
          return;
        }

        if (
          drawerRef.current &&
          document.activeElement &&
          drawerRef.current.contains(document.activeElement)
        ) {
          const focusables = getDrawerFocusables();
          const currentIndex = focusables.indexOf(
            document.activeElement as HTMLElement
          );
          if (currentIndex === -1 || focusables.length === 0) return;

          if (e.key === "ArrowDown") {
            e.preventDefault();
            focusables[(currentIndex + 1) % focusables.length].focus();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            focusables[
              (currentIndex - 1 + focusables.length) % focusables.length
            ].focus();
          } else if (e.key === "Home") {
            e.preventDefault();
            focusables[0].focus();
          } else if (e.key === "End") {
            e.preventDefault();
            focusables[focusables.length - 1].focus();
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown, true);
      wasOpenRef.current = true;

      return () => {
        window.cancelAnimationFrame(focusFrame);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleKeyDown, true);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (restoreFocusOnCloseRef.current) {
        toggleRef.current?.focus();
      }
    }
  }, [isOpen]);

  const handleClose = () => {
    restoreFocusOnCloseRef.current = true;
    setIsOpen(false);
  };

  const handleLinkClick = () => {
    restoreFocusOnCloseRef.current = false;
    setIsOpen(false);
  };

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-1 bg-burnt-orange z-50 pointer-events-none transition-[width] duration-75"
        style={{ width: `${scrollPct.toFixed(1)}%` }}
        aria-hidden="true"
      />

      <div className="reveal-nav" data-open={String(isOpen)}>
        <button
          ref={toggleRef}
          className="reveal-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="navigation-07-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
        >
          <span className="mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="label">
            <span className="open-label">Menu</span>
            <span className="close-label">Close</span>
          </span>
        </button>

        <nav
          ref={drawerRef}
          className="reveal-drawer"
          id="navigation-07-menu"
          aria-label="Primary Navigation"
          aria-hidden={!isOpen}
          {...(!isOpen ? { inert: true } : {})}
        >
          <div className="reveal-drawer-content">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src={BRAND_LOGO_PATH}
                alt="Monoversal Hub logo"
                width={40}
                height={40}
                className="w-10 h-10 rounded-md object-cover border border-outline-dark/50 shrink-0"
              />
              <div className="flex flex-col">
                <p className="reveal-drawer-label !mb-0 !text-cream">
                  Monoversal Hub
                </p>
                <p className="font-mono text-mono-sm text-outline tracking-wide">
                  {BRAND_SLOGAN}
                </p>
              </div>
            </div>
            <ul className="reveal-links">
              <li>
                <Link
                  href="/"
                  aria-current={pathname === "/" ? "page" : undefined}
                  onClick={handleLinkClick}
                >
                  <span>Home</span>
                  <span className="reveal-line" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  aria-current={
                    pathname === "/how-it-works" ? "page" : undefined
                  }
                  onClick={handleLinkClick}
                >
                  <span>How It Works</span>
                  <span className="reveal-line" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/assessment" onClick={handleLinkClick}>
                  <span>2-Min Assessment</span>
                  <span className="reveal-line" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/#work" onClick={handleLinkClick}>
                  <span>Concept Teardowns</span>
                  <span className="reveal-line" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/#pricing" onClick={handleLinkClick}>
                  <span>Pricing</span>
                  <span className="reveal-line" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/#faq" onClick={handleLinkClick}>
                  <span>FAQ</span>
                  <span className="reveal-line" aria-hidden="true" />
                </Link>
              </li>
            </ul>
            <div className="reveal-divider" aria-hidden="true" />
            <div className="reveal-socials">
              <Link href="/assessment" onClick={handleLinkClick}>
                <span>Book via Calendly</span>
                <span className="reveal-line" aria-hidden="true" />
              </Link>
              <a href={`mailto:${STUDIO_EMAIL}`}>
                <span>Email Studio</span>
                <span className="reveal-line" aria-hidden="true" />
              </a>
              <Link href="/privacy" onClick={handleLinkClick}>
                <span>Privacy</span>
                <span className="reveal-line" aria-hidden="true" />
              </Link>
              <Link href="/terms" onClick={handleLinkClick}>
                <span>Terms</span>
                <span className="reveal-line" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>

        <div className="reveal-sheet back" aria-hidden="true" />
        <div className="reveal-sheet front" aria-hidden="true" />

        <div className="reveal-page">
          <div
            className="reveal-page-content"
            aria-hidden={isOpen || undefined}
            {...(isOpen ? { inert: true } : {})}
          >
            {/* Studio Header Bar */}
            <header
              {...(isHome ? { "data-hero-01-header": "" } : {})}
              className="sticky top-0 z-30 bg-cream/95 backdrop-blur-sm border-b border-outline"
            >
              <div className="max-w-[1280px] mx-auto px-gutter-md lg:pl-gutter-xl pr-36 lg:pr-44 h-20 flex items-center justify-between gap-gutter-lg">
                <Link
                  href="/"
                  className="group inline-flex items-center gap-gutter-sm min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded whitespace-nowrap shrink-0"
                >
                  <Image
                    src={BRAND_LOGO_PATH}
                    alt=""
                    aria-hidden="true"
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded object-cover shrink-0 transition-transform duration-state-change group-hover:scale-105"
                  />
                  <span className="font-headline text-headline-sm text-on-cream tracking-tight">
                    Monoversal Hub
                  </span>
                </Link>

                <div className="flex items-center gap-gutter-md shrink-0">
                  <Link
                    href="/assessment"
                    className="hidden sm:inline-flex btn-tactile group whitespace-nowrap shrink-0 items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream active:scale-[0.98] transition-all duration-state-change"
                  >
                    <span>Take the 2-Min Assessment</span>
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-state-change group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </header>

            <main className="pb-20 sm:pb-0">{children}</main>
          </div>

          <button
            className="reveal-cover"
            type="button"
            tabIndex={-1}
            aria-label="Close navigation menu"
            onClick={handleClose}
          />
        </div>
      </div>

      {/* Sticky Mobile Conversion Bar */}
      {!isOpen && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-sm border-t border-outline px-gutter-md py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-2.5">
            <Link
              href="/#pricing"
              className="shrink-0 min-h-[44px] px-3.5 inline-flex items-center justify-center rounded border border-outline bg-surface-card font-label text-label-md text-on-surface-card"
            >
              Pricing
            </Link>
            <Link
              href="/assessment"
              className="btn-tactile flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-md hover:bg-burnt-orange-hover"
            >
              <span>Take 2-Min Assessment</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
