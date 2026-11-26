import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About — Monoversal Hub",
  description:
    "Monoversal Hub is a specialized studio that builds conversion-focused landing pages for coaches, course creators and educators.",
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
                coaches, consultants, course creators, YouTube educators and
                tutors who already have an audience and a monetizable offer.
              </p>
              <p className="mt-3 text-muted-foreground">
                We do not build generic brochure websites. We build dedicated
                conversion destinations: one page, one offer, one primary action.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight">
                Who it is for
              </h2>
              <p className="mt-3 text-muted-foreground">
                People who already drive traffic or hold attention — and need
                the missing conversion layer between that attention and a clear
                next step (book a call, apply, enroll, buy).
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
                direct involvement. The process starts with an assessment so
                both sides understand the real need before any proposal is
                written.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))]">
        <div className="container flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
              See what you actually need
            </h2>
            <p className="mt-2 max-w-lg opacity-90">
              The assessment is the starting point. It helps clarify the
              conversion gap before any commitment.
            </p>
          </div>
          <Button
            size="lg"
            className="shrink-0 bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))] hover:opacity-90"
            asChild
          >
            <a href="/assessment">
              Start the assessment
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
