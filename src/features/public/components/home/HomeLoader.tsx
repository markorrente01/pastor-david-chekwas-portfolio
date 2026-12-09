import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../../../shared/animations/gsap";

/**
 * Lives in module memory, so it resets on every full page load or reload,
 * but survives moving around the site and coming back to Home.
 */
let loaderPlayedThisLoad = false;

export function markHomeLoaderPlayed() {
  loaderPlayedThisLoad = true;
}

/** True on every fresh load or reload, unless the visitor prefers reduced motion. */
export function shouldShowHomeLoader(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  return !loaderPlayedThisLoad;
}

const slides = [
  {
    label: "THE KEYNOTE",
    src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    label: "THE PANEL",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    label: "THE AUDIENCE",
    src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=80",
  },
  {
    label: "THE CONVERSATION",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
  },
  {
    label: "THE ROOM",
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80",
  },
];

const preload = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });

interface HomeLoaderProps {
  /** Fires as the loader starts to lift, so the hero can begin its entrance. */
  onReveal: () => void;
  /** Fires once the loader is fully gone. */
  onDone: () => void;
}

export function HomeLoader({ onReveal, onDone }: HomeLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReveal, onDone });
  callbacks.current = { onReveal, onDone };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    let cancelled = false;

    const context = gsap.context(() => {
      const q = <T extends Element>(selector: string) =>
        root.querySelector<T>(selector);

      const frame = q<HTMLElement>("[data-loader-frame]");
      const count = q<HTMLElement>("[data-loader-count]");
      const bar = q<HTMLElement>("[data-loader-bar]");
      const slideEls = gsap.utils.toArray<HTMLElement>("[data-loader-slide]");
      const labelEls = gsap.utils.toArray<HTMLElement>("[data-loader-label]");
      const rings = gsap.utils.toArray<HTMLElement>("[data-loader-ring]");

      if (!frame || !count || !bar || !slideEls.length) return;

      const images = slideEls.map((slide) => slide.querySelector("img"));

      // Starting positions: the first image is showing, the rest wait below it.
      gsap.set(root, { clipPath: "inset(0% 0% 0% 0%)" });
      slideEls.forEach((slide, index) => {
        gsap.set(slide, {
          zIndex: index,
          clipPath: index === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
        });
      });
      gsap.set(images, { scale: 1.3 });
      gsap.set(labelEls, { yPercent: 100 });
      gsap.set(labelEls[0], { yPercent: 0 });
      gsap.set(bar, { scaleX: 0 });

      // Opening
      gsap.fromTo(
        frame,
        { scale: 0.86, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1, ease: "power4.out" },
      );
      gsap.to(images[0], { scale: 1.02, duration: 2.4, ease: "power3.out" });
      gsap.fromTo(
        rings,
        { scale: 0.7, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.6, stagger: 0.15, ease: "power3.out" },
      );
      rings.forEach((ring, index) => {
        gsap.to(ring, {
          rotation: index % 2 === 0 ? 360 : -360,
          duration: 40 + index * 14,
          repeat: -1,
          ease: "none",
        });
      });

      // The counter drives everything else.
      const state = { p: 0 };
      let active = 0;
      let stack = slides.length;

      const showSlide = (next: number) => {
        const previous = active;
        active = next;
        stack += 1;

        gsap.set(slideEls[next], { zIndex: stack });
        gsap.fromTo(
          slideEls[next],
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power4.inOut" },
        );
        gsap.fromTo(
          images[next],
          { scale: 1.3 },
          { scale: 1.02, duration: 1.5, ease: "power3.out" },
        );

        gsap.to(labelEls[previous], {
          yPercent: -100,
          duration: 0.45,
          ease: "power3.in",
        });
        gsap.fromTo(
          labelEls[next],
          { yPercent: 100 },
          { yPercent: 0, duration: 0.6, ease: "power3.out", delay: 0.25 },
        );
      };

      const render = () => {
        const p = Math.min(100, state.p);
        count.textContent = String(Math.round(p)).padStart(3, "0");
        gsap.set(bar, { scaleX: p / 100 });

        const next = Math.min(
          slides.length - 1,
          Math.floor(p / (100 / slides.length)),
        );
        if (next !== active) showSlide(next);
      };

      // Phase one: up to 88%, then wait for the images to be ready.
      const first = gsap.to(state, {
        p: 88,
        duration: 2.9,
        ease: "power2.inOut",
        onUpdate: render,
      });

      const firstDone = new Promise<void>((resolve) => {
        first.eventCallback("onComplete", () => resolve());
      });

      const imagesReady = Promise.race([
        Promise.all(slides.map((slide) => preload(slide.src))),
        new Promise<void>((resolve) => window.setTimeout(resolve, 6500)),
      ]);

      // Phase two: finish the count, then open into the page.
      Promise.all([firstDone, imagesReady]).then(() => {
        if (cancelled) return;

        gsap
          .timeline()
          .to(state, { p: 100, duration: 0.9, ease: "power2.out", onUpdate: render })
          .to(
            "[data-loader-ui]",
            { autoAlpha: 0, duration: 0.5, ease: "power2.in", stagger: 0.05 },
            "+=0.25",
          )
          // The frame grows from the centre until it fills the screen.
          .to(
            frame,
            {
              width: window.innerWidth,
              height: window.innerHeight,
              duration: 1.1,
              ease: "power4.inOut",
            },
            "<0.1",
          )
          .addLabel("reveal", "+=0.15")
          .add(() => callbacks.current.onReveal(), "reveal")
          // Then the whole layer lifts away to show the hero.
          .to(
            root,
            { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "power4.inOut" },
            "reveal",
          )
          .add(() => callbacks.current.onDone());
      });
    }, root);

    return () => {
      cancelled = true;
      context.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[300] flex items-center justify-center overflow-hidden bg-brand-ink text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(214,168,75,0.14),transparent_52%)]" />

      {/* Rings behind the frame */}
      <div
        data-loader-ui
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          data-loader-ring
          className="absolute size-[min(130vw,860px)] rounded-full border border-brand-gold/15"
        >
          <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold" />
        </div>
        <div
          data-loader-ring
          className="absolute size-[min(92vw,600px)] rounded-full border border-white/[0.08]"
        >
          <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-brand-gold/70" />
        </div>
      </div>

      {/* The frame the speaking images pass through */}
      <div
        data-loader-frame
        className="relative aspect-[4/5] w-[min(62vw,340px)] overflow-hidden bg-brand-charcoal"
      >
        {slides.map((slide) => (
          <div key={slide.src} data-loader-slide className="absolute inset-0">
            <img
              src={slide.src}
              alt=""
              draggable={false}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/50 via-transparent to-brand-ink/10" />
          </div>
        ))}
      </div>

      {/* Top bar */}
      <div
        data-loader-ui
        className="pointer-events-none absolute inset-x-5 top-6 flex items-center justify-between sm:inset-x-10 sm:top-8"
      >
        <span className="text-[10px] font-semibold tracking-[0.28em] text-white/80">
          DAVID CHEKWAS
        </span>

        <span className="relative block h-4 w-44 overflow-hidden">
          {slides.map((slide) => (
            <span
              key={slide.label}
              data-loader-label
              className="absolute right-0 top-0 whitespace-nowrap text-[10px] font-semibold tracking-[0.28em] text-brand-gold"
            >
              {slide.label}
            </span>
          ))}
        </span>
      </div>

      {/* Counter */}
      <div
        data-loader-ui
        className="pointer-events-none absolute bottom-6 left-5 flex items-start gap-2 leading-none sm:bottom-8 sm:left-10"
      >
        <span
          data-loader-count
          className="font-display text-[clamp(4.5rem,18vw,14rem)] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums"
        >
          000
        </span>
        <span className="mt-1 font-editorial text-2xl italic text-brand-gold sm:text-4xl">
          %
        </span>
      </div>

      {/* Progress line */}
      <div
        data-loader-ui
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10"
      >
        <div data-loader-bar className="h-full origin-left bg-brand-gold" />
      </div>
    </div>
  );
}