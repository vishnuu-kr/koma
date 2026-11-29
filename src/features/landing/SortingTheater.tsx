import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, Reorder, useInView } from 'motion/react';
import { Check, GripVertical, Layers, RotateCcw, Sparkles } from 'lucide-react';
import type { ScenarioId, VisualAsset } from '@/features/showcase/assets';
import {
  EASE_EDITORIAL,
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_REVEAL,
} from '@/components/effects/MotionPrimitives';
import { ProgressiveImage } from '@/components/effects/ProgressiveImage';

interface SortingTheaterProps {
  assets: VisualAsset[];
  activeScenarioId: ScenarioId;
  onScenarioChange: (id: ScenarioId) => void;
  onSelectCover: (assetId: string, isManualDrag: boolean) => void;
  onOpenLoupe?: (assetId: string) => void;
}

type SortStage = 'messy' | 'scanning' | 'sorted';

interface SortScenario {
  id: ScenarioId;
  label: string;
  shortCount: string;
  previewIds: [string, string];
  dumpLabel: string;
  dumpSubtext: string;
  igHandle: string;
  igCaption: string;
  rollIds: string[];
  carouselIds: string[];
  albumGroups: {
    name: string;
    detail: string;
    count: string;
    assetIds: string[];
  }[];
  culledSummary: string;
  timeSaved: string;
}

const SCENARIOS: SortScenario[] = [
  {
    id: 'trip',
    label: 'Trip → Instagram',
    shortCount: '842 RAW',
    previewIds: ['koma-09', 'koma-13'],
    dumpLabel: 'Field & Street Roll · 842 RAW photos',
    dumpSubtext: 'Shaky walking bursts, dark shots, and unorganized camera-roll frames mixed together',
    igHandle: '@koma.journal',
    igCaption: 'Street portraits, steel geometry & meadow light · 4 slides',
    rollIds: ['koma-09', 'koma-13', 'koma-14', 'koma-04', 'koma-05', 'koma-03', 'koma-01', 'koma-08'],
    carouselIds: ['koma-09', 'koma-13', 'koma-14', 'koma-04'],
    albumGroups: [
      {
        name: 'Night & Dusk',
        detail: 'Blue hour · Neon & streetlamps',
        count: '118 frames',
        assetIds: ['koma-05', 'koma-03'],
      },
      {
        name: 'Golden Detours',
        detail: 'Terracotta · Desert ridges',
        count: '94 frames',
        assetIds: ['koma-01', 'koma-08'],
      },
    ],
    culledSummary: '314 burst duplicates & shaky shots tucked away',
    timeSaved: '4 hrs of swiping → 3.2 sec',
  },
  {
    id: 'event',
    label: 'Wedding → Highlights',
    shortCount: '1,420 RAW',
    previewIds: ['koma-15', 'koma-10'],
    dumpLabel: 'Tuscan Courtyard Wedding · 1,420 photos',
    dumpSubtext: 'Two cameras, first dance fairy lights, toasts, and 7× shutter bursts',
    igHandle: '@studio.archive',
    igCaption: 'First dance, candlelit dinner & champagne toast · 4 slides',
    rollIds: ['koma-15', 'koma-10', 'koma-11', 'koma-01', 'koma-09', 'koma-06', 'koma-05', 'koma-02'],
    carouselIds: ['koma-15', 'koma-10', 'koma-11', 'koma-01'],
    albumGroups: [
      {
        name: 'Evening Atmosphere',
        detail: 'Lanterns · Courtyard dusk',
        count: '264 frames',
        assetIds: ['koma-05', 'koma-09'],
      },
      {
        name: 'Florals & Keepsakes',
        detail: 'Botanical · Table ceramics',
        count: '142 frames',
        assetIds: ['koma-06', 'koma-02'],
      },
    ],
    culledSummary: '540 blinks, test flashes & duplicates auto-stacked',
    timeSaved: '6 hrs of culling → 4.1 sec',
  },
  {
    id: 'shoot',
    label: 'Shoot → Client Deck',
    shortCount: '610 RAW',
    previewIds: ['koma-12', 'koma-07'],
    dumpLabel: 'Autumn Brand Campaign · 610 RAW files',
    dumpSubtext: 'Unlabeled 3FR, ARW & DNG cards across product and architectural sets',
    igHandle: '@atelier.visuals',
    igCaption: 'Tactile luxury campaign selects · 4 slides',
    rollIds: ['koma-12', 'koma-02', 'koma-07', 'koma-01', 'koma-08', 'koma-04', 'koma-06', 'koma-03'],
    carouselIds: ['koma-12', 'koma-02', 'koma-07', 'koma-01'],
    albumGroups: [
      {
        name: 'Warm Campaign Tones',
        detail: '#C6B39A · #D98A46',
        count: '186 frames',
        assetIds: ['koma-08', 'koma-04'],
      },
      {
        name: 'Material & Mood',
        detail: 'Botanical · Coastal slate',
        count: '112 frames',
        assetIds: ['koma-06', 'koma-03'],
      },
    ],
    culledSummary: '228 exposure brackets & focus misses folded neatly',
    timeSaved: '3 hrs of sorting → 2.4 sec',
  },
];

