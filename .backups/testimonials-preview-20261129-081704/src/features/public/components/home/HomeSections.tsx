import {
  ArrowDownRight,
  ArrowUpRight,
  Lightbulb,
  Mic2,
  Radio,
  Users,
} from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "../../../../shared/animations/gsap";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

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

const sampleEvents = [
  { date: "JUN 18", type: "LEADERSHIP SUMMIT", title: "Leading Beyond the Expected", image: "https://app.agilitywriter.ai/img/2023/08/28/p81622-Importance-of-Audio-Enhancement-for-Public-Speaking-Events-2123ab1846-906621213.jpg" },
  { date: "JUL 09", type: "BUSINESS FORUM", title: "The Next Chapter of Growth", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1600&q=85" },
  { date: "SEP 22", type: "IDEAS CONFERENCE", title: "Building What Comes Next", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85" },
];

const sampleInsights = [
  {
    category: "LEADERSHIP",
    title: "The courage to think differently",
    read: "5 MIN READ",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&q=85",
  },
  {
    category: "BUSINESS",
    title: "Progress begins with better questions",
    read: "4 MIN READ",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
  },
  {
    category: "PERSPECTIVE",
    title: "What does meaningful impact look like?",
    read: "6 MIN READ",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1600&q=85",
  },
];

export function CredibilityStrip() {
  const countersRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = countersRef.current;
    if (!root) return;

    const counters = Array.from(
      root.querySelectorAll<HTMLElement>("[data-counter]"),
    );
    const animatedValues: Array<{ value: number }> = [];
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const setFinalValues = () => {
      counters.forEach((counter) => {
        counter.textContent = `${counter.dataset.target ?? "0"}${counter.dataset.suffix ?? ""}`;
      });
    };

    if (reducedMotion) {
      setFinalValues();
      return;
    }

    const animateCounters = () => {
      counters.forEach((element) => {
        const target = Number(element.dataset.target ?? 0);
        const suffix = element.dataset.suffix ?? "";
        const animatedValue = { value: 0 };

        animatedValues.push(animatedValue);

        gsap.to(animatedValue, {
          value: target,
          duration: 2.2,
          ease: "power3.out",
          onUpdate: () => {
            element.textContent = `${Math.round(animatedValue.value)}${suffix}`;
          },
          onComplete: () => {
            element.textContent = `${target}${suffix}`;
          },
        });
      });
    };

    if (!("IntersectionObserver" in window)) {
      animateCounters();
      return () => {
        animatedValues.forEach((value) => gsap.killTweensOf(value));
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      animatedValues.forEach((value) => gsap.killTweensOf(value));
    };
  }, []);

  const metrics = [
    { target: 15, suffix: "+", value: "15+", label: "Years of experience" },
    { target: 30, suffix: "+", value: "30+", label: "Countries reached" },
    { target: 250, suffix: "+", value: "250+", label: "Speaking engagements" },
    {
      target: 50,
      suffix: "K+",
      value: "50K+",
      label: "Leaders and professionals reached",
    },
  ];

  return (
    <Section className="bg-brand-gold py-8 sm:py-10">
      <Container size="wide">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] font-bold tracking-[0.2em] text-brand-ink/70 sm:text-[10px]">
            A TRACK RECORD OF IDEAS, LEADERSHIP & IMPACT
          </p>
          <p className="text-[8px] font-medium tracking-[0.16em] text-brand-ink/50">
            ILLUSTRATIVE DEMO STATISTICS
          </p>
        </div>

        <div
          ref={countersRef}
          data-reveal-group
          className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-7"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              data-reveal-item
              className="border-t border-brand-ink/25 pt-4"
            >
              <p
                aria-label={`${metric.value} ${metric.label}`}
                className="font-display text-4xl font-semibold leading-none tracking-[-0.06em] text-brand-ink sm:text-5xl"
              >
                <span
                  aria-hidden="true"
                  data-counter
                  data-target={metric.target}
                  data-suffix={metric.suffix}
                >
                  0{metric.suffix}
                </span>
              </p>

              <p className="mt-3 max-w-[12rem] text-[9px] font-semibold uppercase leading-5 tracking-[0.13em] text-brand-ink/70 sm:text-[10px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
export function AboutPreview() {
  return (
    <Section id="about" className="bg-brand-ivory py-24 sm:py-32">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-muted">
              <span className="h-px w-8 bg-brand-gold" />
              A LITTLE ABOUT DAVID
            </p>
            <p className="font-editorial text-5xl italic leading-[1.05] text-brand-ink sm:text-6xl">
              The future belongs to those who imagine it differently.
            </p>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-2xl text-lg leading-8 text-brand-ink/70">
              David Chekwas is presented here as an entrepreneur, strategist
              and speaker interested in the intersection of leadership,
              business and human potential. His work centres on challenging
              familiar thinking and opening up new possibilities.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex w-fit items-center gap-3 border-b border-brand-ink/30 pb-3 text-sm font-semibold transition-colors hover:border-brand-gold hover:text-brand-muted"
            >
              Discover the story <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function SpeakingTopics() {
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);

  const imagePanelRef = useRef<HTMLDivElement>(null);
  const topicImageRef = useRef<HTMLImageElement>(null);

  const activeTopic = topics[activeTopicIndex] ?? topics[0]!;

  useLayoutEffect(() => {
    const image = topicImageRef.current;
    const panel = imagePanelRef.current;

    if (!image || !panel) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const transition = gsap.fromTo(
      image,
      {
        autoAlpha: 0,
        scale: 1.08,
        clipPath: "inset(7% 5% 7% 5%)",
      },
      {
        autoAlpha: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.85,
        ease: "power3.out",
      },
    );

    // The image moves gently opposite to the pointer direction.
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    let cleanupPointer: (() => void) | undefined;

    if (finePointer.matches) {
      const moveX = gsap.quickTo(image, "x", {
        duration: 0.75,
        ease: "power3.out",
      });

      const moveY = gsap.quickTo(image, "y", {
        duration: 0.75,
        ease: "power3.out",
      });

      const handlePointerMove = (event: PointerEvent) => {
        const bounds = panel.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;

        const normalizedX =
          (event.clientX - bounds.left) / bounds.width - 0.5;

        const normalizedY =
          (event.clientY - bounds.top) / bounds.height - 0.5;

        moveX(-normalizedX * 14);
        moveY(-normalizedY * 10);
      };

      const resetPointer = () => {
        moveX(0);
        moveY(0);
      };

      panel.addEventListener("pointermove", handlePointerMove);
      panel.addEventListener("pointerleave", resetPointer);

      cleanupPointer = () => {
        panel.removeEventListener("pointermove", handlePointerMove);
        panel.removeEventListener("pointerleave", resetPointer);
      };
    }

    return () => {
      cleanupPointer?.();
      transition.kill();
      gsap.killTweensOf(image);
    };
  }, [activeTopicIndex]);

  return (
    <Section className="overflow-hidden bg-[#EAE6DD] py-24 sm:py-32">
      <Container size="wide">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-muted">
              <span className="h-px w-8 bg-brand-gold" />
              IDEAS THAT START CONVERSATIONS
            </p>

            <h2
              data-reveal-text
              className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl lg:text-6xl"
            >
              Conversations that{" "}
              <span className="font-editorial font-normal italic">
                move us forward.
              </span>
            </h2>
          </div>

          <Link
            to="/speaking"
            className="inline-flex w-fit items-center gap-3 border-b border-brand-ink/30 pb-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-gold hover:text-brand-muted"
          >
            Explore speaking
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div
            data-reveal-group
            className="border-t border-brand-ink/25"
          >
            {topics.map((topic, index) => {
              const isActive = activeTopicIndex === index;

              return (
                <button
                  key={topic.number}
                  type="button"
                  data-reveal-item
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveTopicIndex(index)}
                  onFocus={() => setActiveTopicIndex(index)}
                  onClick={() => setActiveTopicIndex(index)}
                  className={`group flex w-full items-center gap-4 border-b border-brand-ink/20 py-5 text-left transition-colors duration-300 sm:gap-6 sm:py-7 ${
                    isActive
                      ? "text-brand-ink"
                      : "text-brand-ink/55 hover:text-brand-ink"
                  }`}
                >
                  <span className="relative block h-24 w-24 shrink-0 overflow-hidden bg-brand-charcoal sm:h-28 sm:w-32 lg:hidden">
                    <img
                      src={topic.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-700 ${
                        isActive
                          ? "scale-105"
                          : "scale-100 group-hover:scale-110"
                      }`}
                    />
                    <span className="absolute inset-0 bg-brand-ink/10" />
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
                        isActive
                          ? "text-brand-ink/65"
                          : "text-brand-ink/45"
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
                        isActive
                          ? "-translate-y-0.5 translate-x-0.5"
                          : ""
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div
            ref={imagePanelRef}
            data-reveal-item
            className="sticky top-24 hidden lg:block"
          >
            <div className="relative aspect-[4/5] max-h-[720px] overflow-hidden bg-brand-charcoal">
              <img
                key={activeTopic.number}
                ref={topicImageRef}
                src={activeTopic.image}
                alt={activeTopic.imageAlt}
                loading="eager"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-[1.06] object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/25 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-ink/25 to-transparent" />

              <div className="absolute left-7 top-7 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-white/50 font-editorial text-lg italic text-white">
                  {activeTopic.number}
                </span>

                <span className="text-[9px] font-semibold tracking-[0.22em] text-white/80">
                  FEATURED CONVERSATION
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                <p className="mb-4 text-[10px] font-semibold tracking-[0.24em] text-brand-gold">
                  {activeTopic.category}
                </p>

                <h3 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white xl:text-5xl">
                  {activeTopic.title}
                </h3>

                <p className="mt-5 max-w-md font-editorial text-xl italic leading-relaxed text-white/75">
                  {activeTopic.tagline}
                </p>

                <div className="mt-8 flex items-center gap-2">
                  {topics.map((topic, index) => (
                    <span
                      key={topic.number}
                      className={`h-1 transition-all duration-500 ${
                        activeTopicIndex === index
                          ? "w-10 bg-brand-gold"
                          : "w-4 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 border border-white/10" />
            </div>

            <div className="mt-4 flex items-center justify-between text-[9px] font-medium tracking-[0.18em] text-brand-muted">
              <span>DAVID CHEKWAS · SIGNATURE TOPICS</span>
              <span>0{activeTopicIndex + 1} / 05</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-brand-ink/20 pt-5 text-[9px] font-medium tracking-[0.16em] text-brand-muted">
          <span>LEADERSHIP · BUSINESS · PEOPLE · POSSIBILITY</span>
          <span className="hidden sm:inline">FIVE CONVERSATIONS. NEW PERSPECTIVES.</span>
        </div>
      </Container>
    </Section>
  );
}
export function MediaShowcase() {
  return (
    <Section className="overflow-hidden bg-brand-ink py-24 text-white sm:py-32">
      <Container size="wide">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-brand-gold">
              ON STAGE & IN CONVERSATION
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              Ideas in <span className="font-editorial font-normal italic text-brand-gold">motion.</span>
            </h2>
          </div>
          <Link to="/media" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-brand-gold">
            View media <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-[1.35fr_.8fr]">
          <div className="group relative flex min-h-[340px] items-end overflow-hidden bg-[#34312C] p-8 sm:min-h-[470px] sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(214,168,75,.28),transparent_40%)] transition-transform duration-700 group-hover:scale-110" />
            <div className="relative">
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-brand-gold">
                <Radio size={14} /> FEATURED REEL · DEMO
              </span>
              <h3 className="max-w-xl font-editorial text-5xl italic leading-[.98] sm:text-7xl">
                A different way to see what&apos;s possible.
              </h3>
              <p className="mt-6 text-xs tracking-wide text-white/45">VIDEO PREVIEW PLACEHOLDER</p>
            </div>
            <div className="absolute right-8 top-8 flex size-14 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:bg-brand-gold group-hover:text-brand-ink">
              <ArrowUpRight size={22} />
            </div>
          </div>

          <div className="flex min-h-[340px] flex-col justify-between bg-brand-charcoal p-8 sm:p-10">
            <Mic2 className="text-brand-gold" size={30} />
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-brand-gold">THE CONVERSATION</p>
              <h3 className="font-display text-3xl font-medium leading-tight sm:text-4xl">
                Every stage is an opportunity to shift perspective.
              </h3>
              <Link to="/media" className="mt-8 inline-flex items-center gap-2 text-sm text-white/65 hover:text-brand-gold">
                Explore appearances <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function TestimonialsPreview() {
  return (
    <Section className="bg-brand-ivory py-24 sm:py-32">
      <Container size="narrow">
        <div className="text-center">
          <Users className="mx-auto mb-6 text-brand-gold" size={30} />
          <p className="mb-6 text-[10px] font-semibold tracking-[0.25em] text-brand-muted">
            THE VALUE OF A NEW PERSPECTIVE
          </p>
          <blockquote data-reveal-text className="font-editorial text-4xl italic leading-tight sm:text-6xl">
            “The most powerful conversations don&apos;t just give you answers.
            They change the questions you ask.”
          </blockquote>
          <p className="mt-8 text-[10px] tracking-[0.2em] text-brand-muted">
            ILLUSTRATIVE QUOTE · NOT A REAL TESTIMONIAL
          </p>
          <Link to="/testimonials" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
            More perspectives <ArrowUpRight size={16} />
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export function EventsPreview() {
  return (
    <Section className="bg-[#EAE6DD] py-24 sm:py-28">
      <Container size="wide">
        <div className="mb-12 flex items-end justify-between gap-5">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-brand-muted">WHERE IDEAS MEET PEOPLE</p>
            <h2 data-reveal-text className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Upcoming moments.</h2>
          </div>
          <Link to="/events" className="hidden items-center gap-2 text-sm font-semibold sm:inline-flex">
            All events <ArrowUpRight size={16} />
          </Link>
        </div>

        <div data-reveal-group className="border-t border-brand-ink/20">
          {sampleEvents.map((event) => (
            <article
              key={event.title}
              data-reveal-item
              className="group grid gap-5 border-b border-brand-ink/20 py-7 sm:grid-cols-[90px_190px_1fr_30px] sm:items-center"
            >
              <span className="font-editorial text-2xl italic">{event.date}</span>
              <div className="relative h-36 overflow-hidden bg-brand-charcoal sm:h-28">
                <img
                  src={event.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute bottom-2 left-2 bg-brand-ink/80 px-2 py-1 text-[8px] tracking-[0.16em] text-white">
                  EVENT PREVIEW
                </span>
              </div>
              <div>
                <span className="text-[9px] font-semibold tracking-[0.18em] text-brand-muted">{event.type}</span>
                <h3 className="mt-2 font-display text-2xl font-medium sm:text-3xl">{event.title}</h3>
              </div>
              <ArrowUpRight size={20} className="text-brand-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </article>
          ))}
        </div>
        <p className="mt-5 text-[10px] tracking-wide text-brand-muted">SAMPLE EVENT LISTINGS · DATES AND TITLES ARE PLACEHOLDERS</p>
      </Container>
    </Section>
  );
}

export function InsightsPreview() {
  return (
    <Section className="bg-brand-ivory py-24 sm:py-32">
      <Container size="wide">
        <div className="mb-12 flex items-end justify-between gap-5">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-brand-muted">NOTES, IDEAS & PERSPECTIVES</p>
            <h2 data-reveal-text className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">A mind in motion.</h2>
          </div>
          <Link to="/insights" className="hidden items-center gap-2 text-sm font-semibold sm:inline-flex">
            All insights <ArrowUpRight size={16} />
          </Link>
        </div>

        <div data-reveal-group className="grid gap-5 md:grid-cols-3">
          {sampleInsights.map((insight, index) => (
            <Link
              to="/insights"
              key={insight.title}
              data-reveal-item
              className="group flex min-h-[270px] flex-col justify-between border-t border-brand-ink/25 py-6 transition-colors hover:border-brand-gold"
            >
              <div className={`relative mb-7 overflow-hidden bg-brand-charcoal ${
                index === 1 ? "h-64 md:h-80" : "h-48 md:h-60"
              }`}>
                <img
                  src={insight.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/35 to-transparent" />
                <span className="absolute bottom-3 left-3 border border-white/40 px-2 py-1 text-[8px] tracking-[0.16em] text-white">
                  EDITORIAL PREVIEW
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-brand-muted">{insight.category}</span>
                <span className="font-editorial text-xl italic text-brand-muted">0{index + 1}</span>
              </div>
              <div>
                <h3 className="max-w-sm font-display text-2xl font-medium leading-tight tracking-tight group-hover:text-brand-muted sm:text-3xl">
                  {insight.title}
                </h3>
                <div className="mt-7 flex items-center justify-between text-[10px] tracking-[0.15em] text-brand-muted">
                  <span>{insight.read}</span>
                  <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-[10px] tracking-wide text-brand-muted">SAMPLE ARTICLE TITLES</p>
      </Container>
    </Section>
  );
}

export function BookingCTA() {
  return (
    <Section className="relative overflow-hidden bg-brand-gold py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-20 -top-36 size-[480px] rounded-full border border-brand-ink/15" />
      <div className="pointer-events-none absolute -right-5 -top-20 size-[350px] rounded-full border border-brand-ink/15" />
      <Container size="wide" className="relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-6 text-[10px] font-semibold tracking-[0.25em] text-brand-ink/60">START A CONVERSATION</p>
            <h2 data-reveal-text className="max-w-4xl font-display text-5xl font-semibold leading-[.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              Make room for a <span className="font-editorial font-normal italic">bigger idea.</span>
            </h2>
          </div>
          <Link
            to="/contact"
            data-button-tone="dark"
            className="site-button booking-cta-button inline-flex min-h-14 w-fit items-center gap-4 rounded-full px-7 text-sm font-semibold"
          >
            <span className="site-button__content">
              Book David <ArrowUpRight size={18} aria-hidden="true" data-button-arrow="up" />
            </span>
          </Link>
        </div>
        <div className="mt-16 flex items-center gap-3 border-t border-brand-ink/20 pt-5 text-xs text-brand-ink/60">
          <Lightbulb size={16} /> Good conversations can change what happens next.
          <ArrowDownRight className="ml-auto" size={18} />
        </div>
      </Container>
    </Section>
  );
}
