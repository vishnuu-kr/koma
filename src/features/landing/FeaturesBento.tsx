import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Cpu,
  FolderLock,
  HardDrive,
  Lock,
  ScanEye,
  ScanText,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { VisualAsset } from '@/features/showcase/assets';
import { filterAndSortAssets } from '@/features/showcase/assetEngine';
import { MotionReveal, SPRING_TACTILE } from '@/components/effects/MotionPrimitives';
import {
  moodForWarmth,
  OpticalWarmthDial,
  type OpticalMood,
} from '@/components/effects/OpticalWarmthDial';
import { ProgressiveImage } from '@/components/effects/ProgressiveImage';

interface FeaturesBentoProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  isDarkTheme: boolean;
  darkroomMode: boolean;
  onSelectFrame: (id: string, sourceNote: string) => void;
  onOpenLoupe: (id: string) => void;
}

const DIAL_PRESETS = [
  { label: 'Twilight', value: -4, hex: '#3B82F6' },
  { label: 'Mist', value: 12, hex: '#22D3EE' },
  { label: 'Golden', value: 22, hex: '#F59E0B' },
  { label: 'Crimson', value: 38, hex: '#E01E0B' },
  { label: 'Peak', value: 70, hex: '#FF3D1A' },
] as const;

function colorHexForWarmth(value: number): string {
  if (value < 0) return '#394446';
  if (value < 8) return '#6D8BA7';
  if (value < 18) return '#6A7E40';
  if (value < 28) return '#9B823B';
  if (value < 36) return '#A87E65';
  return '#B30E1F';
}

const BENTO_KEYS = [
  { key: 'I', action: '2× EXIF Loupe', hint: 'Zero-lag RAW' },
  { key: 'Space', action: 'Fan Burst Stack', hint: 'Auto-group' },
  { key: '1–5', action: 'Rate Keeper', hint: 'Instant tag' },
  { key: '⌘K', action: 'Memory Search', hint: 'Local index' },
] as const;

const OCR_CHIPS = [
  { label: 'f/1.4 · 1/2000s', kind: 'EXIF', result: '50mm prime · wide-open bokeh' },
  { label: 'Gate B12', kind: 'OCR', result: 'Airport boarding sign · 99%' },
  { label: 'ISO 100', kind: 'EXIF', result: 'Clean daylight exposure' },
  { label: '#D9383A', kind: 'HEX', result: 'Crimson dahlia dominant hue' },
] as const;

const PLATFORMS = [
  { id: 'macOS', engine: 'Metal 3 · Apple Silicon', speed: '148 fps', note: 'Apple Silicon & Intel · Metal accelerated', Icon: Cpu },
  { id: 'Windows', engine: 'DirectML · NPU & CUDA', speed: '132 fps', note: 'Windows 10/11 · DirectML & NPU ready', Icon: Cpu },
  { id: 'Linux', engine: 'Vulkan · Wayland / X11', speed: '124 fps', note: 'AppImage & Flatpak · Vulkan compute', Icon: Cpu },
  { id: 'Mobile', engine: 'CoreML · LAN Sync', speed: '90 fps', note: 'iOS 17+ & Android 14+ · Peer sync', Icon: Smartphone },
] as const;

const SORT_RULES = [
  {
    id: 'Sharpness',
    rows: [
      { file: 'DSC04821.ARW', badge: 'Keep · 98%', ok: true },
      { file: 'DSC04822.ARW', badge: 'Burst +1 · 71%', ok: false },
      { file: 'DSC04823.ARW', badge: 'Motion blur', ok: false },
    ],
  },
  {
    id: 'Color',
    rows: [
      { file: 'DSC04821.ARW', badge: '#D9383A · Crimson', ok: true },
      { file: 'DSC04910.ARW', badge: '#C66A42 · Amber', ok: true },
      { file: 'DSC04988.ARW', badge: '#264653 · Dusk', ok: false },
    ],
  },
  {
    id: 'Folders',
    rows: [
      { file: '/Kyoto/DSC04821.ARW', badge: 'Untouched', ok: true },
      { file: '/Kyoto/DSC04822.ARW', badge: 'Stacked', ok: false },
      { file: '/Kyoto/DSC04910.ARW', badge: 'Untouched', ok: true },
    ],
  },
] as const;

