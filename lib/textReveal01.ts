import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

export interface TextReveal01Options {
  ignoreManual?: boolean;
}

type SplitKind = "lines" | "words" | "chars";

const CONFIG = {
  lines: { duration: 1, stagger: 0.06, ease: "expo.out" },
  words: { duration: 1, stagger: 0.03, ease: "expo.out" },
  chars: { duration: 0.6, stagger: 0.01, ease: "expo.out" },
  scrollStart: "top 72%",
  scrubStart: "top 80%",
  scrubEnd: "top 20%",
  once: false,
  markers: false,
} as const;

export function textReveal01(
  scope: ParentNode = document,
  delay = 0,
  { ignoreManual = false }: TextReveal01Options = {}
): () => void {
  const allSplitEls = [
    ...scope.querySelectorAll<HTMLElement>("[data-reveal-01]"),
  ];
  if (allSplitEls.length === 0) return () => {};

  const autoEls = ignoreManual
    ? allSplitEls
    : allSplitEls.filter((el) => !el.hasAttribute("data-manual"));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(autoEls, { visibility: "visible" });
    return () => {};
  }

  const splits: SplitText[] = [];
  const ctx = gsap.context(
    () => {
      gsap.set(autoEls, { visibility: "visible" });

      allSplitEls.forEach((el) => {
        const splitType = el.getAttribute("data-reveal-01") as SplitKind | null;
        if (!splitType || !(splitType in CONFIG)) return;
        const c = CONFIG[splitType];

        let type: string;
        let mask: "lines" | "words" | "chars";
        let linesClass: string | undefined;
        let wordsClass: string | undefined;
        let charsClass: string | undefined;

        switch (splitType) {
          case "lines":
            type = "lines";
            mask = "lines";
            linesClass = "line";
            break;
          case "words":
            type = "words, lines";
            mask = "words";
            wordsClass = "word";
            linesClass = "line";
            break;
          case "chars":
            type = "chars, words, lines";
            mask = "chars";
            charsClass = "char";
            wordsClass = "word";
            linesClass = "line";
            break;
          default:
            return;
        }

        if (!ignoreManual && el.hasAttribute("data-manual")) {
          splits.push(
            SplitText.create(el, {
              type,
              mask,
              autoSplit: true,
              ...(linesClass && { linesClass }),
              ...(wordsClass && { wordsClass }),
              ...(charsClass && { charsClass }),
            })
          );
          return;
        }

        const scrollMode = el.getAttribute("data-scroll");
        const useScroll = el.hasAttribute("data-scroll");
        const useScrub = scrollMode === "scrub";

        splits.push(
          SplitText.create(el, {
            type,
            mask,
            autoSplit: true,
            ...(linesClass && { linesClass }),
            ...(wordsClass && { wordsClass }),
            ...(charsClass && { charsClass }),
            onSplit(instance) {
              const durationValue = parseFloat(el.dataset.duration ?? "");
              const staggerValue = parseFloat(el.dataset.stagger ?? "");
              const delayValue = parseFloat(el.dataset.delay ?? "");
              const duration = Number.isNaN(durationValue)
                ? c.duration
                : durationValue;
              const stagger = Number.isNaN(staggerValue)
                ? c.stagger
                : staggerValue;
              const elDelay = Number.isNaN(delayValue) ? 0 : delayValue;
              const ease = el.dataset.ease || c.ease;

              const targets = instance[splitType];
              const once = el.hasAttribute("data-once")
                ? el.getAttribute("data-once") !== "false"
                : CONFIG.once;

              const tween: gsap.TweenVars = {
                yPercent: 110,
                duration,
                stagger,
                delay: useScroll ? elDelay : elDelay + delay,
                immediateRender: true,
                ease,
              };

              if (useScrub) {
                tween.scrollTrigger = {
                  trigger: el,
                  start: CONFIG.scrubStart,
                  end: CONFIG.scrubEnd,
                  scrub: true,
                  markers: CONFIG.markers,
                  ...(once && { onLeave: (self) => self.kill(false) }),
                };
              } else if (useScroll) {
                const start =
                  !scrollMode || scrollMode === "true"
                    ? CONFIG.scrollStart
                    : scrollMode;
                tween.scrollTrigger = {
                  trigger: el,
                  start: `clamp(${start})`,
                  markers: CONFIG.markers,
                  ...(once
                    ? { once: true }
                    : { toggleActions: "play none none reverse" }),
                };
              }

              return gsap.from(targets, tween);
            },
          })
        );
      });
    },
    scope instanceof Element ? scope : undefined
  );

  return () => {
    splits.forEach((split) => split.revert());
    ctx.revert();
  };
}
