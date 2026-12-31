import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

import { gallery } from "@/content/media";

const pad = (n: number) => String(n).padStart(2, "0");

/** Full-screen photograph viewer with previous/next, arrow keys and swipe. */
export function ImageGallery({
  index,
  onChange,
  onClose,
}: {
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const startX = useRef<number | null>(null);
  const open = index !== null;
  const current = open ? gallery[index] : undefined;
  const total = gallery.length;

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + total) % total);
  };

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onChange((index + 1) % total);
      if (event.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onChange, total]);

  const controlClass =
    "focus-ring inline-flex size-12 items-center justify-center rounded-full border border-border bg-void/60 text-foreground transition-colors hover:bg-foreground hover:text-background";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-void data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-500" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[71] flex flex-col outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-500"
        >
          <Dialog.Title className="sr-only">Photograph viewer</Dialog.Title>
          <div className="flex items-center justify-between px-4 py-4 md:px-8">
            <p className="ui-label text-muted-foreground" aria-live="polite">
              {open ? `${pad(index + 1)} of ${pad(total)}` : ""}
            </p>
            <Dialog.Close className={controlClass} aria-label="Close photograph viewer">
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-4 select-none md:px-24"
            onPointerDown={(event) => {
              startX.current = event.clientX;
            }}
            onPointerUp={(event) => {
              if (startX.current === null) return;
              const delta = event.clientX - startX.current;
              startX.current = null;
              if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              startX.current = null;
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {current ? (
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  draggable={false}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="max-h-full max-w-full object-contain"
                  style={{ width: "auto", height: "auto" }}
                />
              ) : null}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-5 md:px-8">
            <button
              type="button"
              className={controlClass}
              onClick={() => step(-1)}
              aria-label="Previous photograph"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <p className="min-w-0 flex-1 text-center font-display text-base leading-relaxed text-foreground/85 italic md:text-lg">
              {current?.caption}
            </p>
            <button
              type="button"
              className={controlClass}
              onClick={() => step(1)}
              aria-label="Next photograph"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
