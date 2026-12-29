import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { works } from "@/content/works";

/** The dedicated, distraction-free reading view for one work at a time. */
export function WritingReader({
  index,
  onChange,
  onClose,
}: {
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const work = index === null ? undefined : works[index];
  const previous = index === null ? undefined : works[index - 1];
  const next = index === null ? undefined : works[index + 1];

  const measure = () => {
    const el = scroller.current;
    if (!el) return;
    const distance = el.scrollHeight - el.clientHeight;
    setProgress(distance <= 0 ? 1 : Math.min(1, el.scrollTop / distance));
  };

  useEffect(() => {
    if (index === null) return;
    scroller.current?.scrollTo({ top: 0 });
    // Wait a frame so the new work is laid out before measuring.
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [index]);

  const pagerClass =
    "focus-ring group flex min-h-16 min-w-0 flex-col justify-center gap-2 py-4 text-muted-foreground transition-colors hover:text-foreground";

  return (
    <Dialog.Root open={index !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-void data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-500" />
        <Dialog.Content
          ref={scroller}
          onScroll={measure}
          aria-describedby={undefined}
          className="fixed inset-0 z-[61] overflow-y-auto outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-700"
        >
          <div className="sticky top-0 z-10 bg-void/90 backdrop-blur-md">
            <div className="grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 md:px-10">
              <Dialog.Close className="label-mono focus-ring inline-flex h-11 min-w-0 items-center gap-3 justify-self-start text-foreground transition-colors hover:text-bronze">
                <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">Back to collection</span>
              </Dialog.Close>
              <p className="label-mono shrink-0 text-muted-foreground" aria-live="polite">
                {work ? `Work ${work.number} / 08` : ""}
              </p>
            </div>
            <div
              role="progressbar"
              aria-label="Reading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="h-px bg-border"
            >
              <div
                className="h-full origin-left bg-bronze transition-transform duration-200 ease-out"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {work ? (
              <motion.article
                key={work.slug}
                className="mx-auto max-w-[38rem] px-6 pt-16 pb-20 md:pt-24"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="label-mono text-bronze">Inked Soul</p>
                <Dialog.Title className="mt-6 text-[clamp(1.875rem,7vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance">
                  {work.title}
                </Dialog.Title>
                {work.subtitle ? (
                  <p className="mt-5 font-display text-2xl leading-snug text-muted-foreground italic">
                    {work.subtitle}
                  </p>
                ) : null}
                <span aria-hidden="true" className="mt-10 block h-px w-16 bg-bronze" />

                <div
                  className={
                    work.form === "prose"
                      ? "mt-12 space-y-8 font-display text-[1.4375rem] leading-[1.6] md:text-[1.625rem]"
                      : "mt-12 space-y-4 font-display text-[1.375rem] leading-[1.4] md:text-[1.625rem] [&>p]:pl-7 [&>p]:-indent-7"
                  }
                >
                  {work.lines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <p className="label-mono mt-16 text-muted-foreground">
                  <span aria-hidden="true">— </span>Inked Soul
                </p>
              </motion.article>
            ) : null}
          </AnimatePresence>

          {index !== null ? (
            <nav
              aria-label="Move between works"
              className="mx-auto grid max-w-[38rem] grid-cols-2 gap-6 border-t border-border px-6 pb-16"
            >
              {previous ? (
                <button
                  type="button"
                  className={`${pagerClass} items-start text-left`}
                  onClick={() => onChange(index - 1)}
                >
                  <span className="label-mono inline-flex items-center gap-2 text-bronze">
                    <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
                  </span>
                  <span className="text-sm leading-snug">{previous.title}</span>
                </button>
              ) : (
                <span />
              )}
              {next ? (
                <button
                  type="button"
                  className={`${pagerClass} items-end text-right`}
                  onClick={() => onChange(index + 1)}
                >
                  <span className="label-mono inline-flex items-center gap-2 text-bronze">
                    Next <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-snug">{next.title}</span>
                </button>
              ) : (
                <span />
              )}
            </nav>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
