import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    step: "01",
    title: "Assessment",
    body: "You complete a short diagnostic that looks at how people currently find you, where interest usually stalls, and what kind of page would help close the gap. This replaces guessing or browsing packages.",
  },
  {
    step: "02",
    title: "Review & proposal",
    body: "The studio reviews your answers, confirms fit and scope, and sends a clear proposal. Investment is based on the outcome you want — not a public price list.",
  },
  {
    step: "03",
    title: "Onboarding",
    body: "Once agreed, a short intake collects brand assets, copy references and the exact conversion objective for the page.",
  },
  {
    step: "04",
    title: "Design & build",
    body: "A mobile-first conversion page is designed and built around one offer and one primary action. Clean spacing, sharp typography, one clear path that closes the gap.",
  },
  {
    step: "05",
    title: "Launch",
    body: "The page is checked across devices and goes live. A 30-day material defect warranty is included. Content changes and new features after launch are handled separately.",
  },
];

export const metadata = {
  title: "How it works — Monoversal Hub",
  description:
    "How Monoversal Hub works: assessment first, then a focused conversion landing page built around one offer.",
  openGraph: {
    title: "How it works — Monoversal Hub",
    description:
      "How Monoversal Hub works: assessment first, then a focused conversion landing page built around one offer.",
    url: "https://monoversalhub.vercel.app/how-it-works",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/how-it-works/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "How it works — Monoversal Hub",
      },
    ],
  },
};

export default function HowItWorksPage() {
  return (
    <main>
      <section className="border-b border-border bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))]">
        <div className="container py-16 md:py-20">
          <h1 className="font-display max-w-2xl text-4xl font-medium tracking-tight md:text-5xl">
            How it works
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[hsl(var(--brand-muted))]">
            A clear process. No package theatre. We start by helping you see the
            gap so both sides understand what is actually needed.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container py-16 md:py-20">
          <div className="grid gap-10 md:gap-12">
            {steps.map((item) => (
              <div
                key={item.step}
                className="grid gap-4 md:grid-cols-[80px_1fr] md:gap-8"
              >
                <div className="font-display text-2xl font-medium text-[hsl(var(--brand-orange))]">
                  {item.step}
                </div>
                <div>
                  <h2 className="font-display text-2xl font-medium tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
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
              It shows where interest usually stalls. No prices, no package push
              — just a clearer next step.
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

