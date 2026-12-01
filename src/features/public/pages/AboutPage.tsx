import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AboutTimeline } from "../components/about/AboutTimeline";
import "./../components/about/AboutTimeline.css";
import { useAboutPageAnimations } from "../hooks/useAboutPageAnimations";

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useAboutPageAnimations(pageRef);

  return (
    <main ref={pageRef} className="bg-[#F5F2EB] text-[#111111]">
      {/* HERO */}
      <section className="relative min-h-[90svh] overflow-hidden bg-[#F5F2EB]">
        <div className="mx-auto grid min-h-[90svh] max-w-[1600px] items-center gap-12 px-6 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:pb-24 lg:pt-10">
          <div className="relative z-10">
            <p className="mb-9 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8D6A2D]">
              The person behind the perspective
            </p>

            <div className="overflow-hidden">
              <p
                className="text-[clamp(3.7rem,9vw,9.5rem)] font-medium leading-[0.82] tracking-[-0.085em]"
                data-about-hero-line
              >
                I am David.
              </p>
            </div>

            <div className="mt-2 overflow-hidden">
              <p
                className="font-serif text-[clamp(3.3rem,8vw,8.5rem)] italic leading-[0.9] tracking-[-0.075em] text-[#9A7539]"
                data-about-hero-line
              >
                I think bigger.
              </p>
            </div>

            <div className="mt-2 overflow-hidden">
              <p
                className="text-[clamp(3.1rem,7.4vw,7.8rem)] font-medium leading-[0.9] tracking-[-0.08em]"
                data-about-hero-line
              >
                I build forward.
              </p>
            </div>

            <div className="mt-12 max-w-xl" data-about-reveal>
              <p className="text-base leading-8 text-black/60 sm:text-lg">
                I am an entrepreneur, business strategist and speaker
                interested in one enduring question: what becomes possible
                when we challenge the way things have always been done?
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-7">
                <Link
                  to="/speaking"
                  className="group inline-flex items-center gap-3 border-b border-[#111111] pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-[#9A7539] hover:text-[#9A7539]"
                >
                  Explore my work
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <a
                  href="#my-story"
                  className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-black/45 transition-colors hover:text-[#9A7539]"
                >
                  The story so far
                  <ArrowDown size={14} />
                </a>
              </div>
            </div>
          </div>

          <div
            className="relative mx-auto w-full max-w-[590px] lg:ml-auto lg:h-[min(68svh,680px)]"
            data-about-hero-image
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#D8D0C1] lg:aspect-auto lg:h-full">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1300&q=90"
                alt="Portrait representing David Chekwas"
                className="h-full w-full object-cover object-center"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-white/65">
                    The bigger picture
                  </p>
                  <p className="mt-2 font-serif text-2xl italic">
                    Think beyond the obvious.
                  </p>
                </div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
                  DC / 01
                </span>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden h-28 w-28 border border-[#9A7539]/50 sm:block" />
            <div className="absolute -right-5 -top-5 hidden h-24 w-24 bg-[#D6A84B] sm:block" />
          </div>
        </div>

        <div className="absolute bottom-7 left-6 hidden text-[9px] uppercase tracking-[0.25em] text-black/35 lg:block">
          Entrepreneur / Strategist / Speaker
        </div>
        <div className="absolute bottom-7 right-6 hidden text-[9px] uppercase tracking-[0.25em] text-black/35 lg:block">
          01 — Introduction
        </div>
      </section>

      {/* PERSONAL INTRODUCTION */}
      <section
        data-about-intro
        className="relative isolate overflow-hidden bg-white px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-20 select-none font-serif text-[24rem] leading-none tracking-[-0.12em] text-[#F5F2EB]/80"
        >
          01
        </div>

        <div className="relative mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
          <div className="relative" data-about-intro-aside>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#9A7539]">
              <span className="h-px w-8 bg-[#9A7539]" />
              Beyond the biography
            </p>

            <p className="mt-8 max-w-xs text-sm leading-8 text-black/45">
              I am interested in what drives people, what moves businesses
              forward and what happens when ambition meets intentional action.
            </p>

            <div className="mt-14 hidden items-center gap-4 lg:flex">
              <div className="relative flex size-16 items-center justify-center rounded-full border border-[#9A7539]/30">
                <span className="size-2 rounded-full bg-[#D6A84B]" />
                <span className="absolute inset-2 rounded-full border border-[#9A7539]/20" />
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-black/35">
                  A way of thinking
                </p>
                <p className="mt-1 font-serif text-lg italic text-[#9A7539]">
                  Always becoming.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2
              className="max-w-5xl text-[clamp(2.8rem,6vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.075em]"
              data-about-intro-heading
            >
              I have always been drawn to the space between
              <span className="font-serif italic font-normal text-[#9A7539]">
                {" "}what is
              </span>
              {" "}and what could be.
            </h2>

            <div className="mt-12 grid gap-9 border-t border-black/10 pt-8 sm:grid-cols-2">
              <p
                className="text-sm leading-8 text-black/55"
                data-about-intro-copy
              >
                That curiosity has shaped how I approach entrepreneurship,
                leadership and strategy. I enjoy exploring difficult
                questions, connecting ideas and looking for the opportunity
                hidden inside a challenge.
              </p>

              <p
                className="text-sm leading-8 text-black/55"
                data-about-intro-copy
              >
                I do not believe meaningful progress comes from simply doing
                more. I believe it comes from understanding what matters,
                making deliberate choices and having the courage to build
                something better.
              </p>
            </div>

            <div
              className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-black/10 pt-7"
              data-about-intro-values
            >
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-black/40">
                Curiosity
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A7539]">
                Clarity
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-black/40">
                Intentional action
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE TIMELINE */}

            {/* SIGNATURE TIMELINE */}
      <div id="my-story">
        <AboutTimeline />
      </div>

      {/* PROFESSIONAL IDENTITY */}
      <section className="relative overflow-hidden bg-[#F5F2EB] px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#9A7539]">
                <span className="h-px w-8 bg-[#9A7539]" />
                What I bring to the table
              </p>

              <h2
                className="max-w-2xl text-[clamp(3.2rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.08em]"
                data-about-heading
              >
                Different roles.
                <br />
                <span className="font-serif italic font-normal text-[#9A7539]">
                  One direction.
                </span>
              </h2>
            </div>

            <p
              className="max-w-xl text-base leading-8 text-black/55 lg:justify-self-end"
              data-about-reveal
            >
              My work sits at the intersection of ideas, people and execution.
              Each discipline gives me a different way to help individuals
              and organisations move from intention to meaningful progress.
            </p>
          </div>

          <div className="mt-20 border-t border-black/15">
            {[
              {
                number: "01",
                title: "Entrepreneurship",
                text: "Turning observations into opportunities, and opportunities into things that create value.",
              },
              {
                number: "02",
                title: "Business strategy",
                text: "Finding clarity in complexity, asking better questions and making decisions with direction.",
              },
              {
                number: "03",
                title: "Leadership",
                text: "Understanding the people behind the work and creating the conditions for them to do their best.",
              },
              {
                number: "04",
                title: "Speaking",
                text: "Starting conversations that challenge assumptions and give audiences a fresh perspective.",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="group relative grid gap-5 overflow-hidden border-b border-black/15 py-9 transition-colors duration-500 hover:bg-white/60 sm:grid-cols-[70px_0.8fr_1fr] sm:items-center sm:py-11 sm:px-4"
                data-about-discipline
              >
                <span className="text-[10px] tracking-[0.2em] text-[#9A7539]">
                  {item.number}
                </span>

                <h3
                  className="text-2xl font-medium tracking-[-0.05em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl"
                  data-about-discipline-title
                >
                  {item.title}
                </h3>

                <div className="flex items-center justify-between gap-5">
                  <p className="max-w-lg text-sm leading-7 text-black/50">
                    {item.text}
                  </p>

                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-[#9A7539] opacity-0 -translate-x-2 translate-y-2 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAL PHILOSOPHY */}
      <section
        data-about-philosophy
        className="relative isolate min-h-[90svh] overflow-hidden bg-[#D6A84B] px-6 py-28 sm:px-10 sm:py-36 lg:flex lg:items-center lg:px-16 lg:py-40"
      >
        {/* Concentric orbital background */}
        <div
          data-about-orbit
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[135vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 lg:left-[76%]"
        >
          <div
            data-about-orbit-ring
            className="absolute inset-0 rounded-full border border-[#111111]/20"
          >
            <span className="absolute left-[19%] top-[14%] size-2 rounded-full bg-[#111111]/70" />
          </div>

          <div
            data-about-orbit-ring
            className="absolute inset-[10%] rounded-full border border-[#111111]/15"
          >
            <span className="absolute right-[13%] top-[28%] size-1.5 rounded-full bg-[#111111]/60" />
          </div>

          <div
            data-about-orbit-ring
            className="absolute inset-[20%] rounded-full border border-[#111111]/15"
          >
            <span className="absolute bottom-[14%] left-[22%] size-1.5 rounded-full bg-[#111111]/55" />
          </div>

          <div
            className="absolute inset-[34%] rounded-full border border-[#111111]/10"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <p
            className="mb-12 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-black/55"
            data-about-philosophy-kicker
          >
            <span className="h-px w-8 bg-black/50" />
            A few things I believe
          </p>

          <h2
            className="max-w-6xl text-[clamp(3rem,7.5vw,8rem)] font-medium leading-[0.95] tracking-[-0.08em]"
            data-about-philosophy-heading
          >
            Progress starts when we become willing to question
            <span className="font-serif italic font-normal">
              {" "}familiar answers.
            </span>
          </h2>

          <div className="mt-20 grid gap-10 border-t border-black/20 pt-9 sm:grid-cols-3">
            {[
              {
                title: "Stay curious.",
                text: "The moment we stop asking questions, we limit the possibilities we can see.",
              },
              {
                title: "Think long term.",
                text: "Meaningful work requires patience, perspective and decisions that outlive the moment.",
              },
              {
                title: "Build with people.",
                text: "Ideas may begin with one person, but lasting progress is rarely achieved alone.",
              },
            ].map((belief) => (
              <div key={belief.title} data-about-belief>
                <h3 className="text-2xl font-medium tracking-[-0.05em]">
                  {belief.title}
                </h3>
                <p className="mt-5 max-w-sm text-sm leading-7 text-black/60">
                  {belief.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="relative isolate overflow-hidden bg-[#111111] px-6 py-32 text-[#F5F2EB] sm:px-10 sm:py-44 lg:px-16 lg:py-52">
        <div
          data-about-closing-orbit
          aria-hidden="true"
          className="pointer-events-none absolute -right-[22rem] -top-[25rem] size-[65rem] rounded-full border border-[#D6A84B]/10"
        >
          <div className="absolute inset-[12%] rounded-full border border-[#D6A84B]/10" />
          <div className="absolute inset-[24%] rounded-full border border-[#D6A84B]/10" />
          <span className="absolute left-[25%] top-[14%] size-2 rounded-full bg-[#D6A84B]/45" />
        </div>

        <div className="relative mx-auto max-w-[1440px]">
          <p className="mb-10 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D6A84B]">
            The next chapter
          </p>

          <div className="overflow-hidden">
            <h2
              className="max-w-6xl text-[clamp(3.5rem,9vw,9.5rem)] font-medium leading-[0.85] tracking-[-0.085em]"
              data-about-closing-line
            >
              Good ideas
            </h2>
          </div>

          <div className="overflow-hidden">
            <h2
              className="mt-2 max-w-6xl font-serif text-[clamp(3.5rem,9vw,9.5rem)] italic leading-[0.9] tracking-[-0.08em] text-[#D6A84B]"
              data-about-closing-line
            >
              deserve to go further.
            </h2>
          </div>

          <div className="mt-16 flex flex-col gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <p
              className="max-w-md text-sm leading-8 text-white/50"
              data-about-closing-copy
            >
              Whether you are planning an event, exploring a collaboration or
              starting a conversation about what comes next, I would like to
              hear from you.
            </p>

            <Link
              to="/contact"
              data-about-closing-action
              className="group inline-flex w-fit items-center gap-5 border-b border-[#D6A84B] pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6A84B] transition-colors hover:text-white"
            >
              Start a conversation
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

          </main>
  );
}
