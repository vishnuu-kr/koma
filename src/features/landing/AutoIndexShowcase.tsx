import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Layers, MoveHorizontal, ScanEye } from 'lucide-react';
import { BURST_NEAR_MISS_ASSETS, type VisualAsset } from '@/features/showcase/assets';
import {
  EASE_EDITORIAL,
  KineticHeadline,
  MotionReveal,
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
} from '@/components/effects/MotionPrimitives';
import { ProgressiveImage } from '@/components/effects/ProgressiveImage';

interface AutoIndexShowcaseProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  onSelectFrame: (id: string) => void;
  onOpenLoupe?: (id: string) => void;
}

export function AutoIndexShowcase({
  assets,
  selectedAsset,
  onSelectFrame,
  onOpenLoupe,
}: AutoIndexShowcaseProps) {
  // Position of the optical hairline (% from left). Left = After (Koma Sorter), Right = Before (Raw file).
  const [veilPos, setVeilPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [burstOpen, setBurstOpen] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  // Spring-interpolated hairline motion value so preset clicks & scrubs glide like precision optics
  const rawVeil = useMotionValue(50);
  const smoothVeil = useSpring(rawVeil, {
    stiffness: isDragging ? 680 : 240,
    damping: isDragging ? 46 : 30,
    mass: isDragging ? 0.25 : 0.65,
  });
  const clipRightInset = useTransform(smoothVeil, (v) => `inset(0 ${Math.max(0, 100 - v)}% 0 0)`);
  const hairlineLeftPct = useTransform(smoothVeil, (v) => `${v}%`);

  useEffect(() => {
    rawVeil.set(veilPos);
  }, [veilPos, rawVeil]);

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.round(Math.max(8, Math.min(92, pct)));
    rawVeil.set(clamped);
    setVeilPos(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Integrated 3-frame non-destructive burst stack (keeper + real motion-blurred near-misses)
  const burstFrames = useMemo(() => {
    const primaryNearMiss = selectedAsset.burstNearMissSrc ?? BURST_NEAR_MISS_ASSETS.kyoto;
    const secondaryNearMiss =
      primaryNearMiss === BURST_NEAR_MISS_ASSETS.kyoto
        ? BURST_NEAR_MISS_ASSETS.wedding
        : BURST_NEAR_MISS_ASSETS.kyoto;
    return [
      {
        src: selectedAsset.src,
        tag: `Keeper · ${selectedAsset.sharpnessScore}% sharp`,
        isKeeper: true,
      },
      {
        src: primaryNearMiss,
        tag: selectedAsset.burstReason ?? 'Burst +1 · 1/15s blur',
        isKeeper: false,
      },
      {
        src: secondaryNearMiss,
        tag: 'Burst +2 · Off-angle',
        isKeeper: false,
      },
    ];
  }, [selectedAsset]);

  const revealedPercent = veilPos;
  const filmstripAssets = assets.slice(0, 6);

  return (
    <section id="indexing" className="scroll-mt-24 mx-auto max-w-[1380px] px-3 sm:px-5 py-6 sm:py-14">
      <MotionReveal y={24}>
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#FFD6BE] via-[#FFDEC9] to-[#FFD2B8] darkroom:from-[#221112] darkroom:via-[#1B0E0F] darkroom:to-[#150B0C] ring-1 ring-inset ring-white/60 darkroom:ring-red-400/20 shadow-[0_20px_60px_rgba(140,70,30,0.09)] darkroom:shadow-[0_24px_70px_rgba(0,0,0,0.5)] px-4 py-7 sm:px-9 lg:px-11 sm:py-13 transition-colors duration-500">
          {/* Soft corner halftone accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-56 w-64 halftone-dots-soft opacity-75 darkroom:opacity-20 [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_72%)]"
          />

          {/* Top 2-Column Editorial Header */}
          <StaggerContainer
            stagger={0.08}
            delayChildren={0.04}
            className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
          >
            <StaggerItem y={18} className="lg:col-span-6 min-w-0">
              <p className="text-[13px] font-medium tracking-[-0.01em] text-[#6D3F2A] darkroom:text-red-300/80">
                02. Smart Culling
              </p>
              <KineticHeadline
                as="h2"
                lines={['Sharpness and color,', 'scored locally.']}
                className="mt-2.5 text-[clamp(1.75rem,3.8vw,3.3rem)] font-extrabold tracking-[-0.045em] leading-[1.04] text-balance text-[#141414] darkroom:text-[#F8EAE8]"
              />
            </StaggerItem>

            <StaggerItem y={18} className="lg:col-span-6 min-w-0">
              <p className="text-[15.5px] sm:text-[16px] leading-[1.58] text-[#4A2E20] darkroom:text-[#D9B6B3]">
                Drag the divider across{' '}
                <strong className="font-semibold text-[#141414] darkroom:text-white">{selectedAsset.title}</strong>. Koma checks focus, exposure, and color balance to promote the keeper while stacking near-duplicates underneath.
              </p>
              <p className="mt-2.5 font-mono text-[12px] text-[#6B412D] darkroom:text-red-300/75 tabular-nums">
                Drag on the photo · {revealedPercent}% scored locally in {selectedAsset.indexedMs} ms
              </p>
            </StaggerItem>
          </StaggerContainer>

          {/* Main Interactive Optical Clarity Stage + Live Decision & Burst Stack Card */}
          <div className="relative z-10 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 7 Cols: Hands-on Optical Veil Scrubber (Left = After / Koma Sorter, Right = Before / Raw) */}
            <div className="lg:col-span-7 min-w-0 flex flex-col">
              <div
                ref={frameRef}
                data-cursor="scrub"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onDoubleClick={() => onOpenLoupe?.(selectedAsset.id)}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#1B1918] shadow-[0_22px_54px_rgba(92,42,16,0.2)] darkroom:shadow-[0_22px_54px_rgba(0,0,0,0.5)] ring-1 ring-black/15 darkroom:ring-red-400/25 select-none touch-none cursor-ew-resize"
              >
                {/* LAYER 1 (Right / Before Koma): Authentic blurred/near-miss raw camera-roll state */}
                <ProgressiveImage highRes loading="lazy" decoding="async"
                  src={selectedAsset.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover saturate-[0.45] contrast-[0.92] brightness-[0.88] blur-[1px] scale-[1.01] pointer-events-none"
                />

                {/* Raw Roll Corner Readout (Right Side — Before) */}
                <div
                  style={{ opacity: veilPos < 78 ? 1 : 0 }}
                  className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 text-right transition-opacity duration-200"
                >
                  <div className="rounded-lg sm:rounded-xl bg-black/68 backdrop-blur-md px-2 py-1 sm:px-3 sm:py-2 text-white border border-white/15">
                    <p className="font-mono text-[9px] sm:text-[10px] text-white/70">Before · Raw roll</p>
                    <p className="mt-0.5 font-mono text-[10.5px] sm:text-[12px] font-semibold">
                      {selectedAsset.originalFilename}
                    </p>
                    <p className="hidden sm:block text-[11px] text-white/75">14 unsorted frames</p>
                  </div>
                </div>

                {/* LAYER 2 (Left / After · Koma Sorter): Crisp Full-Color Photograph Clipped to left of smoothVeil */}
                <motion.div
                  style={{ clipPath: clipRightInset }}
                  className="absolute inset-0 pointer-events-none will-change-[clip-path]"
                >
                  <ProgressiveImage highRes loading="lazy" decoding="async"
                    src={selectedAsset.src}
                    alt={`${selectedAsset.title} scored and sorted by Koma`}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />

                  {/* Sorted Keeper Corner Readout (Left Side — After) */}
                  <div
                    style={{ opacity: veilPos > 22 ? 1 : 0 }}
                    className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 transition-opacity duration-200"
                  >
                    <div className="rounded-lg sm:rounded-xl bg-white/94 backdrop-blur-md px-2 py-1 sm:px-3 sm:py-1.5 text-[#141414] shadow-[0_8px_22px_rgba(0,0,0,0.16)] ring-1 ring-white/90">
                      <p className="font-mono text-[9px] sm:text-[10px] text-[#6D3F2A]">After · Koma</p>
                      <p className="text-[10.5px] sm:text-[12px] font-bold leading-tight">
                        Keep · {selectedAsset.collection}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Precision Floating Optical Pins — Oriented cleanly away from the divider */}
                <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                  {selectedAsset.opticalPins.map((pin) => {
                    const anchorRight = pin.x >= 32;
                    const isRevealed = anchorRight
                      ? veilPos >= pin.x + 3
                      : veilPos >= Math.min(88, pin.x + 28);
                    return (
                      <motion.div
                        key={`${selectedAsset.id}-${pin.label}`}
                        initial={false}
                        animate={{
                          opacity: isRevealed ? 1 : 0,
                          scale: isRevealed ? 1 : 0.9,
                          y: isRevealed ? 0 : 6,
                        }}
                        transition={SPRING_TACTILE}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`absolute -translate-y-1/2 ${
                          anchorRight ? '-translate-x-full' : 'translate-x-0'
                        }`}
                      >
                        <div
                          className={`flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#141414]/88 backdrop-blur-md py-1 sm:py-1.5 text-white shadow-[0_10px_24px_rgba(0,0,0,0.28)] ring-1 ring-white/25 whitespace-nowrap scale-90 sm:scale-100 ${
                            anchorRight ? 'origin-right flex-row-reverse pl-2.5 sm:pl-3 pr-1.5 sm:pr-2 text-right' : 'origin-left pl-1.5 sm:pl-2 pr-2.5 sm:pr-3 text-left'
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full ring-2 ring-white/80 shrink-0"
                            style={{ backgroundColor: selectedAsset.colors[0].hex }}
                          />
                          <div className="leading-none">
                            <p className="text-[11px] font-bold">{pin.label}</p>
                            <p className="mt-0.5 font-mono text-[9.5px] text-white/75">
                              {pin.detail}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Vertical Luminous Optical Hairline & Tactile Handle */}
                <motion.div
                  aria-hidden="true"
                  style={{ left: hairlineLeftPct }}
                  className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center will-change-[left]"
                >
                  <div className="h-full w-[2px] bg-white shadow-[0_0_20px_rgba(255,255,255,0.95)]" />
                  <div
                    className={`absolute flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#141414] shadow-[0_10px_30px_rgba(0,0,0,0.32)] ring-2 ring-black/10 transition-transform duration-150 ${
                      isDragging ? 'scale-110' : 'scale-100'
                    }`}
                  >
                    <MoveHorizontal className="h-4.5 w-4.5" />
                  </div>
                </motion.div>
              </div>

              {/* Precision Custom Scrubber Bar */}
              <div className="mt-4 space-y-2">
                <div className="relative h-5 flex items-center">
                  <div className="h-[5px] w-full rounded-full bg-[#141414]/12 darkroom:bg-white/15 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-[#141414] darkroom:bg-red-400"
                      style={{ width: hairlineLeftPct }}
                    />
                  </div>
                  <motion.span
                    aria-hidden="true"
                    style={{ left: hairlineLeftPct }}
                    className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#141414] darkroom:bg-red-400 ring-[3px] ring-[#FFDEC9] darkroom:ring-[#1B0E0F] shadow-[0_2px_8px_rgba(20,20,20,0.28)] transition-transform duration-100 ${
                      isDragging ? 'scale-115' : 'scale-100'
                    }`}
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={veilPos}
                    onChange={(e) => setVeilPos(Math.max(8, Math.min(92, Number(e.target.value))))}
                    aria-label="Scrub between After (Koma sorted pick) on the left and Before (raw unsorted roll) on the right"
                    className="absolute inset-0 h-full w-full opacity-0 cursor-ew-resize"
                  />
                </div>

                <div className="flex items-center justify-between px-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setVeilPos(88)}
                    className={`rounded-full px-2.5 py-0.5 transition-all active:scale-[0.96] whitespace-nowrap cursor-pointer ${
                      veilPos >= 59
                        ? 'bg-[#141414] darkroom:bg-red-500 text-white font-semibold shadow-xs'
                        : 'text-[#6D3F2A] darkroom:text-red-200/75 hover:text-[#141414] darkroom:hover:text-white'
                    }`}
                  >
                    After (Sorted)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVeilPos(50)}
                    className={`rounded-full px-2.5 py-0.5 transition-all active:scale-[0.96] whitespace-nowrap cursor-pointer ${
                      veilPos >= 42 && veilPos <= 58
                        ? 'bg-[#141414] darkroom:bg-red-500 text-white font-semibold shadow-xs'
                        : 'text-[#6D3F2A]/80 darkroom:text-red-200/65 hover:text-[#141414] darkroom:hover:text-white'
                    }`}
                  >
                    50 / 50
                  </button>
                  <button
                    type="button"
                    onClick={() => setVeilPos(16)}
                    className={`rounded-full px-2.5 py-0.5 transition-all active:scale-[0.96] whitespace-nowrap cursor-pointer ${
                      veilPos <= 41
                        ? 'bg-[#141414] darkroom:bg-red-500 text-white font-semibold shadow-xs'
                        : 'text-[#6D3F2A] darkroom:text-red-200/75 hover:text-[#141414] darkroom:hover:text-white'
                    }`}
                  >
                    Before (Raw)
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Calm Editorial Sorting Decision Card + Integrated Non-Destructive Burst Stack */}
            <div className="lg:col-span-5 self-start min-w-0 overflow-hidden rounded-[22px] sm:rounded-[24px] bg-white darkroom:bg-[#140A0B] border border-transparent darkroom:border-red-500/20 p-4 sm:p-6 xl:p-7 shadow-[0_16px_42px_rgba(120,58,24,0.1)] darkroom:shadow-[0_16px_42px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-5 sm:gap-6 transition-colors duration-500">
              <motion.div
                key={selectedAsset.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="min-w-0"
              >
                {/* Unboxed metadata header row */}
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/[0.06] darkroom:border-red-500/15">
                  <span className="font-mono text-[12px] text-[#9A8980] darkroom:text-red-200/50 line-through decoration-[#D97757]/80 truncate">
                    {selectedAsset.originalFilename}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-[11px] font-semibold text-[#6D3F2A] darkroom:text-red-300 tabular-nums">
                      Kept · {selectedAsset.indexedMs} ms
                    </span>
                    {onOpenLoupe && (
                      <button
                        type="button"
                        onClick={() => onOpenLoupe(selectedAsset.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F6F1EC] darkroom:bg-red-500/15 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#141414] darkroom:text-red-100 hover:bg-[#EDE4DC] darkroom:hover:bg-red-500/25 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <ScanEye className="h-3 w-3" aria-hidden="true" />
                        <span>2× EXIF</span>
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-[22px] xl:text-[24px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#141414] darkroom:text-[#F8EAE8] break-words">
                  {selectedAsset.title}
                </h3>

                <p className="mt-2 text-[14px] xl:text-[14.5px] leading-[1.58] text-[#525252] darkroom:text-[#D1B2AF]">
                  {selectedAsset.caption}
                </p>

                {/* Structured Sorting Signals */}
                <dl className="mt-4 space-y-2 text-[13px] xl:text-[13.5px]">
                  <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3">
                    <dt className="text-[#8A7D76] darkroom:text-red-200/55 font-medium">Auto-Album</dt>
                    <dd className="text-[#141414] darkroom:text-[#F8EAE8] font-semibold break-words">
                      {selectedAsset.collection}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3">
                    <dt className="text-[#8A7D76] darkroom:text-red-200/55 font-medium">Keep Signals</dt>
                    <dd className="text-[#141414] darkroom:text-[#EAD2CF] font-medium break-words">
                      {selectedAsset.lighting} · {selectedAsset.objects.slice(0, 3).join(', ')}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3">
                    <dt className="text-[#8A7D76] darkroom:text-red-200/55 font-medium">Camera</dt>
                    <dd className="font-mono text-[12px] xl:text-[12.5px] text-[#404040] darkroom:text-red-200/80 break-words">
                      {selectedAsset.camera}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3">
                    <dt className="text-[#8A7D76] darkroom:text-red-200/55 font-medium">Optics</dt>
                    <dd className="font-mono text-[12px] xl:text-[12.5px] text-[#404040] darkroom:text-red-200/80 tabular-nums">
                      {selectedAsset.focalLength} · {selectedAsset.aperture} · {selectedAsset.shutterSpeed} · ISO {selectedAsset.iso}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3">
                    <dt className="text-[#8A7D76] darkroom:text-red-200/55 font-medium">Sharpness</dt>
                    <dd className="font-mono text-[12px] xl:text-[12.5px] font-semibold text-[#141414] darkroom:text-[#F8EAE8] tabular-nums">
                      {selectedAsset.sharpnessScore}% · {selectedAsset.dimensions}
                    </dd>
                  </div>
                </dl>

                {/* Integrated Non-Destructive 3-Frame Burst Stack Toggle */}
                <div className="mt-4 pt-4 border-t border-black/[0.06] darkroom:border-red-500/15">
                  <button
                    type="button"
                    onClick={() => setBurstOpen((prev) => !prev)}
                    aria-expanded={burstOpen}
                    className="w-full flex items-center justify-between gap-2 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-lg py-0.5"
                  >
                    <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#141414] darkroom:text-[#F8EAE8]">
                      <Layers className="h-3.5 w-3.5 text-[#6D3F2A] darkroom:text-red-300" aria-hidden="true" />
                      <span>Non-destructive burst stack · 3 frames</span>
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#6D3F2A] darkroom:text-red-300 group-hover:underline underline-offset-2 whitespace-nowrap">
                      {burstOpen ? 'Fold stack' : 'Fan stack'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {burstOpen && (
                      <motion.div
                        key="burst-drawer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 grid grid-cols-3 gap-2">
                          {burstFrames.map((frame, idx) => (
                            <motion.div
                              key={`${selectedAsset.id}-burst-${idx}`}
                              initial={{ opacity: 0, y: 8, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ ...SPRING_TACTILE, delay: idx * 0.04 }}
                              className={`rounded-xl overflow-hidden bg-[#F6F4EF] darkroom:bg-[#1E1011] p-1 ${
                                frame.isKeeper
                                  ? 'ring-2 ring-[#141414] darkroom:ring-red-400'
                                  : 'ring-1 ring-black/[0.08] darkroom:ring-red-500/20 opacity-85'
                              }`}
                            >
                              <div className="aspect-[4/3] overflow-hidden rounded-[8px] bg-[#ECECE6]">
                                <ProgressiveImage loading="lazy" decoding="async"
                                  src={frame.src}
                                  alt={frame.tag}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <p className="mt-1 px-0.5 font-mono text-[9.5px] font-medium text-[#404040] darkroom:text-red-100/80 truncate">
                                {frame.tag}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Extracted 4-Color Palette Bar */}
              <div className="mt-5 pt-4 border-t border-black/[0.06] darkroom:border-red-500/15">
                <div className="flex h-2.5 w-full overflow-hidden rounded-full ring-1 ring-black/[0.06]">
                  {selectedAsset.colors.map((swatch) => (
                    <span
                      key={swatch.hex}
                      title={`${swatch.name} ${swatch.hex}`}
                      className="flex-1 h-full transition-colors duration-300"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-mono text-[11px] text-[#737373] darkroom:text-red-200/65 tabular-nums">
                  <span className="truncate">{selectedAsset.colors.map((c) => c.hex).join(' · ')}</span>
                  <span className="text-[#141414] darkroom:text-[#F8EAE8] font-medium shrink-0">
                    {selectedAsset.colors[0].name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 6-Frame Tactile Contact Filmstrip Grid */}
          <div className="relative z-10 mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {filmstripAssets.map((asset) => {
              const active = asset.id === selectedAsset.id;
              return (
                <motion.button
                  key={asset.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  onClick={() => onSelectFrame(asset.id)}
                  aria-pressed={active}
                  aria-label={`Inspect ${asset.title} in optical lens`}
                  className={`group relative min-w-0 flex items-center gap-2 rounded-2xl p-1.5 pr-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                    active
                      ? 'bg-white darkroom:bg-[#241112] shadow-[0_8px_22px_rgba(90,42,16,0.16)] ring-2 ring-[#141414] darkroom:ring-red-400'
                      : 'bg-white/60 darkroom:bg-white/[0.06] hover:bg-white/90 darkroom:hover:bg-white/[0.11] ring-1 ring-white/75 darkroom:ring-red-500/20'
                  }`}
                >
                  <div className="h-9 w-11 overflow-hidden rounded-[10px] bg-[#ECECE6] shrink-0">
                    <ProgressiveImage loading="lazy" decoding="async"
                      src={asset.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="text-[11.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8] leading-tight truncate">
                      {asset.title.split(' ').slice(0, 2).join(' ')}
                    </p>
                    <p className="font-mono text-[9.5px] text-[#6D3F2A] darkroom:text-red-300/75 truncate">
                      {asset.originalFilename}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
