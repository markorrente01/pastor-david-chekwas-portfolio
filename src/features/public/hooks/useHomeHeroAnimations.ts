import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "../../../shared/animations/gsap";

interface HomeHeroAnimationRefs {
  heroRef: RefObject<HTMLElement | null>;
  /** True once the loader has started to lift (or when there is no loader). */
  ready: boolean;
  /** True on phones, tablets, touch-first devices and reduced-motion. */
  lite: boolean;
}

/** Seconds after the loader lifts when the hero blinks. */
const BLINK_AT = 1.5;

/** How the first look is drawn: an outline only. */
const OUTLINE = "1.5px rgba(245,242,235,0.55)";
const FILL = "#F5F2EB";

/** How far a pupil can travel, as a fraction of the font size. */
const PUPIL_TRAVEL = 0.075;

export function useHomeHeroAnimations({
  heroRef,
  ready,
  lite,
}: HomeHeroAnimationRefs) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    // Reduced motion: the final state, with nothing moving.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cleanups: Array<() => void> = [];

    const context = gsap.context(() => {
      const q = <T extends Element>(selector: string) =>
        hero.querySelector<T>(selector);
      const all = <T extends Element>(selector: string) =>
        gsap.utils.toArray<T>(selector, hero);

      const photo = q<HTMLElement>("[data-hero-photo]");
      const color = q<HTMLElement>("[data-hero-color]");
      const look = q<HTMLElement>("[data-hero-look]");
      const again = q<HTMLElement>("[data-hero-again]");
      const letters = all<HTMLElement>("[data-hero-letter]");
      const eyes = all<HTMLElement>("[data-hero-eye]");
      const pupils = all<HTMLElement>("[data-hero-pupil]");
      const lids = all<HTMLElement>("[data-hero-lid]");
      const content = q<HTMLElement>("[data-hero-content]");
      const headline = q<HTMLElement>("[data-hero-headline]");
      const eyebrow = q<HTMLElement>("[data-hero-eyebrow]");

      if (!photo || !color || !look || !again || !letters.length) return;

      // Hidden until the loader lets go. LOOK begins as an outline.
      gsap.set(photo, { autoAlpha: 0, scale: 1.14 });
      gsap.set(color, { autoAlpha: 0 });
      gsap.set(letters, {
        yPercent: 120,
        rotate: 6,
        transformOrigin: "0% 100%",
        color: "transparent",
      });
      letters.forEach((letter) =>
        letter.style.setProperty("-webkit-text-stroke", OUTLINE),
      );
      cleanups.push(() =>
        letters.forEach((letter) =>
          letter.style.removeProperty("-webkit-text-stroke"),
        ),
      );
      gsap.set(again, { yPercent: 115 });
      gsap.set(pupils, { scale: 0 });
      gsap.set(eyebrow, { autoAlpha: 0, y: 24, letterSpacing: "0.5em" });
      gsap.set(["[data-hero-copy]", "[data-hero-next]"], { autoAlpha: 0, y: 24 });
      gsap.set(lids, { scaleY: 0 });

      if (!ready) return;

      /* ------------------------------ Looping motion ------------------------------ */
      const radius = () =>
        parseFloat(getComputedStyle(look).fontSize) * PUPIL_TRAVEL;

      // The portrait breathes, very slowly.
      const drift = gsap.to(photo, {
        scale: 1.1,
        duration: 26,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      });

      // A soft sweep of light crosses "again." every few seconds.
      const shine = gsap.fromTo(
        again,
        { backgroundPosition: "100% 0%" },
        {
          backgroundPosition: "0% 0%",
          duration: 1.7,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 5,
          paused: true,
          immediateRender: false,
        },
      );

      // The eyes look around the room.
      const r = radius();
      const glance = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 1.6,
        defaults: { duration: 0.45, ease: "power3.inOut" },
      });
      glance
        .to(pupils, { x: -r, y: 0 }, "+=0.8")
        .to(pupils, { x: r, y: -r * 0.4 }, "+=0.9")
        .to(pupils, { x: r * 0.3, y: r * 0.8 }, "+=0.7")
        .to(pupils, { x: 0, y: 0 }, "+=0.7");

      // Everything pauses while the hero is off screen, and the eyes pause while the mouse leads.
      const live = { drift: false, shine: false, glance: false };
      let offscreen = false;
      let pointerControl = false;

      const sync = () => {
        drift.paused(!live.drift || offscreen);
        shine.paused(!live.shine || offscreen);
        glance.paused(!live.glance || offscreen || pointerControl);
      };

      const observer = new IntersectionObserver(([entry]) => {
        offscreen = !entry?.isIntersecting;
        sync();
      });
      observer.observe(hero);
      cleanups.push(() => observer.disconnect());

      /* -------------------------------- The sequence -------------------------------- */
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        // The first look: an outline, and a dark portrait
        .to(photo, { autoAlpha: 1, scale: 1.04, duration: 1.8, ease: "power2.out" }, 0)
        .to(
          eyebrow,
          { y: 0, autoAlpha: 1, letterSpacing: "0.28em", duration: 1.2 },
          0.2,
        )
        .to(
          letters,
          { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.09 },
          0.3,
        )
        // The blink: the eyelids close, the world changes, they open
        .to(lids, { scaleY: 1, duration: 0.16, ease: "power2.in" }, BLINK_AT)
        .set(color, { autoAlpha: 1 }, BLINK_AT + 0.17)
        .set(letters, { color: FILL }, BLINK_AT + 0.17)
        .add(() => {
          letters.forEach((letter) =>
            letter.style.removeProperty("-webkit-text-stroke"),
          );
        }, BLINK_AT + 0.17)
        .to(lids, { scaleY: 0, duration: 0.55, ease: "power3.out" }, BLINK_AT + 0.2)
        // The second look
        .to(again, { yPercent: 0, duration: 1.2 }, BLINK_AT + 0.28)
        .to(
          pupils,
          { scale: 1, duration: 0.55, stagger: 0.08, ease: "back.out(2.4)" },
          BLINK_AT + 0.6,
        )
        .to("[data-hero-copy]", { y: 0, autoAlpha: 1, duration: 0.9 }, BLINK_AT + 0.75)
        .to("[data-hero-next]", { y: 0, autoAlpha: 1, duration: 0.9 }, BLINK_AT + 1.0)
        // Then the quiet loops begin
        .add(() => {
          live.drift = true;
          live.glance = true;
          sync();
        }, BLINK_AT + 1.2)
        .add(() => {
          live.shine = true;
          sync();
        }, BLINK_AT + 1.6);

      /* ----------------------- Desktop only: scroll and pointer ----------------------- */
      if (lite) return;

      // The words lift and fade, and the portrait moves slower than the page.
      if (content) {
        gsap.to(content, {
          yPercent: -6,
          autoAlpha: 0.25,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }
      gsap.to(photo, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      // The eyes follow the cursor, and the portrait and headline drift in opposite directions.
      const photoX = gsap.quickTo(photo, "x", { duration: 1.1, ease: "power3.out" });
      const photoY = gsap.quickTo(photo, "y", { duration: 1.1, ease: "power3.out" });
      const wordsX = headline
        ? gsap.quickTo(headline, "x", { duration: 1.1, ease: "power3.out" })
        : null;

      const pupilSetters = pupils.map((pupil) => ({
        x: gsap.quickTo(pupil, "x", { duration: 0.35, ease: "power3.out" }),
        y: gsap.quickTo(pupil, "y", { duration: 0.35, ease: "power3.out" }),
      }));

      let resumeCall: gsap.core.Tween | null = null;

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;

        // The mouse takes over from the idle glances.
        resumeCall?.kill();
        if (!pointerControl) {
          pointerControl = true;
          sync();
        }

        const maxTravel = radius();
        eyes.forEach((eye, index) => {
          const box = eye.getBoundingClientRect();
          const dx = event.clientX - (box.left + box.width / 2);
          const dy = event.clientY - (box.top + box.height / 2);
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.min(1, distance / 240);
          pupilSetters[index]?.x((dx / distance) * maxTravel * pull);
          pupilSetters[index]?.y((dy / distance) * maxTravel * pull);
        });

        const bounds = hero.getBoundingClientRect();
        const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
        const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
        photoX(-nx * 18);
        photoY(-ny * 12);
        wordsX?.(nx * 14);
      };

      const onLeave = () => {
        pupilSetters.forEach((setter) => {
          setter.x(0);
          setter.y(0);
        });
        photoX(0);
        photoY(0);
        wordsX?.(0);

        // After a moment, the eyes go back to glancing around.
        resumeCall?.kill();
        resumeCall = gsap.delayedCall(0.7, () => {
          pointerControl = false;
          glance.restart();
          sync();
        });
      };

      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
        resumeCall?.kill();
      });

      // Magnetic button: leans toward the cursor, springs back on leave.
      const zone = q<HTMLElement>("[data-hero-magnet-zone]");
      const magnet = q<HTMLElement>("[data-hero-magnet]");

      if (zone && magnet) {
        const xTo = gsap.quickTo(magnet, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(magnet, "y", { duration: 0.6, ease: "power3.out" });

        const onZoneMove = (event: MouseEvent) => {
          const rect = magnet.getBoundingClientRect();
          const restX = rect.left - Number(gsap.getProperty(magnet, "x"));
          const restY = rect.top - Number(gsap.getProperty(magnet, "y"));
          xTo((event.clientX - (restX + rect.width / 2)) * 0.3);
          yTo((event.clientY - (restY + rect.height / 2)) * 0.3);
        };
        const onZoneLeave = () => {
          xTo(0);
          yTo(0);
        };

        zone.addEventListener("mousemove", onZoneMove);
        zone.addEventListener("mouseleave", onZoneLeave);
        cleanups.push(() => {
          zone.removeEventListener("mousemove", onZoneMove);
          zone.removeEventListener("mouseleave", onZoneLeave);
        });
      }
    }, hero);

    return () => {
      cleanups.forEach((fn) => fn());
      context.revert();
    };
  }, [heroRef, ready, lite]);
}