// Deterministic scattered camera-roll pile coordinates (desktop spatial scatter)
const PILE_LAYOUT = [
  { x: -242, y: -72, rotate: -9, zIndex: 12, tag: 'Golden hour' },
  { x: -94, y: -94, rotate: 5, zIndex: 18, tag: 'Sharpest pick' },
  { x: 66, y: -86, rotate: -6, zIndex: 14, tag: 'Editorial' },
  { x: 226, y: -64, rotate: 8, zIndex: 16, tag: 'Warm palette' },
  { x: -212, y: 74, rotate: 7, zIndex: 15, tag: 'Twilight glow' },
  { x: -60, y: 84, rotate: -5, zIndex: 20, tag: 'Balanced' },
  { x: 90, y: 76, rotate: 6, zIndex: 17, tag: 'Studio key' },
  { x: 238, y: 66, rotate: -8, zIndex: 13, tag: 'Clean focus' },
];

const SORT_SPRING = {
  type: 'spring' as const,
  stiffness: 195,
  damping: 27,
  mass: 0.92,
};

const EXPORT_BURST_VECTORS = [
  { x: -34, y: -22, size: 6 },
  { x: -12, y: -32, size: 5 },
  { x: 18, y: -30, size: 6 },
  { x: 38, y: -16, size: 5 },
  { x: -24, y: 18, size: 4.5 },
  { x: 26, y: 18, size: 4.5 },
];

