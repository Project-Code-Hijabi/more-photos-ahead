import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Scene transition: content settles into place once as it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ChapterHeading({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-5xl px-6 md:px-10">
      <Reveal>
        <p className="label-mono text-bronze">
          Chapter {number} <span aria-hidden="true">—</span> {label}
        </p>
        <h2 className="mt-6 text-[clamp(2.25rem,8.5vw,5rem)] leading-[0.98] font-medium tracking-[-0.03em] text-balance uppercase">
          {title}
        </h2>
      </Reveal>
      {children ? (
        <Reveal delay={0.15}>
          <div className="mt-8 max-w-2xl font-display text-[clamp(1.5rem,4.6vw,2.25rem)] leading-[1.25] text-foreground/90 italic">
            {children}
          </div>
        </Reveal>
      ) : null}
    </header>
  );
}
