import { Fragment, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AboutTimeline } from "../components/about/AboutTimeline";
import { useAboutPageAnimations } from "../hooks/useAboutPageAnimations";
import { useLiteDevice } from "../../../shared/hooks/useLiteDevice";

const disciplines = [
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
];

const beliefs = [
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
];

/** Words that light up one by one as you scroll (desktop), or fade in as one block (phones). */
function ScrubWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span data-ab-word className="inline-block">
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);
  const lite = useLiteDevice();

  useAboutPageAnimations(pageRef, lite);

  return (
    <main ref={pageRef} className="overflow-x-clip bg-[#F5F2EB] text-[#111111]">
      {/* HERO */}
      <section data-ab-hero className="relative overflow-hidden bg-[#F5F2EB]">
        <div className="mx-auto grid min-h-[92svh] max-w-[1600px] items-center gap-16 px-6 pb-20 pt-14 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-16">
          <div className="relative z-10">
            <p
              data-ab-reveal
              className="mb-9 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8D6A2D]"
            >
              <span className="h-px w-8 bg-[#8D6A2D]" />
              The person behind the perspective
            </p>

            <div className="overflow-hidden pb-[0.04em]">
              <p
                data-ab-hero-line
                className="text-[clamp(3.4rem,9vw,9.5rem)] font-medium leading-[0.84] tracking-[-0.085em]"
              >
                I am David.
              </p>
            </div>
            <div className="mt-2 overflow-hidden pb-[0.04em]">
              <p
                data-ab-hero-line
                className="font-serif text-[clamp(3rem,8vw,8.5rem)] italic leading-[0.92] tracking-[-0.075em] text-[#9A7539]"
              >
                I think bigger.
              </p>
            </div>
            <div className="mt-2 overflow-hidden pb-[0.04em]">
              <p
                data-ab-hero-line
                className="text-[clamp(2.8rem,7.4vw,7.8rem)] font-medium leading-[0.92] tracking-[-0.08em]"
              >
                I build forward.
              </p>
            </div>

            <div data-ab-hero-copy className="mt-12 max-w-xl">
              <p className="text-base leading-8 text-black/60 sm:text-lg">
                I am an entrepreneur, business strategist and speaker
                interested in one enduring question: what becomes possible
                when we challenge the way things have always been done?
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <Link
                  to="/speaking"
                  className="group inline-flex items-center gap-3 border-b border-[#111111] pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-[#9A7539] hover:text-[#9A7539]"
                >
                  Explore my work
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href="#my-story"
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/45 transition-colors hover:text-[#9A7539]"
                >
                  The story so far
                </a>
              </div>
            </div>
          </div>

          {/* Portrait in an arch, inside a slow gold orbit */}
          <div
            data-ab-portrait
            className="relative mx-auto w-full max-w-[460px] lg:ml-auto"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[128%] -translate-x-1/2 -translate-y-1/2"
            >
              <div
                data-ab-ring
                className="absolute inset-0 rounded-full border border-[#9A7539]/30"
              >
                <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6A84B]" />
              </div>
              <div
                data-ab-ring
                className="absolute inset-[13%] rounded-full border border-[#111111]/10"
              >
                <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#9A7539]/70" />
              </div>
            </div>

            <div
              data-ab-portrait-frame
              className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-[#D8D0C1]"
            >
              <img
                data-ab-portrait-img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1100&q=85"
                alt="Portrait of David Chekwas"
                className="h-full w-full object-cover object-center"
                fetchPriority="high"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44">
        <div className="mx-auto max-w-[1440px]">
          <p
            data-ab-reveal
            className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#9A7539]"
          >
            <span className="h-px w-8 bg-[#9A7539]" />
            Beyond the biography
          </p>

          <h2
            data-ab-scrub
            className="max-w-6xl text-[clamp(2.4rem,6vw,6.2rem)] font-medium leading-[1] tracking-[-0.075em]"
          >
            <ScrubWords text="I have always been drawn to the space between" />
            <span className="font-serif font-normal italic text-[#9A7539]">
              <ScrubWords text="what is" />
            </span>
            <ScrubWords text="and what could be." />
          </h2>

          <div
            data-ab-reveal
            className="mt-14 grid gap-9 border-t border-black/10 pt-9 sm:grid-cols-2 lg:max-w-4xl"
          >
            <p className="text-sm leading-8 text-black/55 sm:text-base">
              That curiosity has shaped how I approach entrepreneurship,
              leadership and strategy. I enjoy exploring difficult questions,
              connecting ideas and looking for the opportunity hidden inside a
              challenge.
            </p>
            <p className="text-sm leading-8 text-black/55 sm:text-base">
              I do not believe meaningful progress comes from simply doing
              more. I believe it comes from understanding what matters, making
              deliberate choices and having the courage to build something
              better.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <AboutTimeline lite={lite} />

      {/* ROLES */}
      <section className="bg-[#F5F2EB] px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p
                data-ab-reveal
                className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#9A7539]"
              >
                <span className="h-px w-8 bg-[#9A7539]" />
                What I bring to the table
              </p>
              <h2
                data-ab-heading
                className="text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.08em]"
              >
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-ab-line className="block">
                    Different roles.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span
                    data-ab-line
                    className="block font-serif font-normal italic text-[#9A7539]"
                  >
                    One direction.
                  </span>
                </span>
              </h2>
            </div>

            <p
              data-ab-reveal
              className="max-w-xl text-base leading-8 text-black/55 lg:justify-self-end"
            >
              My work sits at the intersection of ideas, people and execution.
              Each discipline gives me a different way to help individuals and
              organisations move from intention to meaningful progress.
            </p>
          </div>

          <div data-ab-roles className="mt-20 border-t border-black/15">
            {disciplines.map((item) => (
              <article
                key={item.number}
                data-ab-discipline
                className="group relative grid gap-5 border-b border-black/15 py-9 transition-colors duration-500 hover:bg-white/60 sm:grid-cols-[70px_0.8fr_1fr] sm:items-center sm:px-4 sm:py-11"
              >
                <span className="text-[10px] tracking-[0.2em] text-[#9A7539]">
                  {item.number}
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.05em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between gap-5">
                  <p className="max-w-lg text-sm leading-7 text-black/50">
                    {item.text}
                  </p>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="hidden shrink-0 -translate-x-2 translate-y-2 text-[#9A7539] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 lg:block"
                  />
                </div>

                {/* Gold line that draws itself under the row on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-[-1px] hidden h-px origin-left scale-x-0 bg-[#D6A84B] transition-transform duration-700 ease-out group-hover:scale-x-100 lg:block"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section
        data-ab-philosophy
        className="relative isolate overflow-hidden bg-[#D6A84B] px-6 py-28 sm:px-10 sm:py-36 lg:flex lg:min-h-[90svh] lg:items-center lg:px-16 lg:py-40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[135vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 lg:left-[76%]"
        >
          <div
            data-ab-orbit-ring
            className="absolute inset-0 rounded-full border border-[#111111]/20"
          >
            <span className="absolute left-[19%] top-[14%] size-2 rounded-full bg-[#111111]/70" />
          </div>
          <div
            data-ab-orbit-ring
            className="absolute inset-[11%] rounded-full border border-[#111111]/15"
          >
            <span className="absolute right-[13%] top-[28%] size-1.5 rounded-full bg-[#111111]/60" />
          </div>
          <div
            data-ab-orbit-ring
            className="absolute inset-[24%] rounded-full border border-[#111111]/10"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <p
            data-ab-reveal
            className="mb-12 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-black/55"
          >
            <span className="h-px w-8 bg-black/50" />
            A few things I believe
          </p>

          <h2
            data-ab-scrub
            className="max-w-6xl text-[clamp(2.8rem,7.5vw,8rem)] font-medium leading-[0.95] tracking-[-0.08em]"
          >
            <ScrubWords text="Progress starts when we become willing to question" />
            <span className="font-serif font-normal italic">
              <ScrubWords text="familiar answers." />
            </span>
          </h2>

          <div className="mt-20 grid gap-10 border-t border-black/20 pt-9 sm:grid-cols-3">
            {beliefs.map((belief) => (
              <div key={belief.title} data-ab-belief>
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
      <section
        data-ab-closing
        className="relative isolate overflow-hidden bg-[#111111] px-6 py-32 text-[#F5F2EB] sm:px-10 sm:py-44 lg:px-16 lg:py-52"
      >
        <div
          data-ab-closing-orbit
          aria-hidden="true"
          className="pointer-events-none absolute -right-[22rem] -top-[25rem] size-[65rem] rounded-full border border-[#D6A84B]/10"
        >
          <div className="absolute inset-[12%] rounded-full border border-[#D6A84B]/10" />
          <div className="absolute inset-[24%] rounded-full border border-[#D6A84B]/10" />
          <span className="absolute left-[25%] top-[14%] size-2 rounded-full bg-[#D6A84B]/45" />
        </div>

        <div className="relative mx-auto max-w-[1440px]">
          <h2 className="text-[clamp(3.2rem,9vw,9.5rem)] font-medium leading-[0.88] tracking-[-0.085em]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-ab-closing-line className="block">
                Good ideas
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span
                data-ab-closing-line
                className="block font-serif font-normal italic tracking-[-0.08em] text-[#D6A84B]"
              >
                deserve to go further.
              </span>
            </span>
          </h2>

          <div className="mt-16 flex flex-col gap-10 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p
              data-ab-reveal
              className="max-w-md text-sm leading-8 text-white/50"
            >
              Whether you are planning an event, exploring a collaboration or
              starting a conversation about what comes next, I would like to
              hear from you.
            </p>

            <div data-ab-magnet-zone className="-m-6 w-fit p-6">
              <div data-ab-magnet className="w-fit">
                <Link
                  to="/contact"
                  data-button-tone="gold"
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
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}