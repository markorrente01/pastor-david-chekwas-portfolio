import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useInsightsPageAnimations(
  rootRef: RefObject<HTMLDivElement | null>,
  activeCategory: string,
) {
  /* ---------------- One-time page animations ---------------- */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        // Desktop with a real mouse: the magnetic button
        fine:
          "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { fine } = context.conditions as { motion: boolean; fine: boolean };

        const q = <T extends Element>(selector: string) =>
          root.querySelector<T>(selector);
        const all = <T extends Element>(selector: string) =>
          gsap.utils.toArray<T>(selector, root);

        /* ------------------------------ Cover ------------------------------ */
        gsap.fromTo(
          all("[data-insight-hero-line]"),
          { yPercent: 115, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 1.25,
            stagger: 0.16,
            ease: "power4.out",
            delay: 0.12,
          },
        );

        gsap.fromTo(
          "[data-insight-hero-meta]",
          { y: 45, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, delay: 0.65, ease: "power3.out" },
        );

        // The rings drift and swell as you scroll away from the cover.
        all("[data-insight-ring]").forEach((ring, index) => {
          gsap.to(ring, {
            yPercent: -16 * (index + 1),
            scale: 1 + 0.14 * (index + 1),
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=900",
              scrub: true,
            },
          });
        });

        /* --------------------------- Featured essay --------------------------- */
        const featureMedia = q<HTMLElement>("[data-insight-feature-media]");
        const featureImg = q<HTMLElement>("[data-insight-feature-img]");

        if (featureMedia) {
          // The frame opens up as you scroll.
          gsap.fromTo(
            featureMedia,
            { clipPath: "inset(12% 8% 12% 8%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: featureMedia,
                start: "top 90%",
                end: "top 35%",
                scrub: true,
              },
            },
          );

          // The photo moves slightly inside its frame.
          if (featureImg) {
            gsap.fromTo(
              featureImg,
              { scale: 1.18, yPercent: -6 },
              {
                scale: 1.18,
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: featureMedia,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        }

        const featureCopy = q<HTMLElement>("[data-insight-feature-copy]");
        if (featureCopy) {
          gsap.fromTo(
            Array.from(featureCopy.children),
            { y: 55, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.18,
              ease: "power3.out",
              scrollTrigger: { trigger: featureCopy, start: "top 78%", once: true },
            },
          );
        }

        /* ----------------- Words that light up as you scroll ----------------- */
        all<HTMLElement>("[data-insight-scrub]").forEach((block) => {
          const words = block.querySelectorAll("[data-insight-word]");
          gsap.fromTo(
            words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: {
                trigger: block,
                start: "top 80%",
                end: "bottom 55%",
                scrub: true,
              },
            },
          );
        });

        const note = q<HTMLElement>("[data-insight-note]");
        if (note) {
          gsap.fromTo(
            note,
            { y: 60, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: { trigger: note, start: "top 85%", once: true },
            },
          );
        }

        /* -------------------------------- Closing -------------------------------- */
        const closing = q<HTMLElement>("[data-insight-closing]");
        const magnet = q<HTMLElement>("[data-insight-magnet]");

        if (closing) {
          gsap.fromTo(
            closing,
            { x: 45, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: closing, start: "top 90%", once: true },
            },
          );
        }

        // The button leans toward the cursor and springs back on leave.
        if (fine && closing && magnet) {
          const xTo = gsap.quickTo(magnet, "x", { duration: 0.6, ease: "power3.out" });
          const yTo = gsap.quickTo(magnet, "y", { duration: 0.6, ease: "power3.out" });

          const onMove = (event: MouseEvent) => {
            // Measure from where the button would sit at rest, not where it has moved to.
            const rect = magnet.getBoundingClientRect();
            const restX = rect.left - Number(gsap.getProperty(magnet, "x"));
            const restY = rect.top - Number(gsap.getProperty(magnet, "y"));
            xTo((event.clientX - (restX + rect.width / 2)) * 0.3);
            yTo((event.clientY - (restY + rect.height / 2)) * 0.3);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          closing.addEventListener("mousemove", onMove);
          closing.addEventListener("mouseleave", onLeave);

          return () => {
            closing.removeEventListener("mousemove", onMove);
            closing.removeEventListener("mouseleave", onLeave);
          };
        }
      },
      root,
    );

    return () => media.revert();
  }, [rootRef]);

  /* ---------- Article cards: on first view and every time the filter changes ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const grid = root.querySelector<HTMLElement>("[data-insight-grid]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-insight-card]", root);
      const covers = gsap.utils.toArray<HTMLElement>("[data-insight-card-media]", root);

      if (!grid || !cards.length) return;

      gsap.fromTo(
        cards,
        { y: 70, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: grid, start: "top 88%", once: true },
        },
      );

      // Each image wipes open from the top.
      gsap.fromTo(
        covers,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1,
          stagger: 0.1,
          ease: "power3.inOut",
          clearProps: "clipPath",
          scrollTrigger: { trigger: grid, start: "top 88%", once: true },
        },
      );

      // The filter changes the page height, so the triggers below need to recalculate.
      ScrollTrigger.refresh();
    });

    return () => media.revert();
  }, [rootRef, activeCategory]);
}