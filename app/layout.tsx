import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://monoversalhub.vercel.app"),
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
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Monoversal Hub",
  url: "https://monoversalhub.vercel.app",
  email: "monoversalhub@gmail.com",
  description:
    "Conversion landing pages for coaches, course creators, educators and local service providers.",
  founder: {
    "@type": "Person",
    name: "Monovie Peniel John",
    jobTitle: "Founder & Lead Developer",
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
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
