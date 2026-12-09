import { useCallback, useRef, useState } from "react";
import { ScrollTrigger } from "../../../shared/animations/gsap";
import {
  HomeLoader,
  markHomeLoaderPlayed,
  shouldShowHomeLoader,
} from "../components/home/HomeLoader";
import { HomeHero } from "../components/home/HomeHero";
import {
  BookingCTA,
  EventsPreview,
  HomeStatement,
  InsightsPreview,
  MediaOrbit,
  SpeakingTopics,
  TestimonialsPreview,
} from "../components/home/HomeSections";
import { useHomeSectionAnimations } from "../hooks/useHomeSectionAnimations";

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // Decided once per mount: true on every fresh page load or reload.
  const [showLoader] = useState(shouldShowHomeLoader);
  const [loaderMounted, setLoaderMounted] = useState(showLoader);
  const [ready, setReady] = useState(!showLoader);

  useHomeSectionAnimations(pageRef);

  const handleReveal = useCallback(() => {
    markHomeLoaderPlayed();
    setReady(true);
  }, []);

  const handleDone = useCallback(() => {
    setLoaderMounted(false);
    // The page can scroll again, so recalculate every scroll trigger.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  return (
    <div ref={pageRef}>
      {loaderMounted && (
        <HomeLoader onReveal={handleReveal} onDone={handleDone} />
      )}

      <HomeHero ready={ready} />
      <HomeStatement />
      <SpeakingTopics />
      <MediaOrbit />
      <TestimonialsPreview />
      <EventsPreview />
      <InsightsPreview />
      <BookingCTA />
    </div>
  );
}