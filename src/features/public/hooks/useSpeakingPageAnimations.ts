import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ElementRef<T> {
  current: T | null;
}

interface SpeakingAnimationRefs {
  pageRef: ElementRef<HTMLElement>;
  heroRef: ElementRef<HTMLDivElement>;
  spotlightRef: ElementRef<HTMLDivElement>;
  heroVideoRef: ElementRef<HTMLVideoElement>;
}

export function useSpeakingPageAnimations({
  pageRef,
  heroRef,
  spotlightRef,
  heroVideoRef,
}: SpeakingAnimationRefs): void {
  useLayoutEffect(() => {
    const root = pageRef.current;
    const hero = heroRef.current;

    if (!root || !hero) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      heroVideoRef.current?.pause();
      return;
    }

    let handlePointerMove: ((event: PointerEvent) => void) | undefined;
    let handlePointerLeave: (() => void) | undefined;

    const context = gsap.context(() => {
      // Hero atmosphere and explicit clipping-mask choreography.
      gsap.fromTo(
        "[data-speaking-atmosphere]",
        {
          autoAlpha: 0,
          scale: 0.92,
        },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 2.2,
          ease: "power2.out",
        },
      );

      const heroTimeline = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      // First line: a real vertical mask reveal with depth.
      heroTimeline.fromTo(
        "[data-speaking-hero-line]",
        {
          clipPath: "inset(0 0 100% 0)",
          yPercent: 65,
          rotate: 3,
          scale: 1.035,
          autoAlpha: 0,
          filter: "blur(14px)",
        },
        {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          rotate: 0,
          scale: 1,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 1.35,
          delay: 0.18,
        },
      );

      const thinkLetters = gsap.utils.toArray<HTMLElement | SVGElement>(
        "[data-speaking-think-letter]",
      );

      // THINK: each character is individually masked and revealed.
      heroTimeline.fromTo(
        thinkLetters,
        {
          clipPath: "inset(0 0 100% 0)",
          yPercent: 115,
          rotateX: -82,
          scaleX: 0.55,
          scaleY: 1.2,
          autoAlpha: 0,
          filter: "blur(16px)",
          transformOrigin: "50% 100%",
        },
        {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          rotateX: 0,
          scaleX: 1,
          scaleY: 1,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 1.05,
          stagger: 0.085,
          ease: "power4.out",
        },
        "-=0.48",
      );

      // Visible kinetic compression and expansion.
      heroTimeline.to(
        thinkLetters,
        {
          scaleX: 1.17,
          scaleY: 0.91,
          yPercent: -5,
          duration: 0.24,
          stagger: {
            each: 0.035,
            from: "center",
          },
          ease: "power2.out",
        },
        "-=0.12",
      );

      heroTimeline.to(
        thinkLetters,
        {
          scaleX: 1,
          scaleY: 1,
          yPercent: 0,
          duration: 0.48,
          stagger: {
            each: 0.035,
            from: "center",
          },
          ease: "elastic.out(1, 0.65)",
        },
        "-=0.04",
      );

      // The word settles into its final editorial spacing.
      heroTimeline.fromTo(
        "[data-speaking-think-word]",
        {
          letterSpacing: "0.035em",
          scaleX: 0.94,
        },
        {
          letterSpacing: "-0.085em",
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.7",
      );

      // Final line: slower masked reveal with an elegant focus transition.
      heroTimeline.fromTo(
        "[data-speaking-hero-final]",
        {
          clipPath: "inset(0 0 100% 0)",
          yPercent: 80,
          rotate: -2,
          autoAlpha: 0,
          filter: "blur(18px)",
        },
        {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          rotate: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power3.out",
        },
        "-=0.38",
      );

      // Fine orbital geometry moves only while the hero is in view.
      const orbitElements = gsap.utils.toArray<HTMLElement>("[data-speaking-orbit]");
      orbitElements.forEach((orbit, index) => {
        gsap.fromTo(
          orbit,
          { autoAlpha: 0, scale: 0.82 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 1.8,
            delay: 0.25 + index * 0.12,
            ease: "power3.out",
          },
        );

        gsap.to(orbit, {
          rotation: index % 2 === 0 ? 360 : -360,
          duration: 72 + index * 16,
          repeat: -1,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play pause resume pause",
          },
        });
      });

      // The entire headline responds subtly to cursor movement.
      // THINK receives the stronger, individual magnetic interaction.
      const headline = hero.querySelector<HTMLElement>(
        "[data-speaking-headline]",
      );
      const magneticThinkLetters = gsap.utils.toArray<HTMLElement | SVGElement>(
        "[data-speaking-think-letter]",
      );

      const headlineX = headline
        ? gsap.quickTo(headline, "x", {
            duration: 0.65,
            ease: "power3.out",
          })
        : undefined;

      const headlineY = headline
        ? gsap.quickTo(headline, "y", {
            duration: 0.65,
            ease: "power3.out",
          })
        : undefined;

      const magneticSetters = magneticThinkLetters.map((letter) => ({
        x: gsap.quickTo(letter, "x", {
          duration: 0.4,
          ease: "power3.out",
        }),
        y: gsap.quickTo(letter, "y", {
          duration: 0.4,
          ease: "power3.out",
        }),
      }));

      const spotlight = spotlightRef.current;

      handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;

        const heroBounds = hero.getBoundingClientRect();
        const pointerX = event.clientX - heroBounds.left;
        const pointerY = event.clientY - heroBounds.top;

        spotlight?.style.setProperty("--spotlight-x", `${pointerX}px`);
        spotlight?.style.setProperty("--spotlight-y", `${pointerY}px`);

        if (spotlight) spotlight.style.opacity = "1";

        // Subtle movement across all three headline lines.
        if (headline && headlineX && headlineY) {
          const headlineBounds = headline.getBoundingClientRect();
          const centerX = headlineBounds.left + headlineBounds.width / 2;
          const centerY = headlineBounds.top + headlineBounds.height / 2;

          const deltaX = event.clientX - centerX;
          const deltaY = event.clientY - centerY;

          headlineX(
            gsap.utils.clamp(-5, 5, (deltaX / 450) * 5),
          );
          headlineY(
            gsap.utils.clamp(-4, 4, (deltaY / 450) * 4),
          );
        }

        // Stronger magnetic pull around individual THINK letters.
        magneticSetters.forEach((setter, index) => {
          const letter = magneticThinkLetters[index];
          const bounds = letter.getBoundingClientRect();

          const deltaX = event.clientX - (bounds.left + bounds.width / 2);
          const deltaY = event.clientY - (bounds.top + bounds.height / 2);
          const distance = Math.hypot(deltaX, deltaY);
          const influence = Math.max(0, 1 - distance / 230);

          setter.x(
            gsap.utils.clamp(-7, 7, (deltaX / 230) * 10 * influence),
          );
          setter.y(
            gsap.utils.clamp(-5, 5, (deltaY / 230) * 7 * influence),
          );
        });
      };

      handlePointerLeave = () => {
        if (spotlight) spotlight.style.opacity = "0";

        if (headlineX) headlineX(0);
        if (headlineY) headlineY(0);

        magneticSetters.forEach((setter) => {
          setter.x(0);
          setter.y(0);
        });
      };

      // Editorial introduction: masked vertical reveal.
      gsap.fromTo(
        "[data-speaking-intro-title]",
        { y: 90, clipPath: "inset(0 0 100% 0)" },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.2,
          ease: "power4.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: "[data-speaking-intro-title]",
            start: "top 80%",
            once: true,
          },
        },
      );

      // Experimental Perspective: one coordinated editorial sequence.
      const perspective = root.querySelector<HTMLElement>(
        "[data-speaking-perspective]",
      );

      if (perspective) {
        const perspectiveTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: perspective,
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        });

        perspectiveTimeline
          .fromTo(
            "[data-perspective-kicker]",
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power3.out",
            },
          )
          .fromTo(
            "[data-perspective-line]",
            {
              yPercent: 110,
              rotate: 2,
              autoAlpha: 0,
            },
            {
              yPercent: 0,
              rotate: 0,
              autoAlpha: 1,
              duration: 1.05,
              stagger: 0.13,
              ease: "power4.out",
            },
            "-=0.15",
          )
          .fromTo(
            "[data-perspective-noise]",
            {
              yPercent: 80,
              rotate: -5,
              scale: 0.9,
              autoAlpha: 0,
              filter: "blur(12px)",
            },
            {
              yPercent: 0,
              rotate: 0,
              scale: 1,
              autoAlpha: 1,
              filter: "blur(0px)",
              duration: 1.1,
              ease: "power4.out",
            },
            "-=0.55",
          )
          .fromTo(
            "[data-perspective-frame]",
            { scale: 0.94, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.1,
              ease: "power3.out",
            },
            "-=0.9",
          )
          .fromTo(
            "[data-perspective-image]",
            {
              yPercent: 9,
              scale: 1.12,
              autoAlpha: 0,
            },
            {
              yPercent: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 1.35,
              ease: "power3.out",
            },
            "-=0.9",
          )
          .fromTo(
            "[data-perspective-resolution]",
            { yPercent: 105, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.95,
              stagger: 0.12,
              ease: "power4.out",
            },
            "-=0.45",
          )
          .to(
            "[data-perspective-rule]",
            {
              scaleX: 1,
              duration: 1,
              ease: "power3.inOut",
            },
            "-=0.3",
          )
          .fromTo(
            "[data-perspective-annotation]",
            { y: 22, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.65",
          )
          .fromTo(
            "[data-perspective-image-caption]",
            { y: 12, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.8",
          );

        // Very restrained image parallax while this section passes through view.
        gsap.to("[data-perspective-image]", {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: perspective,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // Topics heading: editorial reveal.
      gsap.fromTo(
        "[data-speaking-topics-title]",
        { y: 85, clipPath: "inset(0 0 100% 0)" },
        {
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.15,
          ease: "power4.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: "[data-speaking-topics-title]",
            start: "top 82%",
            once: true,
          },
        },
      );

      // Topics: staggered entrance from the right.
      gsap.fromTo(
        "[data-speaking-topic]",
        { x: 80, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.13,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: "[data-speaking-topic]",
            start: "top 78%",
            once: true,
          },
        },
      );

      // Formats: editorial reveal with coordinated content choreography.
      const formatsSection = root.querySelector<HTMLElement>(
        "[data-speaking-formats]",
      );

      if (formatsSection) {
        const formatsTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: formatsSection,
            start: "top 76%",
            toggleActions: "play none none reverse",
          },
        });

        formatsTimeline
          .fromTo(
            "[data-speaking-format-kicker]",
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power3.out",
            },
          )
          .fromTo(
            "[data-speaking-format-title]",
            {
              yPercent: 65,
              clipPath: "inset(0 0 100% 0)",
              autoAlpha: 0,
            },
            {
              yPercent: 0,
              clipPath: "inset(0 0 0% 0)",
              autoAlpha: 1,
              duration: 1.1,
              ease: "power4.out",
            },
            "-=0.25",
          )
          .fromTo(
            "[data-speaking-format-number]",
            { x: -18, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.35",
          )
          .fromTo(
            "[data-speaking-format-copy]",
            { y: 32, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.85,
              stagger: 0.12,
              ease: "power3.out",
            },
            "<",
          )
          .fromTo(
            "[data-speaking-format-row] > span:last-child",
            { scale: 0.7, rotate: -35, autoAlpha: 0 },
            {
              scale: 1,
              rotate: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.12,
              ease: "back.out(1.6)",
            },
            "-=0.6",
          );
      }

      // Closing CTA: a cinematic, line-by-line final statement.
      const ctaSection = root.querySelector<HTMLElement>(
        "[data-speaking-cta]",
      );

      if (ctaSection) {
        const ctaTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ctaSection,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });

        ctaTimeline
          .fromTo(
            "[data-speaking-cta-kicker]",
            { y: 22, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: "power3.out",
            },
          )
          .fromTo(
            "[data-speaking-cta-line]",
            {
              yPercent: 115,
              rotate: 2,
              autoAlpha: 0,
              filter: "blur(12px)",
            },
            {
              yPercent: 0,
              rotate: 0,
              autoAlpha: 1,
              filter: "blur(0px)",
              duration: 1.15,
              stagger: 0.17,
              ease: "power4.out",
            },
            "-=0.15",
          )
          .fromTo(
            "[data-speaking-cta-note]",
            { y: 20, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              ease: "power3.out",
            },
            "-=0.35",
          )
          .fromTo(
            "[data-speaking-cta-action]",
            { y: 35, scale: 0.94, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.85,
              ease: "back.out(1.3)",
            },
            "-=0.55",
          );

        // Orbital geometry only moves while the closing scene is visible.
        const ctaOrbits = gsap.utils.toArray<HTMLElement>(
          "[data-speaking-cta-orbit]",
        );

        ctaOrbits.forEach((orbit, index) => {
          gsap.fromTo(
            orbit,
            { scale: 0.88, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.5,
              delay: index * 0.12,
              ease: "power3.out",
            },
          );

          gsap.to(orbit, {
            rotation: index % 2 === 0 ? 360 : -360,
            duration: 90 + index * 18,
            repeat: -1,
            ease: "none",
            scrollTrigger: {
              trigger: ctaSection,
              start: "top bottom",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          });
        });
      }

    }, root);

    if (handlePointerMove) hero.addEventListener("pointermove", handlePointerMove);
    if (handlePointerLeave) hero.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      if (handlePointerMove) hero.removeEventListener("pointermove", handlePointerMove);
      if (handlePointerLeave) hero.removeEventListener("pointerleave", handlePointerLeave);
      heroVideoRef.current?.pause();
      context.revert();
    };
  }, []);
}
