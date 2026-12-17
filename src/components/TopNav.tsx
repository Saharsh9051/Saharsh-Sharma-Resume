import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Check, Download, Loader2, Menu, X } from 'lucide-react';
import { CHAPTERS, PROFILE } from '../data/resumeData';
import { downloadResumePdf } from '../utils/resumeDownload';

interface TopNavProps {
  activeChapterId: string;
}

type DownloadState = 'idle' | 'downloading' | 'downloaded' | 'error';

const NAV_CHAPTERS = CHAPTERS.filter((chapter) => chapter.id !== 'opening');

export function TopNav({ activeChapterId }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloadState, setDownloadState] = useState<DownloadState>('idle');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleResumeDownload = async () => {
    if (downloadState === 'downloading') {
      return;
    }
    setDownloadState('downloading');
    const result = await downloadResumePdf();
    setDownloadState(result.ok ? 'downloaded' : 'error');
    window.setTimeout(() => {
      setDownloadState('idle');
    }, 2600);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#050505]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#opening"
          className="font-display text-lg font-semibold tracking-tight text-white transition-colors hover:text-[#60A5FA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Five concise single-line text navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_CHAPTERS.map((chapter) => {
            const isActive = activeChapterId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {chapter.navLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#3B82F6] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop + accessible menu button on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleResumeDownload}
            disabled={downloadState === 'downloading'}
            aria-label="Download Saharsh Sharma Resume PDF"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            {downloadState === 'downloading' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : downloadState === 'downloaded' ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {downloadState === 'downloading'
                ? 'Downloading...'
                : downloadState === 'downloaded'
                  ? 'Downloaded'
                  : downloadState === 'error'
                    ? 'Retry PDF'
                    : 'Resume PDF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#E5E7EB] transition-colors hover:border-white/25 hover:text-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Hardware-accelerated scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#93C5FD]"
      />

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-white/[0.08] bg-[#08090C]/95 px-6 py-4 backdrop-blur-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_CHAPTERS.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.06] text-white'
                      : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{chapter.navLabel}</span>
                  <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                    {chapter.number}
                  </span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                void handleResumeDownload();
              }}
              disabled={downloadState === 'downloading'}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-75"
            >
              {downloadState === 'downloading' ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : downloadState === 'downloaded' ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {downloadState === 'downloading'
                  ? 'Downloading PDF...'
                  : downloadState === 'downloaded'
                    ? 'Resume Downloaded'
                    : 'Download Resume PDF'}
              </span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