export function SortingTheater({
  assets,
  activeScenarioId,
  onScenarioChange,
  onSelectCover,
  onOpenLoupe,
}: SortingTheaterProps) {
  // Attach inView directly to the Choreography Canvas so animation begins ONLY once the visitor truly enters this frame
  const stageCanvasRef = useRef<HTMLDivElement | null>(null);
  const stageInView = useInView(stageCanvasRef, { once: true, amount: 0.25 });

  const [stage, setStage] = useState<SortStage>('messy');
  const [cycleKey, setCycleKey] = useState(0);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const [isHorizontalAxis, setIsHorizontalAxis] = useState(true);
  const [exportedJustNow, setExportedJustNow] = useState(false);
  const [cutFormat, setCutFormat] = useState<'4:5' | '1:1' | '3:2'>('4:5');
  const exportTimerRef = useRef<number | null>(null);
  const [carouselOrders, setCarouselOrders] = useState<Record<ScenarioId, string[]>>(() => ({
    trip: SCENARIOS[0].carouselIds,
    event: SCENARIOS[1].carouselIds,
    shoot: SCENARIOS[2].carouselIds,
  }));
  const timersRef = useRef<number[]>([]);

  const scenarioId = activeScenarioId;
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const assetById = new Map(assets.map((a) => [a.id, a]));
  const rollAssets = scenario.rollIds
    .map((id) => assetById.get(id))
    .filter((a): a is VisualAsset => Boolean(a));
  const orderedCarouselIds = carouselOrders[scenarioId];
  const isCustomOrder = orderedCarouselIds.some((id, idx) => id !== scenario.carouselIds[idx]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const sync = () => setIsHorizontalAxis(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (exportTimerRef.current) window.clearTimeout(exportTimerRef.current);
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const runChoreography = (initialHoldMs = 1350) => {
    clearTimers();
    setStage('messy');
    const t1 = window.setTimeout(() => setStage('scanning'), initialHoldMs);
    const t2 = window.setTimeout(() => setStage('sorted'), initialHoldMs + 1350);
    timersRef.current = [t1, t2];
  };

  // Start the Messy -> Scanning -> Sorted sequence ONLY after the user actually enters the stage frame
  useEffect(() => {
    if (!stageInView) return;
    if (!hasStartedOnce) {
      setHasStartedOnce(true);
    }
    runChoreography(cycleKey === 0 ? 1400 : 1050);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageInView, cycleKey]);

  const handleSelectScenario = (id: ScenarioId) => {
    onScenarioChange(id);
    setExportedJustNow(false);
    const nextCover = carouselOrders[id]?.[0];
    if (nextCover) {
      onSelectCover(nextCover, false);
    }
    if (stage !== 'sorted') {
      runChoreography(1050);
    }
  };

  const handleExportSequence = () => {
    setExportedJustNow(true);
    if (exportTimerRef.current) window.clearTimeout(exportTimerRef.current);
    exportTimerRef.current = window.setTimeout(() => setExportedJustNow(false), 2600);
  };

  const handleStageClick = (nextStage: SortStage) => {
    clearTimers();
    setStage(nextStage);
  };

  const handleReplay = () => {
    if (!stageInView) {
      runChoreography(1050);
      return;
    }
    setCycleKey((k) => k + 1);
  };

  const handleReorderCarousel = (nextOrder: string[]) => {
    setCarouselOrders((prev) => ({
      ...prev,
      [scenarioId]: nextOrder,
    }));
    if (nextOrder[0]) {
      onSelectCover(nextOrder[0], true);
    }
  };

  const handleResetOrder = () => {
    setCarouselOrders((prev) => ({
      ...prev,
      [scenarioId]: scenario.carouselIds,
    }));
    if (scenario.carouselIds[0]) {
      onSelectCover(scenario.carouselIds[0], false);
    }
  };

  const handleKeyboardReorder = (index: number, delta: -1 | 1) => {
    const targetIndex = index + delta;
    if (targetIndex < 0 || targetIndex >= orderedCarouselIds.length) return;
    const next = [...orderedCarouselIds];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    handleReorderCarousel(next);
  };

  return (
    <motion.div
      id="live-sort"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_REVEAL}
      transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
      className="scroll-mt-24 relative mt-6 overflow-hidden rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#E6F0FA] via-[#EFF5FC] to-[#E2ECF8] dark:from-[#14161B] dark:via-[#111317] dark:to-[#0E0F13] darkroom:from-[#211012] darkroom:via-[#180C0D] darkroom:to-[#130A0B] ring-1 ring-inset ring-white/75 dark:ring-white/[0.08] darkroom:ring-red-400/20 shadow-[0_24px_70px_rgba(24,54,96,0.09)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)] darkroom:shadow-[0_24px_70px_rgba(0,0,0,0.5)] p-4 sm:p-8 transition-colors duration-500"
    >
      {/* Halftone dot edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-56 w-76 halftone-dots-mist opacity-85 darkroom:opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]"
      />

      <StaggerContainer stagger={0.09} delayChildren={0.06} className="relative z-10">
        {/* Top Editorial Header + Elevated Scenario Switcher with Live Photo Previews */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="max-w-[520px]">
            <StaggerItem y={14}>
              <p className="text-[13px] font-medium tracking-[-0.01em] text-[#3B5472] dark:text-zinc-400 darkroom:text-red-300/80">
                Interactive Sorting Theater
              </p>
            </StaggerItem>
            <h3 className="mt-2 text-[clamp(1.75rem,3.1vw,2.55rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-balance text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              <span className="block">Choose a real shoot.</span>
              <span className="block text-[#5A718C] dark:text-zinc-400 darkroom:text-[#C49692]">
                Watch the cut assemble.
              </span>
            </h3>
            <StaggerItem y={18}>
              <p className="mt-2 text-[14.5px] leading-[1.58] text-[#2F435C] dark:text-zinc-400 darkroom:text-[#D9B6B3]">
                Switch between a Kyoto trip, a wedding weekend, or a campaign card—every frame flies straight into its sharpest place.
              </p>
            </StaggerItem>
          </div>

          {/* Upgraded Tactile Visual Scenario Switcher */}
          <StaggerItem y={18} className="w-full xl:w-auto shrink-0 min-w-0">
            <div
              role="tablist"
              aria-label="Sorting use-case scenarios"
              className="flex sm:inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap rounded-[22px] bg-white/88 dark:bg-[#19191E] darkroom:bg-[#1A0D0E]/90 backdrop-blur-md p-1.5 shadow-[0_12px_30px_rgba(24,54,96,0.09)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.45)] darkroom:shadow-[0_12px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/90 dark:ring-white/[0.09] darkroom:ring-red-500/20 max-w-full"
            >
              {SCENARIOS.map((item) => {
                const active = item.id === scenarioId;
                const thumb = assetById.get(item.previewIds[0]);
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => handleSelectScenario(item.id)}
                    className={`relative flex items-center gap-2 sm:gap-2.5 rounded-[16px] pl-1.5 pr-3 sm:pr-3.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] dark:focus-visible:ring-white darkroom:focus-visible:ring-red-400 ${
                      active
                        ? 'text-white dark:text-[#141414]'
                        : 'text-[#3B5472] dark:text-zinc-300 darkroom:text-red-200/75 hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sort-scenario-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-[16px] bg-[#141414] dark:bg-white darkroom:bg-red-500 shadow-[0_6px_16px_rgba(20,20,20,0.2)]"
                      />
                    )}
                    {thumb && (
                      <span className="relative z-10 h-8 w-10 overflow-hidden rounded-[10px] bg-[#ECECE6] darkroom:bg-[#221214] ring-1 ring-black/10 shrink-0">
                        <ProgressiveImage loading="lazy" decoding="async"
                          src={thumb.src}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </span>
                    )}
                    <span className="relative z-10 text-left leading-tight">
                      <span className="block text-[12.5px] font-semibold">{item.label}</span>
                      <span
                        className={`block font-mono text-[10px] tabular-nums ${
                          active ? 'text-white/75 dark:text-[#525252]' : 'text-[#5A718C] dark:text-zinc-400 darkroom:text-red-300/65'
                        }`}
                      >
                        {item.shortCount}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </StaggerItem>
        </div>

        {/* Main Animated Choreography Canvas — InView observer anchored directly here */}
        <div
          ref={stageCanvasRef}
          className="mt-6 rounded-[26px] bg-white/95 dark:bg-[#121216] darkroom:bg-[#140A0B] backdrop-blur-md p-4 sm:p-6 shadow-[0_18px_48px_rgba(20,46,84,0.09)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.5)] darkroom:shadow-[0_18px_48px_rgba(0,0,0,0.5)] ring-1 ring-white/95 dark:ring-white/[0.09] darkroom:ring-red-500/20 overflow-hidden transition-colors duration-500"
        >
          {/* Top Interactive Playback & Phase Control Strip */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-3 pb-4 border-b border-black/[0.06] dark:border-white/[0.08] darkroom:border-red-500/15">
            <div
              className="flex sm:inline-flex items-center gap-1 overflow-x-auto no-scrollbar rounded-full bg-[#EFF3F8] dark:bg-[#19191E] darkroom:bg-[#231214] p-1 max-w-full"
              role="group"
              aria-label="Sorting animation stage"
            >
              {(
                [
                  { id: 'messy', step: '01', label: 'Messy Camera Roll' },
                  { id: 'scanning', step: '02', label: 'AI Reading & Scoring' },
                  { id: 'sorted', step: '03', label: 'Sorted & Ready' },
                ] as const
              ).map((phase) => {
                const active = stage === phase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleStageClick(phase.id)}
                    className={`relative inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-[12px] font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      active
                        ? 'bg-[#141414] dark:bg-white darkroom:bg-red-500 text-white dark:text-[#141414] shadow-xs'
                        : 'text-[#525252] dark:text-zinc-400 darkroom:text-red-200/75 hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white'
                    }`}
                  >
                    <span className="relative z-10 font-mono text-[10.5px] opacity-75">
                      {phase.step}
                    </span>
                    <span className="relative z-10">{phase.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono text-[11px] sm:text-[12px] font-medium text-[#3B5472] dark:text-zinc-400 darkroom:text-red-300/80 tabular-nums">
                {scenario.timeSaved}
              </span>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF3F8] dark:bg-[#1E1E24] darkroom:bg-[#251315] px-3.5 py-1.5 text-[12px] font-semibold text-[#141414] dark:text-white darkroom:text-[#F8EAE8] hover:bg-[#E2EBF6] dark:hover:bg-[#27272E] darkroom:hover:bg-[#32191C] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay sort</span>
              </button>
            </div>
          </div>

          {/* Stage Body: Messy / Scanning Pile vs Perfectly Sorted Destinations */}
          <div className="relative mt-4 min-h-[300px] sm:min-h-[410px] flex flex-col justify-center">
            {stage !== 'sorted' ? (
              <div className="relative flex flex-col items-center justify-center py-3 min-h-[290px] sm:min-h-[400px]">
                {/* Context Caption above pile */}
                <div className="text-center mb-4">
                  <p className="text-[14.5px] font-bold text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                    {scenario.dumpLabel}
                  </p>
                  <p className="text-[12.5px] text-[#5C6673] dark:text-zinc-400 darkroom:text-[#D1B2AF]">
                    {stage === 'scanning'
                      ? 'Scoring sharpness, extracting color palettes, and grouping visual stories…'
                      : scenario.dumpSubtext}
                  </p>
                </div>

                {/* Scattered Photo Pile (Desktop spatial scatter, Mobile tidy wrap) */}
                <div className="relative w-full max-w-[760px] h-[310px] hidden md:flex items-center justify-center">
                  {/* Sweeping Luminous AI Scanner Beam during Act 2 */}
                  {stage === 'scanning' && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ x: '-45%', opacity: 0 }}
                      animate={{ x: '45%', opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.3, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-y-2 left-1/2 -translate-x-1/2 w-[560px] z-30 flex justify-center"
                    >
                      <div className="h-full w-24 bg-gradient-to-r from-transparent via-[#2563EB]/22 darkroom:via-red-500/24 to-transparent flex justify-center">
                        <div className="h-full w-[2px] bg-[#2563EB]/85 darkroom:bg-red-400 shadow-[0_0_18px_rgba(37,99,235,0.55)] darkroom:shadow-[0_0_18px_rgba(248,113,113,0.65)]" />
                      </div>
                    </motion.div>
                  )}

                  {rollAssets.map((asset, idx) => {
                    const pose = PILE_LAYOUT[idx] ?? PILE_LAYOUT[0];
                    const isScanning = stage === 'scanning';
                    return (
                      <motion.div
                        key={`${scenarioId}-${asset.id}`}
                        transition={SORT_SPRING}
                        animate={{
                          x: isScanning ? pose.x * 1.06 : pose.x,
                          y: isScanning ? pose.y * 0.94 : pose.y,
                          rotate: isScanning ? pose.rotate * 0.35 : pose.rotate,
                          scale: isScanning ? 1.03 : 1,
                        }}
                        style={{ zIndex: pose.zIndex }}
                        className={`absolute w-[170px] rounded-[14px] bg-white darkroom:bg-[#221214] p-1.5 shadow-[0_14px_34px_rgba(20,30,50,0.15)] darkroom:shadow-[0_14px_34px_rgba(0,0,0,0.5)] transition-shadow ${
                          isScanning
                            ? 'ring-2 ring-[#2563EB]/65 darkroom:ring-red-400/75'
                            : 'ring-1 ring-black/[0.08] darkroom:ring-red-500/20'
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[9px] bg-[#ECECE6] darkroom:bg-[#190D0E]">
                          <ProgressiveImage loading="lazy" decoding="async"
                            src={asset.src}
                            alt={asset.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                          {isScanning && (
                            <>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t-2 border-l-2 border-white"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t-2 border-r-2 border-white"
                              />
                            </>
                          )}
                        </div>
                        <div className="mt-1.5 px-0.5 flex items-center justify-between gap-1.5">
                          <span className="font-mono text-[10px] text-[#525252] darkroom:text-red-200/75 truncate">
                            {isScanning ? pose.tag : asset.originalFilename}
                          </span>
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0 border border-black/10 darkroom:border-white/20"
                            style={{ backgroundColor: asset.colors[0].hex }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile Compact Scattered Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:hidden mt-2">
                  {rollAssets.map((asset, idx) => (
                    <motion.div
                      key={`${scenarioId}-m-${asset.id}`}
                      transition={SORT_SPRING}
                      animate={{ rotate: stage === 'scanning' ? 0 : idx % 2 === 0 ? -2 : 2 }}
                      className={`rounded-[12px] bg-white darkroom:bg-[#221214] p-1.5 shadow-sm ${
                        stage === 'scanning'
                          ? 'ring-2 ring-[#2563EB]/65 darkroom:ring-red-400/75'
                          : 'ring-1 ring-black/[0.08] darkroom:ring-red-500/20'
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[8px] bg-[#ECECE6] darkroom:bg-[#190D0E]">
                        <ProgressiveImage loading="lazy" decoding="async"
                          src={asset.src}
                          alt={asset.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="mt-1 font-mono text-[10px] text-[#666666] darkroom:text-red-200/75 truncate">
                        {asset.originalFilename}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Action Trigger during Messy phase */}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => handleStageClick('sorted')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] darkroom:bg-red-500 px-5.5 py-2.5 text-[13px] font-semibold text-white shadow-[0_12px_28px_rgba(20,20,20,0.22),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#242424] darkroom:hover:bg-red-400 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{stage === 'scanning' ? 'Assembling your cleanest cut…' : 'Sort this roll now'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* ACT 3: Perfectly Sorted Destinations — Scenario-authentic photos glide straight here via layoutId */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Left 8 Cols: Interactive Reorderable Curated Sequence Filmstrip */}
                <div className="lg:col-span-8 rounded-[22px] bg-[#F7F9FC] dark:bg-[#17171C] darkroom:bg-[#1C0E10] border border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 p-4 sm:p-5 flex flex-col justify-between transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/[0.08] darkroom:border-red-500/15">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#141414] dark:bg-white darkroom:bg-red-500 text-white dark:text-[#141414] shrink-0">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <h4 className="text-[15px] font-bold tracking-[-0.02em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                          {scenarioId === 'trip'
                            ? 'Ready for Instagram Carousel'
                            : scenarioId === 'event'
                              ? 'Evening Highlight Sequence'
                              : 'Client Campaign Selects'}
                        </h4>
                      </div>
                      <p className="mt-0.5 text-[12px] text-[#5C6673] dark:text-zinc-400 darkroom:text-[#D1B2AF]">
                        {scenario.igHandle} · {scenario.igCaption}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
                      {/* Live Cut Ratio Switcher */}
                      <div
                        role="group"
                        aria-label="Sequence crop ratio"
                        className="inline-flex items-center gap-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07] p-0.5 font-mono text-[10.5px]"
                      >
                        {(['4:5', '1:1', '3:2'] as const).map((ratio) => (
                          <button
                            key={ratio}
                            type="button"
                            onClick={() => setCutFormat(ratio)}
                            aria-pressed={cutFormat === ratio}
                            className={`rounded-full px-2.5 py-0.5 font-semibold transition-colors cursor-pointer ${
                              cutFormat === ratio
                                ? 'bg-[#141414] dark:bg-[#F4F4F5] text-white dark:text-[#141414] shadow-xs'
                                : 'text-[#5C6673] dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white'
                            }`}
                          >
                            {ratio}
                          </button>
                        ))}
                      </div>
                      {isCustomOrder ? (
                        <button
                          type="button"
                          onClick={handleResetOrder}
                          className="inline-flex items-center gap-1 rounded-full bg-[#141414] dark:bg-white darkroom:bg-red-500 px-2.5 py-1 text-[11px] font-semibold text-white dark:text-[#141414] hover:bg-[#262626] darkroom:hover:bg-red-400 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Reset AI order</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#3B5472] dark:text-zinc-400 darkroom:text-red-300/80">
                          <GripVertical className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Drag to reorder</span>
                        </span>
                      )}
                      <span className="font-mono text-[11.5px] font-semibold text-[#141414] dark:text-white darkroom:text-[#F8EAE8] tabular-nums">
                        98% harmony
                      </span>
                    </div>
                  </div>

                  {/* Framer Motion Reorderable 4-Slide Curated Sequence */}
                  <div className="mt-4 rounded-2xl bg-[#EEF2F7] dark:bg-[#090A0D] darkroom:bg-[#110709] border border-black/[0.06] dark:border-white/[0.07] p-2.5 sm:p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]">
                    <Reorder.Group
                      as="ul"
                      axis={isHorizontalAxis ? 'x' : 'y'}
                      values={orderedCarouselIds}
                      onReorder={handleReorderCarousel}
                      aria-label="Reorderable curated photo sequence"
                      className={
                        isHorizontalAxis
                          ? 'flex items-stretch gap-2.5 sm:gap-3 list-none p-0 m-0'
                          : 'flex flex-col gap-2.5 list-none p-0 m-0'
                      }
                    >
                    {orderedCarouselIds.map((id, idx) => {
                      const asset = assetById.get(id);
                      if (!asset) return null;
                      const slideLabel = idx === 0 ? 'Cover · 01' : `Slide 0${idx + 1}`;

                      return (
                        <Reorder.Item
                          key={asset.id}
                          value={asset.id}
                          data-cursor="drag"
                          onDoubleClick={() => onOpenLoupe?.(asset.id)}
                          tabIndex={0}
                          aria-label={`${asset.title}, position ${idx + 1} of ${orderedCarouselIds.length}. Drag or press arrow keys to reorder.`}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                              e.preventDefault();
                              handleKeyboardReorder(idx, -1);
                            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                              e.preventDefault();
                              handleKeyboardReorder(idx, 1);
                            }
                          }}
                          whileDrag={{
                            scale: 1.045,
                            zIndex: 40,
                            boxShadow: '0 24px 48px rgba(17,17,17,0.24)',
                          }}
                          transition={SPRING_TACTILE}
                          className={
                            isHorizontalAxis
                              ? 'group relative flex-1 min-w-0 select-none cursor-grab active:cursor-grabbing rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] darkroom:focus-visible:ring-red-400 focus-visible:ring-offset-2'
                              : 'group relative w-full select-none cursor-grab active:cursor-grabbing rounded-[15px] bg-white darkroom:bg-[#241315] border border-black/[0.07] darkroom:border-red-500/20 p-2 shadow-[0_6px_18px_rgba(17,17,17,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] darkroom:focus-visible:ring-red-400'
                          }
                        >
                          {isHorizontalAxis ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.96, y: 8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                              className={`relative overflow-hidden rounded-[16px] bg-[#ECECE6] dark:bg-[#19191E] darkroom:bg-[#1A0D0E] shadow-[0_12px_28px_rgba(17,17,17,0.11)] ring-1 ring-black/[0.07] dark:ring-white/[0.09] darkroom:ring-red-500/20 group-hover:ring-black/25 dark:group-hover:ring-white/30 darkroom:group-hover:ring-red-400/50 transition-all ${
                                cutFormat === '4:5'
                                  ? 'aspect-[4/5]'
                                  : cutFormat === '1:1'
                                    ? 'aspect-square'
                                    : 'aspect-[3/2]'
                              }`}
                            >
                              <ProgressiveImage loading="lazy" decoding="async"
                                src={asset.src}
                                alt={asset.title}
                                draggable={false}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.03]"
                              />

                              {/* Live Sequence Badge */}
                              <div
                                className={`pointer-events-none absolute top-2.5 left-2.5 font-mono text-[10px] font-semibold backdrop-blur-sm rounded-md px-2 py-0.5 tabular-nums ${
                                  idx === 0
                                    ? 'bg-white/95 text-[#141414] shadow-xs'
                                    : 'bg-black/65 text-white'
                                }`}
                              >
                                {slideLabel}
                              </div>

                              {/* Tactile Drag Handle Cue */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-md bg-black/50 text-white/90 backdrop-blur-sm opacity-80 group-hover:opacity-100 transition-opacity"
                              >
                                <GripVertical className="h-3.5 w-3.5" />
                              </div>

                              {/* Editorial Caption + Extracted Palette */}
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/45 to-transparent p-3 pt-10 text-white">
                                <p className="text-[11.5px] font-semibold leading-snug line-clamp-2">
                                  {asset.title}
                                </p>
                                <div className="mt-1 flex items-center justify-between gap-2">
                                  <span className="text-[10px] text-white/75 truncate">
                                    {asset.lighting}
                                  </span>
                                  <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                                    {asset.colors.slice(0, 2).map((c) => (
                                      <span
                                        key={c.hex}
                                        className="h-2.5 w-2.5 rounded-full border border-white/55"
                                        style={{ backgroundColor: c.hex }}
                                      />
                                    ))}
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <div className="h-14 w-16 shrink-0 overflow-hidden rounded-[10px] bg-[#ECECE6] darkroom:bg-[#1A0D0E]">
                                <ProgressiveImage loading="lazy" decoding="async"
                                  src={asset.src}
                                  alt={asset.title}
                                  draggable={false}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover pointer-events-none select-none"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10.5px] font-semibold text-[#3B5472] darkroom:text-red-300 tabular-nums">
                                    {slideLabel}
                                  </span>
                                  <span className="flex items-center gap-1" aria-hidden="true">
                                    {asset.colors.slice(0, 2).map((c) => (
                                      <span
                                        key={c.hex}
                                        className="h-2 w-2 rounded-full border border-black/15 darkroom:border-white/20"
                                        style={{ backgroundColor: c.hex }}
                                      />
                                    ))}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[13px] font-bold text-[#141414] darkroom:text-[#F8EAE8] truncate">
                                  {asset.title}
                                </p>
                              </div>
                              <GripVertical className="h-4 w-4 shrink-0 text-[#737373] darkroom:text-red-200/60" aria-hidden="true" />
                            </div>
                          )}
                        </Reorder.Item>
                      );
                    })}
                    </Reorder.Group>
                  </div>

                  {/* Subtle Sequence Status Footer + One-Click Tactile Export Feedback */}
                  <div className="mt-4 pt-3 border-t border-black/[0.06] darkroom:border-red-500/15 flex flex-wrap items-center justify-between gap-2.5 text-[11.5px] text-[#5C6673] darkroom:text-[#D1B2AF]">
                    <span>
                      {isCustomOrder
                        ? 'Cover · 01 locked · Synced as your album cover'
                        : 'Sequenced for tonal flow · Drag any frame into Cover · 01 to make it yours'}
                    </span>
                    <div className="relative inline-flex items-center shrink-0">
                      <AnimatePresence>
                        {exportedJustNow &&
                          EXPORT_BURST_VECTORS.map((vec, i) => {
                            const coverColors =
                              assetById.get(orderedCarouselIds[0])?.colors ?? [];
                            const dotColor =
                              coverColors[i % Math.max(1, coverColors.length)]?.hex ?? '#2563EB';
                            return (
                              <motion.span
                                key={`burst-${i}`}
                                aria-hidden="true"
                                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                                animate={{
                                  opacity: [0, 1, 0],
                                  x: vec.x,
                                  y: vec.y,
                                  scale: [0.5, 1.15, 0.3],
                                }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.72, delay: i * 0.025, ease: EASE_EDITORIAL }}
                                style={{
                                  width: vec.size,
                                  height: vec.size,
                                  backgroundColor: dotColor,
                                }}
                                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-xs"
                              />
                            );
                          })}
                      </AnimatePresence>
                      <button
                        type="button"
                        onClick={handleExportSequence}
                        className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-all active:scale-[0.96] cursor-pointer shrink-0 ${
                          exportedJustNow
                            ? 'bg-[#141414] darkroom:bg-red-500 text-white shadow-xs'
                            : 'bg-white darkroom:bg-[#251315] text-[#141414] darkroom:text-[#F8EAE8] ring-1 ring-black/[0.1] darkroom:ring-red-500/25 hover:ring-black/25 darkroom:hover:ring-red-400/50'
                        }`}
                      >
                        {exportedJustNow ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>{cutFormat} cut ready to share</span>
                          </>
                        ) : (
                          <span>Preview {cutFormat} export</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right 4 Cols: Smart Albums + Auto-Culled Duplicates */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-3.5">
                  {/* Auto-Organized Smart Albums */}
                  <div className="rounded-[22px] bg-[#F7F9FC] dark:bg-[#17171C] darkroom:bg-[#1C0E10] border border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 p-4 flex-1 transition-colors">
                    <p className="text-[12px] font-semibold tracking-[-0.01em] text-[#5C6673] dark:text-zinc-400 darkroom:text-red-300/75">
                      Auto-Sorted Albums
                    </p>
                    <div className="mt-2.5 space-y-2.5">
                      {scenario.albumGroups.map((group) => (
                        <div
                          key={group.name}
                          className="rounded-[15px] bg-white dark:bg-[#1F1F26] darkroom:bg-[#241315] p-3 border border-black/[0.06] dark:border-white/[0.08] darkroom:border-red-500/20 shadow-[0_6px_18px_rgba(17,17,17,0.04)]"
                        >
                          <div className="flex items-baseline justify-between gap-2 mb-2">
                            <div>
                              <p className="text-[13.5px] font-bold text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                                {group.name}
                              </p>
                              <p className="text-[11px] text-[#5C6673] dark:text-zinc-400 darkroom:text-[#D1B2AF]">
                                {group.detail}
                              </p>
                            </div>
                            <span className="font-mono text-[11px] text-[#525252] dark:text-zinc-400 darkroom:text-red-200/75 tabular-nums shrink-0">
                              {group.count}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {group.assetIds.map((id) => {
                              const asset = assetById.get(id);
                              if (!asset) return null;
                              return (
                                <motion.button
                                  key={`${scenarioId}-${asset.id}`}
                                  type="button"
                                  onClick={() => onSelectCover(asset.id, false)}
                                  aria-label={`Inspect ${asset.title} from ${group.name}`}
                                  initial={{ opacity: 0, scale: 0.96 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                                  className="group relative overflow-hidden rounded-[10px] aspect-[16/9] bg-[#ECECE6] darkroom:bg-[#1A0D0E] ring-1 ring-black/[0.06] darkroom:ring-red-500/20 hover:ring-[#141414] darkroom:hover:ring-red-400 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] darkroom:focus-visible:ring-red-400"
                                >
                                  <ProgressiveImage loading="lazy" decoding="async"
                                    src={asset.src}
                                    alt={asset.title}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </StaggerContainer>
    </motion.div>
  );
}
