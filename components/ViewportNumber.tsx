"use client";

import { useEffect, useRef, useState } from "react";
import NumberFlow, { type Format, type Trend } from "@number-flow/react";

interface ViewportNumberProps {
  startValue: number;
  value: number;
  format?: Format;
  prefix?: string;
  suffix?: string;
  trend?: Trend;
  threshold?: number;
  className?: string;
}

export function ViewportNumber({
  startValue,
  value,
  format,
  prefix,
  suffix,
  trend = 1,
  threshold = 0.5,
  className = "nf-number",
}: ViewportNumberProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState(startValue);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setDisplayed(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setDisplayed(value);
        observer.disconnect();
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, threshold]);

  return (
    <span ref={rootRef} className="inline-block">
      <NumberFlow
        value={displayed}
        format={format}
        prefix={prefix}
        suffix={suffix}
        trend={trend}
        className={className}
      />
    </span>
  );
}
