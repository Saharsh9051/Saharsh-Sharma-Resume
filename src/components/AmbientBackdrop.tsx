import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const yLayerOne = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const yLayerTwo = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const [pointer, setPointer] = useState({ x: 50, y: 24 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    let frameId = 0;
    const handleMove = (event: PointerEvent) => {
      const nextX = (event.clientX / window.innerWidth) * 100;
      const nextY = (event.clientY / window.innerHeight) * 100;
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      frameId = requestAnimationFrame(() => {
        setPointer({ x: nextX, y: nextY });
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      {/* Subtle architectural perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          maskImage:
            'radial-gradient(ellipse 85% 70% at 50% 25%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.15) 100%)',
        }}
      />

      {/* Top cinematic cobalt keylight with scroll parallax */}
      <motion.div
        style={{ y: yLayerOne }}
        className="absolute -top-44 left-1/2 h-[620px] w-[1080px] -translate-x-1/2 rounded-full opacity-[0.22] blur-[140px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.85) 0%, rgba(14, 165, 233, 0.25) 45%, rgba(5, 5, 5, 0) 75%)',
          }}
        />
      </motion.div>

      {/* Deep ambient lower-right counterbalance */}
      <motion.div
        style={{ y: yLayerTwo }}
        className="absolute bottom-[-180px] right-[-140px] h-[520px] w-[520px] rounded-full opacity-[0.12] blur-[130px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.75) 0%, rgba(5, 5, 5, 0) 70%)',
          }}
        />
      </motion.div>

      {/* Subtle pointer-reactive studio light wash */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(59, 130, 246, 0.085), transparent 65%)`,
        }}
      />
    </div>
  );
}
