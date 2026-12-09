import { useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

export function useHomeSectionAnimations(
  pageRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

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
          page.querySelector<T>(selector);
        const all = <T extends Element>(selector: string) =>
          gsap.utils.toArray<T>(selector, page);

        const cleanups: Array<() => void> = [];

        /* ------------------------ Headings: lines rise through a mask ------------------------ */
        all<HTMLElement>("[data-home-heading]").forEach((heading) => {
          gsap.fromTo(
            heading.querySelectorAll("[data-home-line]"),
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 1.1,
              stagger: 0.12,
              ease: "power4.out",
              scrollTrigger: { trigger: heading, start: "top 86%", once: true },
            },
          );
        });

        /* ------------------------------- Simple reveals ------------------------------- */
        all<HTMLElement>("[data-home-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 40, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 90%", once: true },
            },
          );
        });

        /* -------------------------- Words that light up as you scroll -------------------------- */
        all<HTMLElement>("[data-home-scrub]").forEach((block) => {
          gsap.fromTo(
            block.querySelectorAll("[data-home-word]"),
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

        /* ---------------------------------- Counters ---------------------------------- */
        all<HTMLElement>("[data-counter]").forEach((element) => {
          const target = Number(element.dataset.target ?? 0);
          const suffix = element.dataset.suffix ?? "";
          const value = { n: 0 };

          element.textContent = `0${suffix}`;

          ScrollTrigger.create({
            trigger: element,
            start: "top 92%",
            once: true,
            onEnter: () => {
              gsap.to(value, {
                n: target,
                duration: 2.2,
                ease: "power3.out",
                onUpdate: () => {
                  element.textContent = `${Math.round(value.n)}${suffix}`;
                },
              });
            },
          });
        });

        /* ------------------------------ Speaking topics ------------------------------ */
        const topics = all<HTMLElement>("[data-home-topic]");
        if (topics.length) {
          gsap.fromTo(
            topics,
            { y: 35, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: topics[0], start: "top 88%", once: true },
            },
          );
        }

        /* ---------------------------------- Media orbit ---------------------------------- */
        const orbit = q<HTMLElement>("[data-home-orbit]");
        const planets = all<HTMLElement>("[data-home-planet]");
        const bodies = all<HTMLElement>("[data-home-planet-body]");

        if (orbit && planets.length) {
          // The ring turns one way and every planet turns the other, so planets stay upright.
          const spin = gsap.to(orbit, {
            rotation: 360,
            duration: 90,
            ease: "none",
            repeat: -1,
          });
          const keepUpright = gsap.to(planets, {
            rotation: -360,
            duration: 90,
            ease: "none",
            repeat: -1,
          });

          // Only runs while it is on screen.
          ScrollTrigger.create({
            trigger: orbit,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              if (self.isActive) {
                spin.play();
                keepUpright.play();
              } else {
                spin.pause();
                keepUpright.pause();
              }
            },
          });

          gsap.fromTo(
            bodies,
            { scale: 0.4, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.1,
              stagger: 0.1,
              ease: "back.out(1.4)",
              scrollTrigger: { trigger: orbit, start: "top 80%", once: true },
            },
          );
        }

        /* ---------------------------------- Events ---------------------------------- */
        const eventRows = all<HTMLElement>("[data-home-event]");
        if (eventRows.length) {
          gsap.fromTo(
            eventRows,
            { y: 35, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: eventRows[0], start: "top 88%", once: true },
            },
          );
        }

        /* ---------------------------------- Insights ---------------------------------- */
        const insights = q<HTMLElement>("[data-home-insights]");
        if (insights) {
          gsap.fromTo(
            all("[data-home-card]"),
            { y: 60, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: { trigger: insights, start: "top 85%", once: true },
            },
          );

          // Each image wipes open from the top.
          gsap.fromTo(
            all("[data-home-wipe]"),
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 1.1,
              stagger: 0.14,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: { trigger: insights, start: "top 85%", once: true },
            },
          );
        }

        /* ---------------------------------- Booking ---------------------------------- */
        const booking = q<HTMLElement>("[data-home-booking]");
        if (booking) {
          const rings = all<HTMLElement>("[data-home-booking-ring]");

          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: booking, start: "top 65%", once: true },
            })
            .fromTo(
              rings,
              { scale: 0.82, rotation: -12, autoAlpha: 0 },
              { scale: 1, rotation: 0, autoAlpha: 1, duration: 1.8, stagger: 0.1 },
              0,
            )
            .fromTo(
              "[data-home-booking-kicker]",
              { y: 15, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.8 },
              0.2,
            )
            .fromTo(
              all("[data-home-booking-line]"),
              { yPercent: 115 },
              { yPercent: 0, duration: 1.15, stagger: 0.16, ease: "power4.out" },
              0.35,
            )
            .fromTo(
              "[data-home-booking-copy]",
              { y: 20, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.85 },
              0.95,
            )
            .fromTo(
              "[data-home-booking-action]",
              { y: 24, scale: 0.96, autoAlpha: 0 },
              { y: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: "back.out(1.4)" },
              1.1,
            );

          // After the entrance, the rings keep turning while the section is on screen.
          const spin = gsap.to(rings, {
            rotation: (index: number) => (index % 2 === 0 ? 360 : -360),
            duration: (index: number) => 55 + index * 12,
            repeat: -1,
            ease: "none",
            paused: true,
          });
          ScrollTrigger.create({
            trigger: booking,
            start: "top 65%",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? spin.play() : spin.pause()),
          });
        }

        // Magnetic button: leans toward the cursor, springs back on leave.
        const zone = q<HTMLElement>("[data-home-magnet-zone]");
        const magnet = q<HTMLElement>("[data-home-magnet]");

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

        ScrollTrigger.refresh();

        return () => cleanups.forEach((fn) => fn());
      },
      page,
    );

    return () => media.revert();
  }, [pageRef]);
}