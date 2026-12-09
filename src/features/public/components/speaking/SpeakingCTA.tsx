import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

export function SpeakingCTA() {
  return (
    <Section
      data-speaking-cta
      className="relative isolate overflow-hidden bg-brand-gold py-28 text-brand-ink sm:py-36"
    >
      {/* Background orbital geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          data-speaking-cta-orbit
          className="absolute h-[420px] w-[420px] rounded-full border border-brand-ink/[0.12] sm:h-[620px] sm:w-[620px] lg:h-[820px] lg:w-[820px]"
        >
          <span className="absolute left-[18%] top-[7%] h-2 w-2 rounded-full bg-brand-ink/35" />
        </div>

        <div
          data-speaking-cta-orbit
          className="absolute h-[310px] w-[310px] rounded-full border border-brand-ink/[0.10] sm:h-[470px] sm:w-[470px] lg:h-[630px] lg:w-[630px]"
        >
          <span className="absolute bottom-[12%] right-[9%] h-1.5 w-1.5 rounded-full bg-brand-ink/30" />
        </div>

        <div
          data-speaking-cta-orbit
          className="absolute h-[190px] w-[190px] rounded-full border border-brand-ink/[0.08] sm:h-[300px] sm:w-[300px] lg:h-[420px] lg:w-[420px]"
        />
      </div>

      <Container size="wide">
        <div className="relative z-10 grid gap-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p
              data-speaking-cta-kicker
              className="text-[10px] uppercase tracking-[0.24em] text-brand-ink/60"
            >
              Have a room worth challenging?
            </p>

            <h2
              className="mt-8 max-w-5xl text-5xl font-medium leading-[0.92] tracking-[-0.07em] sm:text-7xl lg:text-8xl"
            >
              <span className="block overflow-hidden pb-1">
                <span
                  data-speaking-cta-line
                  className="block"
                >
                  LET'S START
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span
                  data-speaking-cta-line
                  className="block"
                >
                  A BIGGER
                </span>
              </span>

              <span className="block overflow-hidden pb-2">
                <span
                  data-speaking-cta-line
                  className="block font-serif font-normal italic"
                >
                  conversation.
                </span>
              </span>
            </h2>

            <p
              data-speaking-cta-note
              className="mt-8 max-w-md text-sm leading-7 text-brand-ink/65"
            >
              Every meaningful change begins with a conversation. Let's make
              yours count.
            </p>
          </div>
          <div data-speaking-cta-action className="lg:pb-3">
          <Link
            to="/contact"
            data-button-tone="gold"
            className="site-button !h-auto !min-h-[68px] !overflow-visible !py-5 inline-flex items-center gap-5 whitespace-nowrap rounded-full !px-10 text-base font-semibold leading-normal sm:!min-h-[76px] sm:!px-12 sm:text-lg"
          >
            <span className="site-button__content relative inline-flex shrink-0 items-center gap-4 whitespace-nowrap leading-normal">
              Discuss your event
              <ArrowUpRight
                size={21}
                aria-hidden="true"
                data-button-arrow="up"
              />
            </span>
          </Link>
          </div>
        </div>

        <div className="relative z-10 mt-20 flex items-center justify-between border-t border-brand-ink/20 pt-6 text-[10px] uppercase tracking-[0.2em] text-brand-ink/55 sm:mt-28">
          <span>David Chekwas / Speaking</span>
          <span className="hidden sm:block">Ideas into action</span>
          <ArrowDown size={15} />
        </div>
      </Container>
    </Section>
  );
}
