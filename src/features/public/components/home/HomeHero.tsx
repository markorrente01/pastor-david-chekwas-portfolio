import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLiteDevice } from "../../../../shared/hooks/useLiteDevice";
import { useHomeHeroAnimations } from "../../hooks/useHomeHeroAnimations";

/**
 * Replace with David's portrait. Best results: a head-and-shoulders photo
 * with the face in the upper half, at least 1800px wide.
 */
const PORTRAIT_SRC =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1800&q=85";

/** Nudges the pupils up or down inside the O's. Adjust if they look off-centre. */
const PUPIL_LIFT = "0.05em";

/** A fine, static film grain. A tiled image, so it costs nothing to animate. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const nextAppearance = {
  title: "The Future of African Enterprise",
  location: "Lagos, Nigeria",
  date: "18 FEB 2027",
};

export function HomeHero({ ready }: { ready: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const lite = useLiteDevice();

  useHomeHeroAnimations({ heroRef, ready, lite });

  return (
    <section
      ref={heroRef}
      className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-brand-ink text-brand-white"
    >
      {/* The portrait: full width at the top on phones, the right side of the screen on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[80%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[64%]"
      >
        <div data-hero-photo className="absolute inset-0 will-change-transform">
          {/* The first look: dark and desaturated */}
          <img
            src={PORTRAIT_SRC}
            alt=""
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-[50%_12%] [filter:grayscale(1)_brightness(0.7)_contrast(1.1)] lg:object-[50%_16%]"
          />
          {/* The second look: full colour (visible by default, so nothing breaks without scripts) */}
          <img
            data-hero-color
            src={PORTRAIT_SRC}
            alt=""
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-[50%_12%] lg:object-[50%_16%]"
          />
        </div>

        {/* Phones: the photo melts into black at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/55 to-transparent lg:hidden" />

        {/* Desktop: the photo melts into black on the left and at the bottom */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-brand-ink via-brand-ink/40 to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-brand-ink/90 to-transparent lg:block" />

        {/* Film grain */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: GRAIN, backgroundSize: "180px 180px" }}
        />
      </div>

      {/* A single wash of gold light from the top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_88%_6%,rgba(214,168,75,0.16),transparent_55%)]"
      />

      {/* The blink */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
        <span
          data-hero-lid
          className="absolute inset-x-0 top-0 h-1/2 origin-top scale-y-0 bg-brand-ink"
        />
        <span
          data-hero-lid
          className="absolute inset-x-0 bottom-0 h-1/2 origin-bottom scale-y-0 bg-brand-ink"
        />
      </div>

      {/* The words */}
      <div
        data-hero-content
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-10 sm:px-8 lg:px-12 lg:pb-14"
      >
          <p
            data-hero-eyebrow
            className="mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] text-brand-gold"
          >
          </p>

        <h1
          data-hero-headline
          aria-label="Look again."
          className="font-display text-[clamp(5rem,27vw,12rem)] font-semibold leading-[0.88] tracking-[-0.075em] lg:text-[clamp(7rem,14.5vw,15rem)]"
        >
          {/* LOOK: the two O's are eyes */}
          <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
            <span data-hero-look className="block">
              {["L", "O", "O", "K"].map((char, index) => {
                const isEye = char === "O";

                return (
                  <span
                    key={index}
                    data-hero-letter
                    {...(isEye ? { "data-hero-eye": "" } : {})}
                    className="relative inline-block"
                  >
                    {char}
                    {isEye && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                        style={{ paddingBottom: PUPIL_LIFT }}
                      >
                        <span
                          data-hero-pupil
                          className="block size-[0.19em] rounded-full bg-brand-gold shadow-[0_0_0.3em_rgba(214,168,75,0.75)]"
                        />
                      </span>
                    )}
                  </span>
                );
              })}
            </span>
          </span>

          {/* again.: gold italic with a slow sweep of light */}
          <span
            aria-hidden="true"
            className="block overflow-hidden pb-[0.2em] pl-[0.45em]"
          >
            <span
              data-hero-again
              className="inline-block bg-[linear-gradient(100deg,#D6A84B_40%,#FFF0C2_50%,#D6A84B_60%)] bg-[length:250%_100%] bg-clip-text bg-no-repeat pr-[0.08em] font-editorial font-normal italic tracking-[-0.05em] text-transparent [background-position:0%_0%]"
            >
              again.
            </span>
          </span>
        </h1>

        <div
          data-hero-copy
          className="mt-8 flex flex-col gap-8 lg:mt-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-md text-base leading-8 text-white/65 sm:text-lg">
            David Chekwas helps leaders and organisations see what comes
            next, and build it.
          </p>

          <div data-hero-magnet-zone className="-m-6 w-fit p-6">
            <div data-hero-magnet className="w-fit">
              <Link
                to="/contact"
                data-button-tone="gold"
                className="site-button !h-auto !min-h-[68px] !overflow-visible !py-5 inline-flex w-fit items-center gap-5 whitespace-nowrap rounded-full !px-7 text-[15px] font-semibold leading-normal sm:!min-h-[76px] sm:!px-12 sm:text-lg"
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
            </div>
          </div>
        </div>
      </div>

      {/* Next appearance */}
      <div data-hero-next className="relative z-10 border-t border-white/10">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-5 sm:px-8 lg:px-12">
          <Link to="/events" className="group flex min-w-0 items-center gap-5">
            <span className="relative flex size-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold/60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand-gold" />
            </span>

            <span className="min-w-0">
              <span className="block text-[9px] font-semibold tracking-[0.28em] text-brand-gold">
                NEXT APPEARANCE
              </span>
              <span className="mt-1 block truncate text-sm text-white/70 transition-colors group-hover:text-white">
                {nextAppearance.title}
                <span className="hidden sm:inline">
                  {" "}
                  · {nextAppearance.location}
                </span>
                {" · "}
                {nextAppearance.date}
              </span>
            </span>

            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="shrink-0 text-brand-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}