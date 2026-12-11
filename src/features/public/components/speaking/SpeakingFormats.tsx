import { ArrowUpRight } from "lucide-react";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";
import { speakingFormats } from "../../data/speaking.data";

export function SpeakingFormats() {
  return (
    <Section
      data-speaking-formats
      className="overflow-x-clip bg-brand-white py-28 sm:py-36"
    >
      <Container size="wide">
        <div className="grid gap-16 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <p
              data-speaking-reveal
              className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-muted"
            >
              <span className="h-px w-9 bg-brand-gold" />
              Ways to engage
            </p>

            <h2
              data-speaking-heading
              className="mt-8 max-w-lg text-5xl font-medium leading-[0.95] tracking-[-0.065em] text-brand-ink sm:text-6xl"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-speaking-line className="block">
                  One message.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-speaking-line
                  className="block font-serif font-normal italic text-brand-muted"
                >
                  Different rooms.
                </span>
              </span>
            </h2>

            <p
              data-speaking-reveal
              className="mt-8 max-w-sm text-sm leading-8 text-brand-muted"
            >
              The right format depends on the audience, the event and the kind
              of conversation you want to create.
            </p>
          </div>

          <div data-speaking-format-list className="border-t border-brand-ink/20">
            {speakingFormats.map((format) => (
              <article
                key={format.number}
                data-speaking-format-row
                className="group relative grid grid-cols-[42px_1fr_auto] gap-x-4 border-b border-brand-ink/20 py-8 sm:grid-cols-[64px_1fr_auto] sm:py-10"
              >
                <span className="pt-2 text-xs tabular-nums tracking-wide text-brand-muted/70">
                  {format.number}
                </span>

                <div className="min-w-0">
                  <h3 className="text-xl font-medium tracking-[-0.045em] text-brand-ink transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-3xl lg:text-[2.15rem]">
                    {format.title}
                  </h3>

                  <p className="mt-3 max-w-md text-xs leading-7 text-brand-muted sm:text-sm">
                    {format.description}
                  </p>
                </div>

                <span
                  data-speaking-format-arrow
                  className="flex h-9 w-9 items-center justify-center self-start rounded-full border border-brand-ink/15 text-brand-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-brand-ink group-hover:bg-brand-ink group-hover:text-brand-white sm:h-11 sm:w-11"
                >
                  <ArrowUpRight size={18} />
                </span>

                {/* Gold line that draws itself under the row on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-brand-gold transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}