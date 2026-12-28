import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "When someone is interested — and then nothing happens | Monoversal Hub",
  description:
    "Interest is not the same as a clear next step. A look at the quiet gap between “I’m interested” and “yes” for coaches, educators and creators.",
  openGraph: {
    title: "When someone is interested — and then nothing happens | Monoversal Hub",
    description:
      "Interest is not the same as a clear next step. A look at the quiet gap between “I’m interested” and “yes” for coaches, educators and creators.",
    url: "https://monoversalhub.vercel.app/blog/when-interest-stalls",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/blog/when-interest-stalls/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "When someone is interested — and then nothing happens | Monoversal Hub",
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
            When someone is interested — and then nothing happens
          </h1>

          <div className="mt-10 space-y-6 text-[16px] leading-relaxed text-[hsl(var(--brand-dark))]/85">
            <p>
              You post something useful. A few people reply. Someone asks how to
              join, or where to start, or whether you still run that programme.
            </p>
            <p>
              You answer. You send a link — or three. You explain the next step
              in a message because the place you usually send people does not
              quite say it on its own.
            </p>
            <p>
              A day later the thread is quiet. Not because the interest was
              fake. Because the path from “I’m interested” to “yes” still asked
              them to assemble the answer themselves.
            </p>

            <h2 className="font-display pt-4 text-xl font-medium text-[hsl(var(--brand-dark))]">
              Interest is not the bottleneck
            </h2>
            <p>
              For a lot of coaches, course creators and educators, attention is
              already there in some form: a channel, a list, a room of people
              who know the work. What is missing is a single place that answers
              the obvious questions and asks for one clear action.
            </p>
            <p>
              When that place does not exist, the work falls back onto you —
              repeated explanations, scattered links, and the hope that the
              right person will stick with the conversation long enough to
              figure it out.
            </p>

            <h2 className="font-display pt-4 text-xl font-medium text-[hsl(var(--brand-dark))]">
              What the gap usually looks like
            </h2>
            <p>It is ordinary, not dramatic:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>A link-in-bio that offers several doors and no priority.</li>
              <li>A site that describes everything and asks for nothing.</li>
              <li>A booking process that only lives in your head or in DMs.</li>
              <li>An offer that is clear to you and fuzzy to someone new.</li>
            </ul>
            <p>
              None of those mean the work is weak. They mean the path is still
              unfinished.
            </p>

            <h2 className="font-display pt-4 text-xl font-medium text-[hsl(var(--brand-dark))]">
              A clearer next step
            </h2>
            <p>
              Before building anything new, it helps to see where interest
              actually stalls in your situation — not in a generic playbook.
              That is what a short assessment is for: a few honest questions
              about how people find you, what happens next, and where things
              get messy.
            </p>
            <p>
              The point is not to sell a page. It is to make the gap visible so
              the next decision (if there is one) is based on your real path,
              not on a guess.
            </p>
          </div>

          <div className="mt-12 rounded-lg border border-[hsl(var(--brand-dark))]/10 bg-white/60 p-6">
            <p className="text-sm text-[hsl(var(--brand-dark))]/60">Next step</p>
            <p className="mt-1 font-display text-lg font-medium text-[hsl(var(--brand-dark))]">
              See where your path stalls
            </p>
            <p className="mt-2 text-sm text-[hsl(var(--brand-dark))]/75">
              A short assessment. No pitch — just a clearer picture of the gap
              between interest and yes.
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

