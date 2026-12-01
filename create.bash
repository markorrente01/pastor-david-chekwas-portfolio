#!/usr/bin/env bash
set -euo pipefail

if [[ ! -f "package.json" || ! -f "src/features/public/hooks/useAboutPageAnimations.ts" ]]; then
  echo "Error: Run this script from the David Chekwas project root."
  exit 1
fi

python3 <<'PY'
from pathlib import Path

path = Path("src/features/public/hooks/useAboutPageAnimations.ts")
source = path.read_text(encoding="utf-8")

replacements = [
    (
        "gsap.fromTo(\n            heroLines,",
        "gsap.fromTo(\n            Array.from(heroLines),",
        "Hero NodeList target",
    ),
    (
        "gsap.fromTo(\n            closingLines,",
        "gsap.fromTo(\n            Array.from(closingLines),",
        "Closing NodeList target",
    ),
]

for old, new, label in replacements:
    count = source.count(old)
    if count != 1:
        raise SystemExit(f"Aborted: expected one {label}, found {count}.")
    source = source.replace(old, new, 1)

old_orbit = '''          if (orbit) {
            // Reveal first, then continuously breathe between two scales.
            const orbitSequence = gsap.timeline({
              paused: true,
            });

            orbitSequence.fromTo(
              orbit,
              {
                scale: 0.78,
                rotation: -14,
                autoAlpha: 0,
              },
              {
                scale: 1,
                rotation: 0,
                autoAlpha: 1,
                duration: 1.8,
                ease: "power2.out",
              },
            );

            orbitSequence.to(orbit, {
              scale: 1.035,
              duration: 8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });

            ScrollTrigger.create({
              trigger: philosophy,
              start: "top 72%",
              end: "bottom top",
              onEnter: () => orbitSequence.play(),
              onEnterBack: () => orbitSequence.play(),
              onLeave: () => orbitSequence.pause(),
              onLeaveBack: () => orbitSequence.pause(0),
            });
          }'''

new_orbit = '''          if (orbit) {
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
          }'''

if source.count(old_orbit) != 1:
    raise SystemExit("Aborted: the expected orbit animation block was not found exactly once.")

source = source.replace(old_orbit, new_orbit, 1)

old_rings = '''          if (rings.length) {
            const orbitMotion = gsap.to(rings, {
              rotation: (index: number) =>
                index % 2 === 0 ? 360 : -360,
              duration: (index: number) => 55 + index * 12,
              repeat: -1,
              ease: "none",
              paused: true,
            });

            ScrollTrigger.create({
              trigger: philosophy,
              start: "top 78%",
              end: "bottom top",
              onEnter: () => orbitMotion.play(),
              onEnterBack: () => orbitMotion.play(),
              onLeave: () => orbitMotion.pause(),
              onLeaveBack: () => orbitMotion.pause(0),
            });
          }'''

new_rings = '''          if (rings.length) {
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
          }'''

if source.count(old_rings) != 1:
    raise SystemExit("Aborted: the expected ring rotation block was not found exactly once.")

source = source.replace(old_rings, new_rings, 1)

path.write_text(source, encoding="utf-8")
print("Updated About page animation hook successfully.")
PY

echo
echo "Running ESLint..."
npm run lint

echo
echo "Running production build..."
npm run build

echo
echo "Patch completed successfully."
