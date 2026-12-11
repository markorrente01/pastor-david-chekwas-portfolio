import { useRef } from "react";
import { SpeakingHero } from "../components/speaking/SpeakingHero";
import { SpeakingPerspective } from "../components/speaking/SpeakingPerspective";
import { SpeakingTopics } from "../components/speaking/SpeakingTopics";
import { SpeakingDoorway } from "../components/speaking/SpeakingDoorway";
import { SpeakingFormats } from "../components/speaking/SpeakingFormats";
import { SpeakingCTA } from "../components/speaking/SpeakingCTA";
import { useSpeakingPageAnimations } from "../hooks/useSpeakingPageAnimations";

export function SpeakingPage() {
  const pageRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useSpeakingPageAnimations({
    pageRef,
    heroRef,
    spotlightRef,
    heroVideoRef,
  });

  return (
    <main ref={pageRef} className="overflow-x-clip">
      <SpeakingHero
        heroRef={heroRef}
        spotlightRef={spotlightRef}
        heroVideoRef={heroVideoRef}
      />
      <SpeakingPerspective />
      <SpeakingTopics />
      <SpeakingDoorway />
      <SpeakingFormats />
      <SpeakingCTA />
    </main>
  );
}