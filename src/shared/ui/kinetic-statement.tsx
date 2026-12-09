import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "./container";
import { Section } from "./section";

gsap.registerPlugin(ScrollTrigger);

interface KineticStatementProps {
  eyebrow: string;
  lines: ReactNode[];
  description?: string;
  variant?: "default" | "doorway";
}

export function KineticStatement({
  eyebrow,
  lines,
  description,
  variant = "default",
}: KineticStatementProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;

    if (!section || !heading) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      if (variant === "doorway") {
        const centreLine = section.querySelector<HTMLElement>(
          "[data-doorway-centre]",
        );

        const sides = section.querySelectorAll<HTMLElement>(
          "[data-doorway-side]",
        );

        const top = section.querySelector<HTMLElement>(
          "[data-doorway-top]",
        );

        const glow = section.querySelector<HTMLElement>(
          "[data-doorway-glow]",
        );

        const animatedLines = heading.querySelectorAll<HTMLElement>(
          "[data-doorway-line]",
        );

        const eyebrowElement = section.querySelector<HTMLElement>(
          "[data-doorway-eyebrow]",
        );

        const descriptionElement = section.querySelector<HTMLElement>(
          "[data-doorway-description]",
        );

        if (
          !centreLine ||
          !top ||
          !glow ||
          !eyebrowElement ||
          sides.length === 0
        ) {
          return;
        }

        gsap.set(centreLine, {
          scaleY: 0,
          transformOrigin: "50% 50%",
        });

        gsap.set(sides, {
          scaleY: 0,
          transformOrigin: "50% 50%",
        });

        gsap.set(top, {
          scaleX: 0,
          transformOrigin: "50% 50%",
        });

        gsap.set(glow, {
          autoAlpha: 0,
          scaleX: 0.72,
          transformOrigin: "50% 100%",
        });

        gsap.set(animatedLines, {
          yPercent: 115,
          autoAlpha: 0,
        });

        gsap.set(eyebrowElement, {
          y: 14,
          autoAlpha: 0,
        });

        if (descriptionElement) {
          gsap.set(descriptionElement, {
            y: 14,
            autoAlpha: 0,
          });
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        timeline
          .to(centreLine, {
            scaleY: 1,
            duration: 0.8,
            ease: "power3.inOut",
          })
          .to(
            centreLine,
            {
              autoAlpha: 0,
              duration: 0.25,
            },
            "-=0.08",
          )
          .to(
            sides,
            {
              scaleY: 1,
              duration: 1,
              stagger: 0.08,
              ease: "power3.inOut",
            },
            "-=0.05",
          )
          .to(
            top,
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.inOut",
            },
            "-=0.55",
          )
          .to(
            glow,
            {
              autoAlpha: 0.42,
              scaleX: 1,
              duration: 1.15,
              ease: "power2.out",
            },
            "-=0.65",
          )
          .to(
            eyebrowElement,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.45",
          )
          .to(
            animatedLines,
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 1.05,
              stagger: 0.16,
              ease: "power4.out",
            },
            "-=0.2",
          )
          .to(
            glow,
            {
              autoAlpha: 0.24,
              duration: 1.2,
              ease: "sine.out",
            },
            "-=0.45",
          );

        if (descriptionElement) {
          timeline.to(
            descriptionElement,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              ease: "power3.out",
            },
            "-=0.55",
          );
        }

        return;
      }

      // Original animation remains unchanged for the default variant.
      const animatedLines = heading.querySelectorAll<HTMLElement>(
        "[data-kinetic-line]",
      );

      gsap.fromTo(
        animatedLines,
        { yPercent: 115, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          stagger: 0.16,
          ease: "power4.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 72%",
            once: true,
          },
        },
      );
    }, section);

    return () => context.revert();
  }, [variant]);

  if (variant === "doorway") {
    return (
      <Section className="relative isolate overflow-hidden bg-[#0D0D0C] py-32 text-brand-white sm:py-44">
        <div ref={sectionRef} className="relative isolate">
          {/* Ambient light behind the doorway. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[460px] w-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(185,137,57,0.075) 0%, rgba(185,137,57,0.025) 36%, transparent 72%)",
            }}
          />

          {/* Architectural doorway frame. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(76vw,620px)] min-h-[340px] w-[min(72vw,520px)] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              data-doorway-glow
              className="absolute inset-x-[12%] bottom-0 h-[82%]"
              style={{
                background:
                  "linear-gradient(to top, rgba(192,145,66,0.12), rgba(192,145,66,0.035) 48%, transparent)",
                filter: "blur(24px)",
              }}
            />

            <div
              data-doorway-centre
              className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-brand-gold/80"
            />

            <div
              data-doorway-side
              className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-brand-gold/65 via-brand-gold/25 to-transparent"
            />

            <div
              data-doorway-side
              className="absolute bottom-0 right-0 top-0 w-px bg-gradient-to-b from-brand-gold/65 via-brand-gold/25 to-transparent"
            />

            <div
              data-doorway-top
              className="absolute left-0 right-0 top-0 h-px bg-brand-gold/55"
            />

            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
          </div>

          <Container size="wide">
            <div className="relative z-10 mx-auto flex min-h-[420px] max-w-5xl flex-col items-center justify-center text-center sm:min-h-[500px]">
              <p
                data-doorway-eyebrow
                className="mb-12 text-[10px] uppercase tracking-[0.28em] text-brand-gold"
              >
                {eyebrow}
              </p>

              <h2
                ref={headingRef}
                className="text-[clamp(3.2rem,8.5vw,8rem)] font-medium uppercase leading-[0.94] tracking-[-0.08em]"
              >
                {lines.map((line, index) => (
                  <span
                    key={index}
                    className="block overflow-hidden pb-[0.09em]"
                  >
                    <span data-doorway-line className="inline-block">
                      {line}
                    </span>
                  </span>
                ))}
              </h2>

              {description && (
                <p
                  data-doorway-description
                  className="mt-12 max-w-md text-center text-sm leading-8 text-white/50"
                >
                  {description}
                </p>
              )}
            </div>
          </Container>
        </div>
      </Section>
    );
  }

  return (
    <Section className="overflow-hidden bg-brand-ink py-32 text-brand-white sm:py-44">
      <div ref={sectionRef}>
        <Container size="wide">
          <p className="text-center text-[10px] uppercase tracking-[0.25em] text-brand-gold">
            {eyebrow}
          </p>

          <h2
            ref={headingRef}
            className="mx-auto mt-12 max-w-6xl text-center text-5xl font-medium uppercase leading-[0.92] tracking-[-0.075em] sm:text-7xl lg:text-8xl"
          >
            {lines.map((line, index) => (
              <span key={index} className="block overflow-hidden pb-[0.08em]">
                <span data-kinetic-line className="inline-block">
                  {line}
                </span>
              </span>
            ))}
          </h2>

          {description && (
            <p className="mx-auto mt-12 max-w-md text-center text-sm leading-8 text-white/50">
              {description}
            </p>
          )}
        </Container>
      </div>
    </Section>
  );
}
