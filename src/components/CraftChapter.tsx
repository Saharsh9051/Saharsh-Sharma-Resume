import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resumeData';
import {
  countUniqueSkills,
  filterSkillGroups,
  type SkillFilter,
} from '../utils/resumeHelpers';

const DISCIPLINE_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'engineering', label: 'Engineering & AI' },
  { id: 'cloud', label: 'Cloud & Data' },
  { id: 'creative', label: 'Creative & Media' },
];

interface ConstellationNode {
  id: string;
  label: string;
  x: number;
  y: number;
  discipline: 'engineering' | 'cloud' | 'creative';
}

const CONSTELLATION_NODES: ConstellationNode[] = [
  { id: 'ai-llm', label: 'AI & LLM', x: 185, y: 68, discipline: 'engineering' },
  { id: 'languages', label: 'Languages', x: 75, y: 145, discipline: 'engineering' },
  { id: 'fullstack', label: 'Full-Stack', x: 155, y: 232, discipline: 'engineering' },
  { id: 'embedded-iot', label: 'IoT & ESP32', x: 68, y: 264, discipline: 'engineering' },
  { id: 'cloud-automation', label: 'Cloud & GCP', x: 350, y: 65, discipline: 'cloud' },
  { id: 'databases-devops', label: 'Databases', x: 465, y: 155, discipline: 'cloud' },
  { id: 'growth-search', label: 'SEO & AEO', x: 390, y: 245, discipline: 'cloud' },
  { id: 'video-production', label: 'Video Edit', x: 270, y: 318, discipline: 'creative' },
  { id: 'design-ai-creatives', label: 'AI Creatives', x: 120, y: 332, discipline: 'creative' },
  { id: 'social-media', label: 'Social Growth', x: 430, y: 328, discipline: 'creative' },
];

const CONSTELLATION_EDGES: [string, string][] = [
  ['ai-llm', 'fullstack'],
  ['ai-llm', 'cloud-automation'],
  ['languages', 'ai-llm'],
  ['languages', 'fullstack'],
  ['languages', 'embedded-iot'],
  ['fullstack', 'embedded-iot'],
  ['fullstack', 'databases-devops'],
  ['cloud-automation', 'databases-devops'],
  ['cloud-automation', 'growth-search'],
  ['growth-search', 'social-media'],
  ['video-production', 'design-ai-creatives'],
  ['video-production', 'social-media'],
  ['ai-llm', 'design-ai-creatives'],
];

