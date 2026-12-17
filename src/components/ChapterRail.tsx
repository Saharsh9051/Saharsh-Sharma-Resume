import { CHAPTERS } from '../data/resumeData';

interface ChapterRailProps {
  activeChapterId: string;
}

export function ChapterRail({ activeChapterId }: ChapterRailProps) {
  return (
    <aside
      aria-label="Story chapters"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-4"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeChapterId;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-label={`Jump to chapter ${chapter.number}: ${chapter.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
          >
            <span
              className={`font-mono text-[11px] tabular-nums transition-all duration-200 ${
                isActive
                  ? 'translate-x-0 text-[#60A5FA] opacity-100'
                  : 'translate-x-1 text-[#6B7280] opacity-0 group-hover:translate-x-0 group-hover:text-[#D1D5DB] group-hover:opacity-100'
              }`}
            >
              {chapter.number} · {chapter.navLabel}
            </span>
            <span
              aria-hidden="true"
              className={`block h-[2px] transition-all duration-200 ${
                isActive
                  ? 'w-7 bg-[#3B82F6]'
                  : 'w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
