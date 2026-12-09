import { useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const pad = (value: number) => String(value).padStart(2, "0");

export function useTestimonialsPageAnimations(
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

        /* -------------------------------- Hero -------------------------------- */
        gsap.fromTo(
          all("[data-testimonial-hero-line]"),
          { yPercent: 120, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.25,
            stagger: 0.16,
            ease: "power4.out",
            delay: 0.12,
          },
        );

        gsap.fromTo(
          all("[data-testimonial-intro]"),
          { y: 35, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            delay: 0.65,
            stagger: 0.12,
            ease: "power3.out",
          },
        );

        all<HTMLElement>("[data-testimonial-orbit]").forEach((orbit, index) => {
          gsap.to(orbit, {
            rotation: index % 2 === 0 ? 360 : -360,
            duration: index === 0 ? 55 : 38,
            repeat: -1,
            ease: "none",
            transformOrigin: "50% 50%",
          });
        });

        // The hero text lifts and fades as you scroll away from it.
        const hero = q<HTMLElement>("[data-testimonial-hero]");
        const heroContent = q<HTMLElement>("[data-testimonial-hero-content]");
        if (hero && heroContent) {
          gsap.to(heroContent, {
            yPercent: -10,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // Marquee: slow drift that speeds up with scroll velocity, then settles.
        const marquee = q<HTMLElement>("[data-testimonial-marquee]");
        if (marquee) {
          const loop = gsap.to(marquee, {
            xPercent: -25, // four identical copies, so one copy is 25%
            ease: "none",
            duration: 34,
            repeat: -1,
          });

          let target = 1;
          let current = 1;

          ScrollTrigger.create({
            onUpdate: (self) => {
              target = 1 + clamp(Math.abs(self.getVelocity()) / 260, 0, 7);
            },
          });

          const tick = () => {
            target += (1 - target) * 0.06;
            current += (target - current) * 0.12;
            loop.timeScale(current);
          };

          gsap.ticker.add(tick);
          cleanups.push(() => gsap.ticker.remove(tick));
        }

        /* ------------------- Pinned horizontal testimonials ------------------- */
        const pin = q<HTMLElement>("[data-testimonial-pin]");
        const track = q<HTMLElement>("[data-testimonial-track]");
        const panels = all<HTMLElement>("[data-testimonial-panel]");
        const progress = q<HTMLElement>("[data-testimonial-progress]");
        const counter = q<HTMLElement>("[data-testimonial-counter]");
        const current = q<HTMLElement>("[data-testimonial-current]");

        // Organisation names for the bar, in the same order as the panels.
        const organisations = panels.map((panel) => {
          const line = panel.querySelector<HTMLElement>(
            "[data-testimonial-attribution] p:nth-of-type(2)",
          );
          const text = line?.textContent ?? "";
          return (text.split("·")[1] ?? "").trim().toUpperCase();
        });

        if (pin && track && panels.length > 1) {
          const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);
          let activeIndex = 0;

          const horizontal = gsap.timeline({
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progress) gsap.set(progress, { scaleX: self.progress });

                // Switches at the midpoint between two panels.
                const index = Math.round(self.progress * (panels.length - 1));
                if (index !== activeIndex) {
                  activeIndex = index;
                  if (counter) {
                    counter.textContent = `${pad(index + 1)} / ${pad(panels.length)}`;
                  }
                  if (current) current.textContent = organisations[index] ?? "";
                }
              },
            },
          });

          horizontal.to(track, { x: () => -distance(), ease: "none" });

          panels.forEach((panel, index) => {
            const words = panel.querySelectorAll("[data-testimonial-word]");
            const icon = panel.querySelector("[data-testimonial-quote-icon]");
            const attribution = panel.querySelector("[data-testimonial-attribution]");
            const deco = panel.querySelector("[data-testimonial-deco]");

            // One reveal per panel: icon, then the quote word by word, then the attribution.
            const reveal = gsap.timeline({ paused: true });

            if (icon) {
              reveal.fromTo(
                icon,
                { scale: 0.3, rotation: -35, autoAlpha: 0 },
                {
                  scale: 1,
                  rotation: 0,
                  autoAlpha: 1,
                  duration: 0.65,
                  ease: "back.out(1.8)",
                },
                0,
              );
            }

            reveal.fromTo(
              words,
              { yPercent: 115 },
              {
                yPercent: 0,
                duration: 0.8,
                stagger: 0.028,
                ease: "power4.out",
              },
              0.1,
            );

            if (attribution) {
              reveal.fromTo(
                attribution,
                { y: 30, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" },
                0.55,
              );
            }

            if (index === 0) {
              // The first panel is already in place, so it reveals as the section arrives.
              ScrollTrigger.create({
                trigger: pin,
                start: "top 70%",
                once: true,
                onEnter: () => reveal.play(),
              });
            } else {
              ScrollTrigger.create({
                trigger: panel,
                containerAnimation: horizontal,
                start: "left 72%",
                onEnter: () => reveal.play(),
                onLeaveBack: () => reveal.reverse(),
              });
            }

            // The big background number drifts sideways as the panel passes.
            if (deco) {
              gsap.fromTo(
                deco,
                { xPercent: 18 },
                {
                  xPercent: -18,
                  ease: "none",
                  scrollTrigger: {
                    trigger: panel,
                    containerAnimation: horizontal,
                    start: "left right",
                    end: "right left",
                    scrub: true,
                  },
                },
              );
            }
          });
        }

        /* ------------------------------ Statement ------------------------------ */
        const statement = q<HTMLElement>("[data-testimonial-statement]");
        if (statement) {
          gsap.fromTo(
            statement.querySelectorAll("[data-testimonial-scrub-word]"),
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: {
                trigger: statement,
                start: "top 80%",
                end: "bottom 55%",
                scrub: true,
              },
            },
          );
        }

        /* --------------------------------- Closing --------------------------------- */
        gsap.fromTo(
          all("[data-testimonial-cta-line]"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: "[data-testimonial-cta-line]",
              start: "top 85%",
              once: true,
            },
          },
        );

        all<HTMLElement>("[data-testimonial-cta-ring]").forEach((ring, index) => {
          gsap.fromTo(
            ring,
            { scale: 0.55, autoAlpha: 0, rotation: index === 0 ? -25 : 25 },
            {
              scale: 1,
              autoAlpha: 1,
              rotation: 0,
              duration: 1.4,
              ease: "power3.out",
              scrollTrigger: { trigger: ring, start: "top 90%", once: true },
            },
          );
        });

        // Magnetic button: leans toward the cursor, springs back on leave.
        const zone = q<HTMLElement>("[data-testimonial-magnet-zone]");
        const magnet = q<HTMLElement>("[data-testimonial-magnet]");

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