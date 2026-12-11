import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { gsap } from "../../../shared/animations/gsap";
import { useMediaPageAnimations } from "../hooks/useMediaPageAnimations";
import { isLiteDevice, useLiteDevice } from "../../../shared/hooks/useLiteDevice";

type MediaCategory = "Video" | "Reel" | "Podcast" | "Photo" | "Press";

interface MediaItem {
  id: number;
  category: MediaCategory;
  format: string;
  title: string;
  description: string;
  /** Planet surface. Also the poster for videos, and the full image for Photo / Press. */
  image: string;
  imageAlt: string;
  number: string;
  /** Add this for anything that plays. Leave it out for photos. */
  video?: { src: string };
  /** Where to send people after a podcast clip (YouTube, Spotify, etc.). */
  externalUrl?: string;
  externalLabel?: string;
}

/**
 * Edit this list with your real content.
 * - Photo / Press: just an image.
 * - Video / Reel: add `video.src` (put files in /public/media).
 * - Podcast: add `video.src` for the short clip and `externalUrl` for the full episode.
 */
const mediaItems: MediaItem[] = [
  {
    id: 1,
    category: "Video",
    format: "KEYNOTE PREVIEW",
    title: "Rethinking the way we lead",
    description:
      "A fresh perspective on leadership, responsibility and the decisions that shape tomorrow.",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Speaker addressing an audience at an event",
    number: "01",
    video: { src: "/media/rethinking-the-way-we-lead.mp4" },
  },
  {
    id: 2,
    category: "Podcast",
    format: "PODCAST CONVERSATION",
    title: "The business of better questions",
    description:
      "An exploration of curiosity, opportunity and the thinking behind meaningful business growth.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Podcast recording equipment in a studio",
    number: "02",
    video: { src: "/media/business-of-better-questions-clip.mp4" },
    externalUrl: "https://www.youtube.com/", // replace with the full episode
    externalLabel: "WATCH THE FULL EPISODE ON YOUTUBE",
  },
  {
    id: 3,
    category: "Photo",
    format: "EVENT PHOTOGRAPHY",
    title: "Building beyond the obvious",
    description:
      "Why challenging familiar assumptions can open the door to more ambitious possibilities.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Contemporary workspace with a collaborative atmosphere",
    number: "03",
  },
  {
    id: 4,
    category: "Reel",
    format: "IN CONVERSATION",
    title: "What does progress really mean?",
    description:
      "A conversation about the people, ideas and choices that make progress matter.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
    imageAlt: "People sharing ideas around a table",
    number: "04",
    video: { src: "/media/what-does-progress-mean-reel.mp4" },
  },
  {
    id: 5,
    category: "Podcast",
    format: "PODCAST CONVERSATION",
    title: "The courage to think differently",
    description:
      "On independent thinking, taking a considered risk and creating room for new ideas.",
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=700&q=80",
    imageAlt: "Microphone in a recording studio",
    number: "05",
    video: { src: "/media/courage-to-think-differently-clip.mp4" },
    externalUrl: "https://www.youtube.com/", // replace with the full episode
    externalLabel: "WATCH THE FULL EPISODE ON YOUTUBE",
  },
  {
    id: 6,
    category: "Press",
    format: "PERSPECTIVE",
    title: "A different future for business",
    description:
      "Looking at the opportunities that emerge when organisations are willing to rethink the way forward.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Team collaborating in a modern office",
    number: "06",
  },
];

/** Atmosphere colour per category (RGB), so a planet's glow tells you what it is. */
const PLANET_TINT: Record<MediaCategory, string> = {
  Video: "214,168,75", // gold
  Reel: "170,140,230", // violet
  Podcast: "130,170,230", // ice blue
  Photo: "150,200,170", // sage
  Press: "230,130,100", // ember
};

/** The verb shown in the cursor and on the reduced-motion buttons. */
const VERB: Record<MediaCategory, string> = {
  Video: "WATCH",
  Reel: "WATCH",
  Podcast: "PLAY",
  Photo: "VIEW",
  Press: "VIEW",
};

