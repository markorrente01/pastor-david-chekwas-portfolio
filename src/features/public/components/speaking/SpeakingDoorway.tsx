import { Container } from "../../../../shared/ui/container";
import { Section } from "../../../../shared/ui/section";

export function SpeakingDoorway() {
  return (
    <Section className="relative isolate overflow-x-clip bg-[#10100F] py-20 text-white md:py-0">
      {/* Pinned on desktop while the doors open */}
      <div
        data-speaking-doorway
        className="relative md:flex md:min-h-[100svh] md:flex-col md:justify-center"
      >
        <Container size="wide">
          <div
            data-doorway-frame
            className="relative mx-auto flex min-h-[390px] max-w-5xl items-center justify-center overflow-hidden border border-white/20 bg-[#191916] sm:min-h-[540px] lg:min-h-[600px]"
          >
            <div
              data-doorway-light
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-[45%] bg-[radial-gradient(ellipse_at_center,rgba(214,168,75,0.3),transparent_70%)] blur-2xl"
            />

            <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px bg-[#D6A84B]/50" />

            <div
              data-doorway-left
              aria-hidden="true"
              className="absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#D6A84B]/30 bg-[#24231F] motion-reduce:hidden"
            >
              <div className="absolute inset-4 border border-white/10 sm:inset-7" />
              <div className="absolute bottom-7 right-5 h-2 w-2 rounded-full bg-[#D6A84B] sm:bottom-10 sm:right-8" />
            </div>

            <div
              data-doorway-right
              aria-hidden="true"
              className="absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#D6A84B]/30 bg-[#24231F] motion-reduce:hidden"
            >
              <div className="absolute inset-4 border border-white/10 sm:inset-7" />
              <div className="absolute bottom-7 left-5 h-2 w-2 rounded-full bg-[#D6A84B] sm:bottom-10 sm:left-8" />
            </div>

            <h2 className="relative z-30 mx-auto max-w-4xl px-5 py-16 text-center text-[clamp(2.5rem,8vw,7.5rem)] font-medium leading-[0.88] tracking-[-0.085em] sm:px-10">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-doorway-line className="block">
                  A GOOD TALK
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-doorway-line className="block">
                  SHOULD OPEN
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span
                  data-doorway-line
                  className="block font-serif font-normal italic tracking-[-0.04em] text-[#D6A84B]"
                >
                  a new door.
                </span>
              </span>
            </h2>
          </div>
        </Container>
      </div>
    </Section>
  );
}