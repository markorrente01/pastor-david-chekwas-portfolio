import { useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

export function useAboutPageAnimations(
  pageRef: RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      // Shared page choreography.
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heroLines = page.querySelectorAll<HTMLElement>(
          "[data-about-hero-line]",
        );

        if (heroLines.length) {
          gsap.fromTo(
            Array.from(heroLines),
            {
              yPercent: 115,
              rotate: 3,
              opacity: 0,
            },
            {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 1.25,
              stagger: 0.15,
              ease: "power4.out",
              delay: 0.12,
            },
          );
        }

        const heroImage = page.querySelector<HTMLElement>(
          "[data-about-hero-image]",
        );

        if (heroImage) {
          gsap.fromTo(
            heroImage,
            {
              clipPath: "inset(12% 12% 12% 12%)",
              scale: 1.08,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 1.5,
              ease: "power3.inOut",
              delay: 0.25,
            },
          );
        }

        // Desktop portrait: subtle inverse mouse movement and 3D tilt.
        const heroPortrait = heroImage?.querySelector<HTMLImageElement>("img");

        if (
          heroImage &&
          heroPortrait &&
          window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          gsap.set(heroPortrait, {
            transformPerspective: 1100,
            transformOrigin: "center center",
            scale: 1.05,
          });

          const handlePortraitMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;

            const bounds = heroImage.getBoundingClientRect();

            if (!bounds.width || !bounds.height) return;

            const pointerX =
              ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;

            const pointerY =
              ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

            gsap.to(heroPortrait, {
              x: -pointerX * 13,
              y: -pointerY * 13,
              rotateY: -pointerX * 2.2,
              rotateX: pointerY * 2.2,
              duration: 0.65,
              ease: "power3.out",
              overwrite: "auto",
            });
          };

          const resetPortrait = () => {
            gsap.to(heroPortrait, {
              x: 0,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              duration: 0.85,
              ease: "power3.out",
              overwrite: "auto",
            });
          };

          heroImage.addEventListener("pointermove", handlePortraitMove);
          heroImage.addEventListener("pointerleave", resetPortrait);

          // Remove listeners when the animation context is reverted.
          const removePortraitListeners = () => {
            heroImage.removeEventListener("pointermove", handlePortraitMove);
            heroImage.removeEventListener("pointerleave", resetPortrait);
          };

          gsap.delayedCall(0, () => {
            // The listeners are also removed by the enclosing GSAP context.
          });

          // Register cleanup with the current GSAP context.
          gsap.context(() => {
            return removePortraitListeners;
          }, heroImage);
        }

        page
          .querySelectorAll<HTMLElement>("[data-about-heading]")
          .forEach((heading) => {
            gsap.fromTo(
              heading,
              {
                y: 55,
                opacity: 0,
                clipPath: "inset(0 0 100% 0)",
              },
              {
                y: 0,
                opacity: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 84%",
                  once: true,
                },
              },
            );
          });

        page
          .querySelectorAll<HTMLElement>("[data-about-reveal]")
          .forEach((element) => {
            gsap.fromTo(
              element,
              {
                y: 40,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          });

        const closingLines = page.querySelectorAll<HTMLElement>(
          "[data-about-closing-line]",
        );

        if (closingLines.length) {
          gsap.fromTo(
            Array.from(closingLines),
            {
              yPercent: 110,
              rotate: 2,
              opacity: 0,
            },
            {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 1.05,
              stagger: 0.15,
              ease: "power4.out",
              scrollTrigger: {
                trigger: closingLines[0].closest("section"),
                start: "top 78%",
                once: true,
              },
            },
          );
        }
        // PERSONAL INTRODUCTION: editorial reveal choreography.
        const introSection = page.querySelector<HTMLElement>(
          "[data-about-intro]",
        );

        if (introSection) {
          const introAside = introSection.querySelector<HTMLElement>(
            "[data-about-intro-aside]",
          );

          const introHeading = introSection.querySelector<HTMLElement>(
            "[data-about-intro-heading]",
          );

          const introCopy = gsap.utils.toArray<HTMLElement>(
            introSection.querySelectorAll("[data-about-intro-copy]"),
          );

          const introValues = introSection.querySelector<HTMLElement>(
            "[data-about-intro-values]",
          );

          if (introAside) {
            gsap.fromTo(
              introAside,
              { y: 45, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: introSection,
                  start: "top 75%",
                  once: true,
                },
              },
            );
          }

          if (introHeading) {
            gsap.fromTo(
              introHeading,
              {
                y: 65,
                opacity: 0,
                clipPath: "inset(0 0 18% 0)",
              },
              {
                y: 0,
                opacity: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 1.15,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: introHeading,
                  start: "top 82%",
                  once: true,
                },
              },
            );
          }

          if (introCopy.length) {
            gsap.fromTo(
              introCopy,
              { y: 35, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.16,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: introCopy[0],
                  start: "top 88%",
                  once: true,
                },
              },
            );
          }

          if (introValues) {
            gsap.fromTo(
              introValues,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: introValues,
                  start: "top 92%",
                  once: true,
                },
              },
            );
          }
        }

        // PROFESSIONAL IDENTITY: stagger each discipline into view.
        const disciplineRows = gsap.utils.toArray<HTMLElement>(
          page.querySelectorAll("[data-about-discipline]"),
        );

        disciplineRows.forEach((row) => {
          const title = row.querySelector<HTMLElement>(
            "[data-about-discipline-title]",
          );

          gsap.fromTo(
            row,
            { y: 45, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            },
          );

          if (title) {
            gsap.fromTo(
              title,
              { x: -18 },
              {
                x: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          }
        });

        // PERSONAL PHILOSOPHY: reveal the orbit, then activate its rings.
        const philosophy = page.querySelector<HTMLElement>(
          "[data-about-philosophy]",
        );

        if (philosophy) {
          const orbit = philosophy.querySelector<HTMLElement>(
            "[data-about-orbit]",
          );

          const rings = gsap.utils.toArray<HTMLElement>(
            philosophy.querySelectorAll("[data-about-orbit-ring]"),
          );

          const kicker = philosophy.querySelector<HTMLElement>(
            "[data-about-philosophy-kicker]",
          );

          const heading = philosophy.querySelector<HTMLElement>(
            "[data-about-philosophy-heading]",
          );

          const beliefs = gsap.utils.toArray<HTMLElement>(
            philosophy.querySelectorAll("[data-about-belief]"),
          );

          if (orbit) {
            // Continuous breathing motion while the philosophy section is visible.
            gsap.fromTo(
              orbit,
              {
                scale: 0.965,
                rotation: -2,
                autoAlpha: 0.85,
              },
              {
                scale: 1.035,
                rotation: 2,
                autoAlpha: 1,
                duration: 8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                scrollTrigger: {
                  trigger: philosophy,
                  start: "top bottom",
                  end: "bottom top",
                  toggleActions: "play pause resume pause",
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          if (kicker) {
            gsap.fromTo(
              kicker,
              { y: 18, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: philosophy,
                  start: "top 72%",
                  once: true,
                },
              },
            );
          }

          if (heading) {
            gsap.fromTo(
              heading,
              {
                y: 60,
                autoAlpha: 0,
                clipPath: "inset(0 0 15% 0)",
              },
              {
                y: 0,
                autoAlpha: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 1.1,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 82%",
                  once: true,
                },
              },
            );
          }

          if (beliefs.length) {
            gsap.fromTo(
              beliefs,
              { y: 35, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                stagger: 0.16,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: beliefs[0],
                  start: "top 88%",
                  once: true,
                },
              },
            );
          }

          if (rings.length) {
            gsap.to(rings, {
              rotation: (index: number) =>
                index % 2 === 0 ? 360 : -360,
              duration: (index: number) => 55 + index * 12,
              repeat: -1,
              ease: "none",
              scrollTrigger: {
                trigger: philosophy,
                start: "top bottom",
                end: "bottom top",
                toggleActions: "play pause resume pause",
              },
            });
          }
        }

        // CLOSING: slow background rotation and a deliberate CTA entrance.
        const closingSection = page.querySelector<HTMLElement>(
          "[data-about-closing-orbit]",
        );

        if (closingSection) {
          gsap.to(closingSection, {
            rotation: 360,
            duration: 100,
            repeat: -1,
            ease: "none",
            scrollTrigger: {
              trigger: closingSection,
              start: "top bottom",
              toggleActions: "play pause resume pause",
            },
          });
        }

        const closingCopy = page.querySelector<HTMLElement>(
          "[data-about-closing-copy]",
        );

        const closingAction = page.querySelector<HTMLElement>(
          "[data-about-closing-action]",
        );

        if (closingCopy) {
          gsap.fromTo(
            closingCopy,
            { y: 25, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: closingCopy,
                start: "top 88%",
                once: true,
              },
            },
          );
        }

        if (closingAction) {
          gsap.fromTo(
            closingAction,
            { y: 25, scale: 0.96, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.9,
              ease: "back.out(1.4)",
              scrollTrigger: {
                trigger: closingAction,
                start: "top 92%",
                once: true,
              },
            },
          );
        }

      });

      // DESKTOP: PINNED, SCROLL-CONTROLLED CHAPTER SEQUENCE.
      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = page.querySelector<HTMLElement>(
            "[data-about-story-stage]",
          );

          if (!stage) return;

          const panels = gsap.utils.toArray<HTMLElement>(
            stage.querySelectorAll("[data-story-panel]"),
          );

          const markers = gsap.utils.toArray<HTMLButtonElement>(
            stage.querySelectorAll<HTMLButtonElement>("[data-story-marker]"),
          );

          const progress = stage.querySelector<HTMLElement>(
            "[data-story-progress]",
          );

          const currentCounter = stage.querySelector<HTMLElement>(
            "[data-story-current]",
          );

          if (!panels.length) return;

          // Establish a deterministic starting state.
          gsap.set(panels, {
            autoAlpha: 0,
            yPercent: 5,
            scale: 0.985,
          });

          gsap.set(panels[0], {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
          });

          panels.forEach((panel, index) => {
            panel.setAttribute("aria-hidden", index === 0 ? "false" : "true");
          });

          markers.forEach((marker, index) => {
            marker.classList.toggle("is-active", index === 0);

            if (index === 0) {
              marker.setAttribute("aria-current", "step");
            } else {
              marker.removeAttribute("aria-current");
            }
          });

          if (progress) {
            gsap.set(progress, {
              scaleY: 0,
              transformOrigin: "top",
            });
          }

          const firstImage = panels[0].querySelector<HTMLElement>(
            "[data-story-image-frame]",
          );

          const firstCopy = panels[0].querySelector<HTMLElement>(
            "[data-story-copy]",
          );

          const firstPhoto = panels[0].querySelector<HTMLElement>(
            "[data-story-image]",
          );

          const sequence = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () =>
                `+=${window.innerHeight * (panels.length - 1)}`,
              pin: true,
              pinSpacing: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const activeIndex = Math.min(
                  panels.length - 1,
                  Math.round(self.progress * (panels.length - 1)),
                );

                markers.forEach((marker, index) => {
                  const isActive = index === activeIndex;

                  marker.classList.toggle("is-active", isActive);

                  if (isActive) {
                    marker.setAttribute("aria-current", "step");
                  } else {
                    marker.removeAttribute("aria-current");
                  }
                });

                panels.forEach((panel, index) => {
                  panel.setAttribute(
                    "aria-hidden",
                    index === activeIndex ? "false" : "true",
                  );
                });

                if (currentCounter) {
                  currentCounter.textContent = String(
                    activeIndex + 1,
                  ).padStart(2, "0");
                }
              },
            },
          });

          if (progress) {
            sequence.to(
              progress,
              {
                scaleY: 1,
                duration: panels.length - 1,
                ease: "none",
              },
              0,
            );
          }

          if (firstImage) {
            sequence.fromTo(
              firstImage,
              {
                clipPath: "inset(12% 8% 12% 8%)",
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.8,
                ease: "power3.inOut",
              },
              0,
            );
          }

          if (firstPhoto) {
            sequence.fromTo(
              firstPhoto,
              {
                scale: 1.2,
                xPercent: 4,
              },
              {
                scale: 1,
                xPercent: 0,
                duration: 1,
                ease: "power2.out",
              },
              0,
            );
          }

          if (firstCopy) {
            sequence.fromTo(
              firstCopy,
              {
                y: 45,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                ease: "power3.out",
              },
              0,
            );
          }

          // Each chapter transitions into the next.
          for (let index = 1; index < panels.length; index += 1) {
            const previous = panels[index - 1];
            const next = panels[index];
            const position = index - 1;

            const previousCopy = previous.querySelector<HTMLElement>(
              "[data-story-copy]",
            );

            const previousImage = previous.querySelector<HTMLElement>(
              "[data-story-image-frame]",
            );

            const nextCopy = next.querySelector<HTMLElement>(
              "[data-story-copy]",
            );

            const nextImage = next.querySelector<HTMLElement>(
              "[data-story-image-frame]",
            );

            const nextPhoto = next.querySelector<HTMLElement>(
              "[data-story-image]",
            );

            sequence.to(
              previous,
              {
                autoAlpha: 0,
                yPercent: -5,
                scale: 0.975,
                duration: 0.55,
                ease: "power2.inOut",
              },
              position,
            );

            if (previousCopy) {
              sequence.to(
                previousCopy,
                {
                  y: -32,
                  opacity: 0,
                  duration: 0.42,
                  ease: "power2.in",
                },
                position,
              );
            }

            if (previousImage) {
              sequence.to(
                previousImage,
                {
                  scale: 0.94,
                  clipPath: "inset(5% 5% 5% 5%)",
                  duration: 0.55,
                  ease: "power2.inOut",
                },
                position,
              );
            }

            sequence.fromTo(
              next,
              {
                autoAlpha: 0,
                yPercent: 6,
                scale: 1.015,
              },
              {
                autoAlpha: 1,
                yPercent: 0,
                scale: 1,
                duration: 0.7,
                ease: "power3.out",
              },
              position + 0.22,
            );

            if (nextCopy) {
              sequence.fromTo(
                nextCopy,
                {
                  y: 65,
                  opacity: 0,
                  clipPath: "inset(0 0 14% 0)",
                },
                {
                  y: 0,
                  opacity: 1,
                  clipPath: "inset(0 0 0% 0)",
                  duration: 0.65,
                  ease: "power4.out",
                },
                position + 0.28,
              );
            }

            if (nextImage) {
              sequence.fromTo(
                nextImage,
                {
                  clipPath: "inset(12% 0 12% 0)",
                },
                {
                  clipPath: "inset(0% 0 0% 0)",
                  duration: 0.8,
                  ease: "power3.inOut",
                },
                position + 0.2,
              );
            }

            if (nextPhoto) {
              sequence.fromTo(
                nextPhoto,
                {
                  scale: 1.2,
                  xPercent: index % 2 === 0 ? -5 : 5,
                  rotate: index % 2 === 0 ? -1.2 : 1.2,
                },
                {
                  scale: 1,
                  xPercent: 0,
                  rotate: 0,
                  duration: 1,
                  ease: "power2.out",
                },
                position + 0.2,
              );
            }
          }

          // Clicking a marker navigates to its exact chapter position.
          const markerHandlers = markers.map((marker) => {
            const handleClick = () => {
              const index = Number(marker.dataset.storyIndex);
              const trigger = sequence.scrollTrigger;

              if (
                !trigger ||
                !Number.isInteger(index) ||
                index < 0 ||
                index >= panels.length
              ) {
                return;
              }

              const chapterProgress =
                panels.length > 1 ? index / (panels.length - 1) : 0;

              const targetScroll =
                trigger.start +
                (trigger.end - trigger.start) * chapterProgress;

              window.scrollTo({
                top: targetScroll,
                behavior: "smooth",
              });
            };

            marker.addEventListener("click", handleClick);

            return () => {
              marker.removeEventListener("click", handleClick);
            };
          });

          return () => {
            markerHandlers.forEach((removeHandler) => removeHandler());
            sequence.scrollTrigger?.kill();
            sequence.kill();
          };
        },
      );

      // MOBILE: NATURAL FLOW WITH IMAGE PARALLAX.
      media.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const chapters = gsap.utils.toArray<HTMLElement>(
            page.querySelectorAll("[data-mobile-chapter]"),
          );

          chapters.forEach((chapter) => {
            const copy = chapter.querySelector<HTMLElement>(
              "[data-mobile-copy]",
            );

            const image = chapter.querySelector<HTMLElement>(
              "[data-mobile-image] img",
            );

            if (copy) {
              gsap.fromTo(
                copy,
                {
                  y: 45,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: chapter,
                    start: "top 78%",
                    once: true,
                  },
                },
              );
            }

            if (image) {
              gsap.fromTo(
                image,
                {
                  scale: 1.14,
                  yPercent: -4,
                },
                {
                  scale: 1,
                  yPercent: 4,
                  ease: "none",
                  scrollTrigger: {
                    trigger: chapter,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.7,
                  },
                },
              );
            }
          });
        },
      );

      // Refresh measurements after layout and media have settled.
      const refresh = () => ScrollTrigger.refresh();

      requestAnimationFrame(refresh);
      window.addEventListener("load", refresh, { once: true });

      return () => {
        window.removeEventListener("load", refresh);
        media.revert();
      };
    }, page);

    return () => {
      context.revert();
    };
  }, [pageRef]);
}
