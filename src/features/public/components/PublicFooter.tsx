import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../../shared/ui/container";
import "./PublicFooter.css";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Speaking", to: "/speaking" },
  { label: "Media", to: "/media" },
  { label: "Events", to: "/events" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Insights", to: "/insights" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
];

export function PublicFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (prefersReducedMotion.matches) return;

    const context = gsap.context(() => {
      const headingLines = footer.querySelectorAll("[data-footer-line]");
      const revealItems = footer.querySelectorAll("[data-footer-reveal]");
      const orbit = footer.querySelector("[data-footer-orbit]");

      gsap.set(headingLines, {
        yPercent: 115,
        rotate: 2,
      });

      gsap.set(revealItems, {
        y: 24,
        autoAlpha: 0,
      });

      if (orbit) {
        gsap.set(orbit, {
          scale: 0.8,
          autoAlpha: 0,
        });
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: "top 75%",
          once: true,
        },
      });

      timeline.to(
        headingLines,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.3,
          stagger: 0.18,
          ease: "power3.out",
        },
        0,
      );

      if (orbit) {
        timeline.to(
          orbit,
          {
            scale: 1,
            autoAlpha: 1,
            duration: 1.45,
            ease: "power2.out",
          },
          0.2,
        );
      }

      timeline.to(
        revealItems,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.065,
          ease: "power3.out",
        },
        0.45,
      );
    }, footer);

    return () => context.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden bg-brand-ink text-brand-white"
    >
      <Container size="wide">
        <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div data-footer-reveal>
            <p className="mb-5 text-[10px] font-medium tracking-[0.22em] text-white/40">
              THE THINKING CONTINUES
            </p>

            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-[-0.04em] text-white transition-colors duration-300 hover:text-brand-gold"
            >
              DAVID CHEKWAS<span className="text-brand-gold">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
              Think bigger. Lead differently. Build what matters.
            </p>

            <div
              data-footer-reveal
              className="mt-8 flex items-center gap-5"
            >
              <div
                aria-hidden="true"
                data-footer-orbit
                className="footer-orbit pointer-events-none relative aspect-square w-32 shrink-0 sm:w-40"
              >
                <div className="footer-orbit__core" />

                <div className="footer-orbit__track footer-orbit__track--outer">
                  <span className="footer-orbit__particle footer-orbit__particle--outer" />
                </div>

                <div className="footer-orbit__track footer-orbit__track--middle">
                  <span className="footer-orbit__particle footer-orbit__particle--middle" />
                </div>

                <div className="footer-orbit__track footer-orbit__track--inner">
                  <span className="footer-orbit__particle footer-orbit__particle--inner" />
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-[9px] font-medium tracking-[0.18em] text-brand-gold/80">
                  BASED IN AFRICA
                </p>

                <p className="mt-2 font-display text-lg font-medium leading-tight text-white sm:text-xl">
                  Speaking globally.
                </p>

                <p className="mt-2 max-w-[150px] text-xs leading-5 text-white/40">
                  Ideas and conversations without borders.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] font-medium tracking-[0.22em] text-white/40">
                EXPLORE
              </p>

              <ArrowDownRight
                size={16}
                aria-hidden="true"
                className="text-brand-gold/70"
              />
            </div>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 sm:gap-x-12"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  data-footer-reveal
                  className="group inline-flex w-fit items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-brand-gold"
                >
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={12}
                    aria-hidden="true"
                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 py-7 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p data-footer-reveal>
            © {new Date().getFullYear()} David Chekwas. All rights reserved.
          </p>

          <p data-footer-reveal className="tracking-wide">
            BUILT WITH PURPOSE<span className="text-brand-gold">.</span>
          </p>

          <Link
            data-footer-reveal
            to="/"
            className="w-fit transition-colors duration-300 hover:text-brand-gold"
          >
            BACK TO THE BEGINNING ↑
          </Link>
        </div>
      </Container>
    </footer>
  );
}
