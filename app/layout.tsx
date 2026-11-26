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
  title: "Monoversal Hub — Conversion Landing Pages for Experts & Educators",
  description:
    "Monoversal Hub builds conversion-focused landing pages for coaches, course creators and educators. Education first. Then the assessment that helps you clarify what you need.",
  openGraph: {
    title: "Monoversal Hub — Conversion Landing Pages",
    description:
      "Turn warm traffic into one clear action. Specialized landing pages for experts and educators who already have an audience.",
    url: "https://monoversalhub.vercel.app",
    siteName: "Monoversal Hub",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
