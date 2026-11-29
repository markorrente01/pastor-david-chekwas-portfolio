import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function HeroContent() {
  return (
    <div className="relative z-20">
      <p className="hero-eyebrow mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-semibold tracking-[0.18em] text-brand-gold sm:text-[10px] lg:mb-5 lg:text-xs">
        <span className="font-bold tracking-[0.14em] text-brand-white">
          DAVID CHEKWAS
        </span>
        <span className="hidden h-px w-8 bg-brand-gold sm:block" />
        <span>
          ENTREPRENEUR · BUSINESS STRATEGIST · INTERNATIONAL KEYNOTE SPEAKER
        </span>
      </p>

      <h1 className="font-display text-[clamp(3.6rem,8.5vw,8.4rem)] font-semibold leading-[.88] tracking-[-0.075em] lg:text-[clamp(3.2rem,5.8vw,6rem)]">
        <span className="block overflow-hidden pb-2">
          <span className="hero-title-line block">Ideas that</span>
        </span>

        <span className="block overflow-hidden pb-2">
          <span className="hero-title-line block font-editorial font-normal italic tracking-[-0.055em] text-brand-gold">
            move people.
          </span>
        </span>

        <span className="block overflow-hidden pb-2">
          <span className="hero-title-line block">Impact that</span>
        </span>

        <span className="block overflow-hidden pb-2">
          <span className="hero-title-line block">moves the world.</span>
        </span>
      </h1>

      <div className="hero-copy mt-5 max-w-lg border-l border-brand-gold/60 pl-5 lg:mt-6">
        <p className="text-sm leading-6 text-white/65 sm:text-base">
          David Chekwas is an entrepreneur, business strategist and
          international keynote speaker helping leaders rethink what is
          possible, navigate change and turn bold ideas into meaningful
          progress across business and society.
        </p>
      </div>

      <div className="hero-actions mt-6 flex flex-wrap items-center gap-3 lg:mt-7">
        <Link
          to="/contact"
          data-button-tone="gold"
          className="site-button !h-auto !min-h-12 !overflow-visible !py-3 inline-flex items-center gap-3 whitespace-nowrap rounded-full px-6 text-sm font-semibold leading-normal"
        >
          <span className="site-button__content relative inline-flex shrink-0 items-center gap-3 whitespace-nowrap leading-normal">
            Invite David to speak
            <ArrowUpRight size={17} aria-hidden="true" data-button-arrow="up" />
          </span>
        </Link>

        <a
          href="#about"
          data-button-tone="outline"
          className="site-button !h-auto !min-h-12 !overflow-visible !py-3 inline-flex items-center gap-3 whitespace-nowrap rounded-full border px-5 text-sm font-medium leading-normal"
        >
          <span className="site-button__content relative inline-flex shrink-0 items-center gap-3 whitespace-nowrap leading-normal">
            Explore his story
            <ArrowDown size={16} aria-hidden="true" data-button-arrow="down" />
          </span>
        </a>
      </div>
    </div>
  );
}
