declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(
  event: string,
  params?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params ?? {});
  }
  // Always log in development for visibility
  if (process.env.NODE_ENV === "development") {
    console.info("[GA4]", event, params);
  }
}
