import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const pad = (value: number) => String(value).padStart(2, "0");

export function useEventsPageAnimations(
  pageRef: RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const media = gsap.matchMedia();

    media.add(
      {
        // Any motion at all (phones included)
        motion: "(prefers-reduced-motion: no-preference)",
        // Wide screens: pinned sideways gallery
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        // Desktop with a real mouse: hover preview and magnetic button
        fine:
          "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop, fine } = context.conditions as {
          desktop: boolean;
          fine: boolean;
        };

        const q = <T extends Element>(selector: string) =>
          page.querySelector<T>(selector);
        const all = <T extends Element>(selector: string) =>
          gsap.utils.toArray<T>(selector, page);

        const cleanups: Array<() => void> = [];

        /* ------------------------------- HERO ------------------------------- */
        gsap.fromTo(
          all("[data-events-hero-line]"),
          { yPercent: 115, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 1.2,
            stagger: 0.13,
            ease: "power4.out",
            delay: 0.2,
          },
        );

        gsap.fromTo(
          "[data-events-hero-copy]",
          { y: 35, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", delay: 0.65 },
        );

        // Marquee: slow drift that speeds up with scroll velocity, then settles.
        const marquee = q<HTMLElement>("[data-events-marquee]");
        if (marquee) {
          const loop = gsap.to(marquee, {
            xPercent: -50,
            ease: "none",
            duration: 38,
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

        /* --------------------------- SECTION REVEALS --------------------------- */
        all<HTMLElement>("[data-events-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 45, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 86%", once: true },
            },
          );
        });

        /* ------------------------------- FEATURED ------------------------------- */
        const featured = q<HTMLElement>("[data-events-featured]");
        const featuredMedia = q<HTMLElement>("[data-events-featured-media]");
        const featuredImg = q<HTMLElement>("[data-events-featured-img]");

        if (featured && featuredMedia) {
          // The frame opens from a small window to full width as you scroll.
          gsap.fromTo(
            featuredMedia,
            { clipPath: "inset(14% 16% 14% 16%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: featured,
                start: "top 88%",
                end: "top 28%",
                scrub: true,
              },
            },
          );

          if (featuredImg) {
            gsap.fromTo(
              featuredImg,
              { scale: 1.28 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: featured,
                  start: "top 88%",
                  end: "bottom 30%",
                  scrub: true,
                },
              },
            );
          }

          gsap.fromTo(
            all("[data-events-featured-line]"),
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 1,
              stagger: 0.12,
              ease: "power4.out",
              scrollTrigger: { trigger: featured, start: "top 45%", once: true },
            },
          );
        }

        /* ----------------------------- CALENDAR ROWS ----------------------------- */
        const list = q<HTMLElement>("[data-events-list]");
        const rows = all<HTMLElement>("[data-events-row]");
        const rowLines = all<HTMLElement>("[data-events-row-line]");

        if (rows.length) {
          gsap.fromTo(
            rows,
            { y: 35, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: rows[0], start: "top 85%", once: true },
            },
          );

          gsap.fromTo(
            rowLines,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              stagger: 0.12,
              ease: "power3.inOut",
              scrollTrigger: { trigger: rows[0], start: "top 85%", once: true },
            },
          );
        }

        // Hover: preview image follows the cursor and the other rows dim.
        const preview = q<HTMLElement>("[data-events-preview]");
        const previewImg = q<HTMLImageElement>("[data-events-preview-img]");

        if (fine && list && preview && previewImg && rows.length) {
          gsap.set(preview, {
            xPercent: -50,
            yPercent: -50,
            autoAlpha: 0,
            scale: 0.8,
          });

          const moveX = gsap.quickTo(preview, "x", {
            duration: 0.55,
            ease: "power3.out",
          });
          const moveY = gsap.quickTo(preview, "y", {
            duration: 0.55,
            ease: "power3.out",
          });

          // Sit to the right of the cursor, flip to the left near the screen edge.
          const offsetX = (clientX: number) =>
            clientX + 200 > window.innerWidth - 150 ? clientX - 200 : clientX + 200;

          rows.forEach((row) => {
            const src = row.dataset.preview;

            // Warm the cache so the first hover doesn't flash empty.
            if (src) {
              const warm = new Image();
              warm.src = src;
            }

            const onEnter = (event: MouseEvent) => {
              if (src && previewImg.getAttribute("src") !== src) {
                previewImg.setAttribute("src", src);
                gsap.fromTo(
                  previewImg,
                  { scale: 1.18 },
                  { scale: 1, duration: 0.7, ease: "power3.out" },
                );
              }

              // If it was hidden, start at the cursor instead of flying in from the last spot.
              if (Number(gsap.getProperty(preview, "opacity")) < 0.05) {
                gsap.set(preview, { x: offsetX(event.clientX), y: event.clientY });
              }

              gsap.to(preview, {
                autoAlpha: 1,
                scale: 1,
                duration: 0.5,
                ease: "power3.out",
                overwrite: "auto",
              });
              gsap.to(
                rows.filter((other) => other !== row),
                { autoAlpha: 0.35, duration: 0.35, overwrite: "auto" },
              );
              gsap.to(row, { autoAlpha: 1, duration: 0.35, overwrite: "auto" });
            };

            const onMove = (event: MouseEvent) => {
              moveX(offsetX(event.clientX));
              moveY(event.clientY);
            };

            const onLeave = () => {
              gsap.to(preview, {
                autoAlpha: 0,
                scale: 0.8,
                duration: 0.35,
                ease: "power2.in",
                overwrite: "auto",
              });
              gsap.to(rows, { autoAlpha: 1, duration: 0.35, overwrite: "auto" });
            };

            row.addEventListener("mouseenter", onEnter);
            row.addEventListener("mousemove", onMove);
            row.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              row.removeEventListener("mouseenter", onEnter);
              row.removeEventListener("mousemove", onMove);
              row.removeEventListener("mouseleave", onLeave);
            });
          });
        }

        /* -------------------------------- GALLERY -------------------------------- */
        const gallery = q<HTMLElement>("[data-events-gallery]");
        const track = q<HTMLElement>("[data-events-gallery-track]");
        const items = all<HTMLElement>("[data-events-gallery-item]");

        if (gallery && track && items.length) {
          if (desktop) {
            // Turn the stack into one sideways strip and pin the section while it slides.
            gsap.set(gallery, {
              paddingTop: 0,
              paddingBottom: 0,
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            });
            gsap.set(track, {
              display: "flex",
              width: "max-content",
              columnGap: 40,
              rowGap: 0,
            });
            gsap.set(items, {
              width: "min(30vw, 52vh)",
              flexShrink: 0,
            });
            items.forEach((item, i) => {
              gsap.set(item, { marginTop: i % 2 === 1 ? "6vh" : 0 });
            });

            const count = q<HTMLElement>("[data-events-gallery-count]");
            const bar = q<HTMLElement>("[data-events-gallery-bar]");

            // How far the strip has to travel so the last photo ends inside the screen.
            const distance = () => {
              const startLeft =
                track.getBoundingClientRect().left -
                Number(gsap.getProperty(track, "x"));
              return Math.max(
                200,
                track.scrollWidth - (window.innerWidth - startLeft) + 48,
              );
            };

            gsap.to(track, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: gallery,
                start: "top top",
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (bar) gsap.set(bar, { scaleX: self.progress });
                  if (count) {
                    const index =
                      Math.round(self.progress * (items.length - 1)) + 1;
                    count.textContent = `${pad(index)} / ${pad(items.length)}`;
                  }
                },
              },
            });
          } else {
            // Phones: a simple staggered reveal on the vertical stack.
            gsap.fromTo(
              items,
              { y: 55, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                stagger: 0.18,
                ease: "power3.out",
                scrollTrigger: { trigger: items[0], start: "top 84%", once: true },
              },
            );
          }
        }

        /* ---------------------------------- CTA ---------------------------------- */
        gsap.fromTo(
          "[data-events-cta-kicker]",
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-events-cta-kicker]",
              start: "top 88%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          all("[data-events-cta-line]"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: "[data-events-cta-line]",
              start: "top 85%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          "[data-events-cta-copy]",
          { x: 35, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-events-cta-copy]",
              start: "top 88%",
              once: true,
            },
          },
        );

        // Magnetic button: drifts toward the cursor, springs back on leave.
        const magnet = q<HTMLElement>("[data-events-magnet]");
        if (fine && magnet) {
          const xTo = gsap.quickTo(magnet, "x", { duration: 0.6, ease: "power3.out" });
          const yTo = gsap.quickTo(magnet, "y", { duration: 0.6, ease: "power3.out" });

          const onMove = (event: MouseEvent) => {
            const rect = magnet.getBoundingClientRect();
            // The element has moved, so measure from where it would sit at rest.
            const restX = rect.left - Number(gsap.getProperty(magnet, "x"));
            const restY = rect.top - Number(gsap.getProperty(magnet, "y"));
            xTo((event.clientX - (restX + rect.width / 2)) * 0.3);
            yTo((event.clientY - (restY + rect.height / 2)) * 0.3);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          magnet.addEventListener("mousemove", onMove);
          magnet.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            magnet.removeEventListener("mousemove", onMove);
            magnet.removeEventListener("mouseleave", onLeave);
          });
        }

        // Images load after the first layout, which shifts the pin positions. Recalculate once they settle.
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        cleanups.push(() => window.removeEventListener("load", refresh));

        return () => cleanups.forEach((fn) => fn());
      },
      page,
    );

    return () => media.revert();
  }, [pageRef]);
}