export function FeaturesBento({
  assets,
  selectedAsset,
  isDarkTheme,
  darkroomMode,
  onSelectFrame,
  onOpenLoupe,
}: FeaturesBentoProps) {
  const [warmth, setWarmth] = useState<number>(38);
  const [warmthMood, setWarmthMood] = useState<OpticalMood>(() => moodForWarmth(38));
  const [driveMounted, setDriveMounted] = useState(false);
  const [activeKeyIdx, setActiveKeyIdx] = useState(0);
  const [activeOcrIdx, setActiveOcrIdx] = useState(0);
  const [activePlatformIdx, setActivePlatformIdx] = useState(0);
  const [activeRuleIdx, setActiveRuleIdx] = useState(0);

  const activePlatform = PLATFORMS[activePlatformIdx];
  const PlatformIcon = activePlatform.Icon;

  const targetHex = useMemo(() => colorHexForWarmth(warmth), [warmth]);

  const dialMatchedAssets = useMemo(() => {
    const curated = assets.filter((a) => !/^NIKON Frame \d+$/i.test(a.title));
    const pool = curated.length >= 6 ? curated : assets;
    return filterAndSortAssets(pool, {
      query: '',
      category: 'All',
      colorHex: targetHex,
      lighting: 'All',
      referenceAssetId: null,
      sortBy: 'color',
    }).slice(0, 3);
  }, [assets, targetHex]);

  const dialTheme = darkroomMode || isDarkTheme ? 'dark' : 'light';

  return (
    <section
      id="features"
      className="mx-auto max-w-[1380px] px-4 sm:px-6 pt-8 sm:pt-14 pb-10 sm:pb-16 scroll-mt-24"
    >
      <MotionReveal className="mx-auto max-w-[740px] text-center">
        <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
          Built for real archives
        </p>
        <h2 className="mt-2.5 text-[clamp(1.75rem,3.6vw,3.1rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
          <span>Every detail tactile.</span>{' '}
          <span className="text-[#737373] dark:text-zinc-400 darkroom:text-[#C49692]">
            Nothing locked in a cloud.
          </span>
        </h2>
      </MotionReveal>

      {/* Flagship Interactive Optical Warmth Dial Bento Stage */}
      <MotionReveal className="mt-8 sm:mt-11">
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/25 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-8 lg:p-10 premium-bevel transition-colors duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Sculpted Thermal-Mood Dial */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-[24px] bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 py-8 sm:py-10 px-4">
              <OpticalWarmthDial
                value={warmth}
                defaultValue={38}
                min={-9}
                max={70}
                size={285}
                theme={dialTheme}
                hint
                onChange={(nextVal, nextMood) => {
                  setWarmth(nextVal);
                  setWarmthMood(nextMood);
                }}
              />
            </div>

            {/* Right: Live Matched Archive & Preset Controls */}
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
                  Optical Warmth Dial · {warmthMood} ({warmth}°)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F2EE] dark:bg-white/[0.07] darkroom:bg-red-950/50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141414] dark:text-zinc-200">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/15 dark:border-white/25"
                    style={{ backgroundColor: targetHex }}
                    aria-hidden="true"
                  />
                  <span>Target {targetHex}</span>
                </span>
              </div>

              <div>
                <h3 className="text-[clamp(1.45rem,2.4vw,2.05rem)] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                  Sweep through light and mood.
                </h3>
                <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE] max-w-[54ch]">
                  Turn the ring—or tap a mood preset or press arrow keys—to filter your camera roll from icy blue-hour shots through coastal mist and golden hour to deep crimson frames.
                </p>
              </div>

              {/* Mood Quick Presets */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {DIAL_PRESETS.map((preset) => {
                  const active = Math.abs(warmth - preset.value) <= 3;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setWarmth(preset.value);
                        setWarmthMood(moodForWarmth(preset.value));
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-all cursor-pointer active:scale-[0.97] ${
                        active
                          ? 'bg-[#141414] text-white dark:bg-white dark:text-[#141414] shadow-xs'
                          : 'bg-[#F3F2EE] text-[#525252] dark:bg-white/[0.07] dark:text-zinc-300 darkroom:bg-white/[0.06] hover:text-[#141414] dark:hover:text-white'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: preset.hex }}
                        aria-hidden="true"
                      />
                      <span>{preset.label}</span>
                      <span className="font-mono text-[10.5px] opacity-65">{preset.value}°</span>
                    </button>
                  );
                })}
              </div>

              {/* Live 3-Frame Matched Contact Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {dialMatchedAssets.map(({ asset }, idx) => {
                  const isSelected = asset.id === selectedAsset.id;
                  return (
                    <motion.div
                      key={asset.id}
                      layout
                      transition={SPRING_TACTILE}
                      className={`group relative overflow-hidden rounded-2xl border p-1.5 transition-colors ${
                        isSelected
                          ? 'bg-[#FAF9F6] dark:bg-white/[0.08] border-[#141414] dark:border-white/70 ring-1 ring-[#141414] dark:ring-white/70'
                          : 'bg-[#FAF9F6]/80 dark:bg-white/[0.04] darkroom:bg-[#190D0F] border-black/[0.07] dark:border-white/[0.08] hover:border-black/25 dark:hover:border-white/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectFrame(asset.id, `Tuned via ${warmthMood} dial (${warmth}°)`)}
                        onDoubleClick={() => onOpenLoupe(asset.id)}
                        className="w-full text-left cursor-pointer focus:outline-none"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#ECECE6] dark:bg-[#181A20]">
                          <ProgressiveImage
                            loading="lazy"
                            decoding="async"
                            src={asset.src}
                            alt={asset.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                          {idx === 0 && (
                            <span className="absolute top-2 left-2 rounded-full bg-black/70 backdrop-blur-sm px-2 py-0.5 font-mono text-[9.5px] font-semibold text-white">
                              Top match
                            </span>
                          )}
                        </div>
                        <div className="mt-2 px-1 flex items-center justify-between gap-2">
                          <span className="text-[12px] font-bold text-[#141414] dark:text-white darkroom:text-[#F8EAE8] truncate">
                            {asset.title}
                          </span>
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-black/15 dark:border-white/25 shrink-0"
                            style={{ backgroundColor: asset.colors[0].hex }}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="px-1 pb-0.5 font-mono text-[10.5px] text-[#666666] dark:text-zinc-400 truncate">
                          {asset.lighting}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenLoupe(asset.id)}
                        aria-label={`Inspect ${asset.title} in 2× loupe`}
                        className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/80 transition-opacity cursor-pointer"
                      >
                        <ScanEye className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* 6 Tactile Archive Instrument Cards */}
      <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Card 1: Unplugged SSD Search */}
        <MotionReveal className="group rounded-[26px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-6 flex flex-col justify-between gap-4 premium-bevel transition-colors duration-300">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] whitespace-nowrap">
                <HardDrive className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Offline SSD Index</span>
              </span>
              <button
                type="button"
                onClick={() => setDriveMounted((v) => !v)}
                aria-pressed={driveMounted}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-all cursor-pointer active:scale-[0.97] border ${
                  driveMounted
                    ? 'bg-[#16A34A]/12 text-[#15803D] border-[#16A34A]/25 dark:bg-[#30D158]/15 dark:text-[#30D158] dark:border-[#30D158]/25'
                    : 'bg-[#F5F4EF] text-[#525252] border-black/[0.08] dark:bg-white/[0.06] dark:text-zinc-300 dark:border-white/[0.1]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    driveMounted
                      ? 'bg-[#16A34A] dark:bg-[#30D158] shadow-[0_0_6px_#30D158]'
                      : 'bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.75)]'
                  }`}
                  aria-hidden="true"
                />
                <span>{driveMounted ? 'SSD Mounted' : 'SSD Ejected'}</span>
              </button>
            </div>
            <h3 className="mt-3 text-[18px] font-extrabold tracking-[-0.025em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Search unplugged drives
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
              Compact local previews stay on your machine, so finding shots on external SSDs works even when the drive is in your bag.
            </p>
          </div>

          {/* Recessed Cache Telemetry Bay */}
          <div className="rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] space-y-2.5">
            <div className="flex items-center justify-between gap-2 px-0.5 font-mono text-[10px] text-[#666666] dark:text-zinc-400">
              <span className="truncate">Extreme 2TB · 42,810 cached</span>
              <span className="shrink-0 font-semibold text-[#141414] dark:text-zinc-200">
                {driveMounted ? 'RAW Linked' : 'Local Cache'}
              </span>
            </div>
            <div className="rounded-xl bg-[#141416] dark:bg-[#0D0E12] darkroom:bg-[#190C0E] border border-black/15 dark:border-white/[0.08] px-3 py-2.5 font-mono text-[11px] flex items-center justify-between gap-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <span className="text-zinc-200 truncate">
                <span className="text-zinc-500 mr-1.5">&gt;</span>&ldquo;crimson dahlia&rdquo;
              </span>
              <span className="rounded-md bg-[#30D158]/15 px-1.5 py-0.5 text-[10px] text-[#30D158] font-semibold shrink-0">
                14 hits · 0.03s
              </span>
            </div>
          </div>
        </MotionReveal>

        {/* Card 2: Interactive Keyboard Triage */}
        <MotionReveal delay={0.04} className="group rounded-[26px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-6 flex flex-col justify-between gap-4 premium-bevel transition-colors duration-300">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] whitespace-nowrap">
              <span>Keyboard Muscle Memory</span>
            </span>
            <h3 className="mt-3 text-[18px] font-extrabold tracking-[-0.025em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Cull at shutter speed
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
              Tap any keycap to preview Koma’s zero-mouse culling shortcuts.
            </p>
          </div>

          {/* Recessed Tactile Keycap Deck + OLED Strip */}
          <div className="rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] space-y-2.5">
            <div className="grid grid-cols-4 gap-2">
              {BENTO_KEYS.map((item, idx) => {
                const active = idx === activeKeyIdx;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveKeyIdx(idx)}
                    aria-pressed={active}
                    className={`relative rounded-xl py-2.5 px-1.5 font-mono text-[12px] font-bold transition-all duration-150 cursor-pointer ${
                      active
                        ? 'translate-y-[1.5px] bg-gradient-to-b from-[#232429] to-[#141416] text-white dark:from-[#F4F4F5] dark:to-[#D4D4D8] dark:text-[#141414] border border-black/30 dark:border-white/50 shadow-[0_1px_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22)]'
                        : 'bg-gradient-to-b from-white to-[#ECEBE6] text-[#141414] dark:from-[#20232C] dark:to-[#171920] dark:text-zinc-200 border border-black/[0.1] dark:border-white/[0.1] border-b-[3px] border-b-black/20 dark:border-b-black/80 shadow-[0_2px_4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] hover:-translate-y-[0.5px]'
                    }`}
                  >
                    <span className="block leading-none">{item.key}</span>
                    {active && (
                      <span
                        className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#FF6410] shadow-[0_0_5px_#FF6410]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="rounded-xl bg-[#141416] dark:bg-[#0D0E12] darkroom:bg-[#190C0E] border border-black/15 dark:border-white/[0.08] px-3 py-2 font-mono text-[11px] flex items-center justify-between gap-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <span className="text-white font-semibold truncate">
                <span className="text-[#FF6410] mr-1.5">→</span>
                {BENTO_KEYS[activeKeyIdx].action}
              </span>
              <span className="text-zinc-400 text-[10px] shrink-0">
                {BENTO_KEYS[activeKeyIdx].hint}
              </span>
            </div>
          </div>
        </MotionReveal>

        {/* Card 3: Instant EXIF & OCR */}
        <MotionReveal delay={0.08} className="group rounded-[26px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-6 flex flex-col justify-between gap-4 premium-bevel transition-colors duration-300">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] whitespace-nowrap">
              <ScanText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>EXIF &amp; Local OCR</span>
            </span>
            <h3 className="mt-3 text-[18px] font-extrabold tracking-[-0.025em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Reads optics and signs
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
              Search by lens, aperture, or any text spotted inside screenshots and street photos.
            </p>
          </div>

          {/* Recessed Optical Reticle & OCR Decoder */}
          <div className="rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] space-y-2.5">
            <div className="grid grid-cols-2 gap-1.5">
              {OCR_CHIPS.map((chip, idx) => {
                const active = idx === activeOcrIdx;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => setActiveOcrIdx(idx)}
                    aria-pressed={active}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-[10.5px] font-semibold transition-all cursor-pointer text-left truncate ${
                      active
                        ? 'bg-[#141414] text-white dark:bg-white dark:text-[#141414] shadow-xs'
                        : 'bg-white/80 text-[#525252] border border-black/[0.06] dark:bg-white/[0.05] dark:text-zinc-300 dark:border-white/[0.07] hover:text-[#141414] dark:hover:text-white'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
            <div className="relative rounded-xl bg-[#141416] dark:bg-[#0D0E12] darkroom:bg-[#190C0E] border border-black/15 dark:border-white/[0.08] px-3 py-2 font-mono text-[11px] flex items-center justify-between gap-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <span className="text-zinc-200 truncate">{OCR_CHIPS[activeOcrIdx].result}</span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9.5px] font-bold text-amber-300 shrink-0">
                {OCR_CHIPS[activeOcrIdx].kind}
              </span>
            </div>
          </div>
        </MotionReveal>

        {/* Card 4: Cross-Platform Native */}
        <MotionReveal className="group rounded-[26px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-6 flex flex-col justify-between gap-4 premium-bevel transition-colors duration-300">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] whitespace-nowrap">
              <PlatformIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Every OS</span>
            </span>
            <h3 className="mt-3 text-[18px] font-extrabold tracking-[-0.025em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Desktop &amp; mobile, native
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
              Built for macOS, Windows, Linux, iOS, and Android with hardware-accelerated local indexing.
            </p>
          </div>

          {/* Recessed Native Engine Dock */}
          <div className="rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] space-y-2.5">
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] p-1">
              {PLATFORMS.map((p, idx) => {
                const active = idx === activePlatformIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePlatformIdx(idx)}
                    aria-pressed={active}
                    className={`relative rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-white dark:text-[#141414]'
                        : 'text-[#525252] dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="bento-os-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-lg bg-[#141414] dark:bg-white shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{p.id}</span>
                  </button>
                );
              })}
            </div>
            <div className="rounded-xl bg-[#141416] dark:bg-[#0D0E12] darkroom:bg-[#190C0E] border border-black/15 dark:border-white/[0.08] px-3 py-2 font-mono text-[11px] flex items-center justify-between gap-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <span className="text-zinc-200 truncate">{activePlatform.engine}</span>
              <span className="text-[#30D158] text-[10px] font-semibold shrink-0">
                {activePlatform.speed}
              </span>
            </div>
          </div>
        </MotionReveal>

        {/* Card 5: Live Auto-Sort Rules & Zero-Touch Folders */}
        <MotionReveal delay={0.04} className="group rounded-[26px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-6 flex flex-col justify-between gap-4 premium-bevel transition-colors duration-300">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] whitespace-nowrap">
              <FolderLock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Live Sort Rules</span>
            </span>
            <h3 className="mt-3 text-[18px] font-extrabold tracking-[-0.025em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Sorted without moving files
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
              Preview how Koma scores, stacks, and organizes your RAW files in place.
            </p>
          </div>

          {/* Recessed Inspector Bay with Segmented Switcher */}
          <div className="rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] space-y-2">
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] p-1">
              {SORT_RULES.map((rule, idx) => {
                const active = idx === activeRuleIdx;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setActiveRuleIdx(idx)}
                    aria-pressed={active}
                    className={`relative rounded-lg py-1 font-mono text-[10.5px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'text-white dark:text-[#141414]'
                        : 'text-[#525252] dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="bento-sort-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-lg bg-[#141414] dark:bg-white shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{rule.id}</span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={SORT_RULES[activeRuleIdx].id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-1"
              >
                {SORT_RULES[activeRuleIdx].rows.map((row) => (
                  <div
                    key={row.file}
                    className="rounded-lg bg-white/85 dark:bg-white/[0.05] darkroom:bg-[#190D0F] border border-black/[0.05] dark:border-white/[0.06] px-2.5 py-1.5 font-mono text-[10.5px] flex items-center justify-between gap-2"
                  >
                    <span className="text-[#141414] dark:text-zinc-200 darkroom:text-[#F8EAE8] truncate">
                      {row.file}
                    </span>
                    <span
                      className={`shrink-0 font-semibold ${
                        row.ok
                          ? 'text-[#16A34A] dark:text-[#30D158]'
                          : 'text-[#737373] dark:text-zinc-400'
                      }`}
                    >
                      {row.badge}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </MotionReveal>

        {/* Card 6: Privacy Guarantees */}
        <MotionReveal delay={0.08} className="group rounded-[26px] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] p-5 sm:p-6 flex flex-col justify-between gap-4 premium-bevel transition-colors duration-300">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] whitespace-nowrap">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Local Privacy</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/12 dark:bg-[#30D158]/15 border border-[#16A34A]/25 dark:border-[#30D158]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#15803D] dark:text-[#30D158]">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                <span>0 B outbound</span>
              </span>
            </div>
            <h3 className="mt-3 text-[18px] font-extrabold tracking-[-0.025em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Private by architecture
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
              Your photos never leave your device. No account, no analytics, no model training.
            </p>
          </div>

          {/* Recessed Zero-Telemetry Vault */}
          <div className="rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/15 p-3 shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] space-y-1.5">
            {['Zero cloud uploads', 'Zero account required', 'Zero AI training'].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-2 rounded-lg bg-white/85 dark:bg-white/[0.05] darkroom:bg-[#190D0F] border border-black/[0.05] dark:border-white/[0.06] px-2.5 py-1.5 text-[12px] font-semibold text-[#141414] dark:text-zinc-200 darkroom:text-[#F8EAE8]"
              >
                <span>{item}</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#16A34A]/15 text-[#15803D] dark:bg-[#30D158]/20 dark:text-[#30D158]">
                  <Check className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
