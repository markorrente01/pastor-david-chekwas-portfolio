import { useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

export function useAboutPageAnimations(
  pageRef: RefObject<HTMLElement | null>,
  lite: boolean,
) {
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const cleanups: Array<() => void> = [];
    const q = <T extends Element>(selector: string) => page.querySelector<T>(selector);
    const all = <T extends Element>(selector: string) =>
      gsap.utils.toArray<T>(selector, page);

    /* ============ PHONES AND TABLETS: no GSAP, one light observer ============ */
    if (lite) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced) {
        const targets = all<HTMLElement>(
          "[data-ab-hero-line], [data-ab-hero-copy], [data-ab-portrait], [data-ab-reveal], [data-ab-heading], [data-ab-scrub], [data-ab-lite], [data-ab-discipline], [data-ab-belief], [data-ab-closing-line]",
        );

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const el = entry.target as HTMLElement;
              el.style.opacity = "1";
              el.style.transform = "none";
              observer.unobserve(el);
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
        );

        targets.forEach((el) => {
          el.style.opacity = "0";
          el.style.transform = "translateY(22px)";
          el.style.transition =
            "opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
          observer.observe(el);
        });

        cleanups.push(() => {
          observer.disconnect();
          targets.forEach((el) => {
            el.style.opacity = "";
            el.style.transform = "";
            el.style.transition = "";
          });
        });
      }

      return () => cleanups.forEach((fn) => fn());
    }

    /* ================================ DESKTOP ================================ */
    const context = gsap.context(() => {
      const canHover = window.matchMedia("(hover: hover)").matches;

      /* ---------------------------------- Hero ---------------------------------- */
      const hero = q<HTMLElement>("[data-ab-hero]");
      const heroLines = all("[data-ab-hero-line]");
      const rings = all<HTMLElement>("[data-ab-ring]");

      gsap.set(heroLines, { yPercent: 115 });
      gsap.set(["[data-ab-hero-copy]"], { autoAlpha: 0, y: 26 });
      gsap.set("[data-ab-portrait-frame]", {
        clipPath: "inset(14% 14% 14% 14%)",
        autoAlpha: 0,
      });
      gsap.set(rings, { scale: 0.8, autoAlpha: 0 });

      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.1 })
        .to(heroLines, { yPercent: 0, duration: 1.2, stagger: 0.14 }, 0)
        .to("[data-ab-hero-copy]", { autoAlpha: 1, y: 0, duration: 0.9 }, 0.7)
        .to(
          "[data-ab-portrait-frame]",
          { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.4, ease: "power3.inOut" },
          0.25,
        )
        .to(rings, { scale: 1, autoAlpha: 1, duration: 1.6, stagger: 0.12, ease: "power3.out" }, 0.5);

      const ringLoops = rings.map((ring, index) =>
        gsap.to(ring, {
          rotation: index % 2 === 0 ? 360 : -360,
          duration: 70 + index * 20,
          repeat: -1,
          ease: "none",
        }),
      );

      if (hero) {
        ScrollTrigger.create({
          trigger: hero,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) =>
            ringLoops.forEach((loop) => (self.isActive ? loop.play() : loop.pause())),
        });
      }

      // Portrait drifts slightly opposite to the cursor.
      const portrait = q<HTMLElement>("[data-ab-portrait]");
      const portraitImg = q<HTMLElement>("[data-ab-portrait-img]");

      if (canHover && portrait && portraitImg) {
        gsap.set(portraitImg, { scale: 1.06 });
        const moveX = gsap.quickTo(portraitImg, "x", { duration: 0.8, ease: "power3.out" });
        const moveY = gsap.quickTo(portraitImg, "y", { duration: 0.8, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const rect = portrait.getBoundingClientRect();
          moveX(-((event.clientX - rect.left) / rect.width - 0.5) * 16);
          moveY(-((event.clientY - rect.top) / rect.height - 0.5) * 12);
        };
        const onLeave = () => {
          moveX(0);
          moveY(0);
        };

        portrait.addEventListener("pointermove", onMove);
        portrait.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          portrait.removeEventListener("pointermove", onMove);
          portrait.removeEventListener("pointerleave", onLeave);
        });
      }

      /* ------------------------------- Shared reveals ------------------------------- */
      all<HTMLElement>("[data-ab-heading]").forEach((heading) => {
        gsap.fromTo(
          heading.querySelectorAll("[data-ab-line]"),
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

      all<HTMLElement>("[data-ab-reveal]").forEach((element) => {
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

      all<HTMLElement>("[data-ab-scrub]").forEach((block) => {
        gsap.fromTo(
          block.querySelectorAll("[data-ab-word]"),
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

      /* -------------------------------- Timeline stage -------------------------------- */
      const stage = q<HTMLElement>("[data-ab-stage]");
      const copies = all<HTMLElement>("[data-ab-copy]");
      const visuals = all<HTMLElement>("[data-ab-visual]");
      const markers = all<HTMLButtonElement>("[data-ab-marker]");
      const yearEl = q<HTMLElement>("[data-ab-year]");
      const bar = q<HTMLElement>("[data-ab-bar]");
      const count = copies.length;

      if (stage && count > 1 && visuals.length === count) {
        const years = copies.map((copy) => copy.dataset.year ?? "");
        let active = 0;
        let transition: gsap.core.Timeline | null = null;

        const go = (next: number) => {
          if (next === active) return;

          const prev = active;
          const dir = next > prev ? 1 : -1;
          active = next;

          transition?.kill();

          // Anything that is neither leaving nor arriving is hidden.
          copies.forEach((el, i) => {
            if (i !== prev && i !== next) gsap.set(el, { autoAlpha: 0 });
          });
          visuals.forEach((el, i) => {
            if (i !== prev && i !== next) gsap.set(el, { autoAlpha: 0 });
          });

          const frame = visuals[next].querySelector("[data-ab-frame]");
          const photo = visuals[next].querySelector("img");

          transition = gsap.timeline({ defaults: { ease: "power3.out" } });

          transition
            // Leaving
            .to(copies[prev].children, { y: -24 * dir, autoAlpha: 0, duration: 0.3, stagger: 0.03, ease: "power2.in" }, 0)
            .set(copies[prev], { autoAlpha: 0 }, 0.4)
            .to(visuals[prev], { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 0)
            // Arriving
            .set(copies[next], { autoAlpha: 1 }, 0.2)
            .fromTo(
              copies[next].children,
              { y: 36 * dir, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08 },
              0.25,
            )
            .set(visuals[next], { autoAlpha: 1 }, 0.15)
            .fromTo(
              frame,
              { clipPath: dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut" },
              0.15,
            )
            .fromTo(photo, { scale: 1.3 }, { scale: 1, duration: 1.2, ease: "power2.out" }, 0.15);

          // The year rolls like an odometer.
          if (yearEl) {
            transition
              .to(yearEl, { yPercent: -35 * dir, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0)
              .add(() => {
                yearEl.textContent = years[next];
              }, 0.3)
              .fromTo(
                yearEl,
                { yPercent: 35 * dir, autoAlpha: 0 },
                { yPercent: 0, autoAlpha: 1, duration: 0.6 },
                0.3,
              );
          }

          markers.forEach((marker, i) => {
            if (i === next) marker.setAttribute("aria-current", "step");
            else marker.removeAttribute("aria-current");
          });
          copies.forEach((copy, i) => copy.setAttribute("aria-hidden", String(i !== next)));
        };

        const stageTrigger = ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: () => `+=${(count - 1) * Math.round(window.innerHeight * 0.85)}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (count - 1),
            duration: { min: 0.25, max: 0.7 },
            delay: 0.08,
            ease: "power2.inOut",
          },
          onUpdate: (self) => {
            if (bar) gsap.set(bar, { scaleX: self.progress });
            go(Math.round(self.progress * (count - 1)));
          },
        });

        // Clicking a year scrolls to that chapter.
        markers.forEach((marker, index) => {
          const onClick = () => {
            const target =
              stageTrigger.start +
              (stageTrigger.end - stageTrigger.start) * (index / (count - 1));
            window.scrollTo({ top: target, behavior: "smooth" });
          };
          marker.addEventListener("click", onClick);
          cleanups.push(() => marker.removeEventListener("click", onClick));
        });
      }

      /* ---------------------------------- Roles ---------------------------------- */
      const roleList = q<HTMLElement>("[data-ab-roles]");
      const roles = all<HTMLElement>("[data-ab-discipline]");

      if (roleList && roles.length) {
        let entered = false;

        gsap.fromTo(
          roles,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: roleList, start: "top 85%", once: true },
            onComplete: () => {
              entered = true;
            },
          },
        );

        if (canHover) {
          roles.forEach((row) => {
            const onEnter = () => {
              if (!entered) return;
              gsap.to(roles.filter((other) => other !== row), {
                autoAlpha: 0.4,
                duration: 0.3,
                overwrite: "auto",
              });
              gsap.to(row, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
            };
            const onLeave = () => {
              if (!entered) return;
              gsap.to(roles, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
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

      /* -------------------------------- Philosophy -------------------------------- */
      const philosophy = q<HTMLElement>("[data-ab-philosophy]");
      if (philosophy) {
        const orbitRings = all<HTMLElement>("[data-ab-orbit-ring]");

        gsap.fromTo(
          orbitRings,
          { scale: 0.85, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 1.6,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: philosophy, start: "top 70%", once: true },
          },
        );

        const loops = orbitRings.map((ring, index) =>
          gsap.to(ring, {
            rotation: index % 2 === 0 ? 360 : -360,
            duration: 60 + index * 14,
            repeat: -1,
            ease: "none",
            paused: true,
          }),
        );
        ScrollTrigger.create({
          trigger: philosophy,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) =>
            loops.forEach((loop) => (self.isActive ? loop.play() : loop.pause())),
        });

        gsap.fromTo(
          all("[data-ab-belief]"),
          { y: 35, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-ab-belief]",
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      /* ---------------------------------- Closing ---------------------------------- */
      const closing = q<HTMLElement>("[data-ab-closing]");
      if (closing) {
        gsap.fromTo(
          all("[data-ab-closing-line]"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.15,
            stagger: 0.14,
            ease: "power4.out",
            scrollTrigger: { trigger: closing, start: "top 72%", once: true },
          },
        );

        const orbit = q<HTMLElement>("[data-ab-closing-orbit]");
        if (orbit) {
          const spin = gsap.to(orbit, {
            rotation: 360,
            duration: 100,
            repeat: -1,
            ease: "none",
            paused: true,
          });
          ScrollTrigger.create({
            trigger: closing,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? spin.play() : spin.pause()),
          });
        }

        // Magnetic button: leans toward the cursor, springs back on leave.
        const zone = q<HTMLElement>("[data-ab-magnet-zone]");
        const magnet = q<HTMLElement>("[data-ab-magnet]");

        if (canHover && zone && magnet) {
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

      // Images load after the first layout, which shifts the pin. Recalculate once they settle.
      const refresh = () => ScrollTrigger.refresh();
      requestAnimationFrame(refresh);
      window.addEventListener("load", refresh, { once: true });
      cleanups.push(() => window.removeEventListener("load", refresh));
    }, page);

    return () => {
      cleanups.forEach((fn) => fn());
      context.revert();
    };
  }, [pageRef, lite]);
}