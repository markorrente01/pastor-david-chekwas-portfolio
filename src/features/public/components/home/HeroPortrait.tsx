import type { RefObject } from "react";
import { MoveUpRight } from "lucide-react";

interface HeroPortraitProps {
  imageRef: RefObject<HTMLImageElement | null>;
}

export function HeroPortrait({ imageRef }: HeroPortraitProps) {
  return (
    <div className="pointer-events-auto absolute inset-0 z-0 w-full lg:relative lg:inset-auto lg:z-auto lg:ml-auto lg:mr-0 lg:w-full lg:max-w-[490px]">
      <div className="absolute -right-5 -top-5 z-20 hidden size-28 rounded-full border border-brand-gold/50 lg:block" />

      <div className="hero-portrait-frame absolute inset-0 h-full w-full overflow-hidden bg-brand-charcoal lg:relative lg:aspect-[4/5] lg:h-auto">
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1100&q=85"
          alt="Temporary portrait image used as a visual placeholder for the David Chekwas portfolio"
          className="h-full w-full scale-[1.06] object-cover object-[65%_center] grayscale-[25%] lg:object-center"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/95 via-brand-ink/40 to-brand-ink/15 lg:from-brand-ink/80 lg:via-transparent lg:to-brand-ink/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-ink/95 via-brand-ink/70 to-transparent lg:hidden" />

        <div className="absolute inset-x-0 bottom-0 hidden p-7 lg:block lg:p-9">
          <p className="text-[10px] font-medium tracking-[0.25em] text-brand-gold">
            GLOBAL BUSINESS PERSPECTIVE
          </p>

          <p className="mt-2 max-w-xs font-editorial text-3xl italic leading-tight text-white sm:text-4xl">
            Think beyond what is. Build what could be.
          </p>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-6 z-20 hidden size-24 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-ink lg:flex">
        <MoveUpRight className="text-brand-gold" size={28} />
      </div>

      <p className="mt-5 hidden text-right text-[9px] tracking-[0.2em] text-white/35 lg:block">
        VISUAL PLACEHOLDER · DEMO IMAGE
      </p>
    </div>
  );
}
