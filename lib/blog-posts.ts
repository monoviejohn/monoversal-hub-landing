export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
};

/** Published posts — newest first */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "when-interest-stalls",
    title: "When someone is interested — and then nothing happens",
    excerpt:
      "Interest is not the same as a clear next step. A look at the quiet gap between “I’m interested” and “yes.”",
    date: "2026-11-25",
    readingMinutes: 4,
  },
  {
    slug: "one-destination-not-ten-links",
    title: "One destination, not ten links",
    excerpt:
      "Sending people to a menu of options feels helpful. Often it is the moment focus disappears.",
    date: "2026-11-25",
    readingMinutes: 4,
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
