import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

interface ElementRef<T> {
  current: T | null;
}

interface SpeakingAnimationRefs {
  pageRef: ElementRef<HTMLElement>;
  heroRef: ElementRef<HTMLDivElement>;
  spotlightRef: ElementRef<HTMLDivElement>;
  heroVideoRef: ElementRef<HTMLVideoElement>;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function useSpeakingPageAnimations({
  pageRef,
  heroRef,
  spotlightRef,
  heroVideoRef,
}: SpeakingAnimationRefs): void {
  useLayoutEffect(() => {
    const root = pageRef.current;
    const hero = heroRef.current;
    if (!root || !hero) return;

    const media = gsap.matchMedia();

    // Reduced motion: no scripted motion at all, and the video stays still.
    media.add("(prefers-reduced-motion: reduce)", () => {
      heroVideoRef.current?.pause();
    });

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        // Wide screens: the Perspective and doorway sections pin while they play
        desktop: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        // Desktop with a real mouse: cursor effects and hover states
        fine:
          "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { desktop, fine } = context.conditions as {
          motion: boolean;
          desktop: boolean;
          fine: boolean;
        };

        const q = <T extends Element>(selector: string) =>
          root.querySelector<T>(selector);
        const all = <T extends Element>(selector: string) =>
          gsap.utils.toArray<T>(selector, root);

        const cleanups: Array<() => void> = [];

        /* ================================= HERO ================================= */
        const thinkLetters = all<HTMLElement>("[data-speaking-think-letter]");
        const orbits = all<HTMLElement>("[data-speaking-orbit]");
        const video = heroVideoRef.current;

        gsap.set(all("[data-speaking-hero-line], [data-speaking-hero-final]"), {
          yPercent: 115,
        });
        gsap.set(thinkLetters, {
          yPercent: 115,
          rotateX: -70,
          transformOrigin: "50% 100%",
        });
        gsap.set("[data-speaking-hero-lower]", { autoAlpha: 0, y: 20 });
        gsap.set("[data-speaking-atmosphere]", { autoAlpha: 0 });
        gsap.set(orbits, { autoAlpha: 0, scale: 0.85 });
        if (video) gsap.set(video, { scale: 1.12, transformOrigin: "50% 50%" });

        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
          .to("[data-speaking-atmosphere]", { autoAlpha: 1, duration: 1.8, ease: "power2.out" }, 0)
          .to("[data-speaking-hero-line]", { yPercent: 0, duration: 1.15 }, 0.2)
          .to(thinkLetters, { yPercent: 0, rotateX: 0, duration: 1.1, stagger: 0.08 }, 0.45)
          .to("[data-speaking-hero-final]", { yPercent: 0, duration: 1.2, ease: "power3.out" }, 1.0)
          // One gentle settle on THINK, nothing more.
          .to(
            thinkLetters,
            { scaleX: 1.07, duration: 0.18, stagger: { each: 0.03, from: "center" }, ease: "power2.out" },
            1.35,
          )
          .to(
            thinkLetters,
            { scaleX: 1, duration: 0.6, stagger: { each: 0.03, from: "center" }, ease: "elastic.out(1, 0.6)" },
            1.5,
          )
          .to("[data-speaking-hero-lower]", { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }, 1.3)
          .to(orbits, { autoAlpha: 1, scale: 1, duration: 1.8, stagger: 0.12, ease: "power3.out" }, 0.3);

        // Orbits turn slowly, and only while the hero is on screen.
        const loops = orbits.map((orbit, index) =>
          gsap.to(orbit, {
            rotation: index % 2 === 0 ? 360 : -360,
            duration: 72 + index * 16,
            repeat: -1,
            ease: "none",
          }),
        );
        ScrollTrigger.create({
          trigger: hero,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) =>
            loops.forEach((loop) => (self.isActive ? loop.play() : loop.pause())),
        });

        // As you scroll away: the video drifts, the copy lifts and fades.
        if (video) {
          gsap.to(video, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
          });
        }
        gsap.to("[data-speaking-hero-copy]", {
          yPercent: -7,
          autoAlpha: 0.25,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });

