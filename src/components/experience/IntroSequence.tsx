import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { FULL_NAME } from "@/content/chapters";

const PRELUDE = [
  "Some lives are written.",
  "Some leave a mark.",
  "And some deserve to be remembered in both ways.",
];
const NAME_PARTS = FULL_NAME.split(" ");
const EASE = [0.22, 1, 0.36, 1] as const;

/** Chapter one, The Invitation: a quiet prelude, then the full name, then the way in. */
export function IntroSequence({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<"prelude" | "name">("prelude");

  useEffect(() => {
    if (phase !== "prelude") return;
    const timer = window.setTimeout(() => setPhase("name"), 7200);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <motion.section
      id="the-invitation"
      aria-label="Chapter 01 — The Invitation"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-void px-6"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <div
        aria-hidden="true"
        className="atmosphere pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[150vmax] -translate-x-1/2 -translate-y-1/2"
      />

      <AnimatePresence mode="wait">
        {phase === "prelude" ? (
          <motion.div
            key="prelude"
            className="relative w-full max-w-xl"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            {PRELUDE.map((line, i) => (
              <motion.p
                key={line}
                className="mb-6 font-display text-[clamp(1.75rem,6.5vw,3rem)] leading-[1.15] text-balance text-foreground last:mb-0"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 0.5 + i * 1.7, ease: EASE }}
              >
                {line}
              </motion.p>
            ))}
            <motion.button
              type="button"
              onClick={() => setPhase("name")}
              className="label-mono focus-ring mt-14 text-muted-foreground transition-colors hover:text-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              Skip opening
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="name"
            className="relative flex w-full max-w-5xl flex-col items-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="label-mono text-bronze"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
            >
              A personal experience for
            </motion.p>

            <h1
              aria-label={FULL_NAME}
              className="mt-7 text-[clamp(2.4rem,11.5vw,7.5rem)] leading-[0.94] font-medium tracking-[-0.045em]"
            >
              {NAME_PARTS.map((part, i) => (
                <span key={part} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: "108%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.25, delay: 0.9 + i * 0.5, ease: EASE }}
                  >
                    {part}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.span
              aria-hidden="true"
              className="mt-9 block h-px w-24 origin-left bg-bronze"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 3.1, ease: EASE }}
            />

            <motion.p
              className="mt-6 font-display text-[clamp(1.5rem,5vw,2.25rem)] tracking-wide italic"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: 3.4, ease: EASE }}
            >
              A Life in Motion
            </motion.p>

            <motion.button
              type="button"
              onClick={onEnter}
              className="label-mono focus-ring mt-12 inline-flex min-h-13 items-center gap-4 border border-foreground/35 px-7 py-4 text-foreground transition-colors duration-500 hover:bg-foreground hover:text-background"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 4.1 }}
            >
              Enter the experience
              <span aria-hidden="true">→</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
