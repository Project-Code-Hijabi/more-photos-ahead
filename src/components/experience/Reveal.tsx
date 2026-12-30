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
  title,
  align = "left",
  children,
}: {
  title: string;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <header className={cn("mx-auto max-w-5xl px-6 md:px-10", centered && "text-center")}>
      <Reveal>
        <h2 className="font-display text-[clamp(2.5rem,9vw,5.25rem)] leading-[0.98] font-normal tracking-[-0.015em] text-balance text-foreground">
          {title}
        </h2>
      </Reveal>
      {children ? (
        <Reveal delay={0.15}>
          <div
            className={cn(
              "mt-6 max-w-2xl text-[1.0625rem] leading-[1.75] text-foreground/80 md:text-[1.1875rem]",
              centered && "mx-auto",
            )}
          >
            {children}
          </div>
        </Reveal>
      ) : null}
    </header>
  );
}
