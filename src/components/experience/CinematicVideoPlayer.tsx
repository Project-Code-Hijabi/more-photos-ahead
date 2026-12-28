import { Play } from "lucide-react";
import { useState } from "react";

import type { Video } from "@/content/media";
import { cn } from "@/lib/utils";

/** Poster first; the video file is only requested once the visitor presses play. */
export function CinematicVideoPlayer({
  video,
  className,
  caption,
}: {
  video: Video;
  className?: string;
  caption?: string;
}) {
  const [started, setStarted] = useState(false);

  return (
    <figure className={cn("min-w-0", className)}>
      <div
        className="relative overflow-hidden bg-void"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        {started ? (
          <video
            className="h-full w-full object-contain"
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            aria-label={video.title}
            onPlay={(event) => {
              // One memory at a time: pause any other video still playing.
              document.querySelectorAll("video").forEach((other) => {
                if (other !== event.currentTarget) other.pause();
              });
            }}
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
              <span className="inline-flex size-16 items-center justify-center rounded-full border border-foreground/50 bg-void/50 text-foreground backdrop-blur-sm transition-colors duration-500 group-hover:bg-foreground group-hover:text-background">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
            </span>
            <span className="label-mono absolute bottom-4 left-4 text-foreground/80">
              Play film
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
