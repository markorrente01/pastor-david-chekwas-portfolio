import { ArrowUpRight } from "lucide-react";
import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";
import { speakingTopics } from "../../data/speaking.data";

export function SpeakingTopics() {
  return (
    <Section className="relative overflow-hidden bg-[#E9E5DC] py-28 text-[#151513] sm:py-36">
      <Container size="wide">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <div className="mb-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-[#8B7046]">
              <span className="h-px w-9 bg-current" />
              <span>The conversation index</span>
              <span className="text-[#A49B8C]">/ 02</span>
            </div>

            <h2
              data-speaking-topics-title
              className="max-w-4xl text-[clamp(3.5rem,8vw,7.8rem)] font-medium leading-[0.88] tracking-[-0.085em]"
            >
              IDEAS THAT
              <br />
              <span className="font-serif font-normal italic text-[#9B7944]">
                challenge.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#777168]">
            Five conversations designed to question assumptions, challenge
            familiar thinking, and create a different perspective on what comes
            next.
          </p>
        </div>

        <div className="border-t border-[#BDB7AC]">
          {speakingTopics.map((topic) => (
            <article
              key={topic.number}
              data-speaking-topic
              className="group relative grid grid-cols-[42px_minmax(0,1fr)_30px] items-center gap-4 overflow-hidden border-b border-[#BDB7AC] py-8 transition-colors duration-500 sm:grid-cols-[72px_minmax(0,1fr)_50px] sm:gap-6 sm:py-10"
            >
              <div className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[#DCD5C8] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100 group-[.is-active]:scale-y-100" />

              <div className="relative flex h-full flex-col justify-between gap-5">
                <span className="font-mono text-xs tracking-wider text-[#987643]">
                  {topic.number}
                </span>
                <span className="hidden h-8 w-px bg-[#B9A98D] sm:block" />
              </div>

              <div className="relative min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#967747]">
                    {topic.category}
                  </span>
                  <span className="h-px w-5 bg-[#B9A98D]" />
                  <span className="text-[9px] uppercase tracking-[0.18em] text-[#A19A8E]">
                    Speaking topic
                  </span>
                </div>

                <h3 className="max-w-4xl text-[clamp(1.55rem,3.4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.06em] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-2">
                  {topic.title}
                </h3>

                <p className="mt-3 max-w-xl text-xs leading-6 text-[#777168] sm:text-sm">
                  {topic.description}
                </p>
              </div>

              <div className="relative flex justify-end">
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.2}
                  className="text-[#987643] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-[#999184]">
          <span>Ideas · Perspective · Possibility</span>
          <span>05 conversations</span>
        </div>
      </Container>
    </Section>
  );
}
