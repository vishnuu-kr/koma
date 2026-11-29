import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { EASE_EDITORIAL } from '@/components/effects/MotionPrimitives';

interface PageHeaderStageProps {
  children: ReactNode;
}

/**
 * Sky-lit editorial header stage shared across all secondary routes (/product, /reserve, /help, /about, /contact, /privacy, /terms, /refunds).
 * Features subtle scroll-linked parallax and smooth entrance motion so every page feels cohesive with the home canvas.
 */
export function PageHeaderStage({ children }: PageHeaderStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
  });
  const contentY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -18],
  );
  const cloudY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -42],
  );

  return (
    <section className="px-3 sm:px-5 pt-3 sm:pt-4">
      <div
        ref={stageRef}
        className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[26px] sm:rounded-[34px] bg-gradient-to-b from-[#D5EAFC] via-[#E9F3FC] to-[#F6F5F0] dark:from-[#16181D] dark:via-[#111318] dark:to-[#0C0D10] darkroom:from-[#261012] darkroom:via-[#190C0D] darkroom:to-[#120A0A] border border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 pt-24 sm:pt-28 pb-10 sm:pb-14 px-5 sm:px-10 shadow-[0_18px_54px_rgba(24,64,108,0.07)] dark:shadow-[0_18px_54px_rgba(0,0,0,0.45)] transition-colors duration-500"
      >
        <motion.div
          aria-hidden="true"
          style={{ y: cloudY }}
          className="pointer-events-none absolute -top-20 right-10 h-56 w-96 rounded-full bg-white/55 dark:bg-white/[0.04] darkroom:bg-red-500/12 blur-3xl"
        />
        {/* Subtle optical viewfinder corner hairlines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 sm:inset-6">
          <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-black/15 dark:border-white/15 darkroom:border-red-400/25 rounded-tl-[4px]" />
          <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-black/15 dark:border-white/15 darkroom:border-red-400/25 rounded-tr-[4px]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-black/15 dark:border-white/15 darkroom:border-red-400/25 rounded-bl-[4px]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-black/15 dark:border-white/15 darkroom:border-red-400/25 rounded-br-[4px]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, ease: EASE_EDITORIAL }}
          style={{ y: contentY }}
          className="relative z-10 mx-auto max-w-[1160px] will-change-transform"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
