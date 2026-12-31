import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import type { Photo } from "@/content/media";
import { cn } from "@/lib/utils";

import { useOpenPhoto } from "./GalleryContext";

/** A photograph in the journey. Opens the full-screen viewer when selected. */
export function PhotoFrame({
  photo,
  className,
  frameClassName,
  caption,
  ratio,
  position = "center",
  parallax = false,
}: {
  photo: Photo;
  className?: string;
  frameClassName?: string;
  caption?: string;
  /** Crop to this aspect ratio, e.g. "4 / 5". Defaults to the photograph's own shape. */
  ratio?: string;
  position?: string;
  parallax?: boolean;
}) {
  const openPhoto = useOpenPhoto();
  const ref = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const moving = parallax && !reduced;

  return (
    <figure className={cn("min-w-0", className)}>
      <button
        ref={ref}
        type="button"
        onClick={() => openPhoto(photo.id)}
        aria-label={`View photograph full screen: ${photo.alt}`}
        className={cn(
          "group focus-ring relative block w-full cursor-zoom-in overflow-hidden bg-card",
          frameClassName,
        )}
        style={frameClassName ? undefined : { aspectRatio: ratio ?? `${photo.width} / ${photo.height}` }}
      >
        <motion.img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          draggable={false}
          style={moving && mounted ? { y, scale: 1.12, objectPosition: position } : { objectPosition: position }}
          className="h-full w-full object-cover transition-[filter] duration-700 group-hover:brightness-110"
        />
      </button>
      {caption ? (
        <figcaption className="mt-4 font-display text-lg leading-snug text-foreground/75 italic md:text-xl">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
