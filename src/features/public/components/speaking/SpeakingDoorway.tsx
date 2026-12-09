import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

gsap.registerPlugin(ScrollTrigger);

export function SpeakingDoorway() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const context = gsap.context(() => {
      const leftPanel = section.querySelector<HTMLElement>(
        "[data-doorway-left]",
      );
      const rightPanel = section.querySelector<HTMLElement>(
        "[data-doorway-right]",
      );
      const frame = section.querySelector<HTMLElement>(
        "[data-doorway-frame]",
      );
      const copy = section.querySelector<HTMLElement>(
        "[data-doorway-copy]",
      );
      const light = section.querySelector<HTMLElement>(
        "[data-doorway-light]",
      );
      const eyebrow = section.querySelector<HTMLElement>(
        "[data-doorway-eyebrow]",
      );

      if (
        !leftPanel ||
        !rightPanel ||
        !frame ||
        !copy ||
        !light ||
        !eyebrow
      ) {
        return;
      }

      gsap.set([leftPanel, rightPanel], { xPercent: 0 });
      gsap.set(frame, {
        clipPath: "inset(13% 28% 13% 28%)",
        scale: 0.92,
      });
      gsap.set(copy, {
        y: 70,
        autoAlpha: 0,
        clipPath: "inset(0 0 100% 0)",
      });
      gsap.set(light, { autoAlpha: 0, scaleX: 0.1 });
      gsap.set(eyebrow, { y: 18, autoAlpha: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "center 60%",
          scrub: 0.7,
        },
      });

      timeline
        .to(
          frame,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "none",
          },
          0,
        )
        .to(
          leftPanel,
          {
            xPercent: -103,
            ease: "power2.inOut",
          },
          0.12,
        )
        .to(
          rightPanel,
          {
            xPercent: 103,
            ease: "power2.inOut",
          },
          0.12,
        )
        .to(
          light,
          {
            autoAlpha: 1,
            scaleX: 1,
            ease: "none",
          },
          0.28,
        )
        .to(
          eyebrow,
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
          },
          0.34,
        )
        .to(
          copy,
          {
            y: 0,
            autoAlpha: 1,
            clipPath: "inset(0 0 0% 0)",
            ease: "none",
          },
          0.4,
        );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <Section className="relative isolate overflow-hidden bg-[#10100F] py-28 text-white sm:py-40">
      <div ref={sectionRef} data-speaking-doorway className="relative">
        <Container size="wide">
          <div className="mb-12 flex items-center justify-between gap-6 text-[9px] uppercase tracking-[0.22em] text-[#A49D91] sm:mb-16">
            <span>The measure of a conversation</span>
            <span className="text-[#D6A84B]">03 / Perspective</span>
          </div>

          <div
            data-doorway-frame
            className="relative mx-auto flex min-h-[390px] max-w-5xl items-center justify-center overflow-hidden border border-white/20 bg-[#191916] sm:min-h-[540px] lg:min-h-[620px]"
          >
            <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-[#D6A84B]/50" />

            <div
              data-doorway-left
              className="absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#D6A84B]/30 bg-[#24231F]"
            >
              <div className="absolute inset-4 border border-white/10 sm:inset-7" />
              <div className="absolute bottom-7 right-5 h-2 w-2 rounded-full bg-[#D6A84B] sm:bottom-10 sm:right-8" />
            </div>

            <div
              data-doorway-right
              className="absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#D6A84B]/30 bg-[#24231F]"
            >
              <div className="absolute inset-4 border border-white/10 sm:inset-7" />
              <div className="absolute bottom-7 left-5 h-2 w-2 rounded-full bg-[#D6A84B] sm:bottom-10 sm:left-8" />
            </div>

            <div
              data-doorway-light
              className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-[45%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(214,168,75,0.3),transparent_70%)] blur-2xl"
            />

            <div className="relative z-30 mx-auto max-w-4xl px-5 py-16 text-center sm:px-10">
              <p
                data-doorway-eyebrow
                className="mb-8 text-[9px] uppercase tracking-[0.25em] text-[#D6A84B]"
              >
                A different perspective changes everything
              </p>

              <div data-doorway-copy>
                <h2 className="text-[clamp(2.7rem,8vw,7.5rem)] font-medium leading-[0.88] tracking-[-0.085em]">
                  A GOOD TALK
                  <br />
                  SHOULD OPEN
                  <br />
                  <span className="font-serif font-normal italic tracking-[-0.04em] text-[#D6A84B]">
                    a new door.
                  </span>
                </h2>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-md text-center text-sm leading-7 text-[#A49D91]">
            Fresh perspectives. Thoughtful questions. More intentional ways to
            approach the future of business and leadership.
          </p>
        </Container>
      </div>
    </Section>
  );
}
