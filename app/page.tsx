import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Monoversal Hub — Warm Attention to Booked Calls",
  description:
    "Replace scattered bio links with one calm offer page in 14 days—$2,500 upfront, 100% ownership, 30-day warranty. Build fast, grow faster.",
  openGraph: {
    title: "Monoversal Hub — Warm Attention to Booked Calls",
    description:
      "Replace scattered bio links with one calm offer page in 14 days—$2,500 upfront, 100% ownership, 30-day warranty. Build fast, grow faster.",
    url: "https://monoversalhub.vercel.app",
    siteName: "Monoversal Hub",
    type: "website",
    images: [
      {
        url: "/images/og_home_card_1798818010728.jpg",
        width: 1376,
        height: 768,
        type: "image/jpeg",
        alt: "Warm oak studio desk with an open laptop displaying a calm Monoversal Hub editorial layout",
      },
    ],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
