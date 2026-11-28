import { useMemo, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import type { ScenarioId, VisualAsset } from '@/features/showcase/assets';
import {
  EASE_EDITORIAL,
  KineticHeadline,
  MotionReveal,
  ScrollCounter,
} from '@/components/effects/MotionPrimitives';
import { SortingTheater } from '@/features/landing/SortingTheater';

interface IntelligenceSectionProps {
  assets: VisualAsset[];
  activeScenarioId: ScenarioId;
  onScenarioChange: (id: ScenarioId) => void;
  onSelectCover: (assetId: string, isManualDrag: boolean) => void;
  onOpenLoupe: (assetId: string) => void;
}

const SCENARIO_PARALLAX_PLATES: Record<ScenarioId, [string, string, string, string]> = {
  trip: ['koma-09', 'koma-13', 'koma-14', 'koma-05'],
  event: ['koma-15', 'koma-10', 'koma-11', 'koma-01'],
  shoot: ['koma-12', 'koma-02', 'koma-07', 'koma-08'],
};

const OUTCOME_METRICS = [
  {
    type: 'counter' as const,
    value: 3,
    suffix: ' sec',
    label: 'to sort a 1,000-photo trip',
  },
  {
    type: 'counter' as const,
    value: 98,
    suffix: '%',
    label: 'color & feed harmony',
  },
  {
    type: 'counter' as const,
    value: 64,
    suffix: '%',
    label: 'blurry bursts folded neatly',
  },
  {
    type: 'text' as const,
    text: 'Zero',
    label: 'Sunday nights lost to culling',
  },
];

export function IntelligenceSection({
  assets,
  activeScenarioId,
  onScenarioChange,
  onSelectCover,
  onOpenLoupe,
}: IntelligenceSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const assetById = useMemo(() => new Map(assets.map((a) => [a.id, a])), [assets]);
  const plateIds = SCENARIO_PARALLAX_PLATES[activeScenarioId] ?? SCENARIO_PARALLAX_PLATES.trip;
  const plates = useMemo(
    () =>
      plateIds
        .map((id) => assetById.get(id))
        .filter((item): item is VisualAsset => Boolean(item)),
    [plateIds, assetById],
  );

  // Multi-plane scroll-linked 3D depth parallax for the background photographic plates
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0005,
  });

  // Far Plane 1 (Upper-Left): slow drift
  const plane1Y = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [54, -64],
  );
  const plane1Rotate = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-7.5, -2.5],
  );

  // Mid Plane 2 (Upper-Right): medium counter-drift
  const plane2Y = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [108, -118],
  );
  const plane2Rotate = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [6.5, 1.8],
  );

  // Mid-Near Plane 3 (Mid-Lower Left): brisk upward parallax
  const plane3Y = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [146, -152],
  );
  const plane3Rotate = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [5.2, -3.4],
  );

  // Near Plane 4 (Mid-Lower Right): fastest depth plane
  const plane4Y = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [188, -196],
  );
  const plane4Rotate = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-6.2, 3.8],
  );

  // Ambient aura vertical drift
  const auraTopY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-40, 80],
  );
  const auraBottomY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [70, -90],
  );

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      style={{ perspective: '1400px' }}
      className="relative mx-auto max-w-[1440px] px-4 sm:px-6 pt-24 sm:pt-32 pb-16 scroll-mt-20 overflow-x-clip"
    >
      {/* Multi-Plane Scroll-Linked Background Parallax Photographic Plates */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <motion.div
          style={{ y: auraTopY, backgroundColor: plates[0]?.colors[0]?.hex ?? '#83C4F6' }}
          className="absolute top-12 left-[14%] h-72 w-72 rounded-full opacity-[0.14] darkroom:opacity-[0.18] blur-3xl transition-colors duration-700"
        />
        <motion.div
          style={{ y: auraBottomY, backgroundColor: plates[1]?.colors[0]?.hex ?? '#D8B384' }}
          className="absolute bottom-24 right-[12%] h-80 w-80 rounded-full opacity-[0.13] darkroom:opacity-[0.16] blur-3xl transition-colors duration-700"
        />

        {/* Plane 1 — Far Upper-Left */}
        {plates[0] && (
          <motion.div
            style={{ y: plane1Y, rotate: plane1Rotate }}
            className="hidden lg:block absolute top-16 left-2 xl:left-4 w-44 xl:w-52 rounded-[18px] bg-white/85 darkroom:bg-[#1A0E10]/85 p-2 shadow-[0_20px_50px_rgba(17,17,17,0.1)] ring-1 ring-black/[0.08] darkroom:ring-red-500/20 opacity-45 xl:opacity-60 blur-[0.4px] will-change-transform"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#ECECE6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={plates[0].id}
                  src={plates[0].src}
                  alt=""
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Plane 2 — Mid Upper-Right */}
        {plates[1] && (
          <motion.div
            style={{ y: plane2Y, rotate: plane2Rotate }}
            className="hidden md:block absolute top-28 right-1 xl:right-3 w-48 xl:w-56 rounded-[18px] bg-white/90 darkroom:bg-[#1A0E10]/90 p-2 shadow-[0_24px_60px_rgba(17,17,17,0.12)] ring-1 ring-black/[0.08] darkroom:ring-red-500/25 opacity-55 xl:opacity-70 will-change-transform"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#ECECE6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={plates[1].id}
                  src={plates[1].src}
                  alt=""
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px] text-[#525252] darkroom:text-[#D5B2AE]">
              <span>{plates[1].originalFilename}</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: plates[1].colors[0]?.hex }}
              />
            </div>
          </motion.div>
        )}

        {/* Plane 3 — Mid-Near Left Flank */}
        {plates[2] && (
          <motion.div
            style={{ y: plane3Y, rotate: plane3Rotate }}
            className="hidden xl:block absolute top-[54%] left-1 w-48 rounded-[18px] bg-white/88 darkroom:bg-[#1A0E10]/88 p-2 shadow-[0_24px_56px_rgba(17,17,17,0.11)] ring-1 ring-black/[0.08] darkroom:ring-red-500/20 opacity-60 will-change-transform"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#ECECE6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={plates[2].id}
                  src={plates[2].src}
                  alt=""
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Plane 4 — Near Right Flank */}
        {plates[3] && (
          <motion.div
            style={{ y: plane4Y, rotate: plane4Rotate }}
            className="hidden lg:block absolute top-[58%] right-1 xl:right-2 w-48 xl:w-52 rounded-[18px] bg-white/92 darkroom:bg-[#1A0E10]/92 p-2 shadow-[0_26px_64px_rgba(17,17,17,0.13)] ring-1 ring-black/[0.09] darkroom:ring-red-500/25 opacity-60 xl:opacity-75 will-change-transform"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#ECECE6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={plates[3].id}
                  src={plates[3].src}
                  alt=""
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px] text-[#525252] darkroom:text-[#D5B2AE]">
              <span>{plates[3].lighting}</span>
              <span>{plates[3].sharpnessScore}%</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10 mx-auto max-w-[1220px]">
        {/* Section Header */}
        <MotionReveal className="mx-auto max-w-[720px] text-center">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] darkroom:text-[#C99E9A]">
            01. Auto-Sort
          </p>
          <KineticHeadline
            as="h2"
            lines={['Four hours of swiping.', 'Done in three seconds.']}
            className="mt-2.5 text-[clamp(2.05rem,3.9vw,3.35rem)] font-extrabold tracking-[-0.042em] leading-[1.03] text-[#141414] darkroom:text-[#F8EAE8]"
          />
          <p className="mx-auto mt-3.5 max-w-[540px] text-[15.5px] sm:text-[16.5px] leading-[1.58] text-[#525252] darkroom:text-[#D5B2AE]">
            Choose a camera roll below and watch raw bursts settle into a ready-to-share story.
            Drag any frame into <strong className="font-semibold text-[#141414] darkroom:text-[#F8EAE8]">Cover · 01</strong> to carry it through the page.
          </p>
        </MotionReveal>

        {/* Interactive 3-Stage Sorting Theater */}
        <div id="live-sort" className="mt-9 sm:mt-11">
          <SortingTheater
            assets={assets}
            activeScenarioId={activeScenarioId}
            onScenarioChange={onScenarioChange}
            onSelectCover={onSelectCover}
            onOpenLoupe={onOpenLoupe}
          />
        </div>

        {/* 4-Column Quantified Outcome Metric Bar */}
        <MotionReveal delay={0.1}>
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {OUTCOME_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[22px] bg-white/90 darkroom:bg-[#170E10]/90 backdrop-blur-md border border-black/[0.07] darkroom:border-red-500/20 px-5 py-5 text-center shadow-[0_12px_32px_rgba(17,17,17,0.04)]"
              >
                <dd className="font-[var(--font-display)] text-[clamp(1.85rem,3vw,2.45rem)] font-extrabold tracking-[-0.04em] text-[#141414] darkroom:text-[#F8EAE8] tabular-nums">
                  {metric.type === 'counter' ? (
                    <ScrollCounter target={metric.value} suffix={metric.suffix} />
                  ) : (
                    metric.text
                  )}
                </dd>
                <dt className="mt-1 text-[13px] font-medium text-[#525252] darkroom:text-[#D5B2AE]">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </MotionReveal>
      </div>
    </section>
  );
}
