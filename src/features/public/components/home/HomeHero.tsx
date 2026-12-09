import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SideRays from "../../../../shared/ui/SideRays";
import { HeroPortrait } from "./HeroPortrait";
import { useHomeHeroAnimations } from "../../hooks/useHomeHeroAnimations";

const SPHERE_SHADING =
  "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.3), transparent 38%), radial-gradient(circle at 70% 76%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.8) 100%)";

/** Planets that orbit the portrait. angle is in degrees around the ring. */
const orbits = [
  {
    inset: "inset-0",
    direction: 1,
    duration: 90,
    ringClass: "border-brand-gold/20",
    planets: [
      {
        angle: -58,
        size: "15%",
        tint: "214,168,75",
        src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=400&q=80",
      },
      {
        angle: 118,
        size: "11%",
        tint: "130,170,230",
        src: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=400&q=80",
      },
    ],
  },
  {
    inset: "inset-[15%]",
    direction: -1,
    duration: 60,
    ringClass: "border-white/[0.09]",
    planets: [
      {
        angle: 205,
        size: "13%",
        tint: "230,130,100",
        src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=400&q=80",
      },
    ],
  },
];

const topics = [
  "LEADERSHIP",
  "ENTREPRENEURSHIP",
  "BUSINESS STRATEGY",
  "DIGITAL TRANSFORMATION",
  "PEOPLE & CULTURE",
];

export function HomeHero({ ready }: { ready: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);

  useHomeHeroAnimations({ heroRef, portraitRef, ready });

  return (
    <section
      ref={heroRef}
      className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-brand-ink text-brand-white md:min-h-[720px]"
    >
      {/* Light rays */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <SideRays
          rayColor1="#D6A84B"
          rayColor2="#F5F2EB"
          blend={0.28}
          origin="top-right"
          speed={0.45}
          intensity={1.15}
          spread={2.3}
          density={4}
          sharpness={0.58}
          falloff={1.7}
          glow={0.55}
          saturation={0.9}
          dust={0.06}
          followMouse={false}
          intro
          opacity={0.68}
          maxDevicePixelRatio={1.25}
          className="absolute inset-0"
        />
      </div>

      {/* Giant ghost surname behind everything */}
      <span
        data-hero-ghost
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.14em] left-[-2vw] z-[1] select-none whitespace-nowrap font-display text-[clamp(9rem,26vw,26rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(245,242,235,0.075)]"
      >
        CHEKWAS
      </span>

      <div
        data-home-hero-content
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-32 pt-16 sm:px-8 lg:px-12"
      >
        <div className="grid items-center gap-20 lg:grid-cols-[1.2fr_.8fr] lg:gap-10">
          <div>
            <p className="hero-eyebrow mb-8 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] text-brand-gold">
              <span className="h-px w-9 bg-brand-gold" />
              ENTREPRENEUR · STRATEGIST · SPEAKER
            </p>

            <h1 className="font-display text-[clamp(2.9rem,6.6vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.08em]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="hero-title-line block">Think bigger.</span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="hero-title-line block font-editorial font-normal italic tracking-[-0.05em] text-brand-gold">
                  Lead differently.
                </span>
              </span>
            </h1>

            <p className="hero-copy mt-8 max-w-md text-base leading-8 text-white/60 sm:text-lg">
              David Chekwas helps leaders and organisations see what comes
              next, and build it.
            </p>

            <div className="hero-actions mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <Link
                to="/contact"
                data-button-tone="gold"
                className="site-button !h-auto !min-h-[68px] !overflow-visible !py-5 inline-flex items-center gap-5 whitespace-nowrap rounded-full !px-10 text-base font-semibold leading-normal sm:!min-h-[76px] sm:!px-12 sm:text-lg"
              >
                <span className="site-button__content relative inline-flex shrink-0 items-center gap-4 whitespace-nowrap leading-normal">
                  Bring David to your stage
                  <ArrowUpRight
                    size={21}
                    aria-hidden="true"
                    data-button-arrow="up"
                  />
                </span>
              </Link>

              <Link
                to="/media"
                className="inline-flex items-center gap-3 border-b border-white/30 pb-2 text-sm font-semibold text-white/80 transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                Watch him speak
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Portrait inside its own little solar system */}
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[122%] -translate-x-1/2 -translate-y-1/2 lg:w-[138%]"
            >
              <div data-hero-orbit className="absolute inset-0">
                {orbits.map((orbit, orbitIndex) => (
                  <div
                    key={orbitIndex}
                    data-hero-group
                    data-dir={orbit.direction}
                    data-duration={orbit.duration}
                    className={`absolute ${orbit.inset}`}
                  >
                    <div
                      data-hero-ring
                      className={`absolute inset-0 rounded-full border ${orbit.ringClass}`}
                    />

                    {orbit.planets.map((planet) => {
                      const radians = (planet.angle * Math.PI) / 180;

                      return (
                        <div
                          key={planet.src}
                          className="absolute -translate-x-1/2 -translate-y-1/2"
                          style={{
                            left: `${50 + Math.cos(radians) * 50}%`,
                            top: `${50 + Math.sin(radians) * 50}%`,
                            width: planet.size,
                          }}
                        >
                          {/* Turns against its ring, so it always stays upright */}
                          <div data-hero-planet>
                            <div
                              data-hero-planet-body
                              className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-brand-charcoal"
                              style={{
                                boxShadow: `0 0 36px rgba(${planet.tint},0.3), inset 5px 4px 16px rgba(${planet.tint},0.35), inset -12px -9px 24px rgba(0,0,0,0.7)`,
                              }}
                            >
                              <img
                                src={planet.src}
                                alt=""
                                loading="eager"
                                decoding="async"
                                draggable={false}
                                className="h-full w-full object-cover"
                              />
                              <div
                                className="absolute inset-0 rounded-full"
                                style={{ background: SPHERE_SHADING }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <HeroPortrait imageRef={portraitRef} />
            </div>
          </div>
        </div>
      </div>

      {/* What he speaks on */}
      <div
        data-hero-marquee-wrap
        className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/10 bg-brand-ink/40 py-4 backdrop-blur-sm"
      >
        <div data-hero-marquee className="flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {topics.map((topic) => (
                <span
                  key={`${copy}-${topic}`}
                  className="flex items-center gap-8 pr-8 text-[10px] font-semibold tracking-[0.28em] text-white/55 sm:gap-12 sm:pr-12"
                >
                  {topic}
                  <span className="size-1.5 rounded-full bg-brand-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}