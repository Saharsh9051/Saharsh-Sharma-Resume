import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  MANAGED_PROPERTIES,
  PROJECTS,
  type ProjectCaseStudy,
} from '../data/resumeData';
import { ProjectVisual } from './ProjectVisuals';

export function ShowcaseChapter() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    if (!activeProject) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="showcase" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="border-b border-white/[0.08] pb-8">
          <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
            Chapter 05 · The Showcase
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected Projects &amp; Hackathon Leadership
            </h2>
            <p className="max-w-md text-sm text-[#9CA3AF]">
              Select any case study to inspect its full system architecture, stack, and production
              deliverables.
            </p>
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const isFeatured = Boolean(project.featured);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0E14] transition-colors duration-200 hover:border-[#3B82F6]/50 ${
                  isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Visual Schematic Surface */}
                <div
                  className={`relative overflow-hidden border-b border-white/[0.08] bg-[#080B11] ${
                    isFeatured
                      ? 'h-60 lg:col-span-6 lg:h-full lg:border-b-0 lg:border-r'
                      : 'h-52'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                    <ProjectVisual visualKey={project.visualKey} />
                  </div>
                </div>

                {/* Case Study Details */}
                <div
                  className={`flex flex-1 flex-col justify-between p-7 ${
                    isFeatured ? 'lg:col-span-6 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                      <span className="font-mono text-[#60A5FA]">{project.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                      {project.summary}
                    </p>

                    <p className="mt-5 text-xs leading-relaxed text-[#9CA3AF]">
                      {project.stack.map((tech, idx) => (
                        <span key={tech}>
                          {tech}
                          {idx < project.stack.length - 1 && (
                            <span className="mx-1.5 text-white/25" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect architecture for ${project.title}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                    >
                      <span>Inspect Architecture</span>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Live Web Properties Managed */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#090B10] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-lg font-semibold text-white">
              Live Web Properties Managed
            </h3>
            <span className="text-xs text-[#9CA3AF]">
              Joomla · RS Form Pro · Technical SEO, AEO &amp; Nonprofit Google Ads
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {MANAGED_PROPERTIES.map((site) => (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0D1017] px-5 py-4 transition-colors hover:border-[#3B82F6]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <div>
                  <p className="font-display text-base font-semibold text-white group-hover:text-[#93C5FD]">
                    {site.name}
                  </p>
                  <p className="mt-1 text-xs text-[#9CA3AF]">{site.role}</p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#60A5FA]"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Case Study Detail Lightbox / Modal */}
      {activeProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveProject(null);
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B0E14] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#60A5FA]">
                  {activeProject.role} · {activeProject.category}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-[#9CA3AF]">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#E5E7EB] transition-colors hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 h-56 overflow-hidden rounded-xl border border-white/[0.08] bg-[#080B11]">
              <ProjectVisual visualKey={activeProject.visualKey} />
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  Verified Highlights
                </h4>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
                  {activeProject.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <h4 className="font-display text-base font-semibold text-white">
                  Architecture Breakdown
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {activeProject.architectureNodes.map((node, idx) => (
                    <div
                      key={node.stage}
                      className="rounded-xl border border-white/[0.08] bg-[#090B10] p-4"
                    >
                      <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
                        0{idx + 1} · {node.stage}
                      </p>
                      <p className="mt-1.5 text-sm text-[#E5E7EB]">{node.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <p className="text-xs font-medium text-[#9CA3AF]">Technology Stack</p>
                <p className="mt-1.5 text-sm text-white">
                  {activeProject.stack.map((tech, idx) => (
                    <span key={tech}>
                      {tech}
                      {idx < activeProject.stack.length - 1 && (
                        <span className="mx-2 text-white/30" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </motion.div>
        </div>,
          document.body
        )}
    </section>
  );
}
