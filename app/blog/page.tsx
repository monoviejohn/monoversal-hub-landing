import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata = {
  title: "Blog — Monoversal Hub",
  description:
    "Practical articles on conversion friction, landing pages and turning attention into action — for coaches, educators and creators.",
  openGraph: {
    title: "Blog — Monoversal Hub",
    description:
      "Practical articles on conversion friction, landing pages and turning attention into action — for coaches, educators and creators.",
    url: "https://monoversalhub.vercel.app/blog",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/blog/opengraph-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Blog — Monoversal Hub",
      },
    ],
  },
};

export default function BlogPage() {
  return (
    <main>
      <section className="border-b border-border bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-cream))]">
        <div className="container py-16 md:py-20">
          <h1 className="font-display max-w-2xl text-4xl font-medium tracking-tight md:text-5xl">
            Blog
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[hsl(var(--brand-muted))]">
            Practical writing on the conversion gap — for people who already
            have an audience.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container py-14 md:py-20">
          <ul className="mx-auto max-w-2xl divide-y divide-border">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug} className="py-8 first:pt-0 last:pb-0">
                <p className="text-sm text-muted-foreground">
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                  <span className="mx-2">·</span>
                  {post.readingMinutes} min
                </p>
                <h2 className="mt-2 font-display text-xl font-medium tracking-tight text-[hsl(var(--brand-dark))] md:text-2xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[hsl(var(--brand-orange))]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[hsl(var(--brand-dark))]/75">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[hsl(var(--brand-orange))] hover:opacity-90"
                >
                  Read
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[hsl(var(--brand-orange))] text-[hsl(var(--brand-cream))]">
        <div className="container flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
              Prefer to clarify your own situation?
            </h2>
            <p className="mt-2 max-w-lg opacity-90">
              Start the assessment when you are ready.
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

