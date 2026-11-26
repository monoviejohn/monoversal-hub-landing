import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "Do I need a full website or just a landing page?",
    a: "If you are driving traffic to sell one specific offer, a multi-page site creates distraction. A single conversion page keeps visitor focus on one outcome.",
  },
  {
    q: "What is included in a landing page project?",
    a: "Custom responsive design, mobile optimisation, one clear conversion path, analytics setup and a 30-day post-launch material defect warranty.",
  },
  {
    q: "Can you guarantee a conversion rate or sales result?",
    a: "No. Conversion depends on offer strength, pricing, traffic quality and follow-up. What we guarantee is a page built to give your offer its best possible chance to convert.",
  },
  {
    q: "Who is this for?",
    a: "Coaches, consultants, course creators, YouTube educators and high-ticket tutors who already have an audience or traffic source and a clear monetizable offer.",
  },
  {
    q: "How does pricing work?",
    a: "Investment is based on the outcome you want and the scope required. Packages and prices are not published on the site. The assessment and a short review come first; a clear proposal follows when there is a fit.",
  },
  {
    q: "How fast is the turnaround?",
    a: "Timelines are confirmed per project in the proposal and Statement of Work. They depend on how quickly brand assets and approvals are provided. No fixed public timeline is promised.",
  },
  {
    q: "What is the assessment?",
    a: "A short diagnostic that looks at how you currently get customers, where attention is lost, and what kind of page would help. It produces a clear result so both sides understand the real need before any proposal.",
  },
  {
    q: "Is Monoversal Hub a large agency?",
    a: "No. It is a lean, specialized studio currently onboarding early client engagements. That means direct, one-on-one involvement in every project.",
  },
];

export const metadata = {
  title: "FAQ — Monoversal Hub",
  description:
    "Common questions about conversion landing pages, the assessment, pricing principles and who Monoversal Hub works with.",
};

export default function FAQPage() {
  return (
    <main>
      <section className="border-b border-border bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))]">
        <div className="container py-16 md:py-20">
          <h1 className="font-display max-w-2xl text-4xl font-medium tracking-tight md:text-5xl">
            Common questions
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[hsl(var(--brand-muted))]">
            Plain answers. No hype. No package comparison tables.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container py-16 md:py-20">
          <div className="mx-auto max-w-2xl space-y-6">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-lg border border-border p-6"
              >
                <h2 className="font-display text-lg font-medium">{item.q}</h2>
                <p className="mt-2 text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))]">
        <div className="container flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
              Still clarifying what you need?
            </h2>
            <p className="mt-2 max-w-lg opacity-90">
              The assessment is designed for that. Short, focused, and honest
              about readiness.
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
