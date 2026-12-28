import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "One destination, not ten links | Monoversal Hub",
  description:
    "Sending people to a menu of options feels helpful. Often it is the moment focus disappears — for coaches, educators and creators with an audience.",
  openGraph: {
    title: "One destination, not ten links | Monoversal Hub",
    description:
      "Sending people to a menu of options feels helpful. Often it is the moment focus disappears — for coaches, educators and creators with an audience.",
    url: "https://monoversalhub.vercel.app/blog/one-destination-not-ten-links",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/blog/one-destination-not-ten-links/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "One destination, not ten links | Monoversal Hub",
      },
    ],
  },
};

export default function PostPage() {
  return (
    <main>
      <article className="border-b border-border bg-[hsl(var(--brand-cream))]">
        <div className="container max-w-2xl py-14 md:py-20">
          <p className="text-sm text-[hsl(var(--brand-dark))]/55">
            <Link href="/blog" className="hover:text-[hsl(var(--brand-dark))]">
              Blog
            </Link>
            <span className="mx-2">·</span>
            25 Nov 2026 · 4 min
          </p>

          <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-[hsl(var(--brand-dark))] md:text-4xl">
            One destination, not ten links
          </h1>

          <div className="mt-10 space-y-6 text-[16px] leading-relaxed text-[hsl(var(--brand-dark))]/85">
            <p>
              Someone finishes your video, or leaves a comment, or messages you
              after a session. They are ready for a next step. You send them to
              the place you always send people: a page of links.
            </p>
            <p>
              Course. Calendar. Free resource. Newsletter. Shop. About. Each
              one is reasonable on its own. Together they ask the visitor to
              choose before they understand what matters most right now.
            </p>
            <p>
              That choice is work. Many people do not complete it. They did not
              become less interested. They met a fork in the road with no clear
              sign.
            </p>

            <h2 className="font-display pt-4 text-xl font-medium text-[hsl(var(--brand-dark))]">
              Menus feel complete. Paths convert.
            </h2>
            <p>
              A multi-link page is easy to maintain and honest about everything
              you offer. It is a poor answer to a single moment of intent —
              “how do I work with you?” or “where do I sign up for this?”
            </p>
            <p>
              In those moments, one focused destination works harder than a
              full inventory. One page. One offer. One primary action. The rest
              can exist elsewhere; it does not need to compete in the same
              breath.
            </p>

            <h2 className="font-display pt-4 text-xl font-medium text-[hsl(var(--brand-dark))]">
              What changes when the destination is clear
            </h2>
            <p>
              You stop re-explaining the same next step in DMs. Visitors stop
              guessing which link is “the real one.” You can measure whether
              the path is working because there is one place to measure.
            </p>
            <p>
              That does not require a large site. It requires deciding what
              this traffic is for, and building a page that serves that
              decision only.
            </p>

            <h2 className="font-display pt-4 text-xl font-medium text-[hsl(var(--brand-dark))]">
              Before you rearrange every link
            </h2>
            <p>
              It helps to know whether your real gap is the destination, the
              offer itself, or how people find you in the first place. A short
              assessment walks through those questions in plain language and
              names the pattern that shows up in your answers.
            </p>
            <p>
              Use it when you are tired of sending the same three links and
              hoping the right person picks the right one.
            </p>
          </div>

          <div className="mt-12 rounded-lg border border-[hsl(var(--brand-dark))]/10 bg-white/60 p-6">
            <p className="text-sm text-[hsl(var(--brand-dark))]/60">Next step</p>
            <p className="mt-1 font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              Map your path in a few questions
            </p>
            <p className="mt-2 text-sm text-[hsl(var(--brand-dark))]/75">
              The assessment shows where interest usually stalls — without a
              sales pitch on the way in.
            </p>
            <Button
              className="mt-4 bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))] hover:opacity-90"
              asChild
            >
              <a href="/assessment">
                See the gap
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <p className="mt-10 text-sm text-[hsl(var(--brand-dark))]/55">
            <Link href="/blog" className="hover:text-[hsl(var(--brand-dark))]">
              ← All posts
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}

