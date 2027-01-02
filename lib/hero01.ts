import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText, ScrollTrigger);

export function hero01(
  scope: ParentNode = document,
  header: Element | null = scope.querySelector("[data-hero-01-header]")
): gsap.core.Timeline | undefined {
  const mediaWrapper = scope.querySelector<HTMLElement>("[data-hero-01-media]");
  const image = scope.querySelector<HTMLElement>(".hero-01__image");
  const overlay = scope.querySelector<HTMLElement>("[data-hero-01-overlay]");

  if (!mediaWrapper || !image) return undefined;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(mediaWrapper, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    });
    gsap.set(image, { scale: 1 });
    if (overlay) gsap.set(overlay, { autoAlpha: 1 });
    if (header) gsap.set(header, { autoAlpha: 1 });
    return undefined;
  }

  gsap.set(mediaWrapper, {
    clipPath: "polygon(50% 20%, 50% 20%, 50% 80%, 50% 80%)",
  });
  gsap.set(image, { scale: 1 });
  if (overlay) gsap.set(overlay, { autoAlpha: 0 });
  if (header) gsap.set(header, { autoAlpha: 0 });

  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  timeline
    .to(mediaWrapper, {
      clipPath: "polygon(35% 20%, 65% 20%, 65% 80%, 35% 80%)",
      duration: 0.24,
      ease: "power2.inOut",
    })
    .to(image, { scale: 0.94, duration: 0.24, ease: "power2.inOut" }, "<")
    .to(
      mediaWrapper,
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.36,
        ease: "power3.out",
      },
      "-=0.05"
    )
    .to(image, { scale: 1, duration: 0.36, ease: "power3.out" }, "<")
    .addLabel("content", 0.15);

  if (overlay) {
    timeline.to(overlay, { autoAlpha: 1, duration: 0.45 }, "<+=0.08");
  }

  if (header) {
    timeline.to(
      header,
      { autoAlpha: 1, duration: 0.45, ease: "expo.out" },
      "content"
    );
  }

  return timeline;
}