/** Light from the upper left, shadow falling to the lower right: this is what makes the image read as a sphere. */
const SPHERE_SHADING =
  "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.3), transparent 38%), radial-gradient(circle at 70% 76%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.8) 100%)";

function planetGlow(category: MediaCategory) {
  const tint = PLANET_TINT[category];
  return `0 0 46px rgba(${tint},0.28), inset 7px 5px 20px rgba(${tint},0.35), inset -16px -12px 32px rgba(0,0,0,0.7)`;
}

const INTRO_STORAGE_KEY = "david-chekwas-media-intro";

function shouldPlayMediaIntro(): boolean {
  if (typeof window === "undefined") return false;

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }

    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== "played";
  } catch {
    return false;
  }
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* -------------------------------------------------------------------------- */
/* Icons                                                                       */
/* -------------------------------------------------------------------------- */

type IconName = "play" | "pause" | "volume" | "mute" | "expand" | "replay";

function Icon({ name, className }: { name: IconName; className?: string }) {
  const shared = {
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true,
  } as const;

  switch (name) {
    case "play":
      return (
        <svg {...shared} fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      );
    case "pause":
      return (
        <svg {...shared} fill="currentColor">
          <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
        </svg>
      );
    case "volume":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" fill="currentColor" />
          <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
        </svg>
      );
    case "mute":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" fill="currentColor" />
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        </svg>
      );
    case "expand":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
      );
    case "replay":
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5" />
        </svg>
      );
  }
}

/* -------------------------------------------------------------------------- */
/* Player: custom controls for Video, Reel and Podcast clips                   */
/* -------------------------------------------------------------------------- */

