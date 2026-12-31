import { Music2, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Sound is always a choice, and never competes with the memory videos. */
export function BackgroundMusic({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const pauseForVideo = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) audio.current?.pause();
    };
    const pauseWhenHidden = () => {
      if (document.hidden) audio.current?.pause();
    };
    document.addEventListener("play", pauseForVideo, true);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      document.removeEventListener("play", pauseForVideo, true);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);

  const toggle = async () => {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    if (Array.from(document.querySelectorAll("video")).some((video) => !video.paused)) return;
    setError(false);
    player.volume = 0.2;
    try {
      await player.play();
    } catch {
      setError(true);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2 md:right-8 md:bottom-8">
      <audio
        ref={audio}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true); }}
      />
      {error ? <p role="status" className="rounded-lg bg-void px-3 py-2 text-sm text-foreground">The music could not play. Please try again.</p> : null}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-bronze/60 bg-void/90 px-4 py-3 text-sm text-foreground shadow-lg backdrop-blur-md"
      >
        {playing ? <Pause aria-hidden="true" className="size-4" /> : <Music2 aria-hidden="true" className="size-4" />}
        {playing ? "Pause music" : "Play gentle music"}
      </button>
    </div>
  );
}