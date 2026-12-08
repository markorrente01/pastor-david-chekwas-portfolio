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
    <>
      {/* Hero */}
      <Section className="relative isolate overflow-hidden bg-brand-ink text-brand-white">
        <div ref={heroRef} className="relative isolate overflow-hidden bg-black">
          <video
            ref={heroVideoRef}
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
            <source
              src="/videos/speaking-montage.mp4"
              type="video/mp4"
            />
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
              backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 0.55px, transparent 0.55px)",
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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] top-[23%] z-0 h-px w-24 bg-gradient-to-r from-transparent via-brand-gold/35 to-transparent"
          />
          <Container
          size="wide"
          className="relative z-10 flex min-h-[760px] flex-col justify-between pb-16 pt-10 sm:min-h-[850px] sm:pb-20 sm:pt-40"
        >
          <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
              Speaking / 01
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
              Based in Africa · Speaking globally
            </span>
          </div>

          <div className="relative z-10 ml-auto mt-20 w-full max-w-6xl text-right">
            <p className="mb-8 text-xs uppercase tracking-[0.25em] text-brand-gold">
              Ideas · Perspective · Possibility
            </p>

            <h1
              aria-label="MAKE THEM THINK differently."
              data-speaking-headline
              className="relative text-[clamp(4rem,11vw,10.5rem)] font-semibold uppercase leading-[0.94] tracking-[-0.085em] will-change-transform"
            >
              <span aria-hidden="true" className="block overflow-hidden pb-[0.16em]">
                <span data-speaking-hero-line className="inline-block will-change-transform">
                  MAKE THEM
                </span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden pb-[0.16em] [perspective:900px]">
                <span
                  data-speaking-think-word
                  className="relative isolate inline-block whitespace-nowrap text-brand-gold will-change-[letter-spacing]"
                >
                  {/* Gold text remains visible as the video fallback. */}
                  <span className="relative z-0 inline-block">
                    {["T", "H", "I", "N", "K"].map((letter) => (
                      <span
                        data-speaking-think-letter
                        className="inline-block will-change-transform"
                        key={letter}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden pb-[0.16em]">
                <span
                  data-speaking-hero-final
                  className="inline-block font-serif font-normal italic normal-case tracking-[-0.055em] will-change-transform"
                >
                  differently.
                </span>
              </span>

            </h1>
          </div>

          <div className="mt-20 grid gap-10 border-t border-white/15 pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-md text-sm leading-8 text-white/60 sm:text-base">
              Challenging familiar thinking about business, leadership and
              growth — and opening up new ways to see what is possible.
            </p>

            <div className="flex flex-col items-start gap-5 sm:items-end">
              <Link
                to="/contact"
                data-button-tone="gold"
                className="site-button !h-auto !min-h-12 !overflow-visible !py-3 inline-flex items-center gap-3 whitespace-nowrap rounded-full px-6 text-sm font-semibold leading-normal"
              >
                <span className="group site-button__content relative inline-flex shrink-0 items-center gap-3 whitespace-nowrap leading-normal">
                  Bring David to your stage
                  <ArrowUpRight size={17} aria-hidden="true" data-button-arrow="up"
                    className='transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'
                  />
                </span>
              </Link>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                Scroll to explore
              </span>
            </div>
          </div>
        </Container>

        </div>
      </Section>

      {/* Experimental perspective */}
      <Section className="relative isolate overflow-hidden bg-[#10100F] py-28 text-white sm:py-36">
        <div
          data-speaking-perspective
          className="relative"
        >
          <Container size="wide">
            <div className="mb-14 flex items-center justify-between gap-6 border-b border-white/15 pb-5 sm:mb-20">
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
                The thinking behind the thinking
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                Perspective / 01
              </span>
            </div>

            <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
              <div className="relative z-10">
                <p
                  data-perspective-kicker
                  className="mb-8 text-[10px] uppercase tracking-[0.24em] text-white/45"
                >
                  A different way to see what is possible
                </p>

                <h2 className="max-w-5xl text-[clamp(3.2rem,8.3vw,8.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.085em]">
                  <span className="block overflow-hidden pb-[0.08em]">
                    <span data-perspective-line className="inline-block">
                      BUSINESS DOESN'T
                    </span>
                  </span>

                  <span className="block overflow-hidden pb-[0.08em]">
                    <span data-perspective-line className="inline-block">
                      NEED MORE
                    </span>
                  </span>

                  <span className="block overflow-hidden pb-[0.08em]">
                    <span
                      data-perspective-noise
                      className="inline-block font-serif font-normal italic normal-case tracking-[-0.055em] text-brand-gold"
                    >
                      noise.
                    </span>
                  </span>

                  <span className="mt-5 block overflow-hidden pb-[0.08em]">
                    <span data-perspective-resolution className="inline-block">
                      IT NEEDS
                    </span>
                  </span>

                  <span className="block overflow-hidden pb-[0.08em]">
                    <span
                      data-perspective-resolution
                      className="inline-block font-serif font-normal italic normal-case tracking-[-0.055em] text-brand-gold"
                    >
                      new thinking.
                    </span>
                  </span>
                </h2>
              </div>

              <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-4">
                <div
                  data-perspective-frame
                  aria-hidden="true"
                  className="absolute -inset-4 translate-x-3 translate-y-3 border border-brand-gold/35"
                />

                <div className="relative aspect-[4/5] overflow-hidden bg-[#252421]">
                  <img
                    data-perspective-image
                    src="https://images.unsplash.com/photo-1578758803946-2c4f6738df87?auto=format&fit=crop&w=1200&q=85"
                    alt="Temporary stock portrait of a Black male business professional"
                    loading="lazy"
                    className="h-full w-full object-cover object-center grayscale"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10"
                  />

                  <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.22em] text-white/65">
                    The power of perspective
                  </span>
                </div>

                <div
                  data-perspective-image-caption
                  className="mt-5 flex items-center justify-between gap-4 text-[9px] uppercase tracking-[0.18em] text-white/40"
                >
                  <span>Question what is familiar</span>
                  <span className="text-brand-gold">01 / 03</span>
                </div>
              </div>
            </div>

            <div className="mt-20 border-t border-white/15 pt-7 sm:mt-28">
              <div
                data-perspective-rule
                className="mb-8 h-px w-full origin-left scale-x-0 bg-brand-gold/70"
              />

              <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
                <div data-perspective-annotation>
                  <span className="mb-3 block font-serif text-2xl italic text-brand-gold">
                    01
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/65">
                    Question the familiar
                  </p>
                </div>

                <div data-perspective-annotation>
                  <span className="mb-3 block font-serif text-2xl italic text-brand-gold">
                    02
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/65">
                    Challenge the obvious
                  </p>
                </div>

                <div data-perspective-annotation>
                  <span className="mb-3 block font-serif text-2xl italic text-brand-gold">
                    03
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/65">
                    Reimagine what's next
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </Section>
    </>
  );
}
