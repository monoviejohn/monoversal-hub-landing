import type { MetadataRoute } from "next";

const BASE_URL = "https://monoversalhub.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/how-it-works",
    "/about",
    "/faq",
    "/blog",
    "/blog/one-destination-not-ten-links",
    "/blog/when-interest-stalls",
    "/assessment",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/assessment" ? 0.9 : 0.7,
  }));
}
