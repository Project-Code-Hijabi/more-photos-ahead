import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { Video } from "@/content/media";
import { cn } from "@/lib/utils";

/** Poster first; the video pauses automatically when the visitor scrolls away. */
export function CinematicVideoPlayer({
  video,
  className,
  frameClassName,
  caption,
}: {
  video: Video;
  className?: string;
  frameClassName?: string;
  caption?: string;
}) {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playScrollY = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const node = containerRef.current;
    const videoEl = videoRef.current;
    if (!node || !videoEl) return;

    const pauseVideo = () => {
      if (!videoEl.paused) videoEl.pause();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => !entry.isIntersecting || entry.intersectionRatio < 0.5)) {
          pauseVideo();
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(node);

    const onScroll = () => {
      if (Math.abs(window.scrollY - playScrollY.current) > 120) {
        pauseVideo();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [playing]);

  return (
    <figure ref={containerRef} className={cn("min-w-0", className)}>
      <div
        className={cn("relative overflow-hidden bg-void shadow-2xl shadow-void/60", frameClassName)}
        style={frameClassName ? undefined : { aspectRatio: `${video.width} / ${video.height}` }}
      >
        {started ? (
          <video
            ref={videoRef}
            className="h-full w-full object-contain"
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            aria-label={video.title}
            onPlay={(event) => {
              playScrollY.current = window.scrollY;
              setPlaying(true);
              // One memory at a time: pause any other video still playing.
              document.querySelectorAll("video").forEach((other) => {
                if (other !== event.currentTarget) other.pause();
              });
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play video: ${video.title}`}
            className="group focus-ring absolute inset-0 block h-full w-full"
          >
            <img
              src={video.poster}
              alt=""
              width={video.width}
              height={video.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover brightness-[0.8] transition-[filter] duration-700 group-hover:brightness-95"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex size-18 items-center justify-center rounded-full border border-foreground/45 bg-void/55 text-foreground backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:bg-foreground group-hover:text-background">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute bottom-5 left-5 font-display text-lg text-foreground/90 italic">
              Play this moment
            </span>
          </button>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-4 max-w-xs font-display text-xl leading-snug text-foreground/85 italic">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
