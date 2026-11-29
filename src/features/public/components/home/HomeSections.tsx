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
    slug: "the-courage-to-think-differently",
    excerpt: "Why meaningful leadership begins when we question the assumptions everyone else accepts.",
    title: "The courage to think differently",
    read: "5 MIN READ",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&q=85",
  },
  {
    category: "BUSINESS",
    slug: "progress-begins-with-better-questions",
    excerpt: "A fresh perspective on the questions that help businesses move beyond activity into progress.",
    title: "Progress begins with better questions",
    read: "4 MIN READ",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
  },
  {
    category: "PERSPECTIVE",
    slug: "what-does-meaningful-impact-look-like",
    excerpt: "Looking beyond visibility and success to understand the difference our work actually makes.",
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

const homeTestimonials = [
  {
    number: "01",
    name: "Sample Executive",
    role: "Chief Executive Officer",
    context: "LEADERSHIP & ORGANISATIONAL GROWTH",
    quote:
      "David has a rare ability to make complex leadership challenges feel clear, practical and actionable. Our team left with a stronger sense of direction.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=90",
    imageAlt: "Illustrative portrait of a sample business executive",
  },
  {
    number: "02",
    name: "Sample Founder",
    role: "Founder & Managing Director",
    context: "ENTREPRENEURSHIP & BUSINESS STRATEGY",
    quote:
      "The session challenged the way we think about growth. It was thoughtful, direct and grounded in the realities leaders face every day.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=90",
    imageAlt: "Illustrative portrait of a sample business founder",
  },
  {
    number: "03",
    name: "Sample Event Host",
    role: "Conference Director",
    context: "SPEAKING & AUDIENCE ENGAGEMENT",
    quote:
      "David brought energy and perspective to the room. The conversations continued long after the event ended.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=90",
    imageAlt: "Illustrative portrait of a sample conference host",
  },
];

export function TestimonialsPreview() {
  const [activeIndex, setActiveIndex] = useState(0);

  const quotePanelRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);

  const activeTestimonial =
    homeTestimonials[activeIndex] ?? homeTestimonials[0]!;

  useLayoutEffect(() => {
    const quotePanel = quotePanelRef.current;
    const portrait = portraitRef.current;

    if (!quotePanel) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    timeline.fromTo(
      quotePanel,
      {
        autoAlpha: 0,
        y: 20,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
      },
      0,
    );

    if (portrait) {
      timeline.fromTo(
        portrait,
        {
          autoAlpha: 0,
          scale: 1.07,
          clipPath: "inset(5% 5% 5% 5%)",
        },
        {
          autoAlpha: 1,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
        },
        0,
      );
    }

    return () => {
      timeline.kill();
      gsap.killTweensOf(quotePanel);

      if (portrait) {
        gsap.killTweensOf(portrait);
      }
    };
  }, [activeIndex]);

  return (
    <Section className="relative overflow-hidden bg-brand-ink py-24 text-brand-white sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-0 size-[480px] rounded-full bg-brand-gold/[0.07] blur-[140px]" />

      <Container size="wide">
        {/* Section introduction */}
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-gold">
              <Users size={14} />
              WORDS FROM THE ROOM
            </p>

            <h2
              data-reveal-text
              className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              The impact is best told by{" "}
              <span className="font-editorial font-normal italic text-brand-gold">
                those who experienced it.
              </span>
            </h2>
          </div>

          <Link
            to="/testimonials"
            className="inline-flex w-fit items-center gap-3 border-b border-white/30 pb-3 text-sm font-semibold text-white/80 transition-colors hover:border-brand-gold hover:text-brand-gold"
          >
            View all testimonials
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Testimonial selector */}
        <div className="sticky top-20 z-30 -mx-5 mb-10 grid grid-cols-3 border-y border-white/15 bg-brand-ink/95 px-5 backdrop-blur-md sm:mx-0 sm:mb-12 sm:px-0">
          {homeTestimonials.map((testimonial, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={testimonial.number}
                type="button"
                aria-pressed={isActive}
                aria-label={`Show testimonial ${testimonial.number}: ${testimonial.name}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={`group relative flex min-h-[76px] items-center justify-between gap-2 border-r border-white/10 px-2 py-4 text-left transition-colors duration-300 last:border-r-0 sm:min-h-[90px] sm:px-5 sm:py-5 sm:first:pl-0 sm:last:pr-0 ${
                  isActive
                    ? "text-white"
                    : "text-white/45 hover:text-white/80"
                }`}
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span
                    className={`font-editorial text-xl italic transition-colors ${
                      isActive ? "text-brand-gold" : "text-white/30"
                    }`}
                  >
                    {testimonial.number}
                  </span>

                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="truncate text-sm font-semibold">
                      {testimonial.name}
                    </span>

                    <span className="truncate text-[10px] tracking-wide text-white/40">
                      {testimonial.role}
                    </span>
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className={`shrink-0 transition-all duration-300 ${
                    isActive
                      ? "-translate-y-1 translate-x-1 text-brand-gold"
                      : "text-white/30 group-hover:-translate-y-1 group-hover:translate-x-1"
                  }`}
                />

                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-500 ${
                    isActive
                      ? "scale-x-100 bg-brand-gold"
                      : "scale-x-0 bg-white/20"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Featured testimonial */}
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_260px] lg:gap-16">
          <div
            ref={quotePanelRef}
            className="relative flex min-h-[380px] flex-col justify-between lg:min-h-[520px]"
          >
            <div>
              <span
                aria-hidden="true"
                className="block font-editorial text-[100px] leading-[0.7] text-brand-gold/50 sm:text-[140px]"
              >
                “
              </span>

              <p className="mb-5 text-[9px] font-semibold tracking-[0.2em] text-brand-gold">
                {activeTestimonial.context}
              </p>

              <blockquote
                aria-live="polite"
                className="max-w-3xl font-editorial text-3xl italic leading-[1.2] text-brand-white sm:text-4xl lg:text-[clamp(2.3rem,3.5vw,3.8rem)]"
              >
                {activeTestimonial.quote}
              </blockquote>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-white/15 pt-7">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-brand-gold/50 font-editorial text-xl italic text-brand-gold">
                {activeTestimonial.number}
              </div>

              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-white sm:text-lg">
                  {activeTestimonial.name}
                </p>

                <p className="mt-1 text-xs tracking-wide text-white/50">
                  {activeTestimonial.role}
                </p>
              </div>
            </div>
          </div>

          {/* Supporting portrait — intentionally secondary to the quote */}
          <div className="relative mx-auto w-full max-w-[220px] lg:ml-auto lg:mr-0">
            <div className="relative aspect-[4/5] max-h-[300px] overflow-hidden bg-brand-charcoal">
              <img
                key={activeTestimonial.number}
                ref={portraitRef}
                src={activeTestimonial.image}
                alt={activeTestimonial.imageAlt}
                loading="eager"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover grayscale-[15%]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-transparent to-brand-ink/10" />

              <div className="absolute left-6 top-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-white/50 font-editorial text-lg italic text-white">
                  {activeTestimonial.number}
                </span>

                <span className="text-[9px] font-semibold tracking-[0.2em] text-white/80">
                  A VOICE FROM THE ROOM
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[9px] font-semibold tracking-[0.22em] text-brand-gold">
                  DAVID CHEKWAS
                </p>

                <p className="mt-2 max-w-sm font-editorial text-lg italic leading-snug text-white sm:text-xl">
                  Conversations that stay with you.
                </p>
              </div>

              <div className="pointer-events-none absolute inset-0 border border-white/10" />
            </div>

            <div className="mt-4 flex items-center justify-between text-[9px] font-medium tracking-[0.18em] text-white/40">
              <span>ILLUSTRATIVE PORTRAIT</span>
              <span>0{activeIndex + 1} / 03</span>
            </div>
          </div>
        </div>

        <p className="mt-7 text-[9px] leading-relaxed tracking-wide text-white/35">
          ILLUSTRATIVE DEMO TESTIMONIALS AND STOCK PORTRAITS. THESE DO NOT
          REPRESENT ACTUAL CLIENT ENDORSEMENTS.
        </p>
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
  const animationRootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = animationRootRef.current;

    if (!root) return;

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>("[data-insight-card]"),
    );

    const images = Array.from(
      root.querySelectorAll<HTMLElement>("[data-insight-image]"),
    );

    if (!cards.length) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    let timeline: gsap.core.Timeline | undefined;

    const animate = () => {
      timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 36,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.16,
          clearProps: "transform,visibility,opacity",
        },
      );

      if (images.length) {
        timeline.fromTo(
          images,
          {
            scale: 1.12,
            clipPath: "inset(7% 5% 7% 5%)",
          },
          {
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.05,
        );
      }
    };

    if (!("IntersectionObserver" in window)) {
      animate();

      return () => {
        timeline?.kill();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      timeline?.kill();
      gsap.killTweensOf(cards);
      gsap.killTweensOf(images);
    };
  }, []);

  return (
    <Section className="overflow-hidden bg-brand-ivory py-24 sm:py-32">
      <Container size="wide">
        <div ref={animationRootRef} className="relative">
          <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-brand-muted">
                <span className="h-px w-8 bg-brand-gold" />
                NOTES, IDEAS & PERSPECTIVES
              </p>

              <h2
                data-reveal-text
                className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-brand-ink sm:text-5xl lg:text-7xl"
              >
                A mind in{" "}
                <span className="font-editorial font-normal italic">
                  motion.
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between lg:max-w-sm lg:flex-col lg:items-start">
              <p className="max-w-xs text-sm leading-6 text-brand-ink/60">
                Thoughts on leadership, business and the ideas that shape
                what comes next.
              </p>

              <Link
                to="/insights"
                className="group inline-flex shrink-0 items-center gap-3 border-b border-brand-ink/30 pb-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-gold hover:text-brand-muted"
              >
                Explore all insights
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="grid gap-9 lg:grid-cols-[1.12fr_.88fr] lg:gap-12">
            {sampleInsights.map((insight, index) => {
              const isFeatured = index === 0;

              return (
                <Link
                  to={`/insights/${insight.slug}`}
                  key={insight.slug}
                  data-insight-card
                  className={`group flex min-w-0 flex-col ${
                    isFeatured
                      ? "lg:row-span-2"
                      : "border-t border-brand-ink/20 pt-6"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-brand-charcoal ${
                      isFeatured
                        ? "aspect-[5/4] sm:aspect-[16/10] lg:aspect-[4/5]"
                        : "aspect-[16/9] sm:aspect-[2/1]"
                    }`}
                  >
                    <img
                      data-insight-image
                      src={insight.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/65 via-transparent to-brand-ink/5" />

                    <span className="absolute left-4 top-4 border border-white/50 bg-brand-ink/20 px-3 py-2 text-[8px] font-semibold tracking-[0.18em] text-white backdrop-blur-sm sm:left-5 sm:top-5">
                      {isFeatured ? "FEATURED THINKING" : "FROM THE JOURNAL"}
                    </span>

                    <span className="absolute bottom-4 right-4 font-editorial text-3xl italic text-white/80 sm:bottom-6 sm:right-6 sm:text-4xl">
                      0{index + 1}
                    </span>
                  </div>

                  <div
                    className={`flex items-center justify-between gap-4 ${
                      isFeatured ? "mt-6" : "mt-5"
                    }`}
                  >
                    <span className="text-[9px] font-bold tracking-[0.2em] text-brand-muted sm:text-[10px]">
                      {insight.category}
                    </span>

                    <span className="text-[9px] font-medium tracking-[0.15em] text-brand-muted">
                      {insight.read}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-5">
                    <div className="min-w-0">
                      <h3
                        className={`font-display font-medium leading-[1.08] tracking-tight text-brand-ink transition-colors duration-300 group-hover:text-brand-muted ${
                          isFeatured
                            ? "max-w-xl text-3xl sm:text-4xl lg:text-5xl"
                            : "max-w-lg text-2xl sm:text-3xl"
                        }`}
                      >
                        {insight.title}
                      </h3>

                      <p
                        className={`mt-3 max-w-lg text-sm leading-6 text-brand-ink/60 ${
                          isFeatured ? "sm:text-base sm:leading-7" : ""
                        }`}
                      >
                        {insight.excerpt}
                      </p>
                    </div>

                    <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-ink/20 text-brand-ink transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-brand-gold group-hover:bg-brand-gold">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-brand-ink/20 pt-5 text-[9px] font-medium tracking-[0.16em] text-brand-muted sm:flex-row sm:items-center sm:justify-between">
            <span>LEADERSHIP · BUSINESS · PERSPECTIVE</span>
            <span>ILLUSTRATIVE DEMO ARTICLES</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function BookingCTA() {
  const animationRootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = animationRootRef.current;

    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const kicker = root.querySelector("[data-booking-kicker]");
    const headlineLines = root.querySelectorAll(
      "[data-booking-line]",
    );
    const orbit = root.querySelector("[data-booking-orbit]");
    const rings = root.querySelectorAll("[data-booking-ring]");
    const supportingCopy = root.querySelector(
      "[data-booking-copy]",
    );
    const action = root.querySelector("[data-booking-action]");
    const footerNote = root.querySelector(
      "[data-booking-note]",
    );

    const timeline = gsap.timeline({
      paused: true,
      defaults: {
        ease: "power3.out",
      },
    });

    timeline.fromTo(
      orbit,
      {
        scale: 0.82,
        rotation: -12,
        autoAlpha: 0,
      },
      {
        scale: 1,
        rotation: 0,
        autoAlpha: 1,
        duration: 1.8,
        ease: "power2.out",
      },
      0,
    );

    timeline.fromTo(
      kicker,
      {
        y: 15,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
      },
      0.2,
    );

    timeline.fromTo(
      headlineLines,
      {
        yPercent: 115,
        autoAlpha: 0,
      },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: 1.15,
        stagger: 0.16,
        ease: "power4.out",
      },
      0.35,
    );

    timeline.fromTo(
      supportingCopy,
      {
        y: 20,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
      },
      0.95,
    );

    timeline.fromTo(
      action,
      {
        y: 24,
        scale: 0.96,
        autoAlpha: 0,
      },
      {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.85,
        ease: "back.out(1.4)",
      },
      1.1,
    );

    timeline.fromTo(
      footerNote,
      {
        y: 12,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
      },
      1.35,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          timeline.play();
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      },
    );

    observer.observe(root);

    const orbitMotion = gsap.to(rings, {
      rotation: (index: number) => (index % 2 === 0 ? 360 : -360),
      duration: (index: number) => 55 + index * 12,
      repeat: -1,
      ease: "none",
      paused: true,
    });

    timeline.eventCallback("onComplete", () => {
      orbitMotion.play();
    });

    return () => {
      observer.disconnect();
      timeline.kill();
      orbitMotion.kill();
    };
  }, []);

  return (
    <Section className="relative isolate flex min-h-[82svh] items-center justify-center overflow-hidden bg-brand-gold px-6 py-24 text-brand-ink sm:min-h-[90svh] sm:px-10 sm:py-28 lg:min-h-[100svh]">
      <div
        ref={animationRootRef}
        className="relative flex w-full flex-col items-center justify-center text-center"
      >
        {/* Concentric orbital composition */}
        <div
          data-booking-orbit
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[125vw] max-w-[1050px] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            data-booking-ring
            className="absolute inset-0 rounded-full border border-brand-ink/20"
          >
            <span className="absolute left-[19%] top-[14%] size-2 rounded-full bg-brand-ink/70" />
          </div>

          <div
            data-booking-ring
            className="absolute inset-[9%] rounded-full border border-brand-ink/15"
          >
            <span className="absolute right-[13%] top-[28%] size-1.5 rounded-full bg-brand-ink/60" />
          </div>

          <div
            data-booking-ring
            className="absolute inset-[19%] rounded-full border border-brand-ink/10"
          >
            <span className="absolute bottom-[14%] left-[22%] size-1.5 rounded-full bg-brand-ink/50" />
          </div>
        </div>

        {/* Main editorial message */}
        <div className="relative z-10 flex w-full flex-col items-center">
          <p
            data-booking-kicker
            className="mb-9 flex items-center gap-3 text-[9px] font-semibold tracking-[0.25em] text-brand-ink/65 sm:text-[10px]"
          >
            <span className="h-px w-7 bg-brand-ink/50" />
            THE NEXT CONVERSATION STARTS HERE
            <span className="h-px w-7 bg-brand-ink/50" />
          </p>

          <h2
            className="max-w-6xl font-display text-[clamp(3.5rem,10.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
            aria-label="Bring your next big idea to the stage."
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span
                data-booking-line
                className="block"
              >
                Bring your next
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.08em]">
              <span
                data-booking-line
                className="block font-editorial font-normal italic tracking-[-0.055em]"
              >
                big idea to the stage.
              </span>
            </span>
          </h2>

          <p
            data-booking-copy
            className="mx-auto mt-8 max-w-md text-sm leading-7 text-brand-ink/65 sm:mt-10 sm:text-base"
          >
            Give your audience a fresh perspective on leadership,
            business and the possibilities ahead.
          </p>

          <Link
            to="/contact"
            data-button-tone="dark"
            data-booking-action
            className="site-button booking-cta-button group mt-9 inline-flex min-h-14 items-center justify-center gap-4 rounded-full px-8 text-sm font-semibold"
          >
            <span className="site-button__content">
              Bring David to your stage
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                data-button-arrow="up"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </Link>

          <div
            data-booking-note
            className="mt-16 flex w-full max-w-5xl flex-col items-center justify-between gap-4 border-t border-brand-ink/20 pt-5 text-[9px] font-medium tracking-[0.18em] text-brand-ink/55 sm:flex-row sm:text-[10px]"
          >
            <span>DAVID CHEKWAS</span>
            <span>LEADERSHIP · BUSINESS · GROWTH</span>
            <span>LET'S MAKE IT MATTER.</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
