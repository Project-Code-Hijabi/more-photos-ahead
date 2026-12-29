import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { FULL_NAME, SELAR_URL, type ChapterId } from "@/content/chapters";
import { letter } from "@/content/letter";
import { photos, videos } from "@/content/media";
import { works } from "@/content/works";
import { cn } from "@/lib/utils";

import { CinematicVideoPlayer } from "./CinematicVideoPlayer";
import { PhotoFrame } from "./PhotoFrame";
import { ChapterHeading, Reveal } from "./Reveal";

function Chapter({
  id,
  label,
  className,
  children,
}: {
  id: ChapterId;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-chapter={id}
      aria-label={label}
      className={cn("scroll-mt-12 py-24 md:py-40", className)}
    >
      {children}
    </section>
  );
}

/** Chapter two: the person, before anything else. */
export function ThePerson() {
  return (
    <Chapter id="the-person" label="Chapter 02 — The Person" className="pt-28 md:pt-44">
      <ChapterHeading number="02" label="A Life in Motion" title="The Person">
        “Before the words, before the ideas, before everything he is becoming, there is the
        person.”
      </ChapterHeading>

      <div className="mx-auto mt-16 max-w-6xl md:mt-28 md:px-10">
        <Reveal>
          <PhotoFrame
            photo={photos.purplePortrait}
            ratio="4 / 5"
            position="center 25%"
            parallax
            className="md:mx-auto md:max-w-3xl"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-12 items-start gap-4 px-6 md:mt-20 md:gap-10 md:px-0">
          <Reveal className="col-span-7 md:col-span-6 md:col-start-2">
            <PhotoFrame photo={photos.gownMonochrome} />
          </Reveal>
          <Reveal className="col-span-5 mt-20 md:col-span-4 md:mt-40" delay={0.15}>
            <PhotoFrame photo={photos.studioPortrait} />
          </Reveal>
        </div>

        <Reveal className="mt-16 px-6 md:mt-24 md:px-0">
          <p className="label-mono text-muted-foreground">The name</p>
          <p className="mt-4 max-w-3xl text-[clamp(1.5rem,6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">
            {FULL_NAME}
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}

/** Chapter three: memories revisited, never laid out as an album. */
export function TheMoments() {
  return (
    <Chapter id="the-moments" label="Chapter 03 — The Moments" className="bg-void">
      <ChapterHeading number="03" label="Asma & Ayanda" title="The Moments">
        Some moments were planned. Most were simply kept.
      </ChapterHeading>

      <Reveal className="mt-16 md:mt-28">
        <PhotoFrame
          photo={photos.togetherEvening}
          parallax
          className="mx-auto max-w-[110rem]"
          ratio="1280 / 914"
        />
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-12 items-start gap-x-4 gap-y-12 px-6 md:mt-24 md:gap-x-10 md:px-10">
        <Reveal className="col-span-8 md:col-span-4 md:col-start-2">
          <CinematicVideoPlayer video={videos.togetherIndoors} />
        </Reveal>
        <Reveal
          className="col-span-10 col-start-3 md:col-span-5 md:col-start-7 md:mt-32"
          delay={0.1}
        >
          <PhotoFrame photo={photos.togetherCelebration} />
        </Reveal>
      </div>

      <Reveal className="mt-20 md:mt-36">
        <PhotoFrame
          photo={photos.seatedAlone}
          parallax
          className="mx-auto max-w-[110rem]"
        />
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-12 items-end gap-x-4 gap-y-12 px-6 md:mt-24 md:gap-x-10 md:px-10">
        <Reveal className="col-span-7 md:col-span-5">
          <PhotoFrame photo={photos.inTheAudience} />
        </Reveal>
        <Reveal className="col-span-5 md:col-span-3 md:col-start-8" delay={0.1}>
          <CinematicVideoPlayer video={videos.togetherOutdoors} />
        </Reveal>
        <Reveal className="col-span-12 md:col-span-8 md:col-start-3">
          <PhotoFrame photo={photos.seatedAloneWide} />
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl grid-cols-12 items-center gap-x-4 gap-y-8 px-6 md:mt-36 md:gap-x-10 md:px-10">
        <Reveal className="col-span-9 md:col-span-4 md:col-start-3">
          <CinematicVideoPlayer video={videos.candidEvent} />
        </Reveal>
        <Reveal className="col-span-12 md:col-span-4" delay={0.15}>
          <p className="label-mono text-bronze">Unnoticed</p>
          <p className="mt-4 font-display text-[clamp(1.75rem,6vw,2.5rem)] leading-[1.2] italic">
            “An ordinary moment, captured without an occasion.”
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}

/** Chapter four: Inked Soul, the collection and the published work. */
export function TheMind({ onOpenWork }: { onOpenWork: (index: number) => void }) {
  return (
    <Chapter id="the-mind" label="Chapter 04 — The Mind">
      <ChapterHeading number="04" label="The Mind" title="The Mind Behind the Ink">
        “Some thoughts are too significant to remain unspoken. Others find their way onto a
        page.”
      </ChapterHeading>

      <div className="mx-auto mt-16 max-w-5xl px-6 md:mt-28 md:px-10">
        <Reveal>
          <p className="label-mono text-muted-foreground">Written as</p>
          <p className="mt-3 font-display text-[clamp(3.5rem,19vw,10rem)] leading-[0.9] italic">
            Inked Soul
          </p>
        </Reveal>

        <Reveal className="mt-16 md:mt-24">
          <div className="flex items-baseline justify-between border-b border-border pb-4">
            <h3 className="label-mono text-bronze">The collection</h3>
            <p className="label-mono text-muted-foreground">08 works</p>
          </div>
        </Reveal>
        <ol>
          {works.map((work, index) => (
            <li key={work.slug} className="border-b border-border">
              <Reveal y={16}>
                <button
                  type="button"
                  onClick={() => onOpenWork(index)}
                  aria-label={`Read work ${work.number}: ${work.title}`}
                  className="group focus-ring grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-6 text-left md:grid-cols-[4rem_minmax(0,1fr)_auto] md:py-8"
                >
                  <span className="label-mono text-bronze">{work.number}</span>
                  <span className="min-w-0">
                    <span className="block text-[clamp(1.25rem,5.2vw,2.25rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance transition-colors duration-500 group-hover:text-bronze">
                      {work.title}
                    </span>
                    {work.subtitle ? (
                      <span className="mt-2 block font-display text-lg leading-snug text-muted-foreground italic md:text-xl">
                        {work.subtitle}
                      </span>
                    ) : null}
                  </span>
                  <span className="label-mono shrink-0 text-muted-foreground transition-colors duration-500 group-hover:text-foreground">
                    Read
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-20 md:mt-32">
          <aside
            aria-label="Published work on Selar"
            className="border border-border bg-card px-6 py-10 md:px-14 md:py-16"
          >
            <p className="label-mono text-bronze">Published on Selar</p>
            <h3 className="mt-6 max-w-2xl text-[clamp(1.625rem,6.5vw,3rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance uppercase">
              A work that found its way into the world
            </h3>
            <p className="mt-6 max-w-xl font-display text-[clamp(1.375rem,4.4vw,1.875rem)] leading-[1.3] text-foreground/85 italic">
              “Some words remain on a page. Others take a step further and find their readers.”
            </p>
            <a
              href={SELAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono focus-ring mt-10 inline-flex min-h-13 items-center gap-3 border border-foreground/35 px-6 py-4 text-foreground transition-colors duration-500 hover:bg-foreground hover:text-background"
            >
              Explore the publication
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </aside>
        </Reveal>
      </div>
    </Chapter>
  );
}

/** Chapter five: the voice, and nine months of becoming. */
export function TheVoice() {
  return (
    <Chapter id="the-voice" label="Chapter 05 — The Voice & The Becoming" className="bg-void">
      <ChapterHeading
        number="05"
        label="The Voice & The Becoming"
        title="The Voice Behind the Ideas"
      >
        “Some people communicate through what they write. Others make their ideas come alive
        when they speak.”
      </ChapterHeading>

      <div className="mx-auto mt-16 max-w-6xl md:mt-28 md:px-10">
        <Reveal>
          <PhotoFrame
            photo={photos.microphonePurple}
            ratio="4 / 5"
            position="center 20%"
            parallax
            className="md:mx-auto md:max-w-3xl"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-12 items-start gap-4 px-6 md:mt-20 md:gap-10 md:px-0">
          <Reveal className="col-span-6 mt-16 md:col-span-4 md:col-start-2 md:mt-32">
            <PhotoFrame photo={photos.microphoneTable} />
          </Reveal>
          <Reveal className="col-span-6 md:col-span-5 md:col-start-7" delay={0.15}>
            <PhotoFrame photo={photos.stateMeeting} caption="At the state meeting" />
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-5xl px-6 md:mt-44 md:px-10">
        <Reveal>
          <p className="label-mono text-bronze">April — December 2026</p>
          <h3 className="mt-6 text-[clamp(2rem,8vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.03em] text-balance uppercase">
            Nine months of becoming
          </h3>
          <p className="mt-8 max-w-2xl font-display text-[clamp(1.5rem,4.6vw,2.25rem)] leading-[1.25] text-foreground/90 italic">
            “A season of growth. Nine months of learning, exploration, discipline and developing
            the craft.”
          </p>
        </Reveal>
        <Reveal className="mt-12 md:mt-20">
          <div className="border border-border bg-card p-3 md:p-8">
            <PhotoFrame
              photo={photos.certificate}
              caption="Product Design fellowship — certificate of completion"
            />
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}

/** Chapter six: the letter, revealed as one composition. */
export function TheWords() {
  return (
    <Chapter id="the-words" label="Chapter 06 — The Words Left Unsaid">
      <ChapterHeading
        number="06"
        label="A letter from Asma Abisade"
        title="The Words Left Unsaid"
      />

      <Reveal className="mx-auto mt-16 max-w-[40rem] px-6 md:mt-24" y={36}>
        <article className="border-t border-bronze/60 pt-12 md:pt-16">
          <p className="label-mono text-bronze">{letter.salutation}</p>
          <div className="mt-10 space-y-7 text-[1.0625rem] leading-[1.85] text-foreground md:text-[1.1875rem]">
            {letter.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-14 font-display text-2xl text-foreground/85 italic">
            {letter.signOff}
          </p>
          <p className="mt-3 font-display text-[clamp(2.25rem,10vw,3.5rem)] leading-none tracking-wide text-bronze">
            {letter.signature}
          </p>
        </article>
      </Reveal>
    </Chapter>
  );
}

/** Chapter seven: the final scene. */
export function StillBecoming({ onRevisit }: { onRevisit: () => void }) {
  return (
    <Chapter
      id="still-becoming"
      label="Chapter 07 — Still Becoming"
      className="bg-void pb-20 md:pb-28"
    >
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <p className="label-mono text-bronze">
            Chapter 07 <span aria-hidden="true">—</span> Still Becoming
          </p>
        </Reveal>
        <div className="mt-10 space-y-8 font-display text-[clamp(1.875rem,7.5vw,3.75rem)] leading-[1.12] text-balance md:space-y-12">
          <Reveal>
            <p>“Every story has another chapter.”</p>
          </Reveal>
          <Reveal>
            <p>“And yours is still being written.”</p>
          </Reveal>
          <Reveal>
            <p className="text-foreground/80 italic">
              “To the man who keeps becoming. May your story continue to surprise you.”
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-24 grid max-w-6xl items-end gap-y-12 md:mt-40 md:grid-cols-12 md:gap-x-12 md:px-10">
        <Reveal className="px-6 md:col-span-5 md:px-0">
          <PhotoFrame photo={photos.studioPortraitClose} parallax />
        </Reveal>
        <Reveal className="px-6 md:col-span-7 md:px-0" delay={0.15}>
          <p className="label-mono text-bronze">02 January</p>
          <h2 className="mt-6 text-[clamp(2.4rem,11.5vw,6rem)] leading-[0.94] font-medium tracking-[-0.045em]">
            <span className="block font-display text-[0.62em] tracking-normal italic">
              Happy Birthday
            </span>
            <span className="mt-4 block">{FULL_NAME}</span>
          </h2>
          <span aria-hidden="true" className="mt-9 block h-px w-24 bg-bronze" />
          <p className="label-mono mt-6 text-muted-foreground">From Asma Abisade</p>
          <button
            type="button"
            onClick={onRevisit}
            className="label-mono focus-ring mt-14 inline-flex min-h-13 items-center gap-4 border border-foreground/35 px-7 py-4 text-foreground transition-colors duration-500 hover:bg-foreground hover:text-background"
          >
            <span aria-hidden="true">↑</span>
            Revisit the journey
          </button>
        </Reveal>
      </div>

      <p className="label-mono mt-24 px-6 text-center text-muted-foreground md:mt-32">
        A Life in Motion <span aria-hidden="true">·</span> A story still being written
      </p>
    </Chapter>
  );
}
