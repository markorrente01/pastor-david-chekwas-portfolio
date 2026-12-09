import { Fragment, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Quote } from "lucide-react";
import { Container } from "../../../shared/ui/container";
import { Section } from "../../../shared/ui/section";
import { useTestimonialsPageAnimations } from "../hooks/useTestimonialsPageAnimations";

type Testimonial = {
  number: string;
  category: string;
  quote: string;
  name: string;
  role: string;
  organisation: string;
  location: string;
  tone: "dark" | "gold";
};

const testimonials: Testimonial[] = [
  {
    number: "01",
    category: "LEADERSHIP",
    quote:
      "The most valuable thing David gave our team wasn't an answer. It was a completely different way to approach the questions.",
    name: "Amara Okafor",
    role: "Chief Executive Officer",
    organisation: "Northstar Group",
    location: "Lagos, Nigeria",
    tone: "dark",
  },
  {
    number: "02",
    category: "BUSINESS STRATEGY",
    quote:
      "He challenged assumptions we had carried for years. The conversation changed how we think about growth, people and possibility.",
    name: "Daniel Mensah",
    role: "Founder & Managing Director",
    organisation: "The Meridian Collective",
    location: "Accra, Ghana",
    tone: "gold",
  },
  {
    number: "03",
    category: "EVENTS & SPEAKING",
    quote:
      "A rare speaker who doesn't simply leave an audience inspired. He leaves them with something to question, reconsider and act on.",
    name: "Nneka Williams",
    role: "Conference Director",
    organisation: "Future Forward Forum",
    location: "Nairobi, Kenya",
    tone: "dark",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Each word sits in a mask so it can rise into view. */
function QuoteWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <span data-testimonial-word className="inline-block">
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** Words that light up one by one as you scroll. */
function ScrubWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span data-testimonial-scrub-word className="inline-block">
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export function TestimonialsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useTestimonialsPageAnimations(pageRef);

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* Introduction */}
      <Section
        data-testimonial-hero
        className="relative isolate overflow-hidden bg-brand-ink pt-32 text-white sm:pt-40"
      >
        <div
          aria-hidden="true"
          data-testimonial-orbit
          className="pointer-events-none absolute -right-40 top-10 size-[580px] rounded-full border border-brand-gold/10"
        >
          <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold" />
        </div>
        <div
          aria-hidden="true"
          data-testimonial-orbit
          className="pointer-events-none absolute -right-16 top-32 size-[340px] rounded-full border border-brand-gold/15"
        >
          <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/70" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(214,168,75,0.12),transparent_34%)]" />

        <Container size="wide">
          <div data-testimonial-hero-content className="relative">
            <p className="mb-16 flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] text-brand-gold sm:text-xs">
              <span className="h-px w-9 bg-brand-gold" />
              CLIENT VOICES
            </p>

            <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_.65fr]">
              <h1 className="font-display text-[clamp(3.6rem,11vw,10.5rem)] font-semibold leading-[0.83] tracking-[-0.09em]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-testimonial-hero-line className="inline-block">
                    The impact
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span
                    data-testimonial-hero-line
                    className="inline-block font-editorial font-normal italic tracking-[-0.055em] text-brand-gold"
                  >
                    of a new
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-testimonial-hero-line className="inline-block">
                    perspective.
                  </span>
                </span>
              </h1>

              <div className="max-w-sm pb-2 lg:justify-self-end">
                <p
                  data-testimonial-intro
                  className="text-base leading-8 text-white/60 sm:text-lg"
                >
                  Sometimes the most important thing you can change is the way
                  you see things. These are stories about the power of
                  challenging what comes next.
                </p>

                <a
                  data-testimonial-intro
                  href="#voices"
                  className="mt-10 inline-flex items-center gap-4 border-b border-brand-gold/50 pb-4 text-[10px] font-semibold tracking-[0.2em] text-brand-gold transition-colors hover:text-white"
                >
                  HEAR THE VOICES
                  <ArrowDownRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Container>

        {/* Organisations: drifts slowly, speeds up as you scroll */}
        <div className="relative mt-24 overflow-hidden border-t border-white/15 py-6 sm:mt-32 sm:py-8">
          <div data-testimonial-marquee className="flex w-max">
            {[0, 1, 2, 3].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy > 0}
                className="flex shrink-0 items-center"
              >
                {testimonials.map((item) => (
                  <span
                    key={`${copy}-${item.organisation}`}
                    className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
                  >
                    <span className="font-display text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium tracking-[-0.04em] text-white/70">
                      {item.organisation}
                    </span>
                    <span className="text-[9px] tracking-[0.2em] text-white/35">
                      {item.location.toUpperCase()}
                    </span>
                    <span className="size-1.5 rounded-full bg-brand-gold" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Pinned horizontal testimonials */}
      <Section id="voices" className="relative overflow-hidden bg-brand-ivory">
        <div
          data-testimonial-pin
          className="relative flex flex-col overflow-hidden motion-reduce:overflow-visible"
        >
          <div className="overflow-hidden motion-reduce:overflow-visible">
            <div
              data-testimonial-track
              className="flex w-full motion-reduce:flex-col"
            >
              {testimonials.map((item) => {
                const gold = item.tone === "gold";

                return (
                  <article
                    key={item.number}
                    data-testimonial-panel
                    className={`relative flex min-h-[max(560px,calc(100svh_-_56px))] w-full shrink-0 flex-col justify-between overflow-hidden px-6 py-10 sm:px-12 sm:py-14 lg:px-20 motion-reduce:min-h-0 ${
                      gold
                        ? "bg-brand-gold text-brand-ink"
                        : "bg-brand-charcoal text-white"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-28 -top-28 size-[420px] rounded-full border ${
                        gold ? "border-brand-ink/10" : "border-white/10"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-10 -top-10 size-[250px] rounded-full border ${
                        gold ? "border-brand-ink/10" : "border-white/10"
                      }`}
                    />

                    <span
                      data-testimonial-deco
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-24 right-8 font-editorial text-[clamp(8rem,18vw,17rem)] italic leading-none opacity-[0.05] sm:right-16"
                    >
                      {item.number}
                    </span>

                    <div className="relative flex items-center justify-between gap-5">
                      <span
                        className={`text-[9px] font-semibold tracking-[0.2em] ${
                          gold ? "text-brand-ink/65" : "text-brand-gold"
                        }`}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`font-editorial text-2xl italic ${
                          gold ? "text-brand-ink/45" : "text-white/35"
                        }`}
                      >
                        {item.number} / {String(testimonials.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="relative mx-auto w-full max-w-[1120px] py-12">
                      <Quote
                        data-testimonial-quote-icon
                        size={54}
                        strokeWidth={1}
                        className={`mb-8 ${
                          gold ? "text-brand-ink/45" : "text-brand-gold"
                        }`}
                        aria-hidden="true"
                      />

                      <blockquote className="font-display text-[clamp(1.9rem,5.2vw,5.4rem)] font-medium leading-[1.06] tracking-[-0.065em]">
                        <QuoteWords text={`“${item.quote}”`} />
                      </blockquote>
                    </div>

                    <div
                      data-testimonial-attribution
                      className={`relative flex flex-col justify-between gap-7 border-t pt-7 sm:flex-row sm:items-center ${
                        gold ? "border-brand-ink/20" : "border-white/20"
                      }`}
                    >
                      <div className="flex items-center gap-5">
                        <span
                          aria-hidden="true"
                          className={`flex size-14 shrink-0 items-center justify-center rounded-full border font-editorial text-xl italic ${
                            gold
                              ? "border-brand-ink/30 text-brand-ink"
                              : "border-brand-gold/50 text-brand-gold"
                          }`}
                        >
                          {initials(item.name)}
                        </span>
                        <div>
                          <p className="font-display text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
                            {item.name}
                          </p>
                          <p
                            className={`mt-2 text-xs ${
                              gold ? "text-brand-ink/65" : "text-white/55"
                            }`}
                          >
                            {item.role} · {item.organisation}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`flex items-center gap-3 text-[9px] font-semibold tracking-[0.16em] ${
                          gold ? "text-brand-ink/55" : "text-white/45"
                        }`}
                      >
                        <span className="h-px w-7 bg-current" />
                        {item.location.toUpperCase()}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Counter, progress and the current organisation */}
          <div className="relative z-20 flex h-14 items-center gap-6 bg-brand-ink px-6 text-white sm:px-12 lg:px-20 motion-reduce:hidden">
            <span
              data-testimonial-counter
              className="font-editorial text-lg italic tabular-nums text-brand-gold"
            >
              01 / {String(testimonials.length).padStart(2, "0")}
            </span>
            <div className="relative h-px flex-1 bg-white/15">
              <div
                data-testimonial-progress
                className="absolute inset-0 origin-left scale-x-0 bg-brand-gold"
              />
            </div>
            <span
              data-testimonial-current
              className="hidden w-52 text-right text-[9px] font-semibold tracking-[0.2em] text-white/50 sm:block"
            >
              {testimonials[0].organisation.toUpperCase()}
            </span>
          </div>
        </div>
      </Section>

      {/* Statement */}
      <Section className="relative overflow-hidden bg-brand-ink py-28 text-white sm:py-40">
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.045]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-gold/10" />

        <Container size="wide">
          <h2
            data-testimonial-statement
            className="relative mx-auto max-w-6xl text-center font-display text-[clamp(2.5rem,7.5vw,7.5rem)] font-semibold leading-[0.98] tracking-[-0.075em]"
          >
            <ScrubWords text="The best conversations don't end when the room empties." />
            <span className="block font-editorial font-normal italic text-brand-gold">
              <ScrubWords text="They change what happens next." />
            </span>
          </h2>
        </Container>
      </Section>

      {/* Closing invitation */}
      <Section className="relative isolate overflow-hidden bg-brand-gold py-24 sm:py-36">
        <div
          aria-hidden="true"
          data-testimonial-cta-ring
          className="pointer-events-none absolute -right-40 top-1/2 size-[540px] -translate-y-1/2 rounded-full border border-brand-ink/15"
        />
        <div
          aria-hidden="true"
          data-testimonial-cta-ring
          className="pointer-events-none absolute -right-16 top-1/2 size-[300px] -translate-y-1/2 rounded-full border border-brand-ink/15"
        />

        <Container size="wide">
          <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-7 text-[10px] font-semibold tracking-[0.22em] text-brand-ink/65">
                YOUR NEXT CONVERSATION
              </p>
              <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-semibold leading-[0.9] tracking-[-0.08em] text-brand-ink">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-testimonial-cta-line className="block">
                    Let's create
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span
                    data-testimonial-cta-line
                    className="block font-editorial font-normal italic"
                  >
                    a moment that moves people.
                  </span>
                </span>
              </h2>
            </div>

            <div data-testimonial-magnet-zone className="-m-6 w-fit p-6">
              <div data-testimonial-magnet className="w-fit">
                <a
                  href="/contact"
                  data-button-tone="dark"
                  className="site-button !h-auto !min-h-[68px] !overflow-visible !py-5 inline-flex items-center gap-5 whitespace-nowrap rounded-full !px-10 text-base font-semibold leading-normal sm:!min-h-[76px] sm:!px-12 sm:text-lg"
                >
                  <span className="site-button__content relative inline-flex shrink-0 items-center gap-4 whitespace-nowrap leading-normal">
                    Start a conversation
                    <ArrowUpRight
                      size={21}
                      aria-hidden="true"
                      data-button-arrow="up"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}