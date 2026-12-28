import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About — Monoversal Hub",
  description:
    "Monoversal Hub is a specialized studio that builds conversion-focused landing pages for coaches, course creators and educators.",
  openGraph: {
    title: "About — Monoversal Hub",
    description:
      "Monoversal Hub is a specialized studio that builds conversion-focused landing pages for coaches, course creators and educators.",
    url: "https://monoversalhub.vercel.app/about",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/about/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "About — Monoversal Hub",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-border bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))]">
        <div className="container py-16 md:py-20">
          <h1 className="font-display max-w-2xl text-4xl font-medium tracking-tight md:text-5xl">
            About Monoversal Hub
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[hsl(var(--brand-muted))]">
            A lean, specialized studio. Direct involvement. Education first.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container py-16 md:py-20">
          <div className="mx-auto max-w-2xl space-y-8">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight">
                What we do
              </h2>
              <p className="mt-3 text-muted-foreground">
                Monoversal Hub builds conversion-focused landing pages for
                coaches, consultants, course creators, educators, and local
                service providers who already get interest and need a clear
                place to send it.
              </p>
              <p className="mt-3 text-muted-foreground">
                We do not build generic brochure websites. We build dedicated
                conversion destinations that close the gap between interest and
                the next step: one page, one offer, one primary action.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight">
                Who it is for
              </h2>
              <p className="mt-3 text-muted-foreground">
                People who already attract attention — through social media,
                recommendations, YouTube, walk-ins or local search — and need the
                missing layer that turns that interest into a clear yes.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight">
                What we do not do
              </h2>
              <ul className="mt-3 list-inside list-disc space-y-2 text-muted-foreground">
                <li>Publish packages or prices on the public site</li>
                <li>Guarantee conversion rates or revenue outcomes</li>
                <li>Invent testimonials or case studies</li>
                <li>Present secondary services as equal to the flagship landing page</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight">
                How the studio operates
              </h2>
              <p className="mt-3 text-muted-foreground">
                Monoversal Hub is early-stage and hands-on. Every project gets
                direct involvement. The process starts by helping you see the
                gap so both sides understand the real need before any proposal
                is written.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/30 p-6">
              <div className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--brand-orange))]">
                Founder &amp; Lead Developer
              </div>
              <h2 className="mt-1 font-display text-xl font-medium tracking-tight">
                Monovie Peniel John
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Registered sole-proprietor studio in Nigeria (BN 9319562).
                Direct, one-on-one engineering and design on every engagement.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a
                  href="https://www.linkedin.com/in/monovie-john-609849250"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[hsl(var(--brand-orange))]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/monoviejohn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[hsl(var(--brand-orange))]"
                >
                  GitHub
                </a>
                <a
                  href="https://share.google/6c1WkqwBnE8dfnbSD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[hsl(var(--brand-orange))]"
                >
                  Google Business Profile
                </a>
                <a
                  href="mailto:monoversalhub@gmail.com"
                  className="underline underline-offset-2 hover:text-[hsl(var(--brand-orange))]"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))]">
        <div className="container flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
              See the gap
            </h2>
            <p className="mt-2 max-w-lg opacity-90">
              It is the starting point. It clarifies where interest stalls
              before any commitment.
            </p>
          </div>
          <Button
            size="lg"
            className="shrink-0 bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))] hover:opacity-90"
            asChild
          >
            <a href="/assessment">
              See the gap
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}

