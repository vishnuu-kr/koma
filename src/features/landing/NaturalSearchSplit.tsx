import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Palette, Search, Sparkles, X } from 'lucide-react';
import { COLOR_SWATCHES, type VisualAsset } from '@/features/showcase/assets';
import { computeVisualSimilarity, filterAndSortAssets } from '@/features/showcase/assetEngine';
import {
  EASE_EDITORIAL,
  SPRING_LIQUID,
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_REVEAL,
} from '@/components/effects/MotionPrimitives';
import { ProgressiveImage } from '@/components/effects/ProgressiveImage';

interface NaturalSearchSplitProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  onSelectFrame: (id: string, note: string) => void;
  onOpenLoupe?: (id: string) => void;
}

type LensMode = 'language' | 'color' | 'visual';

const LENS_MODES: {
  id: LensMode;
  label: string;
  desktopBasis: string;
  stageCaption: string;
}[] = [
  {
    id: 'language',
    label: 'Natural Language',
    desktopBasis: '63%',
    stageCaption: 'Wide contact sheet',
  },
  {
    id: 'color',
    label: 'Color Spectrum',
    desktopBasis: '50%',
    stageCaption: 'Focused swatch stage',
  },
  {
    id: 'visual',
    label: 'Visual Match',
    desktopBasis: '56%',
    stageCaption: 'Balanced twin view',
  },
];

const SUGGESTED_MEMORIES = [
  'crimson dahlia blooms',
  'yellow neon tunnel',
  'red steel truss',
  'bay horse grazing',
] as const;

