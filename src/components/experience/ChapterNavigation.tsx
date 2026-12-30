import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";

import { chapters, type ChapterId } from "@/content/chapters";
import { cn } from "@/lib/utils";

/** The line across the top of the screen: how far through the journey the visitor is. */
function JourneyProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-px origin-left bg-bronze"
      style={{ scaleX }}
    />
  );
}

export function ChapterNavigation({
  activeId,
  onSelect,
}: {
  activeId: ChapterId;
  onSelect: (id: ChapterId) => void;
}) {
  const [open, setOpen] = useState(false);
  const active = chapters.find((chapter) => chapter.id === activeId) ?? chapters[1];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/75 backdrop-blur-md">
      <JourneyProgress />
      <div className="grid h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 md:px-10">
        <p
          className="min-w-0 truncate font-display text-lg text-foreground/85 italic"
          aria-live="polite"
        >
          {active.title}
        </p>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="ui-label focus-ring -mr-2 inline-flex h-11 shrink-0 items-center px-2 text-foreground/90 transition-colors hover:text-bronze">
            Menu
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[60] bg-void/97 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-500" />
            <Dialog.Content
              aria-describedby={undefined}
              className="fixed inset-0 z-[61] overflow-y-auto outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-500"
            >
              <div className="mx-auto flex min-h-full max-w-3xl flex-col px-6 pt-4 pb-12 md:px-10">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-xl text-bronze italic">
                    Jump to a part
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="focus-ring inline-flex size-11 items-center justify-center text-foreground transition-colors hover:text-bronze"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <nav aria-label="Chapters" className="my-auto py-10">
                  <ol>
                    {chapters.map((chapter) => {
                      const current = chapter.id === activeId;
                      return (
                        <li key={chapter.id} className="border-b border-border first:border-t">
                          <button
                            type="button"
                            aria-current={current ? "step" : undefined}
                            onClick={() => {
                              setOpen(false);
                              onSelect(chapter.id);
                            }}
                            className={cn(
                              "focus-ring flex w-full items-baseline justify-between gap-4 py-5 text-left transition-colors hover:text-foreground",
                              current ? "text-bronze" : "text-foreground/75",
                            )}
                          >
                            <span className="font-display text-[clamp(1.75rem,6vw,2.625rem)] leading-tight">
                              {chapter.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
