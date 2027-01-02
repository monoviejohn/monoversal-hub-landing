import type { Metadata } from "next";
import { HowItWorksClient } from "@/components/HowItWorksClient";

export const metadata: Metadata = {
  title: "How It Works: 14-Day Sprint — Monoversal Hub",
  description:
    "From leaking links to booked calls in 14 days. See the 4-step sprint, concept teardowns, 2 revisions, and 30-day warranty. Fixed $2,500.",
  openGraph: {
    title: "How It Works: 14-Day Sprint — Monoversal Hub",
    description:
      "From leaking links to booked calls in 14 days. See the 4-step sprint, concept teardowns, 2 revisions, and 30-day warranty. Fixed $2,500.",
    url: "https://monoversalhub.vercel.app/how-it-works",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/images/og_how_it_works_1798818009016.jpg",
        width: 1376,
        height: 768,
        type: "image/jpeg",
        alt: "Overhead flat-lay of architectural page wireframe sketches",
      },
    ],
  },
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
