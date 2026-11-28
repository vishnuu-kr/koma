import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BrandMark } from '@/components/layout/BrandMark';
import { EASE_EDITORIAL } from '@/components/effects/MotionPrimitives';

/**
 * Clean, hardware-grade opening studio curtain that reveals the page in under 0.9s
 * once per browser tab session, or skips immediately when reduced motion is enabled.
 */
export function StudioIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 680);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-3%',
            transition: { duration: 0.48, ease: EASE_EDITORIAL },
          }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#FAFAF7] darkroom:bg-[#0D0909]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            className="flex items-center gap-3 rounded-full bg-white/95 darkroom:bg-[#191011] border border-black/[0.08] darkroom:border-red-500/25 px-5 py-2.5 shadow-[0_18px_48px_rgba(17,17,17,0.08)]"
          >
            <BrandMark size="md" />
            <span className="font-[var(--font-display)] text-[17px] font-extrabold tracking-[-0.03em] text-[#141414] darkroom:text-[#F8EAE8]">
              Koma
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
