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
    <Chapter id="the-person" label="The Person" className="pt-12 md:pt-12">
      <div className="relative w-full">
        <PhotoFrame
          photo={photos.purplePortrait}
          position="center 22%"
          parallax
          frameClassName="h-[88svh] min-h-[540px] max-h-[960px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-background via-background/70 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-10 md:px-10 md:pb-16">
          <Reveal>
            <h2 className="text-[clamp(1.75rem,6.5vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.03em] text-foreground">
              {FULL_NAME}
            </h2>
            <p className="mt-5 max-w-2xl font-display text-[clamp(1.375rem,4.5vw,2rem)] leading-[1.32] text-foreground/90 italic">
              Before the writing, the ideas, and everything you are still growing into, there is
              simply you, and having you in my life is something I never take for granted.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6 md:mt-28 md:px-10">
        <div className="grid grid-cols-12 items-start gap-5 md:gap-12">
          <Reveal className="col-span-12 md:col-span-7">
            <PhotoFrame photo={photos.gownMonochrome} />
          </Reveal>
          <Reveal className="col-span-10 col-start-3 md:col-span-5 md:col-start-8 md:mt-28" delay={0.15}>
            <PhotoFrame photo={photos.studioPortrait} />
            <p className="mt-6 font-display text-xl leading-[1.45] text-foreground/80 italic md:text-2xl">
              You carry a quiet kind of warmth and grace that stays with people long after you
              leave a room.
            </p>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}

/** Chapter three: memories revisited, never laid out as an album. */
export function TheMoments() {
  return (
    <Chapter id="the-moments" label="Our Moments" className="bg-void pt-0 md:pt-0">
      <div className="relative w-full">
        <PhotoFrame
          photo={photos.togetherEvening}
          parallax
          position="center 30%"
          frameClassName="h-[80svh] min-h-[460px] max-h-[900px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-void via-void/70 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-10 md:px-10 md:pb-16">
          <Reveal>
            <h2 className="font-display text-[clamp(2.5rem,9vw,5.25rem)] leading-[0.98] text-foreground">
              Our Moments
            </h2>
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.7] text-foreground/85 md:text-[1.1875rem]">
              The days we got to laugh together, stand side by side, and hold on to small memories
              that still make me smile every time I look back at them.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-12 items-center gap-x-5 gap-y-14 px-6 md:mt-28 md:gap-x-12 md:px-10">
        <Reveal className="col-span-12 md:col-span-5 md:col-start-1">
          <CinematicVideoPlayer video={videos.togetherIndoors} />
        </Reveal>
        <Reveal className="col-span-12 md:col-span-6 md:col-start-7 md:mt-20" delay={0.1}>
          <PhotoFrame photo={photos.togetherCelebration} />
        </Reveal>
      </div>

      <div className="mt-20 w-full md:mt-36">
        <PhotoFrame
          photo={photos.seatedAlone}
          parallax
          frameClassName="h-[72svh] min-h-[380px] max-h-[820px]"
        />
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-12 items-center gap-x-5 gap-y-14 px-6 md:mt-28 md:gap-x-12 md:px-10">
        <Reveal className="col-span-12 md:col-span-6">
          <PhotoFrame photo={photos.inTheAudience} />
        </Reveal>
        <Reveal className="col-span-12 md:col-span-5 md:col-start-8" delay={0.1}>
          <CinematicVideoPlayer video={videos.togetherOutdoors} />
        </Reveal>
      </div>

      <div className="mt-20 w-full md:mt-32">
        <Reveal className="mx-auto max-w-6xl md:px-10">
          <PhotoFrame photo={photos.seatedAloneWide} />
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl grid-cols-12 items-center gap-x-5 gap-y-10 px-6 md:mt-36 md:gap-x-12 md:px-10">
        <Reveal className="col-span-12 md:col-span-5 md:col-start-2">
          <CinematicVideoPlayer video={videos.candidEvent} />
        </Reveal>
        <Reveal className="col-span-12 md:col-span-5 md:col-start-8" delay={0.15}>
          <p className="font-display text-[clamp(1.625rem,5.5vw,2.375rem)] leading-[1.3] text-foreground/90 italic">
            I recorded this without you knowing, just watching you in your own element and feeling
            quietly grateful that I get to call you my brother.
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}

/** Chapter four: Inked Soul, the collection and the published work. */
export function TheMind({ onOpenWork }: { onOpenWork: (index: number) => void }) {
  return (
    <Chapter id="the-mind" label="Inked Soul" className="warm-glow">
      <ChapterHeading title="The Mind Behind the Ink">
        There is so much depth in the way you see the world, and watching you turn your thoughts
        into words has always amazed me.
      </ChapterHeading>

      <div className="mx-auto mt-16 max-w-5xl px-6 md:mt-28 md:px-10">
        <Reveal>
          <p className="font-display text-xl text-bronze italic md:text-2xl">Written as</p>
          <p className="mt-2 font-display text-[clamp(3.5rem,18vw,9.5rem)] leading-[0.92] italic">
            Inked Soul
          </p>
        </Reveal>

        <Reveal className="mt-16 md:mt-24">
          <div className="flex items-baseline justify-between border-b border-border pb-4">
            <h3 className="font-display text-2xl text-bronze italic">Eight pieces you wrote</h3>
            <p className="ui-label text-muted-foreground">Tap any title to read</p>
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
                  <span className="font-display text-xl text-bronze italic">{work.number}</span>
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
                  <span className="ui-label shrink-0 text-muted-foreground transition-colors duration-500 group-hover:text-foreground">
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
            className="rounded-sm border border-border bg-card/85 px-6 py-10 md:px-14 md:py-16"
          >
            <p className="font-display text-xl text-bronze italic md:text-2xl">
              Published on Selar
            </p>
            <h3 className="mt-4 max-w-2xl font-display text-[clamp(2rem,7vw,3.5rem)] leading-[1.05] text-balance">
              Your words out in the world
            </h3>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.75] text-foreground/80 md:text-[1.125rem]">
              Seeing your writing take that step beyond the page and reach readers of its own makes
              me so proud of you.
            </p>
            <a
              href={SELAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-label focus-ring mt-9 inline-flex min-h-13 items-center gap-3 rounded-full border border-bronze/60 bg-bronze/10 px-7 py-4 text-foreground transition-colors duration-500 hover:bg-foreground hover:text-background"
            >
              View your published work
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
    <Chapter id="the-voice" label="Your Voice & Growth" className="bg-void pt-0 md:pt-0">
      <div className="relative w-full">
        <PhotoFrame
          photo={photos.microphonePurple}
          position="center 18%"
          parallax
          frameClassName="h-[86svh] min-h-[500px] max-h-[940px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-void via-void/70 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-10 md:px-10 md:pb-16">
          <Reveal>
            <h2 className="font-display text-[clamp(2.5rem,9vw,5.25rem)] leading-[0.98] text-foreground">
              When You Speak
            </h2>
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.7] text-foreground/85 md:text-[1.1875rem]">
              You do not only write with conviction, you bring your ideas to life every time you
              pick up a microphone and hold a room.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6 md:mt-28 md:px-10">
        <div className="grid grid-cols-12 items-start gap-5 md:gap-12">
          <Reveal className="col-span-12 md:col-span-5 md:mt-24">
            <PhotoFrame photo={photos.microphoneTable} />
          </Reveal>
          <Reveal className="col-span-12 md:col-span-6 md:col-start-7" delay={0.15}>
            <PhotoFrame photo={photos.stateMeeting} caption="Speaking at the state meeting" />
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-5xl px-6 md:mt-44 md:px-10">
        <Reveal>
          <p className="font-display text-2xl text-bronze italic">April to December 2026</p>
          <h3 className="mt-4 font-display text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.02] text-balance">
            Nine Months of Becoming
          </h3>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.75] text-foreground/85 md:text-[1.1875rem]">
            Nine months of showing up, learning, stretching yourself, and patiently building your
            craft, and watching you see it through from start to finish made me beam with pride.
          </p>
        </Reveal>
        <Reveal className="mt-12 md:mt-20">
          <div className="rounded-sm border border-border bg-card/85 p-3 md:p-8">
            <PhotoFrame
              photo={photos.certificate}
              caption="Product Design fellowship, certificate of completion"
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
    <Chapter id="the-words" label="A Letter for You" className="warm-glow">
      <ChapterHeading title="A Letter for You" align="center">
        <span className="font-display text-2xl text-bronze italic">From Asma Abisade</span>
      </ChapterHeading>

      <Reveal className="mx-auto mt-16 max-w-[40rem] px-6 md:mt-24" y={36}>
        <article className="border-t border-bronze/60 pt-12 md:pt-16">
          <p className="font-display text-2xl tracking-wide text-bronze">{letter.salutation}</p>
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
      label="Happy Birthday"
      className="bg-void pb-20 md:pb-28"
    >
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="space-y-8 font-display text-[clamp(1.875rem,6.5vw,3.25rem)] leading-[1.2] text-balance md:space-y-10">
          <Reveal>
            <p>
              Every part of your story so far has only been the beginning, and I cannot wait to
              watch everything that unfolds for you next.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-bronze italic">
              To my brother who never stops growing, may this new year bring you peace, ease, and
              beautiful moments that surprise even you.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-20 w-full md:mt-32">
        <PhotoFrame
          photo={photos.studioPortraitClose}
          position="center 22%"
          parallax
          frameClassName="h-[88svh] min-h-[560px] max-h-[960px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/65 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-12 md:px-10 md:pb-16">
          <Reveal>
            <p className="font-display text-2xl text-bronze italic">2 January</p>
            <h2 className="mt-4 text-[clamp(2.25rem,10vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
              <span className="block font-display text-[0.65em] font-normal tracking-normal italic">
                Happy Birthday
              </span>
              <span className="mt-3 block">{FULL_NAME}</span>
            </h2>
            <span aria-hidden="true" className="mt-8 block h-px w-24 bg-bronze" />
            <p className="mt-5 font-display text-2xl text-foreground/85 italic">
              With all my love, Asma Abisade
            </p>
            <button
              type="button"
              onClick={onRevisit}
              className="ui-label focus-ring pointer-events-auto mt-10 inline-flex min-h-13 items-center gap-3 rounded-full border border-bronze/60 bg-void/70 px-7 py-4 text-foreground backdrop-blur-sm transition-colors duration-500 hover:bg-foreground hover:text-background"
            >
              <span aria-hidden="true">↑</span>
              Start from the beginning
            </button>
          </Reveal>
        </div>
      </div>

      <p className="mt-16 px-6 text-center font-display text-xl text-muted-foreground italic md:mt-20">
        Made with love for you, always
      </p>
    </Chapter>
  );
}