function MediaPlayer({ item }: { item: MediaItem }) {
  const tint = PLANET_TINT[item.category];
  const src = item.video?.src ?? "";

  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<number | null>(null);

  const [playing, setPlaying] = useState(false);
  const [settled, setSettled] = useState(false); // autoplay attempt finished
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [awake, setAwake] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  // Controls fade away while playing, and come back on movement or touch.
  const wake = useCallback(() => {
    setAwake(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setAwake(false), 2600);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // The click that opened the panel counts as permission, so try to start right away.
    video
      .play()
      .catch(() => {
        // Blocked by the browser: the big play button handles it.
      })
      .finally(() => setSettled(true));

    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      video.pause();
    };
  }, []);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    if (video.ended) video.currentTime = 0;
    if (video.paused || video.ended) void video.play();
    else video.pause();
    wake();
  }, [failed, wake]);

  const seekBy = (seconds: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = Math.min(duration, Math.max(0, video.currentTime + seconds));
    wake();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    wake();
  };

  const toggleFullscreen = () => {
    const wrap = wrapRef.current;
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;

    if (document.fullscreenElement) void document.exitFullscreen();
    else if (wrap?.requestFullscreen) void wrap.requestFullscreen();
    else video?.webkitEnterFullscreen?.(); // iPhone Safari
    wake();
  };

  const seekFromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    video.currentTime = clamp01((event.clientX - rect.left) / rect.width) * duration;
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const onButton = (event.target as HTMLElement).tagName === "BUTTON";

    switch (event.key) {
      case " ":
      case "k":
      case "K":
        if (onButton && event.key === " ") return; // buttons already handle Space
        event.preventDefault();
        toggle();
        break;
      case "ArrowRight":
        event.preventDefault();
        seekBy(5);
        break;
      case "ArrowLeft":
        event.preventDefault();
        seekBy(-5);
        break;
      case "m":
      case "M":
        toggleMute();
        break;
      case "f":
      case "F":
        toggleFullscreen();
        break;
    }
  };

  const progress = duration ? current / duration : 0;
  const showControls = !failed && !ended && (awake || !playing);

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      role="group"
      aria-label={`${item.title} player`}
      onKeyDown={onKeyDown}
      onPointerMove={wake}
      onPointerDown={wake}
      className="relative h-full w-full select-none bg-black outline-none focus-visible:ring-1 focus-visible:ring-white/40"
    >
      <video
        ref={videoRef}
        src={src}
        poster={item.image}
        playsInline
        preload="metadata"
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          setEnded(false);
          wake();
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setEnded(true);
        }}
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        onError={() => {
          setFailed(true);
          setSettled(true);
        }}
        className="h-full w-full cursor-pointer object-contain"
      />

      {/* Video file missing or broken */}
      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70 px-6 text-center backdrop-blur-sm">
          <p className="text-[9px] font-semibold tracking-[0.24em] text-white/70">
            THIS VIDEO ISN&rsquo;T AVAILABLE YET
          </p>
          <p className="text-xs text-white/40">Please check back soon.</p>
        </div>
      )}

      {/* Big play button when paused or blocked from autoplay */}
      {!failed && !playing && !ended && settled && (
        <button
          type="button"
          onClick={toggle}
          aria-label="Play"
          className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-white backdrop-blur-sm transition-transform duration-300 hover:scale-105"
          style={{
            borderColor: `rgb(${tint})`,
            background: `rgba(${tint},0.18)`,
          }}
        >
          <Icon name="play" className="ml-1 size-7" />
        </button>
      )}

      {/* End screen: replay, plus the link to watch the full thing */}
      {ended && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/75 px-6 text-center backdrop-blur-md">
          <button
            type="button"
            onClick={toggle}
            aria-label="Replay"
            className="flex size-14 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60"
          >
            <Icon name="replay" className="size-6" />
          </button>

          {item.externalUrl && (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="border px-6 py-3 text-[9px] font-semibold tracking-[0.24em] transition-colors hover:bg-white/10 sm:text-[10px]"
              style={{ borderColor: `rgb(${tint})`, color: `rgb(${tint})` }}
            >
              {item.externalLabel ?? "WATCH THE FULL EPISODE"}
            </a>
          )}
        </div>
      )}

      {/* Controls */}
      {!failed && (
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-2 pt-10 transition-opacity duration-300 sm:px-4 ${
            showControls ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {/* Progress */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(current)}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              seekFromPointer(event);
            }}
            onPointerMove={(event) => {
              if (event.buttons === 1) seekFromPointer(event);
            }}
            className="group/bar flex h-5 cursor-pointer touch-none items-center"
          >
            <div className="relative h-[3px] w-full bg-white/20 transition-all group-hover/bar:h-[5px]">
              <div
                className="absolute inset-y-0 left-0"
                style={{
                  width: `${progress * 100}%`,
                  background: `rgb(${tint})`,
                }}
              />
              <div
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity group-hover/bar:opacity-100"
                style={{
                  left: `${progress * 100}%`,
                  background: `rgb(${tint})`,
                }}
              />
            </div>
          </div>

          <div className="mt-1 flex items-center gap-1 text-white">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="flex size-10 items-center justify-center text-white/90 transition-colors hover:text-white"
            >
              <Icon name={playing ? "pause" : "play"} className="size-5" />
            </button>

            <span className="font-mono text-[10px] tabular-nums tracking-wider text-white/60">
              {formatTime(current)} / {formatTime(duration)}
            </span>

            <div className="flex-1" />

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="flex size-10 items-center justify-center text-white/80 transition-colors hover:text-white"
            >
              <Icon name={muted ? "mute" : "volume"} className="size-5" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Fullscreen"
              className="flex size-10 items-center justify-center text-white/80 transition-colors hover:text-white"
            >
              <Icon name="expand" className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Detail panel: opens when a planet is clicked or tapped                      */
/* -------------------------------------------------------------------------- */

function MediaDetail({
  item,
  onClose,
}: {
  item: MediaItem;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const tint = PLANET_TINT[item.category];
  const isReel = item.category === "Reel";
  const hasVideo = Boolean(item.video);

  // Entrance: backdrop fades in, the planet "opens up" into the media, the copy follows.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-detail-backdrop]",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.4, ease: "power2.out" },
      );
      gsap.fromTo(
        "[data-detail-media]",
        { clipPath: "circle(16% at 50% 50%)", autoAlpha: 0, scale: 0.9 },
        {
          clipPath: "circle(80% at 50% 50%)",
          autoAlpha: 1,
          scale: 1,
          duration: 1.05,
          ease: "power4.out",
          clearProps: "clipPath", // so the glow isn't clipped afterwards
        },
      );
      gsap.fromTo(
        "[data-detail-copy] > *",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.07,
          delay: 0.35,
          ease: "power3.out",
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Esc closes, the page behind stops scrolling, focus moves to Close.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[200] overflow-y-auto"
    >
      <div
        data-detail-backdrop
        onClick={onClose}
        className="fixed inset-0 bg-brand-ink/90 backdrop-blur-xl"
      />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="fixed right-5 top-5 z-20 border border-white/20 bg-brand-ink/60 px-4 py-2 text-[9px] font-semibold tracking-[0.22em] text-white/80 backdrop-blur-md transition-colors hover:border-brand-gold hover:text-brand-gold sm:right-10 sm:top-8"
      >
        CLOSE
      </button>

      <div className="flex min-h-full items-center justify-center p-5 sm:p-8">
        <div
          className={`relative z-10 flex w-full flex-col items-center gap-7 py-14 ${
            isReel
              ? "max-w-4xl md:flex-row md:gap-14"
              : "max-w-5xl"
          }`}
        >
          {/* The media itself */}
          <div
            data-detail-media
            className={`overflow-hidden border border-white/10 bg-black ${
              hasVideo
                ? isReel
                  ? "aspect-[9/16] max-h-[78vh] w-[min(64vw,320px)] shrink-0 md:w-[340px]"
                  : "aspect-video max-h-[70vh] w-full"
                : "w-full"
            }`}
            style={{ boxShadow: `0 0 90px rgba(${tint},0.14)` }}
          >
            {hasVideo ? (
              <MediaPlayer item={item} />
            ) : (
              <img
                src={item.image}
                alt={item.imageAlt}
                className="mx-auto max-h-[68vh] w-auto max-w-full object-contain"
                draggable={false}
              />
            )}
          </div>

          {/* The words */}
          <div
            data-detail-copy
            className={`w-full text-left ${isReel ? "md:max-w-sm" : "max-w-3xl"}`}
          >
            <p
              className="text-[9px] font-semibold tracking-[0.28em]"
              style={{ color: `rgb(${tint})` }}
            >
              {item.format}
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.7rem,4vw,3rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-white">
              {item.title}
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
              {item.description}
            </p>

            {/* Always reachable, even if someone doesn't watch to the end */}
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block border-b pb-1 text-[9px] font-semibold tracking-[0.22em] transition-opacity hover:opacity-70"
                style={{ borderColor: `rgb(${tint})`, color: `rgb(${tint})` }}
              >
                {item.externalLabel ?? "WATCH THE FULL EPISODE"}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

export function MediaPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const lite = useLiteDevice();
 const [showIntro, setShowIntro] = useState(() => !isLiteDevice() && shouldPlayMediaIntro());
  const [selected, setSelected] = useState<MediaItem | null>(null);
  useEffect(() => {
    if (lite) setShowIntro(false);
  }, [lite]);

  const openItem = useCallback((id: number) => {
    const item = mediaItems.find((entry) => entry.id === id);
    if (item) setSelected(item);
  }, []);

  const closeItem = useCallback(() => setSelected(null), []);

  useMediaPageAnimations(pageRef, showIntro, setShowIntro, {
    onSelect: openItem,
    locked: selected !== null,
    disabled: lite,
  });

return (
    <div
      ref={pageRef}
      className="relative overflow-clip bg-brand-ink text-brand-white"
    >
      {lite ? (
        <MediaLite items={mediaItems} onSelect={openItem} />
      ) : (
        <>
          {showIntro && (
            <div
              data-media-intro-overlay
              className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-brand-ink text-brand-white"
              aria-label="Introducing the David Chekwas media universe"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,168,75,0.15),transparent_48%)]" />
                <div className="absolute left-1/2 top-1/2 size-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-gold/15" />
                <div className="absolute left-1/2 top-1/2 size-[min(65vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#080808_100%)]" />
              </div>

              <div data-media-intro-scene className="absolute inset-0">
                {mediaItems.map((item) => (
                  <article
                    key={item.id}
                    data-media-intro-card
                    className="absolute left-1/2 top-1/2 aspect-square w-[clamp(64px,11vw,128px)] overflow-hidden rounded-full border border-white/15 bg-brand-charcoal"
                    style={{ boxShadow: planetGlow(item.category) }}
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="eager"
                      draggable={false}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full"
                      style={{ background: SPHERE_SHADING }}
                    />
                  </article>
                ))}
              </div>

              <div className="pointer-events-none relative z-10 px-6 text-center">
                <p
                  data-media-intro-kicker
                  className="mb-7 text-[9px] font-semibold tracking-[0.3em] text-brand-gold sm:text-[10px]"
                >
                  DAVID CHEKWAS / MEDIA UNIVERSE
                </p>

                <h1
                  data-media-intro-title
                  className="font-display text-[clamp(2.6rem,9vw,8rem)] font-semibold leading-[0.86] tracking-[-0.085em]"
                >
                  EVERY STORY
                  <span className="mt-3 block font-editorial font-normal italic text-brand-gold">
                    is a universe.
                  </span>
                </h1>

                <p className="mt-9 text-[8px] tracking-[0.25em] text-white/35 sm:text-[9px]">
                  ENTER THE CONVERSATION
                </p>
              </div>
            </div>
          )}

          {/* Custom cursor: a gold dot that becomes a ring with a verb over a planet.
              Only shown on devices with a real mouse (the hook controls visibility). */}
          <div
            data-media-cursor
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[130] opacity-0"
          >
            <div
              data-media-cursor-ring
              className="absolute left-0 top-0 flex size-[88px] items-center justify-center rounded-full border border-brand-gold bg-brand-gold backdrop-blur-sm"
            >
              <span
                data-media-cursor-verb
                className="pl-[0.22em] text-[9px] font-semibold tracking-[0.22em] text-white opacity-0"
              />
            </div>
          </div>

          <main
            data-media-universe
            aria-label="David Chekwas media universe"
            aria-hidden={showIntro}
            className={`transition-opacity duration-700 ${
              showIntro ? "opacity-0" : "opacity-100"
            }`}
          >
            <section
              data-media-scroll-track
              className="relative h-[520vh] bg-brand-ink motion-reduce:h-auto md:h-[680vh]"
            >
              <div
                data-media-stage
                className="sticky top-0 isolate flex h-svh min-h-[560px] items-center justify-center overflow-hidden bg-brand-ink motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-screen motion-reduce:py-20"
              >
                {/* Space atmosphere */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(214,168,75,0.13),transparent_43%)]" />
                  {/* Far stars: finer, slower zoom. Oversized so edges never show. */}
                  <div
                    data-media-stars-far
                    className="absolute -inset-[40%] opacity-[0.1] [background-image:radial-gradient(rgba(255,255,255,0.7)_0.5px,transparent_0.5px)] [background-size:23px_23px]"
                  />
                  {/* Near stars: larger, faster zoom and rotation. */}
                  <div
                    data-media-stars
                    className="absolute -inset-[60%] opacity-[0.16] [background-image:radial-gradient(rgba(255,255,255,0.6)_0.7px,transparent_0.7px)] [background-size:42px_42px]"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#080808_100%)]" />
                </div>

                {/* Concentric orbital paths */}
                <div
                  data-media-orbits
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(94vw,1000px)] -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden"
                >
                  <div className="absolute inset-[2%] rounded-full border border-brand-gold/[0.16]" />
                  <div className="absolute inset-[13%] rounded-full border border-white/[0.09]" />
                  <div className="absolute inset-[25%] rounded-full border border-white/[0.07]" />
                  <div className="absolute inset-[37%] rounded-full border border-brand-gold/[0.12]" />
                  <div className="absolute inset-[48%] rounded-full border border-white/[0.06]" />
                </div>

                {/* Spiral arms: the tracks the planets ride on (path data is set by the hook) */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[5] h-full w-full motion-reduce:hidden"
                >
                  <path
                    data-media-spiral-path
                    fill="none"
                    stroke="rgba(214,168,75,0.3)"
                    strokeWidth="1"
                    strokeDasharray="2 9"
                    strokeLinecap="round"
                  />
                  <path
                    data-media-spiral-path
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1"
                    strokeDasharray="2 9"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Central focal point */}
                <div
                  data-media-core
                  className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[84%] max-w-xl -translate-x-1/2 -translate-y-1/2 text-center"
                >
                  <div className="mx-auto mb-6 size-2 rounded-full bg-brand-gold shadow-[0_0_30px_rgba(214,168,75,0.8)]" />

                  <p className="mb-4 text-[8px] font-semibold tracking-[0.3em] text-brand-gold sm:text-[10px]">
                    BEYOND THE STAGE
                  </p>

                  <h2 className="font-display text-[clamp(2.2rem,6vw,6rem)] font-semibold leading-[0.88] tracking-[-0.085em]">
                    A UNIVERSE
                    <span className="mt-2 block font-editorial font-normal italic text-brand-gold">
                      of perspectives.
                    </span>
                  </h2>

                  <p className="mx-auto mt-6 max-w-sm text-[10px] leading-6 text-white/40 sm:text-xs">
                    Conversations, ideas and moments that move beyond the room.
                  </p>
                </div>

                {/* Each media item is a planet riding a spiral arm toward the camera */}
                <div
                  data-media-vortex
                  className="absolute inset-0 z-20 motion-reduce:hidden"
                >
                  {mediaItems.map((item) => {
                    const tint = PLANET_TINT[item.category];

                    return (
                      <article
                        key={item.id}
                        data-media-orbit-card
                        data-media-id={item.id}
                        data-media-number={item.number}
                        data-media-verb={VERB[item.category]}
                        className="absolute left-1/2 top-1/2 aspect-square w-[clamp(84px,20vw,164px)] opacity-0 will-change-transform"
                      >
                        {/* Extra glow that grows on hover */}
                        <div
                          data-media-planet-halo
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-[22%] rounded-full opacity-0"
                          style={{
                            background: `radial-gradient(circle, rgba(${tint},0.38), transparent 66%)`,
                          }}
                        />

                        {/* The sphere. Hover scales and dims this layer; scroll owns the outer one. */}
                        <div
                          data-media-planet-body
                          className="relative h-full w-full"
                        >
                          <div
                            className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-brand-charcoal"
                            style={{ boxShadow: planetGlow(item.category) }}
                          >
                            {/* Oversized surface that drifts sideways so the planet seems to turn */}
                            <img
                              data-media-planet-surface
                              src={item.image}
                              alt={item.imageAlt}
                              className="absolute -left-[35%] top-0 h-full w-[170%] max-w-none object-cover"
                              loading="eager"
                              decoding="async"
                              draggable={false}
                            />
                            {/* Light and shadow that make the image read as a sphere */}
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full"
                              style={{ background: SPHERE_SHADING }}
                            />
                          </div>
                        </div>

                        {/* Orbit ring that draws itself on hover */}
                        <svg
                          data-media-planet-ring
                          aria-hidden="true"
                          viewBox="0 0 100 100"
                          className="pointer-events-none absolute left-[-9%] top-[-9%] h-[118%] w-[118%] -rotate-90 overflow-visible"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r="49"
                            fill="none"
                            stroke={`rgb(${tint})`}
                            strokeWidth="0.8"
                            strokeLinecap="round"
                            pathLength={1}
                            strokeDasharray="1 2"
                            strokeDashoffset={1}
                          />
                        </svg>

                        {/* Title appears when the planet is close, or immediately on hover */}
                        <div
                          data-media-planet-label
                          className="pointer-events-none absolute left-1/2 top-full mt-3 w-[150%] -translate-x-1/2 text-center opacity-0"
                        >
                          <p
                            className="text-[6px] font-semibold tracking-[0.14em]"
                            style={{ color: `rgb(${tint})` }}
                          >
                            {item.category.toUpperCase()} / {item.number}
                          </p>
                          <h3 className="mt-1 font-display text-[9px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[11px]">
                            {item.title}
                          </h3>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Static layout for reduced-motion preferences */}
                <div
                  data-media-reduced-grid
                  className="relative z-30 mx-auto hidden w-full max-w-6xl grid-cols-1 gap-5 px-5 motion-reduce:grid sm:grid-cols-2 lg:grid-cols-3"
                >
                  {mediaItems.map((item) => (
                    <article
                      key={item.id}
                      className="overflow-hidden border border-white/10 bg-brand-charcoal"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="aspect-[1.4/1] w-full object-cover"
                        loading="lazy"
                      />
                      <div className="p-5">
                        <p className="text-[8px] font-semibold tracking-[0.18em] text-brand-gold">
                          {item.category.toUpperCase()} / {item.number}
                        </p>
                        <h3 className="mt-3 font-display text-lg font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-6 text-white/50">
                          {item.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelected(item)}
                          className="mt-4 text-[9px] font-semibold tracking-[0.22em] text-brand-gold"
                        >
                          {VERB[item.category]}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Screen-edge details */}
                <div className="pointer-events-none absolute inset-x-5 bottom-6 z-[110] flex items-end justify-between sm:inset-x-10 sm:bottom-10">
                  <div>
                    <p className="text-[8px] font-semibold tracking-[0.22em] text-brand-gold">
                      DAVID CHEKWAS
                    </p>
                    <p className="mt-2 text-[8px] tracking-[0.16em] text-white/35">
                      VIDEO · PODCAST · PRESS
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[8px] font-semibold tracking-[0.2em] text-white/50">
                      SCROLL TO ORBIT
                    </p>
                    <p
                      data-media-counter
                      className="mt-2 text-[8px] tracking-[0.16em] text-white/30"
                    >
                      01 — 06
                    </p>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[120] h-px bg-white/10">
                  <div
                    data-media-scroll-progress
                    className="h-full origin-left scale-x-0 bg-brand-gold"
                  />
                </div>
              </div>
            </section>
          </main>
        </>
      )}

      {selected && <MediaDetail item={selected} onClose={closeItem} />}
    </div>
  );
}

/** Phones and tablets: a plain list of round planets. No scroll-linked animation. */
function MediaLite({
  items,
  onSelect,
}: {
  items: MediaItem[];
  onSelect: (id: number) => void;
}) {
  const rootRef = useRef<HTMLElement>(null);

  // One light observer fades each planet in once.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-lite-item]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "none";
          observer.unobserve(el);
        });
      },
      { threshold: 0.15 },
    );

    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(22px)";
      el.style.transition = "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main
      ref={rootRef}
      aria-label="David Chekwas media universe"
      className="bg-brand-ink"
    >
      <section className="px-5 pb-14 pt-28 sm:px-10">
        <p className="mb-5 text-[10px] font-semibold tracking-[0.3em] text-brand-gold">
          BEYOND THE STAGE
        </p>
        <h1 className="font-display text-[clamp(2.6rem,11vw,5rem)] font-semibold leading-[0.9] tracking-[-0.07em]">
          A UNIVERSE
          <span className="mt-1 block font-editorial font-normal italic text-brand-gold">
            of perspectives.
          </span>
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
          Conversations, ideas and moments that move beyond the room.
        </p>
      </section>

      <ul className="grid gap-x-8 gap-y-12 px-5 pb-28 sm:grid-cols-2 sm:px-10">
        {items.map((item) => (
          <li key={item.id} data-lite-item>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              className="flex w-full items-center gap-5 text-left"
            >
              <span
                className="relative block size-28 shrink-0 overflow-hidden rounded-full border border-white/10 bg-brand-charcoal sm:size-32"
                style={{ boxShadow: `0 0 28px rgba(${PLANET_TINT[item.category]},0.25)` }}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{ background: SPHERE_SHADING }}
                />
              </span>

              <span className="min-w-0">
                <span
                  className="block text-[9px] font-semibold tracking-[0.2em]"
                  style={{ color: `rgb(${PLANET_TINT[item.category]})` }}
                >
                  {item.category.toUpperCase()} / {item.number}
                </span>
                <span className="mt-2 block font-display text-lg font-semibold leading-tight tracking-[-0.03em] text-white">
                  {item.title}
                </span>
                <span className="mt-3 block text-[9px] font-semibold tracking-[0.22em] text-white/45">
                  {VERB[item.category]}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}