import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Check,
  Layers,
  ScanEye,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { VisualAsset } from '@/features/showcase/assets';
import {
  EASE_EDITORIAL,
  KineticHeadline,
  MagneticWrap,
  SPRING_LIQUID,
  SPRING_TACTILE,
} from '@/components/effects/MotionPrimitives';
import { BrandMark } from '@/components/layout/BrandMark';

import {
  HERO_ASSET_IDS,
  RAW_TILTS,
  SORT_MODES,
  type HeroSortModeId,
} from '@/features/landing/heroData';

interface HeroSectionProps {
  assets: VisualAsset[];
  selectedFrameId: string;
  darkroomMode: boolean;
  onSelectFrame: (id: string) => void;
  onOpenLoupe: (id: string) => void;
  onOpenReserve: () => void;
}

export function HeroSection({
  assets,
  selectedFrameId,
  darkroomMode,
  onSelectFrame,
  onOpenLoupe,
  onOpenReserve,
}: HeroSectionProps) {
  const [sortModeId, setSortModeId] = useState<HeroSortModeId>('raw');
  const [userControlled, setUserControlled] = useState(false);
  const [lockedAssetId, setLockedAssetId] = useState<string | null>(null);
  const [flashedId, setFlashedId] = useState<string | null>(null);
  const [sweepKey, setSweepKey] = useState(0);
  const flashTimerRef = useRef<number | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const macStageRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isWideViewport, setIsWideViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsWideViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Continuous GPU-composited scroll choreography for the Space Black MacBook Pro stage:
  // Smoothly zooms in and levels the display right as the user begins their first scroll down.
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.42,
    restDelta: 0.0005,
  });

  // Pointer-responsive 3D hardware tilt & specular light across the Space Black MacBook Pro
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 120, damping: 24, mass: 0.5 });

  const targetPeakScale = prefersReducedMotion ? 1 : isWideViewport ? 1.058 : 1.022;
  const macScale = useTransform(
    smoothScrollProgress,
    [0, 0.3, 0.72, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [1, targetPeakScale, targetPeakScale, 1.015],
  );
  const scrollRotateX = useTransform(
    smoothScrollProgress,
    [0, 0.28],
    prefersReducedMotion ? [0, 0] : [2.4, 0],
  );
  const pointerTiltX = useTransform(
    smoothPointerY,
    [-0.5, 0.5],
    prefersReducedMotion || !isWideViewport ? [0, 0] : [1.6, -1.6],
  );
  const macRotateX = useTransform(
    [scrollRotateX, pointerTiltX],
    ([sx, px]: number[]) => (sx ?? 0) + (px ?? 0),
  );
  const macRotateY = useTransform(
    smoothPointerX,
    [-0.5, 0.5],
    prefersReducedMotion || !isWideViewport ? [0, 0] : [-2.2, 2.2],
  );
  const glareX = useTransform(smoothPointerX, [-0.5, 0.5], [18, 82]);
  const glareY = useTransform(smoothPointerY, [-0.5, 0.5], [12, 88]);
  const macGlassSheen = useMotionTemplate`radial-gradient(640px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.14), transparent 62%)`;

  const macY = useTransform(
    smoothScrollProgress,
    [0, 0.3, 0.85],
    prefersReducedMotion ? [0, 0, 0] : [0, -10, -4],
  );
  const macGlowOpacity = useTransform(
    smoothScrollProgress,
    [0, 0.32],
    prefersReducedMotion ? [0.3, 0.3] : [0.26, 0.46],
  );
  const macLidGlintX = useTransform(smoothScrollProgress, [0, 0.65], ['-20%', '120%']);
  const heroCopyY = useTransform(
    smoothScrollProgress,
    [0, 0.38],
    prefersReducedMotion ? [0, 0] : [0, -14],
  );
  const heroCopyOpacity = useTransform(
    smoothScrollProgress,
    [0, 0.42],
    prefersReducedMotion ? [1, 1] : [1, 0.72],
  );
  const cloudLeftY = useTransform(
    smoothScrollProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -56],
  );
  const cloudRightY = useTransform(
    smoothScrollProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -82],
  );

  const handleMacPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isWideViewport || !macStageRef.current) return;
    const rect = macStageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawPointerX.set(Math.max(-0.5, Math.min(0.5, nx)));
    rawPointerY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handleMacPointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  // Let the opening curtain lift and let the visitor glimpse the raw roll, then glide cleanly into Best Picks
  useEffect(() => {
    if (userControlled) return;
    const timer = window.setTimeout(() => {
      setSortModeId('picks');
      setSweepKey((k) => k + 1);
    }, 2050);
    return () => window.clearTimeout(timer);
  }, [userControlled]);

  const activeMode = useMemo(
    () => SORT_MODES.find((m) => m.id === sortModeId) ?? SORT_MODES[0],
    [sortModeId],
  );

  const assetById = useMemo(() => new Map(assets.map((a) => [a.id, a])), [assets]);

  const orderedAssets = useMemo(() => {
    const ids = activeMode.order.length ? activeMode.order : HERO_ASSET_IDS;
    return ids
      .map((id) => assetById.get(id))
      .filter((asset): asset is VisualAsset => Boolean(asset));
  }, [activeMode, assetById]);

  const lockedAsset = lockedAssetId ? assetById.get(lockedAssetId) ?? null : null;
  const activeAccentHex = (lockedAsset ?? assetById.get(selectedFrameId))?.colors[0]?.hex ?? '#4DA6EB';

  const statusLine = lockedAsset
    ? `${lockedAsset.originalFilename} → Sorted into ${lockedAsset.collection} (${lockedAsset.lighting})`
    : activeMode.statusHeadline;

  const footerNote = lockedAsset
    ? `Selected ${lockedAsset.title} · Palette synced across workspace`
    : activeMode.footerSummary;

  const handlePickMode = (id: HeroSortModeId) => {
    setUserControlled(true);
    setLockedAssetId(null);
    setSortModeId(id);
    setSweepKey((k) => k + 1);
  };

  const handlePickPhoto = (asset: VisualAsset) => {
    setUserControlled(true);
    setLockedAssetId(asset.id);
    setFlashedId(asset.id);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setFlashedId(null), 240);
    onSelectFrame(asset.id);
  };

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const isRawMode = sortModeId === 'raw';

  return (
    <section id="top" className="px-3 sm:px-5 pt-3 sm:pt-4">
      <div
        ref={heroStageRef}
        className={`relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] sm:rounded-[36px] ring-1 ring-inset pt-18 sm:pt-24 px-4 sm:px-10 pb-7 sm:pb-12 transition-colors duration-500 ${
          darkroomMode
            ? 'bg-gradient-to-b from-[#2B1012] via-[#1C0C0D] to-[#120A0A] ring-red-400/20 shadow-[0_24px_80px_rgba(0,0,0,0.55)]'
            : 'bg-[linear-gradient(180deg,#58AEF0_0%,#7EC1F6_38%,#AED8FA_74%,#D8EDFE_100%)] ring-white/60 shadow-[0_24px_72px_rgba(32,96,156,0.14)]'
        }`}
      >
        {/* Even atmospheric horizon glow (no central circular hotspot behind headline text) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-64 transition-opacity duration-500 ${
            darkroomMode
              ? 'bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(220,38,38,0.22),transparent_75%)]'
              : 'bg-[radial-gradient(ellipse_85%_55%_at_50%_0%,rgba(255,255,255,0.28),transparent_78%)]'
          }`}
        />

        {/* Continuous gently drifting sky cloud depth layers at outer edges */}
        <motion.div
          aria-hidden="true"
          style={{ y: cloudLeftY }}
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 16, 0], scale: [1, 1.03, 1] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute top-28 -left-32 h-64 w-96 rounded-full blur-3xl transition-colors duration-700 ${
            darkroomMode ? 'bg-red-500/10' : 'bg-white/25'
          }`}
        />
        <motion.div
          aria-hidden="true"
          style={{ y: cloudRightY }}
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, -18, 0], scale: [1.02, 0.98, 1.02] }
          }
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute top-36 -right-32 h-72 w-[420px] rounded-full blur-3xl transition-colors duration-700 ${
            darkroomMode ? 'bg-red-400/10' : 'bg-white/28'
          }`}
        />

        {/* Centered Editorial Hero Copy — Kept on 2 crisp lines across desktop & tablet viewports */}
        <motion.div
          style={{ y: heroCopyY, opacity: heroCopyOpacity }}
          className="relative z-10 mx-auto max-w-[980px] text-center will-change-transform"
        >
          <KineticHeadline
            as="h1"
            immediate
            staggerMs={80}
            initialDelay={0.25}
            lines={['Stop digging in folders.', 'Koma finds any frame.']}
            className={`font-[var(--font-display)] text-[clamp(1.75rem,4.35vw,4.15rem)] font-extrabold tracking-[-0.03em] leading-[1.08] sm:whitespace-nowrap transition-colors duration-500 ${
              darkroomMode ? 'text-[#F8EAE8]' : 'text-[#0E1318]'
            }`}
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.4, ease: EASE_EDITORIAL }}
            className={`mx-auto mt-3 sm:mt-3.5 max-w-[600px] text-[14.5px] sm:text-[17px] leading-[1.52] font-normal transition-colors duration-500 ${
              darkroomMode ? 'text-[#E3C6C3]/85' : 'text-[#10283D]/88'
            }`}
          >
            Point Koma at any folder or SD card. It stacks burst duplicates, promotes your sharpest shots, and indexes everything locally.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.48, ease: EASE_EDITORIAL }}
            className="mt-5 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3"
          >
            <MagneticWrap strength={0.14}>
              <button
                type="button"
                onClick={onOpenReserve}
                className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-2.5 sm:py-3 text-[14px] sm:text-[14.5px] font-semibold active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  darkroomMode
                    ? 'bg-[#EF4444] text-white shadow-[0_14px_34px_rgba(220,38,38,0.36)] hover:bg-[#DC2626]'
                    : 'bg-[#111315] text-white shadow-[0_14px_34px_rgba(17,19,21,0.24),inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-[#1E2124] hover:shadow-[0_18px_40px_rgba(17,19,21,0.3)]'
                }`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 17 20"
                  fill="currentColor"
                  className="h-4 w-4 -mt-0.5 shrink-0"
                >
                  <path d="M13.53 10.58c-.02-2.1 1.72-3.12 1.8-3.17-1-1.45-2.54-1.64-3.08-1.66-1.3-.14-2.56.77-3.22.77-.67 0-1.69-.75-2.79-.73-1.43.02-2.75.84-3.49 2.12-1.5 2.6-.38 6.44 1.07 8.54.71 1.03 1.56 2.18 2.67 2.14 1.08-.04 1.49-.69 2.79-.69 1.3 0 1.67.69 2.8.67 1.16-.02 1.89-1.04 2.59-2.08.82-1.19 1.16-2.35 1.18-2.41-.03-.01-2.29-.88-2.32-3.5ZM11.4 4.35c.59-.72.99-1.71.88-2.71-.85.04-1.89.57-2.5 1.28-.54.63-1.02 1.65-.89 2.62.95.07 1.92-.48 2.51-1.19Z" />
                </svg>
                <span>Join Early Access</span>
              </button>
            </MagneticWrap>
            <MagneticWrap strength={0.1}>
              <a
                href="#intelligence"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full backdrop-blur-md px-5.5 sm:px-6 py-2.5 sm:py-3 text-[14px] sm:text-[14.5px] font-semibold active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 ${
                  darkroomMode
                    ? 'bg-white/10 text-[#F8EAE8] border border-red-400/25 hover:bg-white/15'
                    : 'bg-white/95 text-[#111315] border border-white shadow-[0_8px_22px_rgba(17,17,17,0.08)] hover:bg-white hover:shadow-[0_12px_28px_rgba(17,17,17,0.12)]'
                }`}
              >
                <span>Watch a full roll sort</span>
              </a>
            </MagneticWrap>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.42, delay: 0.56, ease: EASE_EDITORIAL }}
            className={`mt-3 text-[12.5px] font-medium transition-colors duration-500 ${
              darkroomMode ? 'text-[#C9A4A0]/80' : 'text-[#122F48]/78'
            }`}
          >
            In active production · macOS Apple Silicon · 100% offline on your Mac
          </motion.p>
        </motion.div>

        {/* Single Centered Command Centerpiece: Real Hardware Device Frame with scroll-linked zoom & pointer-responsive 3D hardware tilt */}
        <div
          ref={macStageRef}
          onPointerMove={handleMacPointerMove}
          onPointerLeave={handleMacPointerLeave}
          style={{ perspective: '1400px' }}
          className="relative z-10 mx-auto mt-5 sm:mt-7 max-w-[1040px]"
        >
          {/* Outer wrapper: one-time entrance reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.64, delay: 0.25, ease: EASE_EDITORIAL }}
          >
            {/* Inner wrapper: rock-solid hardware presentation without cheap scroll-zoom */}
            <div className="relative md:aspect-[1318/797]">
              {/* Live Interactive Koma App Canvas positioned inside Device.webp screen cutout */}
              <div className="relative z-10 md:absolute md:left-[9.8%] md:right-[9.8%] md:top-[2.8%] md:bottom-[11.0%] overflow-hidden rounded-[16px] md:rounded-[10px] border border-black/10 md:border-0 bg-gradient-to-br from-[#F7EFE8] via-[#F6F6F8] to-[#E6ECFA] shadow-xl md:shadow-none flex flex-col">
                {/* Pointer-responsive subtle display glass sheen */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: macGlassSheen }}
                  className="pointer-events-none absolute inset-0 z-20"
                />
                {/* Solid Crisp macOS Menu Bar with 280ms native progress sweep on sort change */}
                <div className="relative flex items-center justify-between px-4 py-2.5 md:pt-4 md:pb-2 bg-[#FAF9F7] border-b border-black/[0.06] text-[11.5px] font-medium text-[#303030]">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#141414]">
                      <BrandMark size="xs" />
                      <span>Koma</span>
                    </span>
                    <span className="hidden sm:inline text-[#666666] truncate max-w-[260px]">
                      {lockedAsset ? `Selected · ${lockedAsset.title}` : 'Smart Photo Sorter'}
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] sm:text-[11px] tabular-nums text-[#525252] truncate max-w-[165px] sm:max-w-none">
                    {lockedAsset
                      ? `${lockedAsset.collection} · ${lockedAsset.colors[0].hex}`
                      : activeMode.metricText}
                  </span>

                  {/* Precision 280ms native macOS progress hairline sweep when sorting switches */}
                  {sweepKey > 0 && (
                    <motion.span
                      key={sweepKey}
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 0.9 }}
                      animate={{ scaleX: 1, opacity: 0 }}
                      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      style={{
                        transformOrigin: '0% 50%',
                        backgroundColor: darkroomMode ? '#EF4444' : activeAccentHex,
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px]"
                    />
                  )}
                </div>

                {/* Live Sorter Stage */}
                <div className="p-3 sm:p-5 flex-1 flex flex-col">
                  {/* Floating Sorter Status Bar + Tactile Sort-By Lens Switcher */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-black/[0.06] px-3 sm:px-4 py-2 sm:py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full shrink-0 transition-colors ${
                          isRawMode
                            ? 'bg-[#F0EFEA] text-[#525252]'
                            : 'bg-[#141414] text-white'
                        }`}
                      >
                        {isRawMode ? (
                          <Layers className="h-3.5 w-3.5" />
                        ) : sortModeId === 'picks' ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : sortModeId === 'color' ? (
                          <SlidersHorizontal className="h-3.5 w-3.5" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div className="relative h-5 flex-1 overflow-hidden">
                        <motion.span
                          key={statusLine}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                          className="block truncate text-[13px] sm:text-[13.5px] font-semibold text-[#141414] leading-5"
                        >
                          {statusLine}
                        </motion.span>
                      </div>
                    </div>

                    {/* Tactile Sort Mode Selector + Dedicated Raw Roll Compare Toggle */}
                    <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 shrink-0 overflow-x-auto no-scrollbar">
                      <div
                        role="tablist"
                        aria-label="Live photo sorting modes"
                        className="flex items-center gap-0.5 sm:gap-1 rounded-full bg-[#F3F3EF] p-0.5 sm:p-1 shrink-0"
                      >
                        {SORT_MODES.filter((m) => m.id !== 'raw').map((mode) => {
                          const isActive = mode.id === sortModeId;
                          return (
                            <button
                              key={mode.id}
                              role="tab"
                              aria-selected={isActive}
                              type="button"
                              onClick={() => handlePickMode(mode.id)}
                              className={`relative rounded-full px-2 sm:px-3 py-1 text-[10.5px] sm:text-[11.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isActive ? 'text-white' : 'text-[#525252] hover:text-[#141414]'
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="hero-sorter-pill"
                                  transition={SPRING_TACTILE}
                                  className="absolute inset-0 rounded-full bg-[#141414]"
                                />
                              )}
                              <span className="relative z-10">{mode.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        aria-pressed={isRawMode}
                        onClick={() => handlePickMode(isRawMode ? 'picks' : 'raw')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                          isRawMode
                            ? 'bg-[#141414] text-white border-[#141414]'
                            : 'bg-white text-[#525252] border-black/[0.1] hover:border-black/25 hover:text-[#141414]'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Raw Roll</span>
                      </button>
                    </div>
                  </div>

                  {/* 8-Frame Live Physics-Sorted Contact Grid */}
                  <div className="mt-3 flex-1 content-center grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                    {orderedAssets.map((asset, idx) => {
                      const isPromoted = lockedAsset
                        ? asset.id === lockedAsset.id
                        : activeMode.topIds.includes(asset.id);
                      const isJourneyActive = asset.id === selectedFrameId && Boolean(lockedAsset);
                      const badgeLabel = activeMode.albumLabels[asset.id] ?? asset.collection;
                      const rawTilt = RAW_TILTS[idx % RAW_TILTS.length];
                      const frameSrc =
                        isRawMode && asset.burstNearMissSrc ? asset.burstNearMissSrc : asset.src;

                      return (
                        <motion.div
                          key={asset.id}
                          layout
                          animate={{
                            rotate: isRawMode ? rawTilt : 0,
                            scale: isRawMode ? 0.965 : isPromoted ? 1.01 : 0.985,
                            opacity: isRawMode ? 0.9 : isPromoted ? 1 : 0.86,
                            filter: isRawMode
                              ? 'saturate(0.84)'
                              : isPromoted
                                ? 'saturate(1)'
                                : 'saturate(0.92)',
                          }}
                          transition={SPRING_LIQUID}
                          className={`group relative overflow-hidden rounded-[14px] bg-[#ECECE6] aspect-[4/3] will-change-transform ${
                            isPromoted && !isRawMode
                              ? 'ring-2 ring-[#141414] shadow-[0_14px_30px_rgba(17,17,17,0.15)] z-10'
                              : 'ring-1 ring-black/[0.1] hover:ring-black/30'
                          }`}
                        >
                          <button
                            type="button"
                            data-cursor="photo"
                            onClick={() => handlePickPhoto(asset)}
                            onDoubleClick={() => onOpenLoupe(asset.id)}
                            aria-pressed={isJourneyActive}
                            aria-label={`Select ${asset.title}. Double-click for EXIF loupe.`}
                            className="block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-inset"
                          >
                            <img
                              decoding="async"
                              fetchPriority={idx < 4 ? 'high' : 'auto'}
                              src={frameSrc}
                              alt={asset.title}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />

                            {/* Subtle Camera Shutter Flash on selection */}
                            <AnimatePresence>
                              {flashedId === asset.id && (
                                <motion.div
                                  key="shutter-flash"
                                  aria-hidden="true"
                                  initial={{ opacity: 0.65 }}
                                  animate={{ opacity: 0 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.22, ease: 'easeOut' }}
                                  className="pointer-events-none absolute inset-0 z-20 bg-white"
                                />
                              )}
                            </AnimatePresence>

                            {/* Top-left crisp frame label */}
                            <div className="pointer-events-none absolute top-2 left-2">
                              <span
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md transition-colors ${
                                  isRawMode
                                    ? 'bg-black/68 text-white/90'
                                    : isPromoted
                                      ? 'bg-white/95 text-[#141414] shadow-xs'
                                      : 'bg-black/68 text-white/90'
                                }`}
                              >
                                {sortModeId === 'color' && (
                                  <span
                                    className="h-2 w-2 rounded-full border border-black/15 shrink-0"
                                    style={{ backgroundColor: asset.colors[0].hex }}
                                  />
                                )}
                                {badgeLabel}
                              </span>
                            </div>

                            {/* Bottom Measured Scrim */}
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/38 to-transparent px-2.5 pb-2 pt-7 text-white">
                              <div className="flex items-center justify-between gap-1.5">
                                <span
                                  className={`truncate ${
                                    isRawMode
                                      ? 'font-mono text-[10.5px] text-white/85'
                                      : 'text-[11px] font-semibold tracking-[-0.01em]'
                                  }`}
                                >
                                  {isRawMode ? asset.originalFilename : asset.title}
                                </span>
                                {!isRawMode && (
                                  <span className="flex items-center gap-0.5 shrink-0" aria-hidden="true">
                                    {asset.colors.slice(0, 3).map((c) => (
                                      <span
                                        key={c.hex}
                                        className="h-2 w-2 rounded-full border border-white/55"
                                        style={{ backgroundColor: c.hex }}
                                      />
                                    ))}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>

                          {/* Quiet Hover EXIF Loupe Button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenLoupe(asset.id);
                            }}
                            aria-label={`Inspect EXIF metadata for ${asset.title}`}
                            className="absolute top-2 right-2 z-20 inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/58 text-white backdrop-blur-sm opacity-85 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/85 transition-opacity cursor-pointer"
                          >
                            <ScanEye className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Quiet sorter outcome summary below grid */}
                  <div className="mt-3.5 flex items-center justify-between gap-4 text-[12px] text-[#525252] px-1">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={footerNote}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="inline-flex items-center gap-2 truncate font-medium"
                      >
                        {lockedAsset && (
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/15"
                            style={{ backgroundColor: lockedAsset.colors[0].hex }}
                          />
                        )}
                        <span className="truncate">{footerNote}</span>
                      </motion.span>
                    </AnimatePresence>
                    <button
                      type="button"
                      onClick={() => handlePickMode(isRawMode ? 'picks' : 'raw')}
                      className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#141414] hover:opacity-70 transition-opacity shrink-0 cursor-pointer"
                    >
                      {isRawMode ? 'Auto-sort roll →' : 'See raw bursts before Koma'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Real Hardware Device Frame Overlay (desktop/tablet only) */}
              {isWideViewport && (
                <img
                  src="/device.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  fetchPriority="high"
                  className="pointer-events-none hidden md:block absolute inset-0 z-20 h-full w-full select-none object-contain drop-shadow-[0_32px_64px_rgba(14,24,38,0.22)]"
                />
              )}
            </div>
          </motion.div>

          {/* Quiet Native Format Readiness Strip — Replaces noisy scrolling marquee */}
          <p
            className={`mt-6 text-center font-mono text-[11.5px] tracking-[0.01em] transition-colors duration-500 ${
              darkroomMode ? 'text-[#D6B0AC]/70' : 'text-[#12324D]/70'
            }`}
          >
            RAW · HEIC · DNG · ProRAW · Originals stay untouched on your drive
          </p>
        </div>
      </div>
    </section>
  );
}
