import type { Ref } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

interface SpeakingHeroProps {
  heroRef: Ref<HTMLDivElement>;
  spotlightRef: Ref<HTMLDivElement>;
  heroVideoRef: Ref<HTMLVideoElement>;
}

export function SpeakingHero({
  heroRef,
  spotlightRef,
  heroVideoRef,
}: SpeakingHeroProps) {
  return (
    <Section className="relative isolate overflow-hidden bg-brand-ink text-brand-white">
      <div ref={heroRef} className="relative isolate overflow-hidden bg-black">
        <video
          ref={heroVideoRef}
          data-speaking-video
          aria-hidden="true"
          tabIndex={-1}
          muted
          loop
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
          style={{
            opacity: 0,
            transition: "opacity 1400ms ease",
            filter: "saturate(0.72) contrast(1.08)",
          }}
          onCanPlay={(event) => {
            const video = event.currentTarget;
            const prefersReducedMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;

            if (!prefersReducedMotion) {
              void video.play().catch(() => undefined);
            }
          }}
          onPlaying={(event) => {
            event.currentTarget.style.opacity = "1";
          }}
        >
          <source src="/videos/speaking-montage.mp4" type="video/mp4" />
        </video>

        <div
          data-speaking-atmosphere
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse at 72% 38%, rgba(214,168,75,0.12) 0%, rgba(214,168,75,0.035) 28%, transparent 64%), radial-gradient(ellipse at 8% 92%, rgba(245,242,235,0.035), transparent 44%), linear-gradient(128deg, rgba(17,17,17,0.68) 0%, rgba(9,9,9,0.48) 56%, rgba(23,18,11,0.66) 100%)",
          }}
        />

        {/* Soft glow that follows the cursor (desktop with a mouse) */}
        <div
          ref={spotlightRef}
          data-speaking-spotlight
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(520px circle at var(--spotlight-x, 72%) var(--spotlight-y, 38%), rgba(214,168,75,0.16), transparent 70%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.055]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.8) 0.55px, transparent 0.55px)",
            backgroundSize: "4px 4px",
          }}
        />

        <div
          data-speaking-orbit
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 top-[17%] z-0 h-[560px] w-[560px] rounded-full border border-brand-gold/15 sm:-right-48 sm:h-[760px] sm:w-[760px]"
        />
        <div
          data-speaking-orbit
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-[27%] z-0 h-[390px] w-[390px] rounded-full border border-brand-gold/10 sm:-right-28 sm:h-[570px] sm:w-[570px]"
        />

        <Container
          size="wide"
          className="relative z-10 flex min-h-[760px] flex-col justify-end gap-16 pb-16 pt-10 sm:min-h-[850px] sm:pb-20 sm:pt-20"
        >
           <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
              Speaking / 01
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
              Based in Africa · Speaking globally
            </span>
          </div>
          <div
            data-speaking-hero-copy
            className="relative z-10 ml-auto w-full max-w-6xl text-right"
          >
            <h1
              aria-label="MAKE THEM THINK differently."
              data-speaking-headline
              className="relative text-[clamp(3.6rem,11vw,10.5rem)] font-semibold uppercase leading-[0.94] tracking-[-0.085em] will-change-transform"
            >
              <span aria-hidden="true" className="block overflow-hidden pb-[0.16em]">
                <span data-speaking-hero-line className="inline-block">
                  MAKE THEM
                </span>
              </span>

              <span
                aria-hidden="true"
                className="block overflow-hidden pb-[0.16em] [perspective:900px]"
              >
                <span className="relative inline-block whitespace-nowrap text-brand-gold">
                  {["T", "H", "I", "N", "K"].map((letter) => (
                    <span
                      key={letter}
                      data-speaking-think-letter
                      className="inline-block will-change-transform"
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </span>

              <span aria-hidden="true" className="block overflow-hidden pb-[0.16em]">
                <span
                  data-speaking-hero-final
                  className="inline-block font-serif font-normal italic normal-case tracking-[-0.055em]"
                >
                  differently.
                </span>
              </span>
            </h1>
          </div>

          <div
            data-speaking-hero-lower
            className="grid gap-10 border-t border-white/15 pt-8 sm:grid-cols-[1fr_auto] sm:items-end"
          >
            <p className="max-w-md text-sm leading-8 text-white/60 sm:text-base">
              Challenging familiar thinking about business, leadership and
              growth, and opening up new ways to see what is possible.
            </p>

            <Link
              to="/contact"
              data-button-tone="gold"
              className="site-button !h-auto !min-h-12 !overflow-visible !py-3 inline-flex w-fit items-center gap-3 whitespace-nowrap rounded-full px-6 text-sm font-semibold leading-normal"
            >
              <span className="group site-button__content relative inline-flex shrink-0 items-center gap-3 whitespace-nowrap leading-normal">
                Bring David to your stage
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  data-button-arrow="up"
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </Container>
      </div>
    </Section>
  );
}