export function NaturalSearchSplit({
  assets,
  selectedAsset,
  onSelectFrame,
  onOpenLoupe,
}: NaturalSearchSplitProps) {
  const [mode, setMode] = useState<LensMode>('language');
  const [query, setQuery] = useState<string>('crimson dahlia blooms');
  const [activeHue, setActiveHue] = useState<string>(COLOR_SWATCHES[0].hex);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const activeLensMeta = useMemo(
    () => LENS_MODES.find((item) => item.id === mode) ?? LENS_MODES[0],
    [mode],
  );

  // Live semantic search results powered by our pure assetEngine
  const languageMatches = useMemo(() => {
    const trimmed = query.trim();
    const ranked = filterAndSortAssets(assets, {
      query: trimmed,
      category: 'All',
      colorHex: null,
      lighting: 'All',
      referenceAssetId: null,
      sortBy: 'relevance',
    });

    if (ranked.length >= 4) {
      return {
        items: ranked.slice(0, 4),
        matchedCount: trimmed ? ranked.filter((r) => r.score > 0).length : assets.length,
        hasDirectHit: trimmed ? ranked[0].score > 0 : true,
      };
    }

    // Pad contact sheet up to 4 frames with remaining assets so the gallery stays balanced
    const pickedIds = new Set(ranked.map((r) => r.asset.id));
    const fillers = assets
      .filter((a) => !pickedIds.has(a.id))
      .slice(0, Math.max(0, 4 - ranked.length))
      .map((asset) => ({
        asset,
        score: 0,
        similarityPercent: null,
        colorDistanceScore: null,
        matchReasons: [] as string[],
      }));

    return {
      items: [...ranked, ...fillers].slice(0, 4),
      matchedCount: trimmed ? ranked.length : assets.length,
      hasDirectHit: ranked.length > 0,
    };
  }, [assets, query]);

  const curatedAssets = useMemo(() => {
    const filtered = assets.filter((a) => !/^NIKON Frame \d+$/i.test(a.title));
    return filtered.length >= 6 ? filtered : assets;
  }, [assets]);

  const colorMatches = useMemo(() => {
    return filterAndSortAssets(curatedAssets, {
      query: '',
      category: 'All',
      colorHex: activeHue,
      lighting: 'All',
      referenceAssetId: null,
      sortBy: 'color',
    }).slice(0, 3);
  }, [curatedAssets, activeHue]);

  // Visual Match dynamically anchors to whatever frame the visitor selected in their journey
  const visualAnchor = selectedAsset ?? assets[0];
  const visualTwins = useMemo(() => {
    if (!visualAnchor) return [];
    return curatedAssets
      .filter((a) => a.id !== visualAnchor.id)
      .map((a) => ({ asset: a, sim: computeVisualSimilarity(visualAnchor, a) }))
      .sort((a, b) => b.sim.percent - a.sim.percent)
      .slice(0, 2);
  }, [curatedAssets, visualAnchor]);

  return (
    <section id="recall" className="scroll-mt-24 mx-auto max-w-[1320px] px-4 sm:px-6 py-10 sm:py-20">
      {/* Fluid Adaptive Split: Feature container dynamically resizes width by active mode on desktop */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
        {/* Left: Dynamically Resizing Interactive AI Intelligence Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          animate={{
            width: isDesktop ? activeLensMeta.desktopBasis : '100%',
          }}
          transition={{
            opacity: { duration: 0.56, ease: EASE_EDITORIAL },
            y: { duration: 0.56, ease: EASE_EDITORIAL },
            width: SPRING_LIQUID,
          }}
          className="order-2 lg:order-1 w-full lg:shrink-0 flex flex-col rounded-[24px] sm:rounded-[30px] bg-white dark:bg-[#131316] darkroom:bg-[#170E0F] border border-black/[0.07] dark:border-white/[0.09] darkroom:border-red-500/20 p-4 sm:p-8 specular-edge dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden transition-colors duration-500 will-change-[width]"
        >
          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div
              role="tablist"
              aria-label="Visual discovery modes"
              className="flex sm:inline-flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar rounded-full bg-[#F4F4F0] dark:bg-[#1C1F26] dark:border dark:border-white/[0.08] darkroom:bg-[#241315] p-1 max-w-full"
            >
              {LENS_MODES.map((item) => {
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`relative rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-white dark:text-[#141414]'
                        : 'text-[#525252] dark:text-[#A1A1AA] darkroom:text-red-200/75 hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lens-mode-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-full bg-[#141414] dark:bg-[#F4F4F5] darkroom:bg-red-500"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11.5px] text-[#737373] dark:text-[#8E8E93] darkroom:text-red-200/70 tabular-nums whitespace-nowrap">
              {mode === 'language'
                ? `${languageMatches.matchedCount} match${languageMatches.matchedCount === 1 ? '' : 'es'} · 0.03 s`
                : '0.03 s recall'}
            </span>
          </div>

          {/* Animated Stage Canvas — Consistent size and position across all 3 modes */}
          <div className="mt-4 sm:mt-5 min-h-[290px] sm:min-h-[360px] flex flex-col">
            <AnimatePresence mode="wait" initial={false}>
            {mode === 'language' && (
              <motion.div
                key="stage-language"
                initial={{ opacity: 0, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.99 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between h-full"
              >
                {/* Live Interactive Natural-Language Search Input */}
                <div className="shrink-0 rounded-2xl bg-[#F6F6F2] dark:bg-[#181A20] darkroom:bg-[#241416] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 focus-within:border-[#141414] dark:focus-within:border-white/30 darkroom:focus-within:border-red-400 focus-within:bg-white dark:focus-within:bg-[#1C1E25] darkroom:focus-within:bg-[#2B171A] px-4 py-2.5 flex items-center justify-between gap-2.5 transition-colors premium-bevel">
                  <Search className="h-4 w-4 text-[#141414] dark:text-[#F4F4F5] darkroom:text-red-300 shrink-0" aria-hidden="true" />
                  <label htmlFor="koma-live-search" className="sr-only">
                    Type a memory, object, color, or lighting to search frames
                  </label>
                  <input
                    id="koma-live-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type anything you remember… matcha, rain, desert, ceramic"
                    className="w-full bg-transparent text-[14.5px] font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#FCECEB] placeholder:text-[#8A8A85] dark:placeholder:text-[#71717A] darkroom:placeholder:text-red-200/45 placeholder:font-normal focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search query"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#737373] dark:text-[#A1A1AA] darkroom:text-red-200/70 hover:bg-black/[0.06] dark:hover:bg-white/10 darkroom:hover:bg-white/10 hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Live Ranked 4-Frame Contact Sheet */}
                <div className="relative my-auto rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] p-2.5 sm:p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] grid grid-cols-2 gap-2.5 sm:gap-3">
                  {languageMatches.items.map(({ asset, score, matchReasons }, idx) => {
                    const isWinner =
                      query.trim().length > 0
                        ? idx === 0 && languageMatches.hasDirectHit
                        : asset.id === selectedAsset.id;
                    const isRelevant =
                      query.trim().length === 0 || score > 0 || (idx === 0 && languageMatches.hasDirectHit);

                    return (
                      <motion.button
                        key={asset.id}
                        layout
                        type="button"
                        data-cursor="photo"
                        onClick={() =>
                          onSelectFrame(
                            asset.id,
                            query.trim() ? `Found via “${query.trim()}”` : 'Selected in memory search',
                          )
                        }
                        onDoubleClick={() => onOpenLoupe?.(asset.id)}
                        aria-label={`Select ${asset.title}`}
                        animate={{
                          scale: isWinner ? 1.015 : 0.99,
                          opacity: isWinner ? 1 : isRelevant ? 0.86 : 0.68,
                        }}
                        transition={SPRING_TACTILE}
                        className={`relative overflow-hidden rounded-[14px] aspect-[4/3] sm:aspect-[16/9] bg-[#ECECE6] dark:bg-[#1B1D24] darkroom:bg-[#221315] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] dark:focus-visible:ring-white darkroom:focus-visible:ring-red-400 ${
                          isWinner
                            ? 'ring-2 ring-[#141414] dark:ring-[#30D158]/80 darkroom:ring-red-400 shadow-[0_14px_30px_rgba(17,17,17,0.18)] z-10'
                            : 'ring-1 ring-black/[0.08] dark:ring-white/[0.1] darkroom:ring-red-500/20 hover:opacity-100 hover:ring-black/25 dark:hover:ring-white/30'
                        }`}
                      >
                        <ProgressiveImage loading="lazy" decoding="async"
                          src={asset.src}
                          alt={asset.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        {isWinner ? (
                          <>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-scan-sweep"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-white rounded-tl-[3px]"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-white rounded-tr-[3px]"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-3 pt-8 text-white">
                              <div
                                aria-hidden="true"
                                className="progressive-blur-layer progressive-scrim-blur bg-gradient-to-t from-black/82 via-black/36 to-transparent"
                              />
                              <p className="relative z-10 text-[12.5px] font-semibold leading-tight truncate">
                                {asset.title}
                              </p>
                              <p className="relative z-10 mt-0.5 text-[11px] text-white/80 truncate">
                                {query.trim()
                                  ? `${asset.lighting} · ${matchReasons[0]?.replace(/^(Title|Object|Mood|Lighting|Color|Caption|Category):\s*/i, 'Matched ') ?? asset.category}`
                                  : `${asset.lighting} · ${asset.category}`}
                              </p>
                            </div>
                          </>
                        ) : (
                          <div className="absolute inset-x-0 bottom-0 px-3 pb-2 pt-7 text-white">
                            <div
                              aria-hidden="true"
                              className="progressive-blur-layer progressive-scrim-blur bg-gradient-to-t from-black/72 via-black/22 to-transparent"
                            />
                            <p className="relative z-10 text-[11.5px] font-medium truncate">{asset.title}</p>
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Quick Memory Prompt Suggestions — Single crisp row without scrollbars */}
                <div className="shrink-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {SUGGESTED_MEMORIES.map((prompt) => {
                    const active = query.trim().toLowerCase() === prompt.toLowerCase();
                    return (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => setQuery(prompt)}
                        className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#141414] dark:bg-white darkroom:bg-red-500 text-white dark:text-[#141414]'
                            : 'bg-[#F4F4F0] dark:bg-white/[0.08] darkroom:bg-[#241416] text-[#525252] dark:text-zinc-300 darkroom:text-red-200/75 hover:bg-[#EAEAE4] dark:hover:bg-white/[0.14] darkroom:hover:bg-[#311A1D] hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white'
                        }`}
                      >
                        {prompt}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {mode === 'color' && (
              <motion.div
                key="stage-color"
                initial={{ opacity: 0, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.99 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between h-full"
              >
                {/* Tactile Hue Picker Ribbon */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 rounded-2xl bg-[#F6F6F2] dark:bg-[#1C1F26] darkroom:bg-[#241416] border border-black/[0.06] dark:border-white/[0.09] darkroom:border-red-500/20 px-3.5 sm:px-4 py-2.5 sm:py-3">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    {COLOR_SWATCHES.map((swatch) => {
                      const active = activeHue === swatch.hex;
                      return (
                        <motion.button
                          key={swatch.hex}
                          type="button"
                          whileHover={{ scale: 1.14 }}
                          whileTap={{ scale: 0.94 }}
                          aria-label={`Preview ${swatch.label} spectrum`}
                          onClick={() => setActiveHue(swatch.hex)}
                          className={`h-6 w-6 sm:h-7 sm:w-7 rounded-full border cursor-pointer transition-shadow ${
                            active
                              ? 'ring-2 ring-[#141414] dark:ring-white darkroom:ring-red-400 ring-offset-2 dark:ring-offset-[#1C1F26] darkroom:ring-offset-[#241416] border-black/20 shadow-sm'
                              : 'border-black/15 dark:border-white/15 darkroom:border-white/15'
                          }`}
                          style={{ backgroundColor: swatch.hex }}
                        />
                      );
                    })}
                  </div>
                  <span className="font-mono text-[12.5px] font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#FCECEB] tabular-nums">
                    {activeHue}
                  </span>
                </div>

                {/* 3D Spring-Fanned Editorial Card Stack — Responsive offsets for mobile & desktop */}
                <div className="relative my-3 sm:my-4 flex-1 flex items-center justify-center min-h-[210px] sm:min-h-[245px] overflow-hidden">
                  {colorMatches.map(({ asset }, idx) => {
                    const offset = isDesktop ? 114 : 62;
                    const configs = [
                      { x: 0, y: -10, rotate: 0, scale: 1, zIndex: 30 },
                      { x: -offset, y: 18, rotate: -7, scale: 0.85, zIndex: 20 },
                      { x: offset, y: 20, rotate: 7, scale: 0.85, zIndex: 10 },
                    ];
                    const pose = configs[idx] ?? configs[0];
                    return (
                      <motion.button
                        key={asset.id}
                        type="button"
                        layout
                        data-cursor="photo"
                        onClick={() => onSelectFrame(asset.id, `Matched by hue ${activeHue}`)}
                        onDoubleClick={() => onOpenLoupe?.(asset.id)}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{
                          opacity: 1,
                          x: pose.x,
                          y: pose.y,
                          rotate: pose.rotate,
                          scale: pose.scale,
                          zIndex: pose.zIndex,
                        }}
                        transition={SPRING_TACTILE}
                        className="absolute w-[168px] sm:w-[228px] rounded-[16px] sm:rounded-[18px] bg-white dark:bg-[#1C1F26] darkroom:bg-[#221315] p-1.5 sm:p-2 text-left shadow-[0_18px_46px_rgba(17,17,17,0.14)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.6)] ring-1 ring-black/[0.08] dark:ring-white/[0.12] darkroom:ring-red-500/25 cursor-pointer"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#ECECE6] dark:bg-[#13151B] darkroom:bg-[#190E10]">
                          <ProgressiveImage loading="lazy" decoding="async"
                            src={asset.src}
                            alt={asset.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="mt-2 px-1 flex items-center justify-between gap-2">
                          <span className="text-[12px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#FCECEB] truncate">
                            {asset.title}
                          </span>
                          <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                            {asset.colors.slice(0, 3).map((c) => (
                              <span
                                key={c.hex}
                                className="h-2.5 w-2.5 rounded-full border border-black/10 dark:border-white/20 darkroom:border-white/15"
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <p className="text-center text-[12.5px] text-[#666666] dark:text-zinc-400 darkroom:text-[#E5B8B4]/75">
                  Ranked by perceptual CIELAB hue proximity. Click any print to carry it into your edition.
                </p>
              </motion.div>
            )}

            {mode === 'visual' && visualAnchor && (
              <motion.div
                key={`stage-visual-${visualAnchor.id}`}
                initial={{ opacity: 0, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.99 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between h-full"
              >
                <div className="relative my-auto grid grid-cols-1 sm:grid-cols-[1.02fr_52px_1fr] items-center gap-3.5 py-3">
                  {/* Visitor's Selected Reference Frame */}
                  <div className="rounded-[20px] bg-[#FAFAF7] dark:bg-[#1C1F26] darkroom:bg-[#221315] p-2.5 ring-2 ring-[#141414] dark:ring-white/80 darkroom:ring-red-400 shadow-[0_16px_38px_rgba(17,17,17,0.12)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.5)]">
                    <div className="aspect-[4/3] overflow-hidden rounded-[13px] bg-[#ECECE6] dark:bg-[#13151B] darkroom:bg-[#190E10]">
                      <ProgressiveImage loading="lazy" decoding="async"
                        src={visualAnchor.src}
                        alt={visualAnchor.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-2.5 px-1">
                      <p className="text-[11px] font-mono text-[#737373] dark:text-zinc-400 darkroom:text-red-300/75">
                        Your active frame
                      </p>
                      <p className="text-[13.5px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#FCECEB] truncate">
                        {visualAnchor.title}
                      </p>
                    </div>
                  </div>

                  {/* Animated Flowing Bezier Connector */}
                  <div className="hidden sm:flex items-center justify-center text-[#141414] dark:text-zinc-400 darkroom:text-red-400" aria-hidden="true">
                    <svg width="52" height="144" viewBox="0 0 64 150" fill="none">
                      <motion.path
                        d="M2 75 C 24 75, 34 32, 62 32"
                        stroke="currentColor"
                        strokeOpacity="0.32"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                      />
                      <motion.path
                        d="M2 75 C 24 75, 34 118, 62 118"
                        stroke="currentColor"
                        strokeOpacity="0.32"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
                      />
                      <circle cx="2" cy="75" r="3.5" fill="currentColor" />
                      <circle cx="62" cy="32" r="3.5" fill="currentColor" />
                      <circle cx="62" cy="118" r="3.5" fill="currentColor" />
                    </svg>
                  </div>

                  {/* Live Computed Visual Twin Matches */}
                  <div className="space-y-3">
                    {visualTwins.map(({ asset, sim }, idx) => (
                      <motion.button
                        key={asset.id}
                        type="button"
                        data-cursor="photo"
                        onClick={() =>
                          onSelectFrame(asset.id, `Visual twin of ${visualAnchor.title}`)
                        }
                        onDoubleClick={() => onOpenLoupe?.(asset.id)}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.36, delay: 0.12 + idx * 0.1, ease: EASE_EDITORIAL }}
                        className="w-full flex items-center gap-3 rounded-[16px] bg-[#FAFAF7] dark:bg-[#1C1F26] darkroom:bg-[#221315] p-2.5 text-left border border-black/[0.07] dark:border-white/[0.1] darkroom:border-red-500/20 hover:border-black/20 dark:hover:border-white/25 darkroom:hover:border-red-400/50 shadow-[0_8px_22px_rgba(17,17,17,0.06)] dark:shadow-[0_10px_24px_rgba(0,0,0,0.45)] transition-colors cursor-pointer"
                      >
                        <div className="h-15 w-20 shrink-0 overflow-hidden rounded-[10px] bg-[#ECECE6] dark:bg-[#13151B] darkroom:bg-[#190E10]">
                          <ProgressiveImage loading="lazy" decoding="async"
                            src={asset.src}
                            alt={asset.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#FCECEB] truncate">
                            {asset.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:text-[#60A5FA] darkroom:text-red-300 tabular-nums">
                            {sim.percent}% visual harmony
                          </p>
                          <p className="text-[11px] text-[#666666] dark:text-zinc-400 darkroom:text-[#E5B8B4]/75 truncate">
                            {asset.lighting} · {asset.colors[0].name === 'Primary Tone' ? asset.colors[0].hex : asset.colors[0].name}
                          </p>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                <p className="text-center text-[12.5px] text-[#666666] dark:text-zinc-400 darkroom:text-[#E5B8B4]/75">
                  Anchored to your selected frame—Koma surfaces shots sharing its light, tone, and mood.
                </p>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right: Adaptive Editorial Reading Column — Smoothly expands as left feature container narrows */}
        <StaggerContainer
          stagger={0.09}
          delayChildren={0.08}
          className="order-1 lg:order-2 w-full lg:flex-1 min-w-0 flex flex-col justify-center"
        >
          <StaggerItem y={14}>
            <p className="text-[13px] font-medium tracking-[-0.01em] text-[#666660] dark:text-zinc-400 darkroom:text-red-300/80">
              03. Visual Search
            </p>
          </StaggerItem>
          <h2 className="mt-2.5 text-[clamp(1.75rem,3.6vw,3.2rem)] font-extrabold tracking-[-0.045em] leading-[1.04] text-balance text-[#141414] dark:text-white darkroom:text-[#FCECEB]">
            <span className="block">Describe the shot.</span>
            <span className="block text-[#737373] dark:text-zinc-400 darkroom:text-[#C49692]">
              Find it in 30 ms.
            </span>
          </h2>
          <StaggerItem y={18}>
            <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.58] text-[#525252] dark:text-zinc-400 darkroom:text-[#E5B8B4]/80">
              Because Koma indexes subject, light, and color locally, finding crimson dahlias, night neon tunnels, or red steel towers takes a few words or a swatch tap.
            </p>
          </StaggerItem>

          <ul className="mt-7 space-y-2.5">
            {(
              [
                {
                  id: 'language' as const,
                  icon: Search,
                  title: 'Search in plain words',
                  desc: 'Type “crimson dahlia” or “yellow neon” and pull up the exact photo without digging through folders.',
                },
                {
                  id: 'color' as const,
                  icon: Palette,
                  title: 'Follow a palette',
                  desc: 'Tap any swatch to line up frames that belong on the exact same grid or moodboard.',
                },
                {
                  id: 'visual' as const,
                  icon: Sparkles,
                  title: 'Find its visual twins',
                  desc: 'Start from your favorite cover photo and pull its closest siblings in light, color, and mood.',
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const isActive = mode === item.id;
              return (
                <StaggerItem as="li" key={item.id} y={20}>
                  <button
                    type="button"
                    onClick={() => setMode(item.id)}
                    aria-pressed={isActive}
                    className={`w-full flex items-start gap-3.5 sm:gap-4 rounded-2xl p-3 mx-0 sm:-mx-3 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] dark:focus-visible:ring-white ${
                      isActive
                        ? 'bg-white dark:bg-[#17171B] darkroom:bg-[#1B1011] shadow-[0_8px_24px_rgba(20,20,20,0.06)] ring-1 ring-black/[0.08] dark:ring-white/[0.1] darkroom:ring-red-500/30'
                        : 'hover:bg-black/[0.025] dark:hover:bg-white/[0.04] darkroom:hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'bg-[#141414] dark:bg-white darkroom:bg-red-500 border-[#141414] dark:border-white darkroom:border-red-500 text-white dark:text-[#141414]'
                          : 'bg-white dark:bg-[#17171B] darkroom:bg-[#191011] border-black/[0.08] dark:border-white/[0.1] darkroom:border-red-500/20 text-[#141414] dark:text-zinc-200 darkroom:text-red-200 shadow-xs'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold text-[#141414] dark:text-white darkroom:text-[#FCECEB]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[14px] leading-[1.52] text-[#666666] dark:text-zinc-400 darkroom:text-[#E5B8B4]/75">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </ul>
        </StaggerContainer>
      </div>
    </section>
  );
}
