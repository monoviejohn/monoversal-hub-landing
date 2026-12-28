import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms | Monoversal Hub",
  description:
    "Terms of use for the Monoversal Hub website and Assessment.",
  openGraph: {
    title: "Terms | Monoversal Hub",
    description:
      "Terms of use for the Monoversal Hub website and Assessment.",
    url: "https://monoversalhub.vercel.app/terms",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/terms/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Terms | Monoversal Hub",
      },
    ],
  },
};

export default function TermsPage() {
  return (
    <main className="bg-[hsl(var(--brand-cream))]">
      <div className="container max-w-2xl py-16 md:py-24">
        <p className="text-sm text-[hsl(var(--brand-dark))]/60">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-[hsl(var(--brand-dark))] md:text-4xl">
          Terms of use
        </h1>
        <p className="mt-4 text-[hsl(var(--brand-dark))]/70">
          Last updated: 25 November 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[hsl(var(--brand-dark))]/85">
          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              The site and the studio
            </h2>
            <p className="mt-2">
              This website is operated by Monoversal Hub (business name
              registered with the Corporate Affairs Commission of Nigeria, BN
              9319562), operated by Monovie Peniel John. By using this site you
              agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              What the site is for
            </h2>
            <p className="mt-2">
              The site provides information about conversion-focused landing
              pages and related ideas, and offers an Assessment that helps you
              clarify where interest may be stalling. It is educational and
              diagnostic in nature. Completing the Assessment does not create a
              client relationship or obligate either party to work together.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              No guarantees of results
            </h2>
            <p className="mt-2">
              We do not guarantee rankings, conversion rates, revenue, or any
              specific business outcome from reading this site or completing the
              Assessment. Any later project is governed by a separate written
              agreement (including scope, fees, and warranties). The studio’s
              standard project warranty, when a project is contracted, covers
              material defects against agreed acceptance criteria for a limited
              period after launch — not performance or revenue outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Assessment
            </h2>
            <p className="mt-2">
              The Assessment is a structured set of questions and a resulting
              pattern summary. It is not legal, financial, or professional advice
              beyond the studio’s area of web conversion work. You are
              responsible for the accuracy of the information you provide.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Intellectual property
            </h2>
            <p className="mt-2">
              Content on this site (text, design, branding) belongs to Monoversal
              Hub or its licensors unless stated otherwise. You may not copy or
              reuse substantial parts for commercial purposes without permission.
              Client project deliverables are handled under the relevant service
              agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Acceptable use
            </h2>
            <p className="mt-2">
              Do not misuse the site or Assessment (for example by attempting to
              disrupt service, scrape at scale, or submit automated or abusive
              content). We may suspend access if use is harmful or unlawful.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Limitation
            </h2>
            <p className="mt-2">
              To the fullest extent permitted by applicable law, Monoversal Hub
              and its operator are not liable for indirect or consequential loss
              arising from use of this website or the Assessment. Nothing in
              these terms excludes liability that cannot be excluded by law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Governing law
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of Nigeria. Client projects
              may use jurisdiction-specific addenda as stated in the relevant
              agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Contact
            </h2>
            <p className="mt-2">
              Questions:{" "}
              <a
                href="mailto:monoversalhub@gmail.com"
                className="text-[hsl(var(--brand-orange))] underline-offset-2 hover:underline"
              >
                monoversalhub@gmail.com
              </a>
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-[hsl(var(--brand-dark))]/60">
          <Link href="/" className="hover:text-[hsl(var(--brand-dark))]">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}

