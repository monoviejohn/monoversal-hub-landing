"use client";

import { useEffect, useRef } from "react";

interface CalendlyPrefill {
  name?: string;
  email?: string;
}

interface CalendlyEmbedProps {
  url: string;
  prefill?: CalendlyPrefill;
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: CalendlyPrefill;
        utm?: Record<string, unknown>;
      }) => void;
    };
  }
}

const CALENDLY_SCRIPT_SRC =
  "https://assets.calendly.com/assets/external/widget.js";

function isSafeHttpsUrl(raw: string): boolean {
  try {
    return new URL(raw).protocol === "https:";
  } catch {
    return false;
  }
}

export function CalendlyEmbed({ url, prefill }: CalendlyEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefillName = prefill?.name?.trim() || "";
  const prefillEmail = prefill?.email?.trim() || "";
  const validUrl = isSafeHttpsUrl(url);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !validUrl) return;

    const mountWidget = () => {
      if (!containerRef.current || !window.Calendly) return;
      containerRef.current.innerHTML = "";
      window.Calendly.initInlineWidget({
        url,
        parentElement: containerRef.current,
        ...(prefillName || prefillEmail
          ? {
              prefill: {
                ...(prefillName ? { name: prefillName } : {}),
                ...(prefillEmail ? { email: prefillEmail } : {}),
              },
            }
          : {}),
      });
    };

    if (window.Calendly) {
      mountWidget();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${CALENDLY_SCRIPT_SRC}"]`
    );

    if (!script) {
      script = document.createElement("script");
      script.src = CALENDLY_SCRIPT_SRC;
      script.async = true;
      script.type = "text/javascript";
      document.body.appendChild(script);
    }

    const onLoad = () => mountWidget();
    script.addEventListener("load", onLoad);

    return () => {
      script?.removeEventListener("load", onLoad);
    };
  }, [url, validUrl, prefillName, prefillEmail]);

  if (!validUrl) return null;

  return (
    <div
      ref={containerRef}
      className="calendly-inline-widget w-full min-w-[320px] h-[700px] rounded bg-cream"
      data-url={url}
    />
  );
}