export function CraftChapter() {
  const [discipline, setDiscipline] = useState<SkillFilter>('all');
  const [query, setQuery] = useState('');
  const [focusedGroupId, setFocusedGroupId] = useState<string | null>(null);

  const visibleGroups = useMemo(
    () => filterSkillGroups(SKILL_GROUPS, discipline, query),
    [discipline, query]
  );

  const visibleIds = useMemo(
    () => new Set(visibleGroups.map((group) => group.id)),
    [visibleGroups]
  );

  const totalUnique = useMemo(() => countUniqueSkills(SKILL_GROUPS), []);
  const visibleUnique = useMemo(() => countUniqueSkills(visibleGroups), [visibleGroups]);

  const nodeMap = useMemo(
    () => new Map(CONSTELLATION_NODES.map((node) => [node.id, node])),
    []
  );

  return (
    <section id="craft" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Chapter Heading & Interactive Lens Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
              Chapter 04 · The Craft
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical &amp; Creative Capabilities
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#9CA3AF]">
              Showing{' '}
              <span className="font-mono text-[#E5E7EB] tabular-nums">{visibleUnique}</span> of{' '}
              <span className="font-mono text-[#E5E7EB] tabular-nums">{totalUnique}</span> verified
              capabilities across {SKILL_GROUPS.length} engineering, cloud, IoT, and creative
              disciplines.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter capabilities by discipline"
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0D1016] p-1"
            >
              {DISCIPLINE_TABS.map((tab) => {
                const active = discipline === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setDiscipline(tab.id);
                      setFocusedGroupId(null);
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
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

            <div className="relative">
              <label htmlFor="skill-search" className="sr-only">
                Search skills and tools
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              />
              <input
                id="skill-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter skills (e.g. Gemini, Python)..."
                className="h-10 w-full rounded-lg border border-white/[0.1] bg-[#0B0E14] pl-9 pr-9 text-xs text-white placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none sm:w-64"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear skill filter"
                  className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#9CA3AF] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Visual Capability Topology + Clean Typographic Matrix */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Interactive Capability Constellation Diagram */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-white/[0.09] bg-[#090B10] p-6">
              <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                <span className="font-medium text-white">Capability Topology</span>
                <span>Click any node to isolate</span>
              </div>

              <svg
                viewBox="0 0 540 375"
                role="img"
                aria-label="Interactive topology diagram connecting ten technical, IoT, and creative skill domains"
                className="mt-4 w-full select-none"
              >
                {/* Concentric subtle reference arcs */}
                <circle
                  cx="270"
                  cy="192"
                  r="142"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="270"
                  cy="192"
                  r="82"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                />

                {/* Connecting edges */}
                {CONSTELLATION_EDGES.map(([fromId, toId]) => {
                  const from = nodeMap.get(fromId);
                  const to = nodeMap.get(toId);
                  if (!from || !to) return null;
                  const edgeHighlighted =
                    focusedGroupId === fromId ||
                    focusedGroupId === toId ||
                    (!focusedGroupId && visibleIds.has(fromId) && visibleIds.has(toId));
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={edgeHighlighted ? 'rgba(96, 165, 250, 0.45)' : 'rgba(255,255,255,0.07)'}
                      strokeWidth={edgeHighlighted ? 1.5 : 1}
                    />
                  );
                })}

                {/* Central Anchor Hub */}
                <circle
                  cx="270"
                  cy="192"
                  r="22"
                  fill="#0D121D"
                  stroke="#3B82F6"
                  strokeWidth="1.25"
                />
                <text
                  x="270"
                  y="196"
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  CORE
                </text>

                {/* Nine Domain Nodes */}
                {CONSTELLATION_NODES.map((node) => {
                  const isVisible = visibleIds.has(node.id);
                  const isFocused = focusedGroupId === node.id;
                  return (
                    <g
                      key={node.id}
                      onClick={() =>
                        setFocusedGroupId((current) => (current === node.id ? null : node.id))
                      }
                      className="cursor-pointer"
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isFocused ? 10 : 7}
                        fill={
                          isFocused
                            ? '#3B82F6'
                            : isVisible
                              ? '#1E3A8A'
                              : '#11131A'
                        }
                        stroke={
                          isFocused
                            ? '#93C5FD'
                            : isVisible
                              ? '#60A5FA'
                              : 'rgba(255,255,255,0.18)'
                        }
                        strokeWidth={isFocused ? 2 : 1.25}
                      />
                      <text
                        x={node.x}
                        y={node.y - 14}
                        textAnchor="middle"
                        fill={isFocused ? '#FFFFFF' : isVisible ? '#E5E7EB' : '#6B7280'}
                        fontSize="11"
                        fontWeight={isFocused ? '600' : '500'}
                        fontFamily="var(--font-sans)"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-[#9CA3AF]">
                <span>Engineering · Cloud · Creative Media</span>
                {focusedGroupId && (
                  <button
                    type="button"
                    onClick={() => setFocusedGroupId(null)}
                    className="font-medium text-[#60A5FA] hover:text-[#93C5FD]"
                  >
                    Reset node focus
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Structured Typographic Skill Ledger (Zero Pills) */}
          <div className="lg:col-span-7">
            {visibleGroups.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0E14] p-10 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  No matching capabilities found
                </p>
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  Try clearing your search term or switching back to All Disciplines.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDiscipline('all');
                    setQuery('');
                    setFocusedGroupId(null);
                  }}
                  className="mt-5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {visibleGroups
                  .filter((group) => !focusedGroupId || group.id === focusedGroupId)
                  .map((group, index) => (
                    <motion.article
                      key={group.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.4,
                        delay: (index % 4) * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onMouseEnter={() => setFocusedGroupId((prev) => (prev ? prev : null))}
                      className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B0E14] p-6 transition-colors hover:border-white/[0.2]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#9CA3AF]">
                          <span className="font-mono text-[#60A5FA]">{group.disciplineLabel}</span>
                          <span className="font-mono tabular-nums">
                            {group.skills.length} tools
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-lg font-semibold text-white">
                          {group.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                          {group.summary}
                        </p>
                      </div>

                      {/* Clean unboxed typographic list with subtle separators */}
                      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/[0.08] pt-4 text-sm leading-6 text-[#E5E7EB]">
                        {group.skills.map((skill, idx) => (
                          <span key={skill} className="inline-flex items-center gap-2">
                            <span>{skill}</span>
                            {idx < group.skills.length - 1 && (
                              <span className="text-white/25" aria-hidden="true">
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
