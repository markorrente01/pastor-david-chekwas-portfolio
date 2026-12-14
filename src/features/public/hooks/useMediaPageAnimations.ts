import {
  useEffect,
  useLayoutEffect,
  useRef,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from "react";
import { gsap, ScrollTrigger } from "../../../shared/animations/gsap";

const INTRO_STORAGE_KEY = "david-chekwas-media-intro";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Spiral layout. Change these to taste.
 * All planets ride shared spiral arms, so spacing stays even.
 */
const SPIRAL = {
  arms: 2, // number of spiral arms (planets are shared between them)
  turns: 1.1, // rotations an arm makes from centre to edge
  startAngle: -Math.PI / 2, // where the arms begin (top of the screen)
  minRadius: 0.035, // arm radius near the centre (fraction of viewport)
  maxRadius: 0.72, // arm radius at the camera
  maxScale: 2.7, // planet scale at the camera
  loops: 1.2, // how far planets travel along the arm across the full scroll
  startOffset: 0.1, // where the first planet sits at scroll start (0 to 1)
  fadeIn: 0.12,
  fadeOut: 0.16,
  yStretchLandscape: 0.9, // vertical size of the spiral on wide screens
  yStretchPortrait: 0.62, // vertical size of the spiral on phones
  xStretchPortrait: 0.9, // horizontal size of the spiral on phones
  guideSamples: 110, // smoothness of the drawn spiral guide
  labelStart: 0.55, // how far along the arm a planet's title starts to show
  focusMin: 0.4, // a planet must be at least this far along to be "nearest"
  focusMax: 0.92,
  focusPoint: 0.75, // the point along the arm that counts as "nearest the viewer"
};

/** Hover feel. */
const HOVER = {
  lift: 0.06, // how much the hovered planet swells
  dim: 0.6, // how much the other planets darken (0 to 1)
  minHitScale: 0.25, // planets smaller than this (far away) can't be hovered or clicked
  minHitRadius: 22, // px, so small planets are still easy to tap
};

export interface MediaPageOptions {
  /** Called with the media item's id when a planet is clicked or tapped. */
  onSelect: (id: number) => void;
  /** True while the detail panel is open. Hover and cursor pause. */
  locked: boolean;
  /** True on phones, tablets and reduced-motion: the hook does nothing. */
  disabled?: boolean;
}

export function useMediaPageAnimations(
  pageRef: RefObject<HTMLDivElement | null>,
  showIntro: boolean,
  setShowIntro: Dispatch<SetStateAction<boolean>>,
  options: MediaPageOptions,
) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const disabled = options.disabled ?? false;

  const controlsRef = useRef<{ lock: () => void; unlock: () => void } | null>(
    null,
  );

  useLayoutEffect(() => {
    if (disabled) return;

    const page = pageRef.current;
    if (!page) return;

    const cleanups: Array<() => void> = [];
    const killables: object[] = [];

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) return;

      /* ---------------------------- PHASE 1: INTRO ---------------------------- */
      const intro = page.querySelector<HTMLElement>(
        "[data-media-intro-overlay]",
      );

      if (showIntro && intro) {
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-media-intro-card]",
          intro,
        );
        const title = intro.querySelector<HTMLElement>(
          "[data-media-intro-title]",
        );
        const kicker = intro.querySelector<HTMLElement>(
          "[data-media-intro-kicker]",
        );

        try {
          window.sessionStorage.setItem(INTRO_STORAGE_KEY, "played");
        } catch {
          // Intro still works without session storage.
        }

        const radiusX = Math.min(window.innerWidth * 0.34, 430);
        const radiusY = Math.min(window.innerHeight * 0.28, 260);

        gsap.set(cards, {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: 0.4,
          autoAlpha: 0,
        });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => setShowIntro(false),
        });

        tl.fromTo(
          kicker,
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" },
          0.1,
        ).fromTo(
          title,
          { y: 40, scale: 0.92, autoAlpha: 0, filter: "blur(12px)" },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.15,
            ease: "power4.out",
          },
          0.25,
        );

        // Planets spiral OUT from the centre into a ring.
        cards.forEach((card, i) => {
          const angle = (i / cards.length) * Math.PI * 2 - Math.PI / 2;
          const proxy = { t: 0 };

          tl.to(
            proxy,
            {
              t: 1,
              duration: 1.3,
              ease: "power3.out",
              onUpdate: () => {
                const a = angle - (1 - proxy.t) * 1.6; // unwinds as it settles
                gsap.set(card, {
                  x: Math.cos(a) * radiusX * proxy.t,
                  y: Math.sin(a) * radiusY * proxy.t,
                  scale: lerp(0.4, 1, proxy.t),
                  autoAlpha: clamp(proxy.t * 2),
                });
              },
            },
            0.6 + i * 0.05,
          );
        });

        // Then everything rushes past the camera.
        tl.to(
          cards,
          {
            x: (i) =>
              Math.cos((i / cards.length) * Math.PI * 2 - Math.PI / 2) * 1000,
            y: (i) =>
              Math.sin((i / cards.length) * Math.PI * 2 - Math.PI / 2) * 760,
            scale: 2.4,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.025,
            ease: "power3.in",
          },
          "-=0.1",
        )
          .to(
            title,
            {
              scale: 1.25,
              autoAlpha: 0,
              filter: "blur(10px)",
              duration: 0.7,
              ease: "power2.in",
            },
            "-=0.7",
          )
          .to(intro, { autoAlpha: 0, duration: 0.6, ease: "power2.in" }, "-=0.3");

        return;
      }

      /* ------------------- PHASE 2: SPIRAL ZOOM (scroll driven) ------------------- */
      const track = page.querySelector<HTMLElement>("[data-media-scroll-track]");
      const stage = page.querySelector<HTMLElement>("[data-media-stage]");
      const planets = gsap.utils.toArray<HTMLElement>(
        "[data-media-orbit-card]",
        page,
      );
      const guides = gsap.utils.toArray<SVGPathElement>(
        "[data-media-spiral-path]",
        page,
      );
      const core = page.querySelector<HTMLElement>("[data-media-core]");
      const orbits = page.querySelector<HTMLElement>("[data-media-orbits]");
      const starsNear = page.querySelector<HTMLElement>("[data-media-stars]");
      const starsFar = page.querySelector<HTMLElement>("[data-media-stars-far]");
      const counter = page.querySelector<HTMLElement>("[data-media-counter]");
      const progressBar = page.querySelector<HTMLElement>(
        "[data-media-scroll-progress]",
      );
      const ending = page.querySelector<HTMLElement>("[data-media-ending]");

      if (!track || !stage || !planets.length) return;

      const surfaces = planets.map((planet) =>
        planet.querySelector<HTMLElement>("[data-media-planet-surface]"),
      );
      const labels = planets.map((planet) =>
        planet.querySelector<HTMLElement>("[data-media-planet-label]"),
      );
      const bodies = planets.map((planet) =>
        planet.querySelector<HTMLElement>("[data-media-planet-body]"),
      );
      const halos = planets.map((planet) =>
        planet.querySelector<HTMLElement>("[data-media-planet-halo]"),
      );
      const rings = planets.map((planet) =>
        planet.querySelector<SVGCircleElement>("[data-media-planet-ring] circle"),
      );

      const cursor = page.querySelector<HTMLElement>("[data-media-cursor]");
      const cursorRing = page.querySelector<HTMLElement>(
        "[data-media-cursor-ring]",
      );
      const cursorVerb = page.querySelector<HTMLElement>(
        "[data-media-cursor-verb]",
      );

      // Hover only exists on devices with a real mouse. Everything else gets the auto-spotlight.
      const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
      ).matches;

      gsap.set(planets, {
        xPercent: -50,
        yPercent: -50,
        rotation: 0,
        transformOrigin: "center center",
      });

      // Each planet's surface drifts slowly, like the planet is turning.
      surfaces.forEach((surface, i) => {
        if (!surface) return;
        gsap.fromTo(
          surface,
          { xPercent: -14 },
          {
            xPercent: 14,
            duration: 9 + i * 1.7,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
        );
      });

      const count = planets.length;
      const perArm = Math.ceil(count / SPIRAL.arms);
      const radiusRatio = SPIRAL.maxRadius / SPIRAL.minRadius;
      const state = { p: 0 };

      let width = stage.clientWidth;
      let height = stage.clientHeight;
      let xSpan = width;
      let ySpan = height * SPIRAL.yStretchLandscape;
      let activeNumber = "";
      let baseSizes = planets.map((planet) => planet.offsetWidth);

      /* ------------------------------ HOVER STATE ------------------------------ */

      // Live position of every planet, so hover can be hit-tested while things move.
      const geo = planets.map(() => ({
        x: 0,
        y: 0,
        r: 0,
        s: 0,
        op: 0,
        scale: 1,
      }));
      const hover = planets.map(() => ({ v: 0 })); // 0 to 1 per planet
      const dimState = { v: 0 }; // 0 to 1, darkens the non-focused planets
      killables.push(...hover, dimState);

      let focusIndex = -1;
      const pointer = { x: 0, y: 0, inside: false };

      const updateLabel = (i: number) => {
        const label = labels[i];
        if (!label) return;
        const fromScroll = clamp((geo[i].s - SPIRAL.labelStart) / 0.12);
        gsap.set(label, { autoAlpha: Math.max(fromScroll, hover[i].v) });
      };

      // Applies hover visuals to the inner layers only. Scroll owns the outer planet.
      const applyPlanet = (i: number) => {
        const h = hover[i].v;
        const dim = dimState.v * (1 - h);

        const body = bodies[i];
        if (body) {
          gsap.set(body, {
            scale: 1 + HOVER.lift * h,
            filter: `brightness(${(1 - HOVER.dim * dim).toFixed(3)})`,
          });
        }

        const halo = halos[i];
        if (halo) gsap.set(halo, { autoAlpha: h });

        const ring = rings[i];
        if (ring) {
          ring.setAttribute("stroke-dashoffset", String(1 - h));
          // Keep the ring a constant, thin line however big the planet is.
          const pxPerUnit =
            (baseSizes[i] * 1.18 * Math.max(geo[i].scale, 0.05)) / 100;
          ring.setAttribute(
            "stroke-width",
            String(clamp(1.3 / pxPerUnit, 0.3, 6)),
          );
        }

        updateLabel(i);
      };

      const applyAll = () => planets.forEach((_, i) => applyPlanet(i));

      /* --------------------------------- CURSOR --------------------------------- */

      if (cursor) gsap.set(cursor, { autoAlpha: 0 });
      if (cursorRing) {
        gsap.set(cursorRing, { xPercent: -50, yPercent: -50, scale: 0.09 });
      }
      if (cursorVerb) gsap.set(cursorVerb, { autoAlpha: 0 });

      const moveX = cursor
        ? gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3.out" })
        : null;
      const moveY = cursor
        ? gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3.out" })
        : null;

      const showCursor = (visible: boolean) => {
        if (!cursor) return;
        gsap.to(cursor, {
          autoAlpha: visible ? 1 : 0,
          duration: 0.25,
          overwrite: "auto",
        });
      };

      // Dot when idle, ring with a verb when over a planet.
      const syncCursor = () => {
        if (!cursorRing) return;
        const hovering = focusIndex >= 0;

        if (hovering && cursorVerb) {
          cursorVerb.textContent = planets[focusIndex].dataset.mediaVerb ?? "";
        }

        gsap.to(cursorRing, {
          scale: hovering ? 1 : 0.09,
          backgroundColor: hovering ? "rgba(8,8,8,0.4)" : "rgba(214,168,75,1)",
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        });

        if (cursorVerb) {
          gsap.to(cursorVerb, {
            autoAlpha: hovering ? 1 : 0,
            duration: hovering ? 0.35 : 0.15,
            delay: hovering ? 0.1 : 0,
            overwrite: "auto",
          });
        }
      };

      /* ------------------------------ FOCUS / HIT TEST ------------------------------ */

      const setFocus = (index: number) => {
        if (index === focusIndex) return;
        focusIndex = index;

        gsap.to(dimState, {
          v: index >= 0 ? 1 : 0,
          duration: 0.5,
          ease: "power2.out",
          overwrite: true,
          onUpdate: applyAll,
        });

        planets.forEach((_, j) => {
          gsap.to(hover[j], {
            v: j === index ? 1 : 0,
            duration: j === index ? 0.55 : 0.4,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => applyPlanet(j),
          });
        });

        if (canHover) syncCursor();
      };

      // Which planet is under this point? The nearest one wins.
      const hitTest = (clientX: number, clientY: number) => {
        const rect = stage.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        let best = -1;
        let bestDepth = -1;

        geo.forEach((g, i) => {
          if (g.op < 0.4 || g.scale < HOVER.minHitScale) return;
          const radius = Math.max(g.r, HOVER.minHitRadius);
          const dx = clientX - (cx + g.x);
          const dy = clientY - (cy + g.y);
          if (dx * dx + dy * dy <= radius * radius && g.s >= bestDepth) {
            best = i;
            bestDepth = g.s;
          }
        });

        return best;
      };

      /* ---------------------------------- LAYOUT ---------------------------------- */

      /**
       * One point on one spiral arm.
       * s = 0 is the far centre, s = 1 is the camera.
       * Log spiral: radius grows exponentially, which feels like a constant-speed zoom.
       */
      const pointOnArm = (arm: number, s: number) => {
        const radius = SPIRAL.minRadius * Math.pow(radiusRatio, s);
        const angle =
          SPIRAL.startAngle +
          arm * ((Math.PI * 2) / SPIRAL.arms) +
          s * SPIRAL.turns * Math.PI * 2;

        return {
          radius,
          x: Math.cos(angle) * xSpan * radius,
          y: Math.sin(angle) * ySpan * radius,
        };
      };

      // Draw the faint spiral tracks the planets ride on.
      const drawGuides = () => {
        guides.forEach((guide, arm) => {
          let d = "";
          for (let k = 0; k <= SPIRAL.guideSamples; k++) {
            const pt = pointOnArm(arm % SPIRAL.arms, k / SPIRAL.guideSamples);
            d += `${k === 0 ? "M" : "L"}${(width / 2 + pt.x).toFixed(1)} ${(
              height / 2 +
              pt.y
            ).toFixed(1)} `;
          }
          guide.setAttribute("d", d);
        });
      };

      const render = () => {
        const p = state.p;

        // Smaller screens get smaller planets so spacing stays clean.
        const sizeFactor = clamp(width / 1200, 0.6, 1);

        let bestDistance = Infinity;
        let bestIndex = -1;
        let bestNumber = activeNumber;

        planets.forEach((planet, i) => {
          const arm = i % SPIRAL.arms;
          const slot = Math.floor(i / SPIRAL.arms);

          // Even spacing along the arm, arms interleaved by half a step.
          const raw =
            SPIRAL.startOffset +
            slot / perArm +
            (arm * 0.5) / perArm +
            p * SPIRAL.loops;

          // Wrap so each planet loops back to the centre once it passes the camera.
          const s = raw - Math.floor(raw);

          const pt = pointOnArm(arm, s);

          // Scale follows radius, so size and spacing grow together.
          const scale =
            SPIRAL.maxScale * (pt.radius / SPIRAL.maxRadius) * sizeFactor;

          // Fade at both ends hides the wrap.
          const opacity = Math.min(
            clamp(s / SPIRAL.fadeIn),
            clamp((1 - s) / SPIRAL.fadeOut),
          );

          gsap.set(planet, {
            x: pt.x,
            y: pt.y,
            scale,
            autoAlpha: opacity,
            zIndex: Math.round(s * 100), // nearer = on top
            // Distant planets are dimmer, close ones are fully lit.
            filter: `brightness(${lerp(0.5, 1, clamp(s / 0.6)).toFixed(3)})`,
          });

          // Remember where this planet is, for hover hit-testing.
          const g = geo[i];
          g.x = pt.x;
          g.y = pt.y;
          g.s = s;
          g.op = opacity;
          g.scale = scale;
          g.r = (baseSizes[i] * scale) / 2;

          updateLabel(i);

          // Which planet is nearest the viewer?
          if (s > SPIRAL.focusMin && s < SPIRAL.focusMax) {
            const distance = Math.abs(s - SPIRAL.focusPoint);
            if (distance < bestDistance) {
              bestDistance = distance;
              bestIndex = i;
              bestNumber = planet.dataset.mediaNumber ?? bestNumber;
            }
          }
        });

        if (counter && bestNumber && bestNumber !== activeNumber) {
          activeNumber = bestNumber;
          counter.textContent = `${bestNumber} — ${String(count).padStart(2, "0")}`;
        }

        // Hover / auto-spotlight, unless the detail panel is open.
        if (!optionsRef.current.locked) {
          if (canHover) {
            // Planets move under a still cursor, so re-check every frame.
            if (pointer.inside) setFocus(hitTest(pointer.x, pointer.y));
          } else {
            // No hover on touch: the planet nearest the centre gets the spotlight.
            setFocus(bestIndex);
          }
        }

        // Keep ring thickness correct while a planet is scaling.
        planets.forEach((_, i) => {
          if (hover[i].v > 0.001) applyPlanet(i);
        });

        // Guide dashes flow outward with the planets.
        guides.forEach((guide) => {
          gsap.set(guide, { strokeDashoffset: -p * SPIRAL.loops * 240 });
        });

        // The centre identity steps back as the journey begins.
        if (core) {
          const c = clamp(p / 0.22);
          gsap.set(core, { scale: lerp(1, 0.6, c), autoAlpha: lerp(1, 0.15, c) });
        }

        // Rings and two star layers move at different speeds for parallax.
        if (orbits) {
          gsap.set(orbits, {
            scale: lerp(0.55, 2.6, p),
            autoAlpha: lerp(1, 0.25, p),
          });
        }
        if (starsNear) {
          gsap.set(starsNear, { scale: lerp(1, 3.2, p), rotation: p * 45 });
        }
        if (starsFar) {
          gsap.set(starsFar, { scale: lerp(1, 1.7, p), rotation: -p * 18 });
        }
        if (progressBar) gsap.set(progressBar, { scaleX: p });
      };

      const layout = () => {
        width = stage.clientWidth;
        height = stage.clientHeight;
        baseSizes = planets.map((planet) => planet.offsetWidth);

        // Phones are tall and narrow, so the spiral is too.
        const portrait = height > width;
        xSpan = portrait ? width * SPIRAL.xStretchPortrait : width;
        ySpan =
          height *
          (portrait ? SPIRAL.yStretchPortrait : SPIRAL.yStretchLandscape);

        drawGuides();
        render();
      };

      /* ---------------------------------- EVENTS ---------------------------------- */

      const onPointerEnter = (event: PointerEvent) => {
        if (event.pointerType === "touch" || optionsRef.current.locked) return;
        pointer.inside = true;
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        if (cursor) gsap.set(cursor, { x: event.clientX, y: event.clientY });
        showCursor(true);
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch" || optionsRef.current.locked) return;
        if (!pointer.inside) onPointerEnter(event);
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        moveX?.(event.clientX);
        moveY?.(event.clientY);
        setFocus(hitTest(event.clientX, event.clientY));
      };

      const onPointerLeave = () => {
        pointer.inside = false;
        showCursor(false);
        setFocus(-1);
      };

      const onClick = (event: MouseEvent) => {
        if (optionsRef.current.locked) return;
        const index = hitTest(event.clientX, event.clientY);
        if (index < 0) return;
        const id = Number(planets[index].dataset.mediaId);
        if (!Number.isNaN(id)) optionsRef.current.onSelect(id);
      };

      stage.addEventListener("click", onClick);
      cleanups.push(() => stage.removeEventListener("click", onClick));

      if (canHover) {
        stage.style.cursor = "none";
        stage.addEventListener("pointerenter", onPointerEnter);
        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerleave", onPointerLeave);
        cleanups.push(() => {
          stage.style.cursor = "";
          stage.removeEventListener("pointerenter", onPointerEnter);
          stage.removeEventListener("pointermove", onPointerMove);
          stage.removeEventListener("pointerleave", onPointerLeave);
        });
      }

      // The detail panel pauses hover and brings the normal cursor back.
      controlsRef.current = {
        lock: () => {
          pointer.inside = false;
          showCursor(false);
          setFocus(-1);
          if (canHover) stage.style.cursor = "";
        },
        unlock: () => {
          if (canHover) stage.style.cursor = "none";
          render();
        },
      };

      layout();

      // One tween, one ScrollTrigger: it just drives state.p from 0 to 1.
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
          onRefresh: layout, // recompute sizes and guides after a resize or rotation
        },
      });

      if (ending) {
        gsap.fromTo(
          ending,
          { autoAlpha: 0, y: 60 },
          {
            autoAlpha: 1,
            y: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ending,
              start: "top 85%",
              end: "top 45%",
              scrub: 1,
            },
          },
        );
      }

      ScrollTrigger.refresh();
    }, page);

    return () => {
      controlsRef.current = null;
      cleanups.forEach((fn) => fn());
      gsap.killTweensOf(killables);
      context.revert();
    };
  }, [pageRef, showIntro, setShowIntro, disabled]);

  // Pause hover and the custom cursor while the detail panel is open.
  useEffect(() => {
    if (options.locked) controlsRef.current?.lock();
    else controlsRef.current?.unlock();
  }, [options.locked]);
}