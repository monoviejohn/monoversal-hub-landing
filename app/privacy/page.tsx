import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | Monoversal Hub",
  description:
    "How Monoversal Hub collects, uses and protects information from the website and the Assessment.",
  openGraph: {
    title: "Privacy | Monoversal Hub",
    description:
      "How Monoversal Hub collects, uses and protects information from the website and the Assessment.",
    url: "https://monoversalhub.vercel.app/privacy",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/privacy/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Privacy | Monoversal Hub",
      },
    ],
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-[hsl(var(--brand-cream))]">
      <div className="container max-w-2xl py-16 md:py-24">
        <p className="text-sm text-[hsl(var(--brand-dark))]/60">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-[hsl(var(--brand-dark))] md:text-4xl">
          Privacy
        </h1>
        <p className="mt-4 text-[hsl(var(--brand-dark))]/70">
          Last updated: 25 November 2026
        </p>

        <div className="prose-brand mt-10 space-y-8 text-[15px] leading-relaxed text-[hsl(var(--brand-dark))]/85">
          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Who we are
            </h2>
            <p className="mt-2">
              Monoversal Hub is a business name registered with the Corporate
              Affairs Commission of Nigeria (BN 9319562), operated by Monovie
              Peniel John. Contact:{" "}
              <a
                href="mailto:monoversalhub@gmail.com"
                className="text-[hsl(var(--brand-orange))] underline-offset-2 hover:underline"
              >
                monoversalhub@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              What this policy covers
            </h2>
            <p className="mt-2">
              This page explains what information we collect on this website and
              through the Assessment, why we collect it, and how we handle it.
              It applies to visitors and people who complete the Assessment.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Information we collect
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Assessment answers</strong> — the responses you give
                about your work, traffic, and conversion path, plus the name and
                contact details you choose to provide.
              </li>
              <li>
                <strong>Contact messages</strong> — if you email us or use a
                contact path on the site.
              </li>
              <li>
                <strong>Basic usage data</strong> — page views and events (for
                example Assessment starts) via analytics tools such as Google
                Analytics, where configured.
              </li>
            </ul>
            <p className="mt-3">
              We do not collect payment card details on this website. Payments
              for client work, when they happen, are handled through separate
              payment providers after a proposal and agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              How we use it
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>To show you the Assessment result and explain the pattern we see.</li>
              <li>To follow up when you ask for a conversation or submit contact details.</li>
              <li>To improve the site and understand which content is useful.</li>
              <li>To run the studio and fulfil any later client agreement.</li>
            </ul>
            <p className="mt-3">
              We do not sell your information. We do not use Assessment answers
              to build public case studies without your clear permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Where data lives
            </h2>
            <p className="mt-2">
              Assessment submissions are sent to systems we control or configure
              (for example a secure webhook and spreadsheet or equivalent).
              Analytics data is processed by the analytics provider under their
              terms. Email is handled through our email provider.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              How long we keep it
            </h2>
            <p className="mt-2">
              We keep Assessment and contact information only as long as needed
              to respond, qualify, and (if relevant) deliver work, or as required
              for legitimate business records. You can ask us to delete or
              correct your information by emailing us.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Your choices
            </h2>
            <p className="mt-2">
              You can complete the Assessment without an obligation to buy
              anything. You can contact us to request access, correction, or
              deletion of personal data we hold about you, subject to any legal
              retention needs.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Changes
            </h2>
            <p className="mt-2">
              We may update this page from time to time. The “Last updated” date
              at the top will change when we do.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Contact
            </h2>
            <p className="mt-2">
              Questions about privacy:{" "}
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

