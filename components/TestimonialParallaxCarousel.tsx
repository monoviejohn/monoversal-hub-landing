"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import KeenSlider from "keen-slider";
import { SCENARIO_SLIDES } from "@/lib/content";

interface ParallaxControls {
  setPlaying: (playing: boolean) => void;
  prev: () => void;
  next: () => void;
}

type ParallaxRoot = HTMLDivElement & {
  parallaxCarouselCleanup?: () => void;
  parallaxCarouselControls?: ParallaxControls;
};

interface ParallaxOptions {
  initialPlaying?: boolean;
  speedPxPerSec?: number;
  onHoverChange?: (hovered: boolean) => void;
}

function parallaxCarousel(
  scope: HTMLElement | Document = document,
  options: ParallaxOptions = {}
) {
  const selector = "[data-parallax-carousel]";
  const roots: ParallaxRoot[] =
    scope instanceof HTMLElement && scope.matches(selector)
      ? [scope as ParallaxRoot]
      : [...scope.querySelectorAll<ParallaxRoot>(selector)];

  roots.forEach((root) => {
    root.parallaxCarouselCleanup?.();

    const cards = [...root.querySelectorAll<HTMLElement>(":scope > .card")];
    const media = cards.map((card) =>
      card.querySelector<HTMLElement>(".media")
    );
    if (cards.length < 2 || media.some((layer) => !layer)) return;

    const mediaLayers = media as HTMLElement[];
    const styles = getComputedStyle(root);
    const gap = Number.parseFloat(styles.getPropertyValue("--gap")) || 0;
    const dragSpeed = Number.parseFloat(root.dataset.dragSpeed || "") || 0.502;
    const lineHeight = Number.parseFloat(styles.lineHeight) || 16;
    const dragGlide = 0.7;
    const wheelResponse = 130;
    const baseAutoSpeed = options.speedPxPerSec ?? 28;
    const speedResponseMs = 260;
    const positions: number[] = [];
    const offsets: number[] = [];
    const events = new AbortController();
    let renderFrame = 0;
    let autoplayFrame = 0;
    let autoplayTime = 0;
    let wheelRemaining = 0;
    let wheelTime = 0;
    let dragged = false;
    let isPlaying = options.initialPlaying ?? true;
    let isHovered = false;
    let isFocused = false;
    let isVisible = true;
    let cooldownUntil = 0;
    let cooldownTimer: number | null = null;
    let currentSpeed = 0;
    let travel =
      Number.parseFloat(styles.getPropertyValue("--parallax")) || 0;

    mediaLayers.forEach((layer) => {
      const image = layer.querySelector("img");
      if (!image) return;

      const reveal = async () => {
        try {
          await image.decode();
          if (!events.signal.aborted) image.setAttribute("data-ready", "");
        } catch {
          // Keep placeholder; later load can retry decode.
        }
      };

      image.addEventListener("load", reveal, { signal: events.signal });
      if (image.complete && image.naturalWidth > 0) reveal();
    });

    const stopWheel = () => {
      wheelRemaining = 0;
      wheelTime = 0;
    };

    const render = (instance: InstanceType<typeof KeenSlider>) => {
      const details = instance.track.details;
      if (!details) return;

      let origin = 0;
      details.slides.forEach((slide, index) => {
        const position = slide.distance * instance.size - origin;
        origin += slide.size * instance.size;
        if (positions[index] !== position) {
          positions[index] = position;
          cards[index].style.transform = `translate3d(${position}px, 0, 0)`;
        }

        if (slide.portion === 0) return;

        const progress = Math.max(
          0,
          Math.min(1, (1 - slide.distance) / (1 + slide.size))
        );
        const offset = travel * progress;
        if (offsets[index] === offset) return;

        offsets[index] = offset;
        mediaLayers[index].style.transform = `translate3d(${offset}px, 0, 0)`;
      });
    };

    const flush = (instance: InstanceType<typeof KeenSlider>, time: number) => {
      if (wheelRemaining !== 0) {
        const elapsed = wheelTime ? Math.min(time - wheelTime, 64) : 1000 / 60;
        wheelTime = time;
        const step =
          Math.abs(wheelRemaining) < 0.1
            ? wheelRemaining
            : wheelRemaining * (1 - Math.exp(-elapsed / wheelResponse));
        wheelRemaining -= step;
        instance.track.add(step / instance.size);
      }

      render(instance);
      renderFrame = 0;
      if (wheelRemaining !== 0) {
        renderFrame = requestAnimationFrame((nextTime) =>
          flush(instance, nextTime)
        );
      } else {
        wheelTime = 0;
      }
    };

    const scheduleRender = (instance: InstanceType<typeof KeenSlider>) => {
      if (instance.animator.active) {
        cancelAnimationFrame(renderFrame);
        renderFrame = 0;
        render(instance);
      } else if (!renderFrame) {
        renderFrame = requestAnimationFrame((time) => flush(instance, time));
      }
    };

    const slider = new KeenSlider(root, {
      selector: cards,
      loop: true,
      mode: "free",
      dragSpeed,
      renderMode: "custom",
      slides: { perView: "auto", spacing: gap },
      created(instance: InstanceType<typeof KeenSlider>) {
        instance.track.add(-0.06);
        scheduleRender(instance);
      },
      detailsChanged: scheduleRender,
      updated(instance: InstanceType<typeof KeenSlider>) {
        stopWheel();
        travel =
          Number.parseFloat(getComputedStyle(root).getPropertyValue("--parallax")) ||
          0;
        scheduleRender(instance);
      },
      dragStarted() {
        stopWheel();
        dragged = false;
        currentSpeed = 0;
        root.setAttribute("data-dragging", "");
        markInteractionCooldown();
      },
      dragChecked() {
        dragged = true;
      },
      dragEnded(instance: InstanceType<typeof KeenSlider>) {
        root.removeAttribute("data-dragging");
        markInteractionCooldown();
        if (!dragged) return;

        const velocity = instance.track.velocity();
        const speed = Math.abs(velocity);
        if (!speed) return;

        const decay = 147e-9 + speed / 1000;
        instance.animator.start([
          {
            distance: ((velocity * speed) / decay) * dragGlide,
            duration: ((2 * speed) / decay) * dragGlide,
            easing: (progress: number) => 1 - (1 - progress) ** 3,
          },
        ]);
      },
      animationStarted: stopWheel,
    } as unknown as ConstructorParameters<typeof KeenSlider>[1]);

    const stopAutoplayFrame = () => {
      if (autoplayFrame) {
        cancelAnimationFrame(autoplayFrame);
        autoplayFrame = 0;
      }
      autoplayTime = 0;
    };

    const canDrift = () =>
      isPlaying &&
      isVisible &&
      !document.hidden &&
      !isHovered &&
      !isFocused &&
      !root.hasAttribute("data-dragging") &&
      !slider.animator.active &&
      wheelRemaining === 0 &&
      performance.now() >= cooldownUntil;

    const tickAutoplay = (time: number) => {
      if (!slider.track.details || !isVisible || document.hidden) {
        currentSpeed = 0;
        stopAutoplayFrame();
        return;
      }

      const elapsed = autoplayTime
        ? Math.min(time - autoplayTime, 64)
        : 1000 / 60;
      autoplayTime = time;

      const targetSpeed = canDrift() ? baseAutoSpeed : 0;
      const blend = 1 - Math.exp(-elapsed / speedResponseMs);
      currentSpeed += (targetSpeed - currentSpeed) * blend;

      if (Math.abs(currentSpeed) < 0.15 && targetSpeed === 0) {
        currentSpeed = 0;
        stopAutoplayFrame();
        return;
      }

      if (
        !root.hasAttribute("data-dragging") &&
        !slider.animator.active &&
        slider.size > 0
      ) {
        slider.track.add((currentSpeed * elapsed) / 1000 / slider.size);
        render(slider);
      }

      autoplayFrame = requestAnimationFrame(tickAutoplay);
    };

    const ensureAutoplayFrame = () => {
      if (!autoplayFrame && isVisible && !document.hidden) {
        autoplayTime = 0;
        autoplayFrame = requestAnimationFrame(tickAutoplay);
      }
    };

    function markInteractionCooldown(delayMs = 1200) {
      cooldownUntil = performance.now() + delayMs;
      if (cooldownTimer !== null) window.clearTimeout(cooldownTimer);
      cooldownTimer = window.setTimeout(() => {
        cooldownTimer = null;
        if (canDrift()) ensureAutoplayFrame();
      }, delayMs + 20);
    }

    root.addEventListener(
      "pointerenter",
      () => {
        isHovered = true;
        options.onHoverChange?.(true);
      },
      { signal: events.signal }
    );

    root.addEventListener(
      "pointerleave",
      () => {
        isHovered = false;
        options.onHoverChange?.(false);
        if (canDrift()) ensureAutoplayFrame();
      },
      { signal: events.signal }
    );

    root.addEventListener(
      "focusin",
      () => {
        isFocused = true;
      },
      { signal: events.signal }
    );

    root.addEventListener(
      "focusout",
      (event: FocusEvent) => {
        const next = event.relatedTarget as Node | null;
        if (!next || !root.contains(next)) {
          isFocused = false;
          if (canDrift()) ensureAutoplayFrame();
        }
      },
      { signal: events.signal }
    );

    root.addEventListener(
      "wheel",
      (event: WheelEvent) => {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey) return;
        if (root.hasAttribute("data-dragging") || !slider.track.details) return;

        const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
        const delta = horizontal ? event.deltaX : event.deltaY;
        if (!delta) return;

        const unit =
          event.deltaMode === 1
            ? lineHeight
            : event.deltaMode === 2
            ? horizontal
              ? slider.size
              : window.innerHeight
            : 1;

        event.preventDefault();
        event.stopPropagation();
        slider.animator.stop();
        currentSpeed = 0;
        markInteractionCooldown();
        wheelRemaining += delta * unit * dragSpeed;
        scheduleRender(slider);
      },
      { passive: false, signal: events.signal }
    );

    root.addEventListener(
      "keydown",
      (event: KeyboardEvent) => {
        if (event.target !== root || event.altKey || event.ctrlKey || event.metaKey)
          return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        event.stopPropagation();
        stopWheel();
        currentSpeed = 0;
        markInteractionCooldown();
        if (event.key === "ArrowRight") {
          slider.next();
        } else {
          slider.prev();
        }
      },
      { signal: events.signal }
    );

    const stop = () => {
      stopWheel();
      stopAutoplayFrame();
      slider.animator.stop();
      cancelAnimationFrame(renderFrame);
      renderFrame = 0;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      isVisible = Boolean(entry?.isIntersecting);
      if (!isVisible) {
        currentSpeed = 0;
        stop();
      } else if (isPlaying) {
        ensureAutoplayFrame();
      }
    });

    const resize = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width > 0 && Math.abs(width - slider.size) > 0.5) slider.update();
    });

    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) {
          currentSpeed = 0;
          stop();
        } else if (isPlaying && isVisible) {
          ensureAutoplayFrame();
        }
      },
      { signal: events.signal }
    );

    visibility.observe(root);
    resize.observe(root);

    if (isPlaying) {
      ensureAutoplayFrame();
    }

    root.parallaxCarouselControls = {
      setPlaying(playing: boolean) {
        isPlaying = playing;
        if (playing) {
          cooldownUntil = 0;
          ensureAutoplayFrame();
        } else if (!autoplayFrame && currentSpeed > 0) {
          ensureAutoplayFrame();
        }
      },
      prev() {
        stopWheel();
        currentSpeed = 0;
        markInteractionCooldown();
        slider.prev();
      },
      next() {
        stopWheel();
        currentSpeed = 0;
        markInteractionCooldown();
        slider.next();
      },
    };

    root.parallaxCarouselCleanup = () => {
      events.abort();
      if (cooldownTimer !== null) {
        window.clearTimeout(cooldownTimer);
        cooldownTimer = null;
      }
      visibility.disconnect();
      resize.disconnect();
      cancelAnimationFrame(renderFrame);
      stop();
      slider.destroy();
      cards.forEach((card) => card.style.removeProperty("transform"));
      mediaLayers.forEach((layer) => layer.style.removeProperty("transform"));
      root.removeAttribute("data-dragging");
      delete root.parallaxCarouselControls;
      delete root.parallaxCarouselCleanup;
    };
  });
}

