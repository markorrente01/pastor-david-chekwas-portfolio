import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

interface HomeHeroAnimationRefs {
  heroRef: RefObject<HTMLElement | null>;
  portraitRef: RefObject<HTMLImageElement | null>;
  /** True once the loader has started to lift (or when there is no loader). */
  ready: boolean;
}

export function useHomeHeroAnimations({
  heroRef,
  portraitRef,
  ready,
}: HomeHeroAnimationRefs) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const portrait = portraitRef.current;
    if (!hero || !portrait) return;

    const cleanups: Array<() => void> = [];

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Reduced motion: leave everything exactly where it is.
      if (reducedMotion) return;

      const q = <T extends Element>(selector: string) =>
        hero.querySelector<T>(selector);
      const all = <T extends Element>(selector: string) =>
        gsap.utils.toArray<T>(selector, hero);

      // Hidden until the loader lets go.
      gsap.set(".hero-eyebrow, .hero-copy, .hero-actions", { y: 25, autoAlpha: 0 });
      gsap.set(".hero-title-line", { yPercent: 115 });
      gsap.set(".hero-portrait-frame", {
        clipPath: "inset(15% 15% 15% 15%)",
        scale: 1.08,
        autoAlpha: 0,
      });
      gsap.set("[data-hero-ghost]", { yPercent: 28, autoAlpha: 0 });
      gsap.set("[data-hero-ring]", { scale: 0.7, autoAlpha: 0 });
      gsap.set("[data-hero-planet-body]", { scale: 0.3, autoAlpha: 0 });
      gsap.set("[data-hero-marquee-wrap]", { y: 30, autoAlpha: 0 });

      if (!ready) return;

      /* -------------------------------- Entrance -------------------------------- */
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .to("[data-hero-ghost]", { yPercent: 0, autoAlpha: 1, duration: 1.8 }, 0)
        .to(".hero-eyebrow", { y: 0, autoAlpha: 1, duration: 0.7 }, 0.1)
        .to(
          ".hero-title-line",
          { yPercent: 0, duration: 1.1, stagger: 0.13 },
          0.25,
        )
        .to(
          ".hero-copy, .hero-actions",
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12 },
          0.8,
        )
        .to(
          ".hero-portrait-frame",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            autoAlpha: 1,
            duration: 1.3,
          },
          0.45,
        )
        .to(
          "[data-hero-ring]",
          { scale: 1, autoAlpha: 1, duration: 1.7, stagger: 0.12 },
          0.6,
        )
        .to(
          "[data-hero-planet-body]",
          {
            scale: 1,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.14,
            ease: "back.out(1.5)",
          },
          1.15,
        )
        .to(
          "[data-hero-marquee-wrap]",
          { y: 0, autoAlpha: 1, duration: 0.9 },
          1.2,
        );

      /* ------------------------------ Continuous motion ------------------------------ */
      const loops: gsap.core.Tween[] = [];

      // Each orbit turns one way while its planets turn the other, so planets stay upright.
      all<HTMLElement>("[data-hero-group]").forEach((group) => {
        const direction = Number(group.dataset.dir ?? 1);
        const duration = Number(group.dataset.duration ?? 80);
        const planets = group.querySelectorAll("[data-hero-planet]");

        loops.push(
          gsap.to(group, {
            rotation: 360 * direction,
            duration,
            repeat: -1,
            ease: "none",
          }),
          gsap.to(planets, {
            rotation: -360 * direction,
            duration,
            repeat: -1,
            ease: "none",
          }),
        );
      });

      // Topic marquee: two identical copies, so half the width is one full loop.
      const marquee = q<HTMLElement>("[data-hero-marquee]");
      if (marquee) {
        loops.push(
          gsap.to(marquee, {
            xPercent: -50,
            duration: 40,
            repeat: -1,
            ease: "none",
          }),
        );
      }

      // Everything pauses while the hero is off screen.
      ScrollTrigger.create({
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach((loop) => (self.isActive ? loop.play() : loop.pause())),
      });

      /* ---------------------------------- Scroll ---------------------------------- */
      // The content lifts and fades as you scroll away from the hero.
      gsap.to("[data-home-hero-content]", {
        yPercent: -8,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // The ghost surname slides sideways.
      gsap.to("[data-hero-ghost]", {
        xPercent: -9,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --------------------------- Pointer parallax (mouse only) --------------------------- */
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      const portraitFrame = q<HTMLElement>(".hero-portrait-frame");
      const orbit = q<HTMLElement>("[data-hero-orbit]");
      const ghost = q<HTMLElement>("[data-hero-ghost]");

      if (finePointer.matches) {
        const portraitX = gsap.quickTo(portrait, "x", { duration: 0.8, ease: "power3.out" });
        const portraitY = gsap.quickTo(portrait, "y", { duration: 0.8, ease: "power3.out" });
        const orbitX = orbit ? gsap.quickTo(orbit, "x", { duration: 1.1, ease: "power3.out" }) : null;
        const orbitY = orbit ? gsap.quickTo(orbit, "y", { duration: 1.1, ease: "power3.out" }) : null;
        const ghostX = ghost ? gsap.quickTo(ghost, "x", { duration: 1.4, ease: "power3.out" }) : null;

        const onMove = (event: PointerEvent) => {
          const bounds = hero.getBoundingClientRect();
          const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
          const ny = (event.clientY - bounds.top) / bounds.height - 0.5;

          // Three depths: the portrait opposes, the orbit follows, the ghost drifts.
          portraitX(-nx * 18);
          portraitY(-ny * 12);
          orbitX?.(nx * 34);
          orbitY?.(ny * 24);
          ghostX?.(nx * 26);
        };

        const onLeave = () => {
          portraitX(0);
          portraitY(0);
          orbitX?.(0);
          orbitY?.(0);
          ghostX?.(0);
        };

        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);

        cleanups.push(() => {
          hero.removeEventListener("pointermove", onMove);
          hero.removeEventListener("pointerleave", onLeave);
        });
      }

      // Kept so the portrait frame reference is not flagged as unused.
      void portraitFrame;
    }, hero);

    return () => {
      cleanups.forEach((fn) => fn());
      context.revert();
    };
  }, [heroRef, portraitRef, ready]);
}