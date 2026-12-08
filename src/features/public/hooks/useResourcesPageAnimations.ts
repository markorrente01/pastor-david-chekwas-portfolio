import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useResourcesPageAnimations(
  rootRef: RefObject<HTMLElement | null>,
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

        /* -------------------------------- Hero -------------------------------- */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            "[data-res-hero-meta]",
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8 },
          )
          .fromTo(
            all("[data-res-hero-line]"),
            { yPercent: 115 },
            { yPercent: 0, duration: 1.25, stagger: 0.16 },
            "-=0.4",
          )
          .fromTo(
            all("[data-res-hero-copy]"),
            { y: 26, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 },
            "-=0.6",
          );

        // The rings drift and swell as you scroll away from the hero.
        all("[data-res-ring]").forEach((ring, index) => {
          gsap.to(ring, {
            yPercent: -14 * (index + 1),
            scale: 1 + 0.12 * (index + 1),
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=900",
              scrub: true,
            },
          });
        });

        /* ------------------------------ Simple reveals ------------------------------ */
        all<HTMLElement>("[data-res-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 45, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        /* ----------------- Words that light up as you scroll ----------------- */
        all<HTMLElement>("[data-res-scrub]").forEach((block) => {
          gsap.fromTo(
            block.querySelectorAll("[data-res-word]"),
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

        /* --------------------------------- Featured --------------------------------- */
        const feature = q<HTMLElement>("[data-res-featured]");

        if (feature) {
          // The frame opens up as you scroll.
          gsap.fromTo(
            feature,
            { clipPath: "inset(10% 6% 10% 6%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: feature,
                start: "top 90%",
                end: "top 35%",
                scrub: true,
              },
            },
          );

          gsap.fromTo(
            all("[data-res-featured-item]"),
            { y: 40, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: feature, start: "top 65%", once: true },
            },
          );
        }

        /* --------------------------------- Filters --------------------------------- */
        const filters = q<HTMLElement>("[data-res-filters]");
        if (filters) {
          gsap.fromTo(
            filters.querySelectorAll("button"),
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: { trigger: filters, start: "top 92%", once: true },
            },
          );
        }

        /* ---------------------------- Magnetic button ---------------------------- */
        const zone = q<HTMLElement>("[data-res-magnet-zone]");
        const magnet = q<HTMLElement>("[data-res-magnet]");

        if (fine && zone && magnet) {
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

          zone.addEventListener("mousemove", onMove);
          zone.addEventListener("mouseleave", onLeave);

          return () => {
            zone.removeEventListener("mousemove", onMove);
            zone.removeEventListener("mouseleave", onLeave);
          };
        }
      },
      root,
    );

    return () => media.revert();
  }, [rootRef]);

  /* ---------- Archive rows: on first view and every time the filter changes ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine:
          "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { fine } = context.conditions as { motion: boolean; fine: boolean };

        const list = root.querySelector<HTMLElement>("[data-res-list]");
        const rows = gsap.utils.toArray<HTMLElement>("[data-res-row]", root);

        if (!list || !rows.length) return;

        gsap.fromTo(
          rows,
          { y: 42, autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            autoAlpha: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: { trigger: list, start: "top 88%", once: true },
          },
        );

        // The filter changes the page height, so the triggers below need to recalculate.
        ScrollTrigger.refresh();

        // Hovering a row dims the others (desktop with a mouse only).
        if (fine) {
          const cleanups: Array<() => void> = [];

          rows.forEach((row) => {
            const onEnter = () =>
              gsap.to(
                rows.filter((other) => other !== row),
                { autoAlpha: 0.4, duration: 0.3, overwrite: "auto" },
              );
            const onLeave = () =>
              gsap.to(rows, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });

            row.addEventListener("mouseenter", onEnter);
            row.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              row.removeEventListener("mouseenter", onEnter);
              row.removeEventListener("mouseleave", onLeave);
            });
          });

          return () => cleanups.forEach((fn) => fn());
        }
      },
      root,
    );

    return () => media.revert();
  }, [rootRef, activeCategory]);
}