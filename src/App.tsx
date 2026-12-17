import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CHAPTERS } from './data/resumeData';
import { resolveActiveChapterId } from './utils/resumeHelpers';
import { preloadResumePdf } from './utils/resumeDownload';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { TopNav } from './components/TopNav';
import { ChapterRail } from './components/ChapterRail';
import { HeroChapter } from './components/HeroChapter';
import { StoryChapter } from './components/StoryChapter';
import { JourneyChapter } from './components/JourneyChapter';
import { CraftChapter } from './components/CraftChapter';
import { ShowcaseChapter } from './components/ShowcaseChapter';
import { FinaleChapter } from './components/FinaleChapter';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);

  useEffect(() => {
    preloadResumePdf();
    let rafId = 0;

    const updateActiveChapter = () => {
      const positions = CHAPTERS.map((chapter) => {
        const element = document.getElementById(chapter.id);
        return {
          id: chapter.id,
          top: element ? element.offsetTop : Number.POSITIVE_INFINITY,
        };
      });

      const nextActive = resolveActiveChapterId(
        CHAPTERS,
        positions,
        window.scrollY,
        Math.round(window.innerHeight * 0.35)
      );
      setActiveChapterId(nextActive);
    };

    const onScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientBackdrop />
        <TopNav activeChapterId={activeChapterId} />
        <ChapterRail activeChapterId={activeChapterId} />

        <main id="main-content" className="relative z-10">
          <HeroChapter />
          <StoryChapter />
          <JourneyChapter />
          <CraftChapter />
          <ShowcaseChapter />
          <FinaleChapter />
        </main>
      </div>
    </MotionConfig>
  );
}
