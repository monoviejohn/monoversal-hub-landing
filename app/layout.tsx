import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Crimson_Pro, Recursive, Source_Code_Pro } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-crimson",
});

const recursive = Recursive({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-recursive",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-source-code",
});

export const viewport: Viewport = {
  themeColor: "#FBF7F0",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://monoversalhub.vercel.app"),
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
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Monoversal Hub — Warm Attention to Booked Calls",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@MonoviePJ",
    creator: "@MonoviePJ",
    title: "Monoversal Hub — Warm Attention to Booked Calls",
    description:
      "Replace scattered bio links with one calm offer page in 14 days—$2,500 upfront, 100% ownership, 30-day warranty. Build fast, grow faster.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.svg", sizes: "180x180", type: "image/svg+xml" },
    ],
    other: [
      {
        rel: "android-chrome-icon",
        url: "/android-chrome-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        rel: "android-chrome-icon",
        url: "/android-chrome-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#F04D23",
      },
      {
        rel: "manifest",
        url: "/site.webmanifest",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Monoversal Hub",
      url: "https://monoversalhub.vercel.app",
      email: "mailto:monoversalhub@gmail.com",
      slogan: "Build fast, grow faster.",
      description:
        "For creators, coaches, and solo operators. Replace scattered bio links with one calm page built around a single paid offer in 14 days.",
      logo: "https://monoversalhub.vercel.app/images/monoversal_logo_mark_1798818008108.jpg",
      image: "https://monoversalhub.vercel.app/images/og_home_card_1798818010728.jpg",
      founder: {
        "@type": "Person",
        name: "Monovie John",
        jobTitle: "Founder & Lead Builder",
        email: "mailto:monoversalhub@gmail.com",
        sameAs: [
          "https://www.linkedin.com/in/monovie-john-609849250",
          "https://github.com/monoviejohn",
          "https://x.com/MonoviePJ",
          "https://www.instagram.com/monoviepj",
          "https://www.tiktok.com/@monoviepj",
          "https://www.facebook.com/share/19MMkNfVQm/",
        ],
      },
      sameAs: [
        "https://share.google/6c1WkqwBnE8dfnbSD",
        "https://www.linkedin.com/in/monovie-john-609849250",
        "https://github.com/monoviejohn",
        "https://x.com/MonoviePJ",
        "https://www.instagram.com/monoviepj",
        "https://www.tiktok.com/@monoviepj",
        "https://www.facebook.com/share/19MMkNfVQm/",
      ],
      makesOffer: {
        "@type": "Offer",
        name: "14-Day Single-Offer Conversion Page Sprint",
        price: "2500",
        priceCurrency: "USD",
        description:
          "Fixed 100% upfront fee including Discovery audit, 30-minute onboarding interview, copywriting, custom responsive design, 2 revision rounds, domain and Calendly integration, 100% ownership handoff, on-time 14-day pledge, and 30-day material defect warranty.",
      },
    },
    {
      "@type": "WebSite",
      name: "Monoversal Hub",
      url: "https://monoversalhub.vercel.app",
      description: "One page. One offer. One conversion. Build fast, grow faster.",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${crimsonPro.variable} ${recursive.variable} ${sourceCodePro.variable}`}
    >
      <body className="bg-cream text-on-cream font-body min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
