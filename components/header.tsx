"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[hsl(var(--brand-dark))]/10 bg-[hsl(var(--brand-cream))]/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-base font-medium tracking-tight sm:text-lg text-[hsl(var(--brand-dark))]"
        >
          Monoversal Hub
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[hsl(var(--brand-dark))]/80 transition hover:text-[hsl(var(--brand-dark))]"
            >
              {item.label}
            </Link>
          ))}
          <Button
            size="sm"
            className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))] hover:opacity-90"
            asChild
          >
            <a href="/assessment">
              See the gap
            </a>
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-[hsl(var(--brand-dark))] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "border-t border-[hsl(var(--brand-dark))]/10 md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="container flex flex-col gap-1 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-3 min-h-[44px] text-sm text-[hsl(var(--brand-dark))]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 px-3">
            <Button
              className="w-full bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))] hover:opacity-90"
              asChild
            >
              <a href="/assessment">
                See the gap
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
