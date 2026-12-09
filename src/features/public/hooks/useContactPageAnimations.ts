import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useContactPageAnimations(
  pageRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        // Desktop with a real mouse: cursor glow, card glow and the magnetic button
        fine:
          "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { fine } = context.conditions as { motion: boolean; fine: boolean };

        const q = <T extends Element>(selector: string) =>
          page.querySelector<T>(selector);
        const all = <T extends Element>(selector: string) =>
          gsap.utils.toArray<T>(selector, page);

        const cleanups: Array<() => void> = [];

        /* -------------------------------- Hero -------------------------------- */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            "[data-contact-index]",
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.8 },
          )
          .fromTo(
            all("[data-contact-hero-line]"),
            { yPercent: 115, rotate: 2, autoAlpha: 0 },
            { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 1.15, stagger: 0.13 },
            "-=0.35",
          )
          .fromTo(
            "[data-contact-hero-copy]",
            { x: 35, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.9 },
            "-=0.55",
          )
          .fromTo(
            all("[data-contact-step]"),
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 },
            "-=0.5",
          );

        gsap.to("[data-contact-orbit]", {
          rotation: 360,
          duration: 32,
          repeat: -1,
          ease: "none",
          transformOrigin: "center center",
        });

        // The hero lifts and fades as you scroll into the page.
        const hero = q<HTMLElement>("[data-contact-hero]");
        const heroContent = q<HTMLElement>("[data-contact-hero-content]");
        if (hero && heroContent) {
          gsap.to(heroContent, {
            yPercent: -8,
            autoAlpha: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // Soft gold glow that follows the cursor across the hero.
        const spotlight = q<HTMLElement>("[data-contact-spotlight]");
        if (fine && hero && spotlight) {
          gsap.set(spotlight, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

          const xTo = gsap.quickTo(spotlight, "x", { duration: 0.9, ease: "power3.out" });
          const yTo = gsap.quickTo(spotlight, "y", { duration: 0.9, ease: "power3.out" });

          const onMove = (event: MouseEvent) => {
            const rect = hero.getBoundingClientRect();
            xTo(event.clientX - rect.left);
            yTo(event.clientY - rect.top);
            gsap.to(spotlight, { autoAlpha: 1, duration: 0.6, overwrite: "auto" });
          };
          const onLeave = () =>
            gsap.to(spotlight, { autoAlpha: 0, duration: 0.6, overwrite: "auto" });

          hero.addEventListener("mousemove", onMove);
          hero.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            hero.removeEventListener("mousemove", onMove);
            hero.removeEventListener("mouseleave", onLeave);
          });
        }

        /* ---------------------------- Enquiry type cards ---------------------------- */
        const cards = all<HTMLElement>("[data-contact-pathway]");

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 55, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: cards[0], start: "top 88%", once: true },
            },
          );
        }

        // Each card's glow follows the cursor.
        if (fine) {
          cards.forEach((card) => {
            const onMove = (event: MouseEvent) => {
              const rect = card.getBoundingClientRect();
              card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
              card.style.setProperty("--my", `${event.clientY - rect.top}px`);
            };
            card.addEventListener("mousemove", onMove);
            cleanups.push(() => card.removeEventListener("mousemove", onMove));
          });
        }

        /* ---------------------------------- Form ---------------------------------- */
        gsap.fromTo(
          "[data-contact-form-intro]",
          { y: 35, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-contact-form-intro]",
              start: "top 85%",
              once: true,
            },
          },
        );

        const formPanel = q<HTMLElement>("[data-contact-form-panel]");
        if (formPanel) {
          gsap.fromTo(
            formPanel,
            { clipPath: "inset(0 0 100% 0)", y: 45 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              duration: 1.3,
              ease: "power4.out",
              clearProps: "clipPath", // so focus rings are never clipped
              scrollTrigger: { trigger: formPanel, start: "top 80%", once: true },
            },
          );
        }

        /* --------------------------------- Closing --------------------------------- */
        gsap.fromTo(
          all("[data-contact-cta-line]"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: "[data-contact-cta-line]",
              start: "top 88%",
              once: true,
            },
          },
        );

        // Magnetic button: leans toward the cursor, springs back on leave.
        const zone = q<HTMLElement>("[data-contact-magnet-zone]");
        const magnet = q<HTMLElement>("[data-contact-magnet]");

        if (fine && zone && magnet) {
          const xTo = gsap.quickTo(magnet, "x", { duration: 0.6, ease: "power3.out" });
          const yTo = gsap.quickTo(magnet, "y", { duration: 0.6, ease: "power3.out" });

          const onMove = (event: MouseEvent) => {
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
          cleanups.push(() => {
            zone.removeEventListener("mousemove", onMove);
            zone.removeEventListener("mouseleave", onLeave);
          });
        }

        return () => cleanups.forEach((fn) => fn());
      },
      page,
    );

    return () => media.revert();
  }, [pageRef]);
}