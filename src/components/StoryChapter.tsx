import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MARQUEE_ITEMS, STORY_CHAPTERS } from '../data/resumeData';

export function StoryChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 40%'],
  });

  const leadOpacity = useTransform(scrollYProgress, [0, 0.35], [0.55, 1]);
  const leadY = useTransform(scrollYProgress, [0, 0.35], [18, 0]);

  return (
    <section id="story" ref={sectionRef} className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Lead on Desktop */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
                Chapter 02 · The Story
              </p>
              <motion.h2
                style={{ opacity: leadOpacity, y: leadY }}
                className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
              >
                Bridging applied AI, cloud automation, and human-centered creative craft.
              </motion.h2>
              <p className="mt-5 text-base leading-relaxed text-[#9CA3AF]">
                Pursuing a B.Tech in Computer Science (AI) at Techno India University with an 8.72
                CGPA while shipping live production systems remotely for an Austin, TX organization.
              </p>
            </div>
          </div>

          {/* Scroll-Revealed Pillars */}
          <div className="space-y-10 lg:col-span-7">
            {STORY_CHAPTERS.map((pillar, idx) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-white/[0.1] pt-8 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm text-[#60A5FA] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {pillar.heading}
                  </h3>
                </div>
                <p className="mt-4 pl-8 text-base leading-relaxed text-[#D1D5DB]">
                  {pillar.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="mt-20 overflow-hidden border-y border-white/[0.08] bg-[#080A0F]/80 py-4"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-sm font-medium tracking-wide text-[#9CA3AF]">
                {item}
              </span>
              <span className="text-[#3B82F6]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
