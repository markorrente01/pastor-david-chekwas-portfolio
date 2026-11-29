import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "../../../shared/animations/gsap";

interface HomeHeroAnimationRefs {
  heroRef: RefObject<HTMLElement | null>;
  portraitRef: RefObject<HTMLImageElement | null>;
}

export function useHomeHeroAnimations({
  heroRef,
  portraitRef,
}: HomeHeroAnimationRefs) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const portrait = portraitRef.current;

    if (!hero || !portrait) return;

    let cleanupPointer: (() => void) | undefined;

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set(".home-intro", { autoAlpha: 0, display: "none" });
        gsap.set(
          ".hero-eyebrow, .hero-title-line, .hero-copy, .hero-actions, .hero-portrait-frame",
          { clearProps: "all" },
        );
        return;
      }

      gsap.set(".hero-eyebrow, .hero-copy, .hero-actions", {
        y: 25,
        opacity: 0,
      });

      gsap.set(".hero-title-line", {
        yPercent: 110,
        rotate: 3,
      });

      gsap.set(".hero-portrait-frame", {
        clipPath: "inset(15% 15% 15% 15%)",
        scale: 1.08,
        opacity: 0,
      });

      const entrance = gsap.timeline({ paused: true });

      entrance
        .fromTo(
          ".hero-eyebrow",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
        )
        .fromTo(
          ".hero-title-line",
          { yPercent: 110, rotate: 3 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.95,
            stagger: 0.12,
          },
          "-=0.25",
        )
        .fromTo(
          ".hero-copy, .hero-actions",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.12 },
          "-=0.4",
        )
        .fromTo(
          ".hero-portrait-frame",
          {
            clipPath: "inset(15% 15% 15% 15%)",
            scale: 1.08,
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.15,
          },
          "-=0.9",
        );

      entrance.play(0);

      // Move the portrait subtly opposite to the pointer for a soft depth effect.
      const portraitFrame = hero.querySelector<HTMLElement>(
        ".hero-portrait-frame",
      );
      const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
      );

      if (portraitFrame && finePointer.matches) {
        const moveX = gsap.quickTo(portrait, "x", {
          duration: 0.8,
          ease: "power3.out",
        });
        const moveY = gsap.quickTo(portrait, "y", {
          duration: 0.8,
          ease: "power3.out",
        });

        const handlePointerMove = (event: PointerEvent) => {
          const bounds = portraitFrame.getBoundingClientRect();
          const normalizedX =
            (event.clientX - bounds.left) / bounds.width - 0.5;
          const normalizedY =
            (event.clientY - bounds.top) / bounds.height - 0.5;

          moveX(-normalizedX * 18);
          moveY(-normalizedY * 12);
        };

        const resetPointer = () => {
          moveX(0);
          moveY(0);
        };

        portraitFrame.addEventListener("pointermove", handlePointerMove);
        portraitFrame.addEventListener("pointerleave", resetPointer);

        cleanupPointer = () => {
          portraitFrame.removeEventListener("pointermove", handlePointerMove);
          portraitFrame.removeEventListener("pointerleave", resetPointer);
          gsap.killTweensOf(portrait);
        };
      }

      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .fromTo(
          ".home-intro-kicker",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45 },
        )
        .fromTo(
          ".home-intro-name",
          { yPercent: 110, opacity: 0, scale: 0.96 },
          { yPercent: 0, opacity: 1, scale: 1, duration: 0.75 },
          "-=0.15",
        )
        .fromTo(
          ".home-intro-tagline, .home-intro-line",
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 },
          "-=0.25",
        )
        .to(".home-intro-content", {
          y: -35,
          opacity: 0,
          duration: 0.25,
        })
        .addLabel("hero-reveal")
        .to(
          ".home-intro",
          {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.75,
            ease: "power4.inOut",
          },
          "hero-reveal",
        )
        .set(".home-intro", { display: "none" });
    }, hero);

    return () => {
      cleanupPointer?.();
      context.revert();
    };
  }, [heroRef, portraitRef]);
}
