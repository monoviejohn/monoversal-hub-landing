import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Monoversal Hub — Conversion Destinations for Experts & Local Services",
  description:
    "Monoversal Hub builds focused conversion landing pages for coaches, course creators, educators and local service providers. Education first. Then we help you see the gap.",
  openGraph: {
    title: "Monoversal Hub — Turn warm interest into one clear next step",
    description:
      "One page. One offer. One clear action. Dedicated conversion destinations for experts and local service providers.",
    url: "https://monoversalhub.vercel.app",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Monoversal Hub — Turn warm interest into one clear next step",
      },
    ],
  },
};

import {
  ArrowRight,
  Target,
  Layers,
  Users,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { HeroSlider } from "@/components/hero-slider";
import { ScrollReveal } from "@/components/scroll-reveal";
import { MagneticButton } from "@/components/magnetic-button";

const problems = [
  {
    title: "Warm interest hits a menu of links",
    body: "Link-in-bio tools and multi-page sites force people to choose. The gap opens right there.",
  },
  {
    title: "Generic websites explain everything",
    body: "They try to be about the company, the services, the story and the offer at once. The primary action gets lost in the gap.",
  },
  {
    title: "Attention is not the bottleneck",
    body: "People who already get enquiries, messages or views still struggle to close the gap between interest and yes.",
  },
];

const outcomes = [
  {
    icon: Target,
    title: "One clear conversion path",
    body: "Every section serves a single primary action: Book a Call, Apply, Enroll, Register or Buy.",
  },
  {
    icon: Layers,
    title: "Built around one offer",
    body: "The page is engineered for the specific monetizable offer you are promoting right now — not a generic brochure.",
  },
  {
    icon: Users,
    title: "Made for experts with an audience",
    body: "Coaches, course creators, YouTube educators and tutors who already drive traffic and need the conversion layer.",
  },
];

const steps = [
  {
    step: "01",
    title: "Discovery",
    body: "A short assessment or call to lock in the goal, audience and scope.",
  },
  {
    step: "02",
    title: "Onboarding",
    body: "Brand assets, copy references and the exact conversion objective are collected.",
  },
  {
    step: "03",
    title: "Design & build",
    body: "Clean spacing, sharp typography and one focused conversion path. Mobile-first.",
  },
  {
    step: "04",
    title: "Launch",
    body: "Checked across devices, then live. 30-day material defect warranty included.",
  },
];

const faqs = [
  {
    q: "Do I need a full website or just a landing page?",
    a: "If you are driving traffic to sell one specific offer, a multi-page site creates distraction. A single conversion page keeps visitor focus on one outcome.",
  },
  {
    q: "What is included?",
    a: "Custom responsive design, mobile optimisation, one clear conversion path, analytics setup and a 30-day post-launch defect warranty.",
  },
  {
    q: "Can you guarantee a conversion rate or revenue result?",
    a: "No. Conversion depends on offer strength, pricing, traffic quality and follow-up. What we guarantee is a page built to give your offer its best possible chance to convert.",
  },
  {
    q: "Who is this for?",
    a: "Coaches, consultants, course creators, YouTube educators and high-ticket tutors who already have an audience or traffic source and a clear monetizable offer.",
  },
];

const ASSESSMENT_URL = "/assessment";

export default function Home() {
  return (
    <main>
      {/* Hero — Doc 03: who it is for + core problem + primary CTA */}
      <section className="relative overflow-hidden border-b border-border bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))]">
        <div className="container grid gap-6 md:gap-12 py-20 md:grid-cols-[1.25fr_1fr] md:items-start md:py-28">
          <ScrollReveal className="flex flex-col gap-6" delay={0} y={30}>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--brand-muted))]/40 px-4 py-1.5 text-sm text-[hsl(var(--brand-muted))]">
              Conversion destinations for experts and local service providers
            </div>
            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              Turn warm interest into{" "}
              <span className="text-[hsl(var(--brand-orange))]">
                one clear next step
              </span>
              .
            </h1>
            <p className="max-w-lg text-lg text-[hsl(var(--brand-muted))]">
              When people are already interested — from Instagram, WhatsApp,
              YouTube or a recommendation — they need one focused place to go.
              Monoversal Hub builds that page around the single offer you are
              selling right now. First we help you see the gap between interest
              and yes.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))] hover:opacity-90"
                asChild
              >
                <a
                  href={ASSESSMENT_URL}
                >
                  See the gap
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <p className="text-sm text-[hsl(var(--brand-muted))]">
                Short form. Shows where interest usually stalls.
              </p>
            </div>
            <p className="mt-4 text-sm text-[hsl(var(--brand-muted))]">
              Prefer to talk first?{" "}
              <a
                href="mailto:monoversalhub@gmail.com"
                className="underline underline-offset-2 hover:text-[hsl(var(--brand-cream))]"
              >
                Email us
              </a>
            </p>
          </ScrollReveal>
          <HeroSlider />
        </div>
      </section>

      {/* Problem — Doc 01 narrative */}
      <section className="border-b border-border bg-[hsl(var(--brand-cream))]">
        <div className="container py-16 md:py-20">
          <ScrollReveal className="flex flex-col gap-8" delay={0.1} y={40}>
            <h2 className="font-display max-w-2xl text-3xl font-medium tracking-tight text-[hsl(var(--brand-dark))] md:text-4xl">
              Holding attention is no longer the main problem.
              <span className="block text-[hsl(var(--brand-orange))]">
                The gap is.
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-[hsl(var(--brand-dark))]/80">
              When someone is interested and you send them to a link tree, a
              multi-page site, or just your WhatsApp, the focus often disappears.
              They face choices instead of one clear action. That quiet gap
              between “I’m interested” and the next step costs bookings,
              applications and sales.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {problems.map((item) => (
                <Card
                  key={item.title}
                  className="border-[hsl(var(--brand-dark))]/10 bg-white"
                >
                  <CardHeader>
                    <CardTitle className="text-[hsl(var(--brand-dark))]">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-[hsl(var(--brand-dark))]/70">
                      {item.body}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Solution */}
      <section className="border-b border-border">
        <div className="container py-16 md:py-20">
          <ScrollReveal className="flex flex-col gap-8" delay={0.2} y={40}>
            <h2 className="font-display max-w-xl text-3xl font-medium tracking-tight md:text-4xl">
              One page. One offer. One clear action.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              We close the gap between interest and the next step with a single,
              focused destination built around the offer you are selling right
              now.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
              {outcomes.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex flex-col gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[hsl(var(--brand-orange))]/10 text-[hsl(var(--brand-orange))]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-medium">{title}</h3>
                  <p className="text-sm text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container py-16 md:py-20">
          <ScrollReveal className="flex flex-col gap-6" delay={0.3} y={40}>
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
              Built for experts who already have an audience
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              We work with people who already drive traffic and have a clear
              monetizable offer — not beginners looking for their first clients.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Business, executive and health coaches",
                "Course creators and cohort leaders",
                "YouTube educators and knowledge brands",
                "High-ticket tutors and personal brands",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--brand-orange))]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* How we work — short version; full page later */}
      <section className="border-b border-border">
        <div className="container py-16 md:py-20">
          <ScrollReveal className="flex flex-col gap-8" delay={0.3} y={40}>
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
              How we work
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              A simple process. No package theatre on the public site.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((item) => (
                <div key={item.step}>
                  <div className="font-display text-sm font-medium text-[hsl(var(--brand-orange))]">
                    {item.step}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Honest positioning */}
      <section className="border-b border-border bg-[hsl(var(--brand-cream))]">
        <div className="container py-14 md:py-16">
          <ScrollReveal className="mx-auto max-w-2xl text-center" delay={0.4} y={40}>
            <MessageSquare className="mx-auto h-8 w-8 text-[hsl(var(--brand-orange))]" />
            <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-[hsl(var(--brand-dark))] md:text-3xl">
              A lean studio. Direct involvement.
            </h2>
            <p className="mt-4 text-[hsl(var(--brand-dark))]/80">
              Monoversal Hub is a specialized studio currently onboarding early
              client engagements. That means one-on-one involvement in every
              project — not a large agency process. No invented results. No
              inflated claims.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ — short set; full /faq page later */}
      <section className="border-b border-border">
        <div className="container py-16 md:py-20">
          <ScrollReveal className="flex flex-col gap-8" delay={0.4} y={40}>
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
              Common questions
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-2">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-lg border border-border p-6">
                  <h3 className="font-medium">{item.q}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA — Doc 01 + 03 language */}
      <section className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))]">
        <div className="container flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
              Ready to see what you actually need?
            </h2>
            <p className="mt-2 max-w-lg opacity-90">
              The assessment helps you clarify the real conversion gap. No
              packages pushed. No prices on the form. Just a clearer next step.
            </p>
          </div>
          <MagneticButton
            className="shrink-0 bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))] hover:opacity-90"
            asChild
          >
            <a
              href={ASSESSMENT_URL}
            >
              See the gap
              <ArrowRight className="h-4 w-4" />
            </a>
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}

