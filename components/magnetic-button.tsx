"use client";

import { useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  asChild?: boolean;
}

export function MagneticButton({
  children,
  strength = 0.4,
  className = "",
  asChild,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const { current: button } = ref;
      if (!button) return;
      const { left, top, width, height } = button.getBoundingClientRect();
      const x = e.clientX - left - width / 2;
      const y = e.clientY - top - height / 2;
      gsap.to(button, {
        x: x * strength,
        y: y * strength,
        duration: 0.5,
        ease: "power3.out",
      });
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    const { current: button } = ref;
    if (!button) return;
    gsap.to(button, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
  }, []);

  const handleMouseEnter = useCallback(() => {
    const { current: button } = ref;
    if (!button) return;
    gsap.to(button, { scale: 1.02, duration: 0.3, ease: "power3.out" });
  }, []);

  if (asChild) {
    const child = children as any;
    if (child && typeof child === "object" && "type" in child) {
      const { children: childChildren, ...childProps } = child.props;
      const Tag = child.type as any;
      return (
        <Tag
          ref={ref as any}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={handleMouseEnter}
          className={className}
          {...childProps}
        >
          {childChildren}
        </Tag>
      );
    }
  }

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
