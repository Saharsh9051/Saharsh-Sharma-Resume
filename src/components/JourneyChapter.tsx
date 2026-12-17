import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, WORK_EXPERIENCE } from '../data/resumeData';
import { getJourneyVisibility, type JourneyFilter } from '../utils/resumeHelpers';

const JOURNEY_TABS: { id: JourneyFilter; label: string }[] = [
  { id: 'all', label: 'All Milestones' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'education', label: 'Education & Certifications' },
];

export function JourneyChapter() {
  const [filter, setFilter] = useState<JourneyFilter>('all');
  const [selectedStreamId, setSelectedStreamId] = useState<string>(
    WORK_EXPERIENCE.streams[0].id
  );

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const { showExperience, showEducation } = getJourneyVisibility(filter);
  const selectedStream =
    WORK_EXPERIENCE.streams.find((stream) => stream.id === selectedStreamId) ??
    WORK_EXPERIENCE.streams[0];

  return (
    <section id="journey" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Chapter Header + Interactive Segmented Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
              Chapter 03 · The Journey
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Career &amp; Academic Progression
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter career and academic milestones"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0D1016] p-1"
          >
            {JOURNEY_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Work Experience Interactive Spotlight */}
        {showExperience && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {WORK_EXPERIENCE.role}
                </h3>
                <p className="mt-2 text-sm text-[#D1D5DB]">
                  <span className="font-semibold text-white">{WORK_EXPERIENCE.company}</span>
                  <span className="mx-2 text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span>{WORK_EXPERIENCE.location}</span>
                  <span className="mx-2 text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#93C5FD]">{WORK_EXPERIENCE.progression}</span>
                </p>
              </div>
              <span className="font-mono text-sm text-[#9CA3AF] tabular-nums whitespace-nowrap shrink-0">
                {WORK_EXPERIENCE.period}
              </span>
            </div>

            {/* Interactive 7-Stream Explorer + Live System Architecture Diagram */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Clickable Numbered Stream Ledger */}
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
                {WORK_EXPERIENCE.streams.map((stream) => {
                  const isSelected = stream.id === selectedStream.id;
                  return (
                    <button
                      key={stream.id}
                      type="button"
                      onClick={() => setSelectedStreamId(stream.id)}
                      aria-pressed={isSelected}
                      className={`group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B82F6] ${
                        isSelected
                          ? 'bg-white/[0.04] px-4 -mx-4 rounded-lg'
                          : 'hover:bg-white/[0.02] px-4 -mx-4 rounded-lg'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 font-mono text-xs tabular-nums transition-colors ${
                            isSelected ? 'text-[#60A5FA]' : 'text-[#6B7280] group-hover:text-[#9CA3AF]'
                          }`}
                        >
                          {stream.index}
                        </span>
                        <div>
                          <p
                            className={`font-display text-base font-semibold transition-colors ${
                              isSelected ? 'text-white' : 'text-[#E5E7EB] group-hover:text-white'
                            }`}
                          >
                            {stream.title}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                            {stream.summary}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        aria-hidden="true"
                        className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                          isSelected
                            ? 'translate-x-0.5 text-[#60A5FA]'
                            : 'text-[#4B5563] group-hover:translate-x-0.5 group-hover:text-[#9CA3AF]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right: Focused Architectural Flow Panel */}
              <div className="lg:col-span-5">
                <div className="sticky top-28 rounded-2xl border border-white/[0.1] bg-[#0B0E14] p-7">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#9CA3AF]">
                    <span className="font-mono text-[#60A5FA] tabular-nums">
                      System {selectedStream.index} of 07
                    </span>
                    <span>{selectedStream.category}</span>
                  </div>

                  <h4 className="mt-4 font-display text-xl font-bold text-white">
                    {selectedStream.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                    {selectedStream.summary}
                  </p>

                  {/* Visual Pipeline Flow */}
                  <div className="mt-7 space-y-5 border-t border-white/[0.08] pt-6">
                    <div>
                      <p className="text-xs font-medium text-[#9CA3AF]">Input &amp; Scope</p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {selectedStream.inputLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[#60A5FA]" aria-hidden="true">
                      <span className="h-px flex-1 bg-white/[0.1]" />
                      <ArrowRight className="h-3.5 w-3.5" />
                      <span className="h-px flex-1 bg-white/[0.1]" />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-[#9CA3AF]">Core Technologies</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#E5E7EB]">
                        {selectedStream.engineStack.map((tech, idx) => (
                          <span key={tech}>
                            {tech}
                            {idx < selectedStream.engineStack.length - 1 && (
                              <span className="mx-2 text-white/30" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[#60A5FA]" aria-hidden="true">
                      <span className="h-px flex-1 bg-white/[0.1]" />
                      <ArrowRight className="h-3.5 w-3.5" />
                      <span className="h-px flex-1 bg-white/[0.1]" />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-[#9CA3AF]">Production Outcome</p>
                      <p className="mt-1 text-sm font-semibold text-[#93C5FD]">
                        {selectedStream.outcomeLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Academic Progression & Certifications */}
        {showEducation && (
          <div className={showExperience ? 'mt-20' : 'mt-12'}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Scroll-Animated Academic Spine */}
              <div className="lg:col-span-7" ref={timelineRef}>
                <h3 className="font-display text-2xl font-bold text-white">Education</h3>
                <div className="relative mt-8 pl-8">
                  {/* Track + Animated Fill Line */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 left-1.5 top-2 w-px bg-white/[0.12]"
                  />
                  <motion.div
                    aria-hidden="true"
                    style={{ scaleY: spineScaleY }}
                    className="absolute bottom-2 left-1.5 top-2 w-px origin-top bg-[#3B82F6]"
                  />

                  <div className="space-y-10">
                    {EDUCATION.map((edu, index) => (
                      <motion.div
                        key={edu.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.45,
                          delay: index * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="relative"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#60A5FA] bg-[#050505]"
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold text-white">
                            {edu.degree}
                          </h4>
                          <span className="font-mono text-sm font-medium text-[#60A5FA] tabular-nums">
                            {edu.score}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#D1D5DB]">{edu.institution}</p>
                        <p className="mt-1 font-mono text-xs text-[#9CA3AF] tabular-nums">
                          {edu.period}
                          <span className="mx-2 text-white/30" aria-hidden="true">
                            ·
                          </span>
                          {edu.location}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certifications Ledger */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-bold text-white">Certifications</h3>
                <div className="mt-8 space-y-4">
                  {CERTIFICATIONS.map((cert, index) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="rounded-xl border border-white/[0.09] bg-[#0B0E14] p-5 transition-colors hover:border-white/[0.2]"
                    >
                      <p className="font-mono text-xs text-[#60A5FA]">{cert.issuer}</p>
                      <h4 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-2 text-xs text-[#9CA3AF]">{cert.focus}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