export function TestimonialParallaxCarousel() {
  const carouselRef = useRef<ParallaxRoot>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const root = carouselRef.current;
    if (!root) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setIsPlaying(false);
    }
    parallaxCarousel(root, {
      initialPlaying: !reducedMotion,
      speedPxPerSec: 32,
      onHoverChange: setIsHovered,
    });
    return () => {
      root.parallaxCarouselCleanup?.();
    };
  }, []);

  const handleTogglePlay = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    carouselRef.current?.parallaxCarouselControls?.setPlaying(next);
  };

  const statusText = !isPlaying
    ? "Paused"
    : isHovered
    ? "Paused on hover"
    : "Auto-scrolling";

  return (
    <section
      id="stories"
      className="parallax-carousel scroll-mt-24"
      aria-labelledby="parallax-carousel-title"
    >
      <header className="section-header">
        <h2 id="parallax-carousel-title" data-reveal-01="chars" data-scroll="">
          Illustrative scenarios
        </h2>
        <div className="aside flex flex-col gap-3">
          <p>
            Early-studio examples showing how creators and coaches replace
            cluttered link menus with one calm conversion page.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={!isPlaying}
              aria-label={
                isPlaying ? "Pause scenario autoplay" : "Play scenario autoplay"
              }
              className="inline-flex items-center gap-1.5 min-h-[40px] pr-1 font-label text-label-sm text-on-cream-warm hover:text-burnt-orange-hover cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded-sm"
            >
              {isPlaying ? (
                <>
                  <Pause size={14} aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play size={14} aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
            <span className="text-outline select-none" aria-hidden="true">
              ·
            </span>
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => carouselRef.current?.parallaxCarouselControls?.prev()}
                aria-label="Previous scenario"
                className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm text-on-cream-warm hover:text-burnt-orange-hover hover:bg-cream/60 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => carouselRef.current?.parallaxCarouselControls?.next()}
                aria-label="Next scenario"
                className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm text-on-cream-warm hover:text-burnt-orange-hover hover:bg-cream/60 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
            <span className="font-mono text-mono-sm text-muted-text whitespace-nowrap">
              {statusText}
            </span>
          </div>
        </div>
      </header>

      <div
        ref={carouselRef}
        className="keen-slider"
        data-parallax-carousel
        data-drag-speed="0.502"
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="parallax-carousel-title"
        tabIndex={0}
      >
        {SCENARIO_SLIDES.map((slide, idx) => (
          <figure
            key={slide.id}
            className="card"
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${SCENARIO_SLIDES.length}`}
          >
            <div className="frame">
              <div className="media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.imageSrc}
                  width={1600}
                  height={900}
                  sizes="(max-width: 423px) calc(85vw + 596px), (max-width: 767px) 956px, (max-width: 875px) calc(67.2vw + 596px), (max-width: 1024px) 1184px, calc(47.6vw + 596px)"
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
            </div>
            <figcaption className="caption">
              <p className="eyebrow">{slide.eyebrow}</p>
              <h3 className="title">{slide.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
