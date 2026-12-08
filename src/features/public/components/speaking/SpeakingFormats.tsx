import { ArrowUpRight } from "lucide-react";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";
import { speakingFormats } from "../../data/speaking.data";

export function SpeakingFormats() {
  return (
    <Section
      data-speaking-formats
      className="overflow-hidden bg-brand-white py-28 sm:py-36"
    >
      <Container size="wide">
        <div className="grid gap-16 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <p
              data-speaking-format-kicker
              className="text-[10px] uppercase tracking-[0.24em] text-brand-muted"
            >
              Ways to engage / 03
            </p>

            <h2
              data-speaking-format-title
              className="mt-8 max-w-lg text-5xl font-medium leading-[0.95] tracking-[-0.065em] text-brand-ink sm:text-6xl"
            >
              One message.
              <br />
              <span className="font-serif font-normal italic text-brand-muted">
                Different rooms.
              </span>
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-8 text-brand-muted">
              The right format depends on the audience, the event and the
              kind of conversation you want to create.
            </p>

            <div className="mt-12 hidden items-center gap-4 lg:flex">
              <span className="h-px w-12 bg-brand-ink/30" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                Find the right format
              </span>
            </div>
          </div>

          <div className="border-t border-brand-ink/20">
            {speakingFormats.map((format) => (
              <article
                data-speaking-format-row
                key={format.number}
                className="group relative grid grid-cols-[42px_1fr_auto] gap-x-4 border-b border-brand-ink/20 py-8 transition-colors duration-500 sm:grid-cols-[64px_1fr_auto] sm:py-10"
              >
                <span
                  data-speaking-format-number
                  className="pt-2 text-xs tabular-nums tracking-wide text-brand-muted/70"
                >
                  {format.number}
                </span>

                <div data-speaking-format-copy className="min-w-0">
                  <h3 className="text-xl font-medium tracking-[-0.045em] text-brand-ink transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-3xl lg:text-[2.15rem]">
                    {format.title}
                  </h3>

                  <p className="mt-3 max-w-md text-xs leading-7 text-brand-muted sm:text-sm">
                    {format.description}
                  </p>
                </div>

                <span className="flex h-9 w-9 items-center justify-center self-start rounded-full border border-brand-ink/15 text-brand-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-brand-ink group-hover:bg-brand-ink group-hover:text-brand-white sm:h-11 sm:w-11">
                  <ArrowUpRight size={18} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
