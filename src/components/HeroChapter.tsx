import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/resumeData';

export function HeroChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      id="opening"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen flex-col justify-between pt-24 pb-8 sm:pt-28 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="font-mono text-xs text-[#9CA3AF] tabular-nums">
              01 · {PROFILE.location} · {PROFILE.remoteContext}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,5vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-display text-lg font-medium text-[#60A5FA] sm:text-xl">
              {PROFILE.title} · {PROFILE.subtitle}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              {PROFILE.headline} Currently serving as{' '}
              <span className="font-medium text-white">
                Creative Technology &amp; Automation Engineer
              </span>{' '}
              at <span className="font-medium text-white">iStart Valley</span>, promoted from intern
              to full-time while completing a B.Tech in Computer Science (AI).
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#story"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <span>Explore the Story</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D1D5DB] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#60A5FA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                <span>Connect Directly</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Vessel with Parallax Depth */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0E1015] sm:h-[440px] lg:h-full lg:min-h-[430px]">
              {!imageError ? (
                <motion.img
                  src={PROFILE.portraitPath}
                  alt="Portrait of Saharsh Sharma, AI Engineer and Full-Stack Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  style={{ y: portraitY, scale: portraitScale }}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E1015] to-[#172033] p-8 text-center">
                  <span className="font-display text-4xl font-bold text-white">SS</span>
                  <span className="mt-2 text-sm text-[#9CA3AF]">{PROFILE.name}</span>
                </div>
              )}

              {/* Measured bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505]/90 via-[#050505]/45 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Creative Technology &amp; Automation Engineer
                  </p>
                  <p className="mt-0.5 text-xs text-[#D1D5DB]">
                    iStart Valley · Nov 2025 – Present
                  </p>
                </div>
                <span className="font-mono text-xs text-[#93C5FD] tabular-nums whitespace-nowrap shrink-0">
                  B.Tech AI &apos;26
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Factual Proof Strip below the Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:mt-10 lg:grid-cols-4"
        >
          {PROOF_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col justify-between bg-[#090B10] px-6 py-5"
            >
              <div className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-2">
                <p className="text-sm font-semibold text-[#E5E7EB]">{metric.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">{metric.context}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="mx-auto mt-6 flex w-full max-w-6xl items-center justify-between px-6 lg:px-8"
      >
        <a
          href="#story"
          className="group inline-flex items-center gap-3 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
        >
          <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/25 p-1">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-1.5 w-1 rounded-full bg-[#60A5FA]"
            />
          </span>
          <span>Scroll to unfold the interactive resume</span>
        </a>
        <span className="hidden font-mono text-xs text-[#6B7280] tabular-nums sm:inline">
          01 / 06
        </span>
      </motion.div>
    </section>
  );
}
