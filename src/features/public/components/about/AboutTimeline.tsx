import { aboutTimeline } from "../../data/aboutTimeline";

export function AboutTimeline() {
  return (
    <section
      className="about-timeline-section relative bg-[#111111] text-[#F5F2EB]"
      aria-labelledby="about-timeline-heading"
      data-about-timeline
    >
      <div className="mx-auto max-w-[1600px] px-6 pb-20 pt-28 sm:px-10 sm:pt-36 lg:px-16">
        <div className="about-timeline-intro mb-16 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D6A84B]">
              A life in chapters
            </p>

            <h2
              id="about-timeline-heading"
              className="max-w-4xl text-[clamp(3.5rem,8vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.075em]"
              data-about-heading
            >
              Every chapter
              <br />
              <span className="font-serif italic font-normal text-[#D6A84B]">
                changed the view.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-base leading-8 text-white/55 sm:text-lg">
              I did not arrive here in a straight line. There were questions,
              experiments, unexpected lessons and moments that changed how I
              understood the world. This is how the pieces came together.
            </p>

            <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-white/35">
              Scroll to follow the journey
            </p>
          </div>
        </div>

        {/* DESKTOP CINEMATIC STORY */}
        <div
          className="about-story-stage hidden lg:block"
          data-about-story-stage
          aria-label="David's story, told in nine chapters"
        >
          <div className="about-story-atmosphere" aria-hidden="true">
            <span className="about-story-orbit about-story-orbit-one" />
            <span className="about-story-orbit about-story-orbit-two" />
            <span className="about-story-grain" />
          </div>

          <div className="about-story-rail">
            <span className="about-story-rail-track" aria-hidden="true" />
            <span
              className="about-story-rail-progress"
              data-story-progress
              aria-hidden="true"
            />

            <div className="about-story-markers">
              {aboutTimeline.map((milestone, index) => (
                <button
                  type="button"
                  className={`about-story-marker ${
                    index === 0 ? "is-active" : ""
                  }`}
                  key={milestone.year}
                  data-story-marker
                  data-story-index={index}
                  aria-label={`${milestone.year}: ${milestone.chapter}. ${milestone.description}`}
                  aria-current={index === 0 ? "step" : undefined}
                  style={{
                    top: `${(index / (aboutTimeline.length - 1)) * 100}%`,
                  }}
                >
                  <span className="about-story-marker-dot" aria-hidden="true" />

                  <span className="about-story-marker-year" aria-hidden="true">
                    {milestone.year}
                  </span>

                  <span className="about-story-marker-preview" aria-hidden="true">
                    <span className="about-story-preview-year">
                      {milestone.year}
                    </span>
                    <span className="about-story-preview-chapter">
                      {milestone.chapter}
                    </span>
                    <span className="about-story-preview-description">
                      {milestone.description}
                    </span>
                    <span className="about-story-preview-action">
                      Explore chapter <span>↗</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="about-story-counter" aria-hidden="true">
            <span data-story-current>01</span>
            <span className="about-story-counter-divider" />
            <span>{String(aboutTimeline.length).padStart(2, "0")}</span>
          </div>

          <div className="about-story-panels">
            {aboutTimeline.map((milestone, index) => (
              <article
                className={`about-story-panel ${
                  index === 0 ? "is-first" : ""
                }`}
                key={milestone.year}
                data-story-panel
                aria-hidden={index !== 0}
              >
                <div className="about-story-panel-grid">
                  <div className="about-story-copy" data-story-copy>
                    <p className="about-story-eyebrow">
                      <span>{milestone.chapter}</span>
                      <span className="about-story-eyebrow-line" />
                      <span>AGE {milestone.age}</span>
                    </p>

                    <p className="about-story-year" data-story-year>
                      {milestone.year}
                    </p>

                    <h3 className="about-story-title">
                      {milestone.title}
                    </h3>

                    <p className="about-story-description">
                      {milestone.description}
                    </p>

                    <blockquote className="about-story-reflection">
                      <span className="about-story-quote-mark">“</span>
                      {milestone.reflection}
                    </blockquote>
                  </div>

                  <figure className="about-story-visual">
                    <div
                      className="about-story-image-frame"
                      data-story-image-frame
                    >
                      <img
                        src={milestone.image}
                        alt={milestone.imageAlt}
                        className="about-story-image"
                        data-story-image
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        style={{
                          objectPosition: milestone.imagePosition ?? "center",
                        }}
                      />

                      <span className="about-story-image-shade" />
                      <span className="about-story-image-index">
                        DC / {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <figcaption className="about-story-caption">
                      <span>{milestone.chapter}</span>
                      <span>
                        {String(index + 1).padStart(2, "0")} —{" "}
                        {String(aboutTimeline.length).padStart(2, "0")}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>

          <p className="about-story-scroll-hint" aria-hidden="true">
            Keep moving <span>↓</span>
          </p>
        </div>

        {/* MOBILE NATURAL STORY */}
        <div className="about-story-mobile lg:hidden">
          <span className="about-mobile-rail" aria-hidden="true" />

          {aboutTimeline.map((milestone, index) => (
            <article
              className="about-mobile-chapter"
              key={milestone.year}
              data-mobile-chapter
            >
              <span className="about-mobile-node" aria-hidden="true" />

              <div className="about-mobile-copy" data-mobile-copy>
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-5xl font-medium tracking-[-0.07em] text-[#D6A84B]">
                    {milestone.year}
                  </span>
                  <span className="h-px w-8 bg-white/20" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Age {milestone.age}
                  </span>
                </div>

                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                  {milestone.chapter}
                </p>

                <h3 className="max-w-xl text-3xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-4xl">
                  {milestone.title}
                </h3>

                <p className="mt-6 max-w-lg text-sm leading-8 text-white/55 sm:text-base">
                  {milestone.description}
                </p>

                <blockquote className="mt-7 max-w-lg border-l border-[#D6A84B] pl-5 font-serif text-lg italic leading-7 text-[#D6A84B]/90">
                  “{milestone.reflection}”
                </blockquote>
              </div>

              <figure
                className="about-mobile-image-wrap mt-8"
                data-mobile-image
              >
                <div className="about-mobile-image">
                  <img
                    src={milestone.image}
                    alt={milestone.imageAlt}
                    loading="lazy"
                    decoding="async"
                    style={{
                      objectPosition: milestone.imagePosition ?? "center",
                    }}
                  />
                </div>

                <figcaption className="mt-4 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-white/30">
                  <span>{milestone.chapter}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(aboutTimeline.length).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>

        <div className="about-timeline-end mt-20 flex flex-col items-center text-center lg:mt-28">
          <span className="mb-6 block h-2 w-2 rounded-full bg-[#D6A84B] shadow-[0_0_25px_rgba(214,168,75,0.8)]" />

          <p className="text-[10px] uppercase tracking-[0.35em] text-[#D6A84B]">
            The story continues
          </p>

          <p className="mt-4 max-w-xl text-2xl leading-relaxed tracking-[-0.04em] text-white/75 sm:text-3xl">
            The most interesting chapter is the one I have not written yet.
          </p>
        </div>
      </div>
    </section>
  );
}
