import { aboutTimeline } from "../../data/aboutTimeline";

export function AboutTimeline({ lite }: { lite: boolean }) {
  const total = aboutTimeline.length;
  const first = aboutTimeline[0];

  return (
    <section
      id="my-story"
      data-ab-timeline
      aria-labelledby="about-timeline-heading"
      className="relative bg-[#111111] text-[#F5F2EB]"
    >
      <div className="mx-auto max-w-[1600px] px-6 pt-28 sm:px-10 sm:pt-36 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p
              data-ab-reveal
              className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D6A84B]"
            >
              <span className="h-px w-8 bg-[#D6A84B]" />
              A life in chapters
            </p>
            <h2
              id="about-timeline-heading"
              data-ab-heading
              className="text-[clamp(3.2rem,8vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.075em]"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-ab-line className="block">
                  Every chapter
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-ab-line
                  className="block font-serif font-normal italic text-[#D6A84B]"
                >
                  changed the view.
                </span>
              </span>
            </h2>
          </div>

          <p
            data-ab-reveal
            className="max-w-md text-base leading-8 text-white/55 sm:text-lg lg:justify-self-end"
          >
            I did not arrive here in a straight line. There were questions,
            experiments, unexpected lessons and moments that changed how I
            understood the world. This is how the pieces came together.
          </p>
        </div>
      </div>

      {lite ? (
        /* PHONES AND TABLETS: a plain vertical story */
        <ol className="mx-auto max-w-[1600px] px-6 pb-24 pt-16 sm:px-10">
          {aboutTimeline.map((milestone, index) => (
            <li
              key={milestone.year}
              data-ab-lite
              className="border-t border-white/10 py-12 sm:grid sm:grid-cols-2 sm:items-center sm:gap-12"
            >
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-medium tracking-[-0.07em] text-[#D6A84B] sm:text-6xl">
                    {milestone.year}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Age {milestone.age}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                  {milestone.chapter}
                </p>
                <h3 className="mt-3 max-w-xl text-3xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-4xl">
                  {milestone.title}
                </h3>
                <p className="mt-5 max-w-lg text-sm leading-8 text-white/55 sm:text-base">
                  {milestone.description}
                </p>
                <blockquote className="mt-6 max-w-lg border-l border-[#D6A84B] pl-5 font-serif text-lg italic leading-7 text-[#D6A84B]/90">
                  “{milestone.reflection}”
                </blockquote>
              </div>

              <figure className="mt-8 overflow-hidden bg-[#1c1b19] sm:mt-0">
                <img
                  src={milestone.image}
                  alt={milestone.imageAlt}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: milestone.imagePosition ?? "center" }}
                />
              </figure>
            </li>
          ))}
        </ol>
      ) : (
        /* DESKTOP: pinned, one chapter at a time */
        <div
          data-ab-stage
          className="relative mt-12 flex h-[100svh] min-h-[640px] flex-col overflow-hidden"
        >
          {/* Giant outline year that rolls between chapters */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span
              data-ab-year
              className="font-display text-[clamp(14rem,32vw,34rem)] font-semibold leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(214,168,75,0.22)]"
            >
              {first?.year}
            </span>
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-16 px-16 pb-4 pt-24 lg:grid-cols-[1fr_0.85fr]">
            {/* Copy: all chapters share one cell, the hook swaps them */}
            <div className="grid">
              {aboutTimeline.map((milestone, index) => (
                <article
                  key={milestone.year}
                  data-ab-copy
                  data-year={milestone.year}
                  aria-hidden={index !== 0}
                  className="max-w-xl"
                  style={{
                    gridArea: "1 / 1",
                    visibility: index === 0 ? "visible" : "hidden",
                  }}
                >
                  <p className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D6A84B]">
                    {milestone.chapter}
                    <span className="h-px w-8 bg-[#D6A84B]/50" />
                    <span className="text-white/40">Age {milestone.age}</span>
                  </p>
                  <h3 className="mt-6 text-[clamp(2.4rem,4vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.06em]">
                    {milestone.title}
                  </h3>
                  <p className="mt-6 text-base leading-8 text-white/55">
                    {milestone.description}
                  </p>
                  <blockquote className="mt-8 border-l border-[#D6A84B] pl-6 font-serif text-xl italic leading-8 text-[#D6A84B]/90">
                    “{milestone.reflection}”
                  </blockquote>
                </article>
              ))}
            </div>

            {/* Images */}
            <div className="grid justify-items-end">
              {aboutTimeline.map((milestone, index) => (
                <div
                  key={milestone.year}
                  data-ab-visual
                  style={{
                    gridArea: "1 / 1",
                    visibility: index === 0 ? "visible" : "hidden",
                  }}
                >
                  <div
                    data-ab-frame
                    className="relative aspect-[4/5] h-[min(60svh,600px)] overflow-hidden bg-[#1c1b19]"
                  >
                    <img
                      src={milestone.image}
                      alt={milestone.imageAlt}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: milestone.imagePosition ?? "center" }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Year rail: fills as you go, and every year is clickable */}
          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-16 pb-10">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute top-[5px] h-px bg-white/15"
                style={{ left: `${50 / total}%`, right: `${50 / total}%` }}
              >
                <div
                  data-ab-bar
                  className="h-full origin-left scale-x-0 bg-[#D6A84B]"
                />
              </div>

              <div
                className="relative grid"
                style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
              >
                {aboutTimeline.map((milestone, index) => (
                  <button
                    key={milestone.year}
                    type="button"
                    data-ab-marker
                    aria-label={`${milestone.year}: ${milestone.chapter}`}
                    aria-current={index === 0 ? "step" : undefined}
                    className="group flex flex-col items-center gap-3 [&[aria-current=step]_[data-dot]]:scale-150 [&[aria-current=step]_[data-dot]]:bg-[#D6A84B] [&[aria-current=step]_[data-yr]]:text-[#D6A84B]"
                  >
                    <span
                      data-dot
                      className="size-[11px] rounded-full bg-[#3a3935] transition-all duration-300 group-hover:bg-white/60"
                    />
                    <span
                      data-yr
                      className="text-[10px] font-semibold tabular-nums tracking-[0.18em] text-white/35 transition-colors duration-300 group-hover:text-white/70"
                    >
                      {milestone.year}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {lite && <div className="h-4" />}
    </section>
  );
}