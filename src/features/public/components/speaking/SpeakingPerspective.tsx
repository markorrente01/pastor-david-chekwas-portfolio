import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

const noiseWords = [
  { text: "Trends", left: "4%", top: "22%", size: "text-xl" },
  { text: "Hustle", left: "30%", top: "13%", size: "text-3xl" },
  { text: "Synergy", left: "58%", top: "16%", size: "text-xl" },
  { text: "Pivot", left: "80%", top: "12%", size: "text-4xl" },
  { text: "Disruption", left: "70%", top: "34%", size: "text-2xl" },
  { text: "KPIs", left: "12%", top: "46%", size: "text-4xl" },
  { text: "Growth hacks", left: "44%", top: "40%", size: "text-xl" },
  { text: "Scale", left: "88%", top: "52%", size: "text-3xl" },
  { text: "Leverage", left: "6%", top: "72%", size: "text-2xl" },
  { text: "Buzz", left: "36%", top: "80%", size: "text-4xl" },
  { text: "Optimise", left: "62%", top: "74%", size: "text-xl" },
  { text: "Bandwidth", left: "80%", top: "88%", size: "text-2xl" },
];

const steps = [
  { number: "01", text: "Question the familiar" },
  { number: "02", text: "Challenge the obvious" },
  { number: "03", text: "Reimagine what's next" },
];

export function SpeakingPerspective() {
  return (
    <Section className="relative isolate bg-[#10100F] text-white md:overflow-x-clip">
      <div
        data-speaking-perspective
        className="relative flex flex-col justify-center py-24 md:min-h-[100svh] md:pb-10 md:pt-28"
      >
        {/* The noise: buzzwords that your cursor pushes away */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        >
          {noiseWords.map((word) => (
            <span
              key={word.text}
              data-pv-word
              className={`absolute font-display font-medium uppercase tracking-[-0.04em] text-white/[0.15] ${word.size}`}
              style={{ left: word.left, top: word.top }}
            >
              <span data-pv-word-inner className="inline-block">
                {word.text}
              </span>
            </span>
          ))}
        </div>

        <Container size="wide" className="relative z-10">
          {/* Top bar: kicker and the noise / signal indicator */}
          <div className="mb-10 flex items-center justify-between gap-6 border-b border-white/15 pb-5 sm:mb-12">
            <p
              data-pv-kicker
              className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-gold"
            >
              <span className="h-px w-9 bg-brand-gold" />
              A different way to see what is possible
            </p>

            <div
              data-pv-toggle
              aria-hidden="true"
              className="hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] sm:flex"
            >
              <span data-pv-state-noise className="text-white/75">
                Noise
              </span>
              <span className="relative h-px w-12 bg-white/20">
                <span
                  data-pv-state-line
                  className="absolute inset-0 origin-left scale-x-0 bg-brand-gold"
                />
              </span>
              <span data-pv-state-signal className="text-white/75 opacity-30">
                Signal
              </span>
            </div>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
            {/* The statement */}
            <h2 className="text-[clamp(2.4rem,min(6.2vw,9.5svh),6.4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.085em]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-pv-a className="inline-block">
                  BUSINESS DOESN'T
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-pv-a className="inline-block">
                  NEED MORE
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-pv-a className="inline-block">
                  <span className="relative inline-block">
                    <span
                      data-pv-noise-word
                      className="inline-block font-serif font-normal italic normal-case tracking-[-0.055em] text-brand-gold"
                    >
                      noise.
                    </span>
                    {/* The line that strikes it out */}
                    <span
                      aria-hidden="true"
                      data-pv-strike
                      className="pointer-events-none absolute -inset-x-[3%] top-[56%] h-[0.055em] origin-left scale-x-0 bg-white"
                    />
                  </span>
                </span>
              </span>

              <span className="mt-[0.35em] block overflow-hidden pb-[0.08em]">
                <span data-pv-b className="inline-block">
                  IT NEEDS
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-pv-b
                  className="inline-block font-serif font-normal italic normal-case tracking-[-0.055em] text-brand-gold"
                >
                  new thinking.
                </span>
              </span>
            </h2>

            {/* The portrait: an empty frame that fills in once the noise clears */}
            <div className="relative ml-auto mr-auto w-full max-w-[420px] md:w-[min(100%,calc(52svh*0.8))] lg:mr-4">
              <div
                data-pv-frame
                aria-hidden="true"
                className="absolute -inset-4 translate-x-3 translate-y-3 border border-brand-gold/35"
              />

              <div className="relative aspect-[4/5] overflow-hidden bg-[#1B1A18]">
                {/* Static, until the signal arrives */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.22]"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.7) 0.6px, transparent 0.6px)",
                    backgroundSize: "5px 5px",
                  }}
                />

                <div data-pv-photo className="absolute inset-0">
                  <img
                    data-pv-photo-img
                    src="https://images.unsplash.com/photo-1578758803946-2c4f6738df87?auto=format&fit=crop&w=1200&q=85"
                    alt="A business professional in a black and white portrait"
                    loading="lazy"
                    className="h-full w-full object-cover object-center grayscale"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* The three steps, each lit by its own line */}
          <ol className="mt-12 grid gap-7 sm:mt-14 sm:grid-cols-3 sm:gap-6 md:mt-10">
            {steps.map((step) => (
              <li key={step.number} data-pv-step>
                <span className="relative mb-5 block h-px w-full bg-white/15">
                  <span
                    data-pv-step-line
                    className="absolute inset-0 origin-left scale-x-0 bg-brand-gold"
                  />
                </span>
                <span className="mb-2 block font-serif text-2xl italic text-brand-gold">
                  {step.number}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                  {step.text}
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </div>
    </Section>
  );
}