        // Cursor: spotlight, subtle headline drift and a magnetic THINK (mouse only).
        if (fine) {
          const headline = q<HTMLElement>("[data-speaking-headline]");
          const spotlight = spotlightRef.current;

          const headlineX = headline
            ? gsap.quickTo(headline, "x", { duration: 0.65, ease: "power3.out" })
            : null;
          const headlineY = headline
            ? gsap.quickTo(headline, "y", { duration: 0.65, ease: "power3.out" })
            : null;

          const letterSetters = thinkLetters.map((letter) => ({
            el: letter,
            x: gsap.quickTo(letter, "x", { duration: 0.4, ease: "power3.out" }),
            y: gsap.quickTo(letter, "y", { duration: 0.4, ease: "power3.out" }),
          }));

          const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;

            const bounds = hero.getBoundingClientRect();
            spotlight?.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
            spotlight?.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
            if (spotlight) spotlight.style.opacity = "1";

            if (headline && headlineX && headlineY) {
              const box = headline.getBoundingClientRect();
              const dx = event.clientX - (box.left + box.width / 2);
              const dy = event.clientY - (box.top + box.height / 2);
              headlineX(clamp(dx / 450, -1, 1) * 5);
              headlineY(clamp(dy / 450, -1, 1) * 4);
            }

            letterSetters.forEach(({ el, x, y }) => {
              const box = el.getBoundingClientRect();
              const dx = event.clientX - (box.left + box.width / 2);
              const dy = event.clientY - (box.top + box.height / 2);
              const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 230);
              x(clamp(dx / 230, -1, 1) * 8 * influence);
              y(clamp(dy / 230, -1, 1) * 6 * influence);
            });
          };

          const onLeave = () => {
            if (spotlight) spotlight.style.opacity = "0";
            headlineX?.(0);
            headlineY?.(0);
            letterSetters.forEach(({ x, y }) => {
              x(0);
              y(0);
            });
          };

          hero.addEventListener("pointermove", onMove);
          hero.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            hero.removeEventListener("pointermove", onMove);
            hero.removeEventListener("pointerleave", onLeave);
          });
        }

        /* ============================ SIMPLE REVEALS ============================ */
        all<HTMLElement>("[data-speaking-heading]").forEach((heading) => {
          gsap.fromTo(
            heading.querySelectorAll("[data-speaking-line]"),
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

        all<HTMLElement>("[data-speaking-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 36, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 90%", once: true },
            },
          );
        });

        /* ============================== PERSPECTIVE ============================== */
        const perspective = q<HTMLElement>("[data-speaking-perspective]");

        if (perspective) {
          const kicker = q<HTMLElement>("[data-pv-kicker]");
          const toggle = q<HTMLElement>("[data-pv-toggle]");
          const stateNoise = q<HTMLElement>("[data-pv-state-noise]");
          const stateSignal = q<HTMLElement>("[data-pv-state-signal]");
          const stateLine = q<HTMLElement>("[data-pv-state-line]");
          const aLines = all<HTMLElement>("[data-pv-a]");
          const bLines = all<HTMLElement>("[data-pv-b]");
          const noiseWord = q<HTMLElement>("[data-pv-noise-word]");
          const strike = q<HTMLElement>("[data-pv-strike]");
          const words = all<HTMLElement>("[data-pv-word]");
          const wordInners = all<HTMLElement>("[data-pv-word-inner]");
          const frame = q<HTMLElement>("[data-pv-frame]");
          const photo = q<HTMLElement>("[data-pv-photo]");
          const photoImg = q<HTMLElement>("[data-pv-photo-img]");
          const steps = all<HTMLElement>("[data-pv-step]");
          const stepLines = all<HTMLElement>("[data-pv-step-line]");

          // Starting positions
          gsap.set([kicker, toggle], { autoAlpha: 0, y: 16 });
          gsap.set(aLines, { yPercent: 115 });
          gsap.set(bLines, { yPercent: 115 });
          gsap.set(words, { autoAlpha: 0, y: 20 });
          gsap.set(strike, { scaleX: 0, transformOrigin: "0% 50%" });
          gsap.set(frame, { autoAlpha: 0 });
          gsap.set(photo, { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(photoImg, { scale: 1.3 });
          gsap.set(steps, { autoAlpha: 0.3 });
          gsap.set(stepLines, { scaleX: 0 });

          // The first part plays as the section arrives: the noise and the first half of the line.
          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: perspective, start: "top 72%", once: true },
            })
            .to([kicker, toggle], { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0)
            .to(aLines, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" }, 0.1)
            .to(
              words,
              { autoAlpha: 1, y: 0, duration: 1, stagger: { each: 0.06, from: "random" } },
              0.3,
            );

          if (desktop) {
            // Distance each buzzword travels as it is swept away, measured from the centre
            // of the section (so it stays correct wherever the page is scrolled).
            const sweep = (axis: "x" | "y") => (_: number, el: Element) => {
              const box = perspective.getBoundingClientRect();
              const rect = el.getBoundingClientRect();
              const offset =
                axis === "x"
                  ? rect.left - box.left + rect.width / 2 - box.width / 2
                  : rect.top - box.top + rect.height / 2 - box.height / 2;
              return offset * 0.85;
            };

            // The rest is scrubbed while the section is pinned.
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: perspective,
                start: "top top",
                end: "+=190%",
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            // 1. The noise builds, then the line strikes it out and the buzzwords are swept away.
            tl.to(words, { scale: 1.12, duration: 0.18 }, 0)
              .to(strike, { scaleX: 1, duration: 0.18, ease: "power2.inOut" }, 0.14)
              .fromTo(
                words,
                { x: 0, y: 0, scale: 1.12, autoAlpha: 1 },
                {
                  x: sweep("x"),
                  y: sweep("y"),
                  scale: 0.5,
                  autoAlpha: 0,
                  duration: 0.3,
                  ease: "power3.in",
                  immediateRender: false,
                },
                0.3,
              );

            // 2. Noise becomes signal.
            tl.to(noiseWord, { opacity: 0.3, duration: 0.1 }, 0.42)
              .to(stateNoise, { opacity: 0.3, duration: 0.1 }, 0.4)
              .to(stateLine, { scaleX: 1, duration: 0.12 }, 0.4)
              .to(stateSignal, { opacity: 1, color: "#D6A84B", duration: 0.1 }, 0.52);

            // 3. New thinking rises, and the portrait opens in its frame.
            tl.to(
              bLines,
              { yPercent: 0, ease: "power3.out", duration: 0.2, stagger: 0.06 },
              0.5,
            )
              .to(frame, { autoAlpha: 1, duration: 0.15 }, 0.55)
              .to(
                photo,
                { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.25 },
                0.58,
              )
              .to(photoImg, { scale: 1.02, duration: 0.35 }, 0.58);

            // 4. The three steps light up in turn.
            steps.forEach((step, index) => {
              tl.to(step, { autoAlpha: 1, duration: 0.08 }, 0.82 + index * 0.06).to(
                stepLines[index],
                { scaleX: 1, duration: 0.1 },
                0.82 + index * 0.06,
              );
            });

            // Your cursor pushes the buzzwords away (mouse only).
            if (fine) {
              const pushers = wordInners.map((el) => ({
                el,
                x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }),
                y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }),
              }));

              const onMove = (event: PointerEvent) => {
                if (event.pointerType !== "mouse") return;
                pushers.forEach(({ el, x, y }) => {
                  const rect = el.getBoundingClientRect();
                  const dx = rect.left + rect.width / 2 - event.clientX;
                  const dy = rect.top + rect.height / 2 - event.clientY;
                  const distance = Math.hypot(dx, dy) || 1;
                  const force = Math.max(0, 1 - distance / 180);
                  x((dx / distance) * force * 28);
                  y((dy / distance) * force * 28);
                });
              };
              const onLeave = () =>
                pushers.forEach(({ x, y }) => {
                  x(0);
                  y(0);
                });

              perspective.addEventListener("pointermove", onMove);
              perspective.addEventListener("pointerleave", onLeave);
              cleanups.push(() => {
                perspective.removeEventListener("pointermove", onMove);
                perspective.removeEventListener("pointerleave", onLeave);
              });
            }
          } else {
            // Phones: nothing pins. The same story plays as you scroll past.
            gsap
              .timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: {
                  trigger: noiseWord ?? perspective,
                  start: "top 75%",
                  once: true,
                },
              })
              .to(strike, { scaleX: 1, duration: 0.8, ease: "power2.inOut" })
              .to(noiseWord, { opacity: 0.3, duration: 0.4 }, "-=0.3")
              .to(
                bLines,
                { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out" },
                "-=0.2",
              );

            if (photo) {
              gsap
                .timeline({
                  defaults: { ease: "power3.out" },
                  scrollTrigger: { trigger: photo, start: "top 82%", once: true },
                })
                .to(frame, { autoAlpha: 1, duration: 0.8 }, 0)
                .to(
                  photo,
                  { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" },
                  0,
                )
                .to(photoImg, { scale: 1.02, duration: 1.5 }, 0);
            }

            if (steps.length) {
              gsap
                .timeline({
                  defaults: { ease: "power3.out" },
                  scrollTrigger: { trigger: steps[0], start: "top 88%", once: true },
                })
                .to(steps, { autoAlpha: 1, duration: 0.7, stagger: 0.14 }, 0)
                .to(stepLines, { scaleX: 1, duration: 0.9, stagger: 0.14 }, 0);
            }
          }
        }

        /* ================================ TOPICS ================================ */
        const topicList = q<HTMLElement>("[data-speaking-topic-list]");
        const topics = all<HTMLElement>("[data-speaking-topic]");

        if (topicList && topics.length) {
          let entered = false;

          gsap.fromTo(
            topics,
            { x: 60, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.85,
              stagger: 0.11,
              ease: "power3.out",
              scrollTrigger: { trigger: topicList, start: "top 82%", once: true },
              onComplete: () => {
                entered = true;
              },
            },
          );

          if (fine) {
            // Hovering a row dims the others.
            topics.forEach((row) => {
              const onEnter = () => {
                if (!entered) return;
                gsap.to(topics.filter((other) => other !== row), {
                  autoAlpha: 0.4,
                  duration: 0.3,
                  overwrite: "auto",
                });
                gsap.to(row, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
              };
              const onLeave = () => {
                if (!entered) return;
                gsap.to(topics, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
              };
              row.addEventListener("mouseenter", onEnter);
              row.addEventListener("mouseleave", onLeave);
              cleanups.push(() => {
                row.removeEventListener("mouseenter", onEnter);
                row.removeEventListener("mouseleave", onLeave);
              });
            });
          } else {
            // No hover on touch: the row you are reading lights up.
            topics.forEach((row) => {
              ScrollTrigger.create({
                trigger: row,
                start: "top 62%",
                end: "bottom 38%",
                toggleClass: { targets: row, className: "is-active" },
              });
            });
          }
        }

        /* =============================== DOORWAY =============================== */
        const doorway = q<HTMLElement>("[data-speaking-doorway]");

        if (doorway) {
          const frame = q<HTMLElement>("[data-doorway-frame]");
          const left = q<HTMLElement>("[data-doorway-left]");
          const right = q<HTMLElement>("[data-doorway-right]");
          const light = q<HTMLElement>("[data-doorway-light]");
          const lines = all<HTMLElement>("[data-doorway-line]");

          if (frame && left && right && light) {
            gsap.set(frame, { clipPath: "inset(13% 28% 13% 28%)", scale: 0.92 });
            gsap.set(light, { xPercent: -50, autoAlpha: 0, scaleX: 0.1 });
            gsap.set(lines, { yPercent: 115 });

            const doorTimeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: desktop
                ? {
                    trigger: doorway,
                    start: "top top",
                    end: "+=110%",
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1,
                  }
                : {
                    trigger: doorway,
                    start: "top 75%",
                    end: "center 45%",
                    scrub: 0.7,
                  },
            });

            doorTimeline
              .to(frame, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.35 }, 0)
              .to(left, { xPercent: -103, ease: "power2.inOut", duration: 0.45 }, 0.25)
              .to(right, { xPercent: 103, ease: "power2.inOut", duration: 0.45 }, 0.25)
              .to(light, { autoAlpha: 1, scaleX: 1, duration: 0.3 }, 0.35)
              .to(lines, { yPercent: 0, ease: "power3.out", duration: 0.3, stagger: 0.1 }, 0.5);
          }
        }

        /* ================================ FORMATS ================================ */
        const formatList = q<HTMLElement>("[data-speaking-format-list]");
        const formatRows = all<HTMLElement>("[data-speaking-format-row]");

        if (formatList && formatRows.length) {
          let entered = false;

          gsap.fromTo(
            formatRows,
            { y: 36, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.85,
              stagger: 0.11,
              ease: "power3.out",
              scrollTrigger: { trigger: formatList, start: "top 82%", once: true },
              onComplete: () => {
                entered = true;
              },
            },
          );

          if (fine) {
            formatRows.forEach((row) => {
              const onEnter = () => {
                if (!entered) return;
                gsap.to(formatRows.filter((other) => other !== row), {
                  autoAlpha: 0.4,
                  duration: 0.3,
                  overwrite: "auto",
                });
                gsap.to(row, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
              };
              const onLeave = () => {
                if (!entered) return;
                gsap.to(formatRows, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
              };
              row.addEventListener("mouseenter", onEnter);
              row.addEventListener("mouseleave", onLeave);
              cleanups.push(() => {
                row.removeEventListener("mouseenter", onEnter);
                row.removeEventListener("mouseleave", onLeave);
              });
            });
          }
        }

        /* ================================== CTA ================================== */
        const cta = q<HTMLElement>("[data-speaking-cta]");

        if (cta) {
          const ctaOrbits = all<HTMLElement>("[data-speaking-cta-orbit]");

          gsap.set("[data-speaking-cta-kicker]", { autoAlpha: 0, y: 20 });
          gsap.set(all("[data-speaking-cta-line]"), { yPercent: 115 });
          gsap.set("[data-speaking-cta-action]", { autoAlpha: 0, y: 30, scale: 0.94 });
          gsap.set(ctaOrbits, { autoAlpha: 0, scale: 0.88 });

          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: cta, start: "top 74%", once: true },
            })
            .to(ctaOrbits, { autoAlpha: 1, scale: 1, duration: 1.5, stagger: 0.12 }, 0)
            .to("[data-speaking-cta-kicker]", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.1)
            .to(
              all("[data-speaking-cta-line]"),
              { yPercent: 0, duration: 1.15, stagger: 0.14, ease: "power4.out" },
              0.25,
            )
            .to(
              "[data-speaking-cta-action]",
              { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: "back.out(1.3)" },
              0.95,
            );

          // Orbits turn only while the closing scene is on screen.
          const ctaLoops = ctaOrbits.map((orbit, index) =>
            gsap.to(orbit, {
              rotation: index % 2 === 0 ? 360 : -360,
              duration: 90 + index * 18,
              repeat: -1,
              ease: "none",
            }),
          );
          ScrollTrigger.create({
            trigger: cta,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) =>
              ctaLoops.forEach((loop) => (self.isActive ? loop.play() : loop.pause())),
          });

          // Magnetic button: leans toward the cursor, springs back on leave.
          const zone = q<HTMLElement>("[data-speaking-cta-zone]");
          const magnet = q<HTMLElement>("[data-speaking-cta-action]");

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
        }

        ScrollTrigger.refresh();

        return () => cleanups.forEach((fn) => fn());
      },
      root,
    );

    return () => {
      heroVideoRef.current?.pause();
      media.revert();
    };
  }, [pageRef, heroRef, spotlightRef, heroVideoRef]);
}