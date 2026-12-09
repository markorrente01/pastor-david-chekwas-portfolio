import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { gsap } from "../../../../shared/animations/gsap";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

/** Words that light up one by one as you scroll. */
function ScrubWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span data-home-word className="inline-block">
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* -------------------------------------------------------------------------- */
/* About + numbers                                                             */
/* -------------------------------------------------------------------------- */

const metrics = [
  { target: 15, suffix: "+", label: "Years of experience" },
  { target: 30, suffix: "+", label: "Countries reached" },
  { target: 250, suffix: "+", label: "Speaking engagements" },
  { target: 50, suffix: "K+", label: "Leaders and professionals reached" },
];

export function HomeStatement() {
  return (
    <Section id="about" className="bg-brand-ivory py-24 sm:py-36">
      <Container size="wide">
        <p
          data-home-reveal
          className="mb-8 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-muted"
        >
          <span className="h-px w-8 bg-brand-gold" />
          A LITTLE ABOUT DAVID
        </p>

        <h2
          data-home-scrub
          className="max-w-5xl font-editorial text-[clamp(2.4rem,6vw,5.8rem)] italic leading-[1.06] text-brand-ink"
        >
          <ScrubWords text="The future belongs to those who imagine it differently." />
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div data-home-reveal>
            <p className="max-w-md text-base leading-8 text-brand-ink/70 sm:text-lg">
              David Chekwas is an entrepreneur, strategist and speaker working
              at the intersection of leadership, business and human
              potential. His work is about challenging familiar thinking and
              opening up new possibilities.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex w-fit items-center gap-3 border-b border-brand-ink/30 pb-3 text-sm font-semibold transition-colors hover:border-brand-gold hover:text-brand-muted"
            >
              Discover the story <ArrowUpRight size={16} />
            </Link>
          </div>

          <div
            data-home-reveal
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="border-t border-brand-ink/25 pt-4">
                <p
                  aria-label={`${metric.target}${metric.suffix} ${metric.label}`}
                  className="font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-brand-ink sm:text-6xl"
                >
                  <span
                    aria-hidden="true"
                    data-counter
                    data-target={metric.target}
                    data-suffix={metric.suffix}
                  >
                    {metric.target}
                    {metric.suffix}
                  </span>
                </p>
                <p className="mt-3 max-w-[13rem] text-[10px] font-semibold uppercase leading-5 tracking-[0.13em] text-brand-ink/65">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* Speaking topics                                                             */
/* -------------------------------------------------------------------------- */

const topics = [
  {
    number: "01",
    category: "LEADERSHIP",
    title: "The Future of Leadership",
    tagline: "Leading when the old rules no longer work.",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1800&q=90",
    imageAlt: "A speaker addressing an audience at a conference",
  },
  {
    number: "02",
    category: "ENTREPRENEURSHIP",
    title: "Beyond the Startup Mindset",
    tagline: "Building businesses that outgrow their founders.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90",
    imageAlt: "Entrepreneurs collaborating around a meeting table",
  },
  {
    number: "03",
    category: "BUSINESS STRATEGY",
    title: "The Strategy Advantage",
    tagline: "Stop being busy. Start being intentional.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90",
    imageAlt: "A modern executive workspace",
  },
  {
    number: "04",
    category: "DIGITAL TRANSFORMATION",
    title: "Rethinking Business in the Digital Age",
    tagline: "The future won't wait for your organisation to catch up.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=90",
    imageAlt: "Technology and digital hardware in a modern workspace",
  },
  {
    number: "05",
    category: "PEOPLE & CULTURE",
    title: "The Human Side of Business",
    tagline: "People build businesses. Leadership determines what they become.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=90",
    imageAlt: "A team collaborating during a business discussion",
  },
];

export function SpeakingTopics() {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageRef = useRef<HTMLImageElement>(null);

  const active = topics[activeIndex] ?? topics[0]!;

  // The image wipes open each time the topic changes.
  useLayoutEffect(() => {
    const image = imageRef.current;
    if (!image || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      image,
      { autoAlpha: 0, scale: 1.08, clipPath: "inset(7% 5% 7% 5%)" },
      {
        autoAlpha: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.85,
        ease: "power3.out",
      },
    );

    return () => {
      tween.kill();
    };
  }, [activeIndex]);

  return (
    <Section className="overflow-hidden bg-[#EAE6DD] py-24 sm:py-36">
      <Container size="wide">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p
              data-home-reveal
              className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-muted"
            >
              <span className="h-px w-8 bg-brand-gold" />
              IDEAS THAT START CONVERSATIONS
            </p>

            <h2
              data-home-heading
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl lg:text-6xl"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-home-line className="block">
                  Conversations that
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-home-line
                  className="block font-editorial font-normal italic"
                >
                  move us forward.
                </span>
              </span>
            </h2>
          </div>

          <Link
            data-home-reveal
            to="/speaking"
            className="inline-flex w-fit items-center gap-3 border-b border-brand-ink/30 pb-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-gold hover:text-brand-muted"
          >
            Explore speaking
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="border-t border-brand-ink/25">
            {topics.map((topic, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={topic.number}
                  type="button"
                  data-home-topic
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-center gap-4 border-b border-brand-ink/20 py-5 text-left transition-colors duration-300 sm:gap-6 sm:py-7 ${
                    isActive
                      ? "text-brand-ink"
                      : "text-brand-ink/55 hover:text-brand-ink"
                  }`}
                >
                  {/* Phones have no side panel, so each topic carries its own image */}
                  <span className="relative block h-24 w-24 shrink-0 overflow-hidden bg-brand-charcoal sm:h-28 sm:w-32 lg:hidden">
                    <img
                      src={topic.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={`mb-2 text-[9px] font-semibold tracking-[0.2em] transition-colors duration-300 ${
                        isActive ? "text-brand-gold" : "text-brand-muted"
                      }`}
                    >
                      {topic.number} / {topic.category}
                    </span>
                    <span className="font-display text-xl font-medium leading-tight tracking-tight sm:text-2xl lg:text-[clamp(1.5rem,2.2vw,2.25rem)]">
                      {topic.title}
                    </span>
                    <span
                      className={`mt-2 max-w-md text-xs leading-5 transition-colors duration-300 sm:text-sm ${
                        isActive ? "text-brand-ink/65" : "text-brand-ink/45"
                      }`}
                    >
                      {topic.tagline}
                    </span>
                  </span>

                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:size-11 ${
                      isActive
                        ? "border-brand-gold bg-brand-gold text-brand-ink"
                        : "border-brand-ink/20 text-brand-ink/45 group-hover:border-brand-ink/50"
                    }`}
                  >
                    <ArrowUpRight
                      size={18}
                      className={`transition-transform duration-300 ${
                        isActive ? "-translate-y-0.5 translate-x-0.5" : ""
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sticky top-24 hidden lg:block">
            <div className="relative aspect-[4/5] max-h-[720px] overflow-hidden bg-brand-charcoal">
              <img
                key={active.number}
                ref={imageRef}
                src={active.image}
                alt={active.imageAlt}
                loading="eager"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                <p className="mb-4 text-[10px] font-semibold tracking-[0.24em] text-brand-gold">
                  {active.category}
                </p>
                <h3 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white xl:text-5xl">
                  {active.title}
                </h3>
                <p className="mt-5 max-w-md font-editorial text-xl italic leading-relaxed text-white/75">
                  {active.tagline}
                </p>

                <div className="mt-8 flex items-center gap-2">
                  {topics.map((topic, index) => (
                    <span
                      key={topic.number}
                      className={`h-1 transition-all duration-500 ${
                        activeIndex === index ? "w-10 bg-brand-gold" : "w-4 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* Media: a slow orbit of planets that leads into the Media page               */
/* -------------------------------------------------------------------------- */

const orbitPlanets = [
  { tint: "214,168,75", src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=500&q=80" },
  { tint: "130,170,230", src: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=500&q=80" },
  { tint: "150,200,170", src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=80" },
  { tint: "170,140,230", src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80" },
  { tint: "130,170,230", src: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=500&q=80" },
  { tint: "230,130,100", src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=80" },
];

const SPHERE_SHADING =
  "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.3), transparent 38%), radial-gradient(circle at 70% 76%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.8) 100%)";

export function MediaOrbit() {
  return (
    <Section className="overflow-hidden bg-brand-ink py-24 text-white sm:py-36">
      <Container size="wide">
        <div className="grid items-center gap-16 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p
              data-home-reveal
              className="mb-6 text-[10px] font-semibold tracking-[0.25em] text-brand-gold"
            >
              ON STAGE & IN CONVERSATION
            </p>

            <h2
              data-home-heading
              className="font-display text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-home-line className="block">
                  Ideas in
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-home-line
                  className="block font-editorial font-normal italic text-brand-gold"
                >
                  motion.
                </span>
              </span>
            </h2>

            <p
              data-home-reveal
              className="mt-8 max-w-sm text-base leading-8 text-white/60"
            >
              Keynotes, podcasts and press, gathered in one universe you can
              wander through.
            </p>

            <Link
              data-home-reveal
              to="/media"
              className="mt-10 inline-flex items-center gap-3 border-b border-brand-gold/50 pb-3 text-sm font-semibold text-brand-gold transition-colors hover:text-white"
            >
              Enter the media universe
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[620px]">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold shadow-[0_0_60px_18px_rgba(214,168,75,0.35)]"
            />

            <div data-home-orbit aria-hidden="true" className="absolute inset-0">
              <div className="absolute inset-[4%] rounded-full border border-brand-gold/15" />
              <div className="absolute inset-[22%] rounded-full border border-white/[0.08]" />

              {orbitPlanets.map((planet, index) => {
                const angle = (index / orbitPlanets.length) * Math.PI * 2 - Math.PI / 2;
                // Alternate between the two rings so the planets are not all on one line.
                const radius = index % 2 === 0 ? 46 : 28;

                return (
                  <div
                    key={planet.src}
                    className="absolute w-[24%] -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${50 + Math.cos(angle) * radius}%`,
                      top: `${50 + Math.sin(angle) * radius}%`,
                      width: index % 2 === 0 ? "22%" : "17%",
                    }}
                  >
                    {/* Turns the opposite way, so each planet stays upright */}
                    <div data-home-planet>
                      <div
                        data-home-planet-body
                        className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-brand-charcoal"
                        style={{
                          boxShadow: `0 0 40px rgba(${planet.tint},0.28), inset 6px 4px 18px rgba(${planet.tint},0.35), inset -14px -10px 28px rgba(0,0,0,0.7)`,
                        }}
                      >
                        <img
                          src={planet.src}
                          alt=""
                          loading="lazy"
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
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* Testimonials                                                                */
/* -------------------------------------------------------------------------- */

const quotes = [
  {
    quote:
      "The most valuable thing David gave our team wasn't an answer. It was a completely different way to approach the questions.",
    name: "Amara Okafor",
    role: "Chief Executive Officer",
    organisation: "Northstar Group",
  },
  {
    quote:
      "He challenged assumptions we had carried for years. The conversation changed how we think about growth, people and possibility.",
    name: "Daniel Mensah",
    role: "Founder & Managing Director",
    organisation: "The Meridian Collective",
  },
  {
    quote:
      "A rare speaker who doesn't simply leave an audience inspired. He leaves them with something to question, reconsider and act on.",
    name: "Nneka Williams",
    role: "Conference Director",
    organisation: "Future Forward Forum",
  },
];

const QUOTE_SECONDS = 7;

export function TestimonialsPreview() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<gsap.core.Tween | null>(null);

  // Each quote rises in word by word. The progress line under the name is also the timer.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      const bars = gsap.utils.toArray<HTMLElement>("[data-t-bar]");

      gsap.fromTo(
        "[data-t-word]",
        { yPercent: 115 },
        { yPercent: 0, duration: 0.85, stagger: 0.022, ease: "power4.out" },
      );
      gsap.fromTo(
        "[data-t-attribution]",
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.4, ease: "power3.out" },
      );

      gsap.set(bars, { scaleX: 0 });
      timerRef.current = gsap.to(bars[active], {
        scaleX: 1,
        duration: QUOTE_SECONDS,
        ease: "none",
        onComplete: () => setActive((index) => (index + 1) % quotes.length),
      });
    }, root);

    return () => {
      timerRef.current = null;
      context.revert();
    };
  }, [active]);

  const current = quotes[active] ?? quotes[0]!;

  return (
    <Section className="relative overflow-hidden bg-brand-ink py-24 text-brand-white sm:py-36">
      <div className="pointer-events-none absolute -right-40 top-0 size-[480px] rounded-full bg-brand-gold/[0.07] blur-[140px]" />

      <Container size="wide">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p
              data-home-reveal
              className="mb-5 text-[10px] font-semibold tracking-[0.25em] text-brand-gold"
            >
              WORDS FROM THE ROOM
            </p>
            <h2
              data-home-heading
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-home-line className="block">
                  Told by those who
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-home-line
                  className="block font-editorial font-normal italic text-brand-gold"
                >
                  were in the room.
                </span>
              </span>
            </h2>
          </div>

          <Link
            data-home-reveal
            to="/testimonials"
            className="inline-flex w-fit items-center gap-3 border-b border-white/30 pb-3 text-sm font-semibold text-white/80 transition-colors hover:border-brand-gold hover:text-brand-gold"
          >
            View all testimonials
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div
          ref={rootRef}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") timerRef.current?.pause();
          }}
          onPointerLeave={() => timerRef.current?.resume()}
        >
          {/* Names double as the progress timeline */}
          <div className="grid grid-cols-3 gap-4 border-b border-white/10">
            {quotes.map((item, index) => {
              const isActive = active === index;

              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                  className={`relative pb-5 text-left transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/40 hover:text-white/75"
                  }`}
                >
                  <span className="block truncate text-sm font-semibold">
                    {item.name}
                  </span>
                  <span className="mt-1 hidden truncate text-[10px] tracking-wide sm:block">
                    {item.organisation}
                  </span>
                  <span className="absolute inset-x-0 bottom-[-1px] h-px bg-white/10" />
                  <span
                    data-t-bar
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-brand-gold"
                    style={{ transform: isActive ? undefined : "scaleX(0)" }}
                  />
                </button>
              );
            })}
          </div>

          <div key={active} className="min-h-[22rem] pt-12 sm:min-h-[24rem] lg:pt-16">
            <blockquote
              aria-live="polite"
              className="max-w-5xl font-editorial text-[clamp(1.9rem,4.4vw,4.2rem)] italic leading-[1.14]"
            >
              {`“${current.quote}”`.split(" ").map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                    <span data-t-word className="inline-block">
                      {word}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            </blockquote>

            <div
              data-t-attribution
              className="mt-12 flex items-center gap-4 border-t border-white/15 pt-7"
            >
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-brand-gold/50 font-editorial text-xl italic text-brand-gold"
              >
                {current.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div>
                <p className="font-display text-base font-semibold sm:text-lg">
                  {current.name}
                </p>
                <p className="mt-1 text-xs tracking-wide text-white/50">
                  {current.role} · {current.organisation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* Events                                                                      */
/* -------------------------------------------------------------------------- */

const events = [
  {
    date: "18 FEB 2027",
    type: "KEYNOTE",
    title: "The Future of African Enterprise",
    location: "Lagos, Nigeria",
  },
  {
    date: "12 MAR 2027",
    type: "LEADERSHIP SUMMIT",
    title: "Leadership Beyond the Playbook",
    location: "Nairobi, Kenya",
  },
  {
    date: "08 APR 2027",
    type: "VIRTUAL SESSION",
    title: "Building What Matters",
    location: "Online",
  },
];

export function EventsPreview() {
  return (
    <Section className="bg-[#EAE6DD] py-24 sm:py-32">
      <Container size="wide">
        <div className="mb-14 flex items-end justify-between gap-5">
          <div>
            <p
              data-home-reveal
              className="mb-5 text-[10px] font-semibold tracking-[0.25em] text-brand-muted"
            >
              WHERE IDEAS MEET PEOPLE
            </p>
            <h2
              data-home-heading
              className="font-display text-4xl font-semibold tracking-tight sm:text-6xl"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-home-line className="block">
                  Upcoming moments.
                </span>
              </span>
            </h2>
          </div>

          <Link
            data-home-reveal
            to="/events"
            className="hidden items-center gap-2 border-b border-brand-ink/30 pb-2 text-sm font-semibold sm:inline-flex"
          >
            All events <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="border-t border-brand-ink/20">
          {events.map((event) => (
            <Link
              key={event.title}
              to="/events"
              data-home-event
              className="group relative grid gap-3 border-b border-brand-ink/20 py-8 sm:grid-cols-[170px_1fr_180px_40px] sm:items-center sm:gap-8"
            >
              <span className="font-editorial text-2xl italic">{event.date}</span>

              <div>
                <span className="text-[9px] font-semibold tracking-[0.18em] text-brand-muted">
                  {event.type}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                  {event.title}
                </h3>
              </div>

              <span className="text-xs tracking-wide text-brand-ink/60">
                {event.location}
              </span>

              <ArrowUpRight
                size={20}
                className="text-brand-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

              {/* Gold line that draws itself under the row on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-brand-gold transition-transform duration-700 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* Insights                                                                    */
/* -------------------------------------------------------------------------- */

const insights = [
  {
    category: "LEADERSHIP",
    slug: "the-courage-to-think-differently",
    excerpt:
      "Why meaningful leadership begins when we question the assumptions everyone else accepts.",
    title: "The courage to think differently",
    read: "5 MIN READ",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&q=85",
  },
  {
    category: "BUSINESS",
    slug: "progress-begins-with-better-questions",
    excerpt:
      "A fresh perspective on the questions that help businesses move beyond activity into progress.",
    title: "Progress begins with better questions",
    read: "4 MIN READ",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
  },
  {
    category: "PERSPECTIVE",
    slug: "what-does-meaningful-impact-look-like",
    excerpt:
      "Looking beyond visibility and success to understand the difference our work actually makes.",
    title: "What does meaningful impact look like?",
    read: "6 MIN READ",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1600&q=85",
  },
];

export function InsightsPreview() {
  return (
    <Section className="overflow-hidden bg-brand-ivory py-24 sm:py-36">
      <Container size="wide">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p
              data-home-reveal
              className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-muted"
            >
              <span className="h-px w-8 bg-brand-gold" />
              NOTES, IDEAS & PERSPECTIVES
            </p>
            <h2
              data-home-heading
              className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-brand-ink sm:text-7xl"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-home-line className="block">
                  A mind in
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-home-line
                  className="block font-editorial font-normal italic"
                >
                  motion.
                </span>
              </span>
            </h2>
          </div>

          <Link
            data-home-reveal
            to="/insights"
            className="group inline-flex w-fit items-center gap-3 border-b border-brand-ink/30 pb-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-gold hover:text-brand-muted"
          >
            Explore all insights
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div data-home-insights className="grid gap-10 md:grid-cols-3">
          {insights.map((insight, index) => (
            <Link
              key={insight.slug}
              to={`/insights/${insight.slug}`}
              data-home-card
              className={`group flex min-w-0 flex-col ${
                index === 1 ? "md:mt-14" : ""
              }`}
            >
              <div
                data-home-wipe
                className="relative mb-6 aspect-[4/5] overflow-hidden bg-brand-charcoal"
              >
                <img
                  src={insight.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/55 via-transparent to-transparent" />
              </div>

              <div className="flex items-center justify-between gap-4 text-[9px] font-semibold tracking-[0.2em] text-brand-muted">
                <span>{insight.category}</span>
                <span className="font-medium tracking-[0.15em]">{insight.read}</span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-5">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-medium leading-[1.1] tracking-tight text-brand-ink transition-colors duration-300 group-hover:text-brand-muted sm:text-3xl">
                    {insight.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-brand-ink/60">
                    {insight.excerpt}
                  </p>
                </div>

                <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-ink/20 text-brand-ink transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-brand-gold group-hover:bg-brand-gold">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* Booking                                                                     */
/* -------------------------------------------------------------------------- */

export function BookingCTA() {
  return (
    <Section
      data-home-booking
      className="relative isolate flex min-h-[82svh] items-center justify-center overflow-hidden bg-brand-gold px-6 py-24 text-brand-ink sm:min-h-[90svh] sm:px-10 sm:py-28"
    >
      <div className="relative flex w-full flex-col items-center justify-center text-center">
        {/* Concentric orbits */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[125vw] max-w-[1050px] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            data-home-booking-ring
            className="absolute inset-0 rounded-full border border-brand-ink/20"
          >
            <span className="absolute left-[19%] top-[14%] size-2 rounded-full bg-brand-ink/70" />
          </div>
          <div
            data-home-booking-ring
            className="absolute inset-[9%] rounded-full border border-brand-ink/15"
          >
            <span className="absolute right-[13%] top-[28%] size-1.5 rounded-full bg-brand-ink/60" />
          </div>
          <div
            data-home-booking-ring
            className="absolute inset-[19%] rounded-full border border-brand-ink/10"
          >
            <span className="absolute bottom-[14%] left-[22%] size-1.5 rounded-full bg-brand-ink/50" />
          </div>
        </div>

        <div className="relative z-10 flex w-full flex-col items-center">
          <p
            data-home-booking-kicker
            className="mb-9 flex items-center gap-3 text-[9px] font-semibold tracking-[0.25em] text-brand-ink/65 sm:text-[10px]"
          >
            <span className="h-px w-7 bg-brand-ink/50" />
            THE NEXT CONVERSATION STARTS HERE
            <span className="h-px w-7 bg-brand-ink/50" />
          </p>

          <h2 className="max-w-6xl font-display text-[clamp(3.2rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-home-booking-line className="block">
                Bring your next
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span
                data-home-booking-line
                className="block font-editorial font-normal italic tracking-[-0.055em]"
              >
                big idea to the stage.
              </span>
            </span>
          </h2>

          <p
            data-home-booking-copy
            className="mx-auto mt-8 max-w-md text-sm leading-7 text-brand-ink/65 sm:mt-10 sm:text-base"
          >
            Give your audience a fresh perspective on leadership, business and
            the possibilities ahead.
          </p>

          <div data-home-magnet-zone className="-m-6 mt-6 w-fit p-6">
            <div data-home-magnet data-home-booking-action className="w-fit">
              <Link
                to="/contact"
                data-button-tone="dark"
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
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}