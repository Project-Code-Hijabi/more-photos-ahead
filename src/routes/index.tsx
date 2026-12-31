import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import music from "@/assets/recipient/music/awwals-keepsake.mp3.asset.json";
import { BackgroundMusic } from "@/components/experience/BackgroundMusic";
import { ChapterNavigation } from "@/components/experience/ChapterNavigation";
import {
  StillBecoming,
  TheMind,
  TheMoments,
  ThePerson,
  TheVoice,
  TheWords,
} from "@/components/experience/Chapters";
import { GalleryContext } from "@/components/experience/GalleryContext";
import { ImageGallery } from "@/components/experience/ImageGallery";
import { IntroSequence } from "@/components/experience/IntroSequence";
import { WritingReader } from "@/components/experience/WritingReader";
import { chapters, type ChapterId } from "@/content/chapters";
import { gallery } from "@/content/media";

const TITLE = "Awwal, A Life in Motion";
const DESCRIPTION =
  "A birthday keepsake for Awwal, made with love by Asma Abisade.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);
  const [activeId, setActiveId] = useState<ChapterId>("the-person");
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [workIndex, setWorkIndex] = useState<number | null>(null);

  // The invitation holds the screen until the visitor chooses to enter.
  useEffect(() => {
    if (entered) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [entered]);

  // Which chapter is on screen: the last one whose top has passed the upper part of the view.
  useEffect(() => {
    if (!entered) return;
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current: ChapterId = "the-person";
      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (el && el.dataset["chapter"] && el.getBoundingClientRect().top <= line) {
          current = chapter.id;
        }
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entered]);

  const revisit = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setEntered(false);
  }, []);

  const selectChapter = useCallback(
    (id: ChapterId) => {
      if (id === "the-invitation") {
        revisit();
        return;
      }
      // Wait for the chapter menu to release the page before moving.
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    },
    [revisit],
  );

  const openPhoto = useCallback((photoId: string) => {
    const index = gallery.findIndex((photo) => photo.id === photoId);
    if (index >= 0) setPhotoIndex(index);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GalleryContext.Provider value={openPhoto}>
        <AnimatePresence>
          {entered ? null : <IntroSequence key="intro" onEnter={() => setEntered(true)} />}
        </AnimatePresence>

        {entered ? <ChapterNavigation activeId={activeId} onSelect={selectChapter} /> : null}
        {entered ? <BackgroundMusic src={music.url} /> : null}

        <main inert={!entered} aria-hidden={entered ? undefined : true}>
          <ThePerson />
          <TheMoments />
          <TheMind onOpenWork={setWorkIndex} />
          <TheVoice />
          <TheWords />
          <StillBecoming onRevisit={revisit} />
        </main>

        <ImageGallery
          index={photoIndex}
          onChange={setPhotoIndex}
          onClose={() => setPhotoIndex(null)}
        />
        <WritingReader
          index={workIndex}
          onChange={setWorkIndex}
          onClose={() => setWorkIndex(null)}
        />
      </GalleryContext.Provider>
    </MotionConfig>
  );
}
