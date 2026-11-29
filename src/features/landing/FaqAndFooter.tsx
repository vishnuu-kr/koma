import { useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Check, ChevronDown, CornerDownLeft, Volume2, VolumeX } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { playShutterClick } from '@/lib/shutterAudio';
import {
  FAQ_ITEMS,
  SCENARIO_META,
  type ScenarioId,
  type VisualAsset,
} from '@/features/showcase/assets';
import {
  validateEmail,
  type PlatformEdition,
  type ReservationRecord,
} from '@/lib/validation';
import {
  EASE_EDITORIAL,
  MagneticWrap,
  MotionReveal,
  SPRING_LIQUID,
} from '@/components/effects/MotionPrimitives';

interface FaqAndFooterProps {
  selectedAsset: VisualAsset;
  journeyNote: string;
  activeScenarioId: ScenarioId;
  reservation: ReservationRecord | null;
  darkroomMode: boolean;
  onReserve: (email: string, platform: PlatformEdition) => ReservationRecord;
  onNavigate: (to: string) => void;
}

const ROW_ONE_KEYS = [
  { key: 'All', label: 'Every feature', oled: 'All v1 tools · Burst stack, EXIF & 30 ms search' },
  { key: '×5', label: 'All platforms', oled: 'macOS, Windows, Linux, iOS & Android' },
  { key: 'v1', label: 'Free updates', oled: 'Every v1.x release included for good' },
  { key: '0', label: 'No account', oled: 'Zero cloud uploads, accounts, or lock-in' },
] as const;

const ROW_TWO_KEYS = [
  { key: '⌃', label: 'private', oled: '100% on-device · Zero telemetry or AI training' },
  { key: '⌥', label: '14-day trial', oled: 'Try free locally · 30-day studio guarantee' },
] as const;

const ALL_KEYPAD_SPECS = [...ROW_ONE_KEYS, ...ROW_TWO_KEYS];

const KEYCAP_BASE =
  'group relative h-[86px] sm:h-[98px] rounded-[13px] sm:rounded-[15px] p-3 sm:p-3.5 flex flex-col justify-between text-left transition-all duration-150 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E06D3B]/70';

const KEYCAP_IDLE =
  'bg-gradient-to-b from-[#2B2D34] via-[#222329] to-[#191A1F] border border-white/[0.09] border-b-[3px] border-b-[#0A0B0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-2px_6px_rgba(0,0,0,0.45),0_6px_14px_rgba(0,0,0,0.52)] hover:from-[#32343C] hover:to-[#1E1F25] hover:-translate-y-[0.5px] active:translate-y-[2px] active:border-b-[1px] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.5),0_2px_6px_rgba(0,0,0,0.45)]';

const KEYCAP_ACTIVE =
  'bg-gradient-to-b from-[#31333B] via-[#26272E] to-[#1D1E24] border border-white/25 border-b-[1px] border-b-[#0A0B0E] translate-y-[2px] shadow-[inset_0_2px_5px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18),0_2px_8px_rgba(0,0,0,0.5)]';

export function FaqAndFooter({
  selectedAsset,
  journeyNote,
  activeScenarioId,
  reservation,
  darkroomMode,
  onReserve,
  onNavigate,
}: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [email, setEmail] = useState(reservation?.email ?? '');
  const [error, setError] = useState<string | null>(null);
  const [activeKeyIndex, setActiveKeyIndex] = useState<number | null>(null);
  const [keypadSound, setKeypadSound] = useState<boolean>(true);
  const [inputHighlighted, setInputHighlighted] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();
  const downloadStageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const scenarioInfo = SCENARIO_META[activeScenarioId] ?? SCENARIO_META.trip;
  const accentHex = selectedAsset.colors[0]?.hex ?? '#B56B45';

  const oledReadout =
    activeKeyIndex !== null
      ? ALL_KEYPAD_SPECS[activeKeyIndex].oled
      : `Koma for Desktop & Mobile · ${selectedAsset.title}`;

  // Scroll-linked parallax on the hardware console
  const { scrollYProgress } = useScroll({
    target: downloadStageRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });
  const cardParallaxY = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [16, 0, -12],
  );

  // Subtle pointer-responsive 3D tilt on the console
  const rawCardX = useMotionValue(0);
  const rawCardY = useMotionValue(0);
  const smoothCardX = useSpring(rawCardX, { stiffness: 150, damping: 24 });
  const smoothCardY = useSpring(rawCardY, { stiffness: 150, damping: 24 });
  const cardRotateX = useTransform(
    smoothCardY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [2.4, -2.4],
  );
  const cardRotateY = useTransform(
    smoothCardX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-2.8, 2.8],
  );

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rawCardX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawCardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardPointerLeave = () => {
    rawCardX.set(0);
    rawCardY.set(0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    if (keypadSound) playShutterClick('shutter');
    onReserve(email.trim(), reservation?.platform ?? 'desktop-mobile');
  };

  const handleEnterKeyClick = () => {
    if (keypadSound) playShutterClick('shutter');
    if (reservation) {
      onNavigate('/reserve');
      return;
    }
    emailInputRef.current?.focus();
    setInputHighlighted(true);
    window.setTimeout(() => setInputHighlighted(false), 1100);
  };

  return (
    <>
      {/* 06. Pricing & Hardware Keypad Stage */}
      <section
        id="waitlist"
        ref={downloadStageRef}
        className="px-3 sm:px-5 pt-6 sm:pt-12 pb-10 sm:pb-16 scroll-mt-24"
      >
        <div
          className={`relative mx-auto max-w-[1380px] overflow-hidden rounded-[26px] sm:rounded-[36px] border px-4 sm:px-8 lg:px-12 py-14 sm:py-22 transition-colors duration-500 ${
            darkroomMode
              ? 'bg-gradient-to-b from-[#1A090B] via-[#120708] to-[#0D0506] border-red-500/25 shadow-[0_28px_80px_rgba(0,0,0,0.65)]'
              : 'bg-[#F3F2EE] dark:bg-gradient-to-b dark:from-[#121215] dark:via-[#0B0B0D] dark:to-[#08080A] border-black/[0.07] dark:border-white/[0.08] shadow-[0_20px_60px_rgba(17,17,17,0.06)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.75)]'
          }`}
        >
          {/* Ambient warm studio backdrop glow */}
          <div
            aria-hidden="true"
            style={{ backgroundColor: darkroomMode ? '#DC2626' : accentHex }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[620px] rounded-full opacity-[0.06] dark:opacity-[0.09] blur-[110px] transition-colors duration-700"
          />

          {/* Centered Editorial Pricing Header */}
          <MotionReveal className="relative z-10 mx-auto max-w-[980px] text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666] dark:text-zinc-400 darkroom:text-red-300/80">
              Pricing
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.85rem,4.1vw,3.35rem)] font-extrabold tracking-[-0.045em] leading-[1.06]">
              <span className="text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">One keypress.</span>{' '}
              <span className="text-[#737373] dark:text-zinc-500 darkroom:text-[#C49692]">One price, for good.</span>
            </h2>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-[14px] sm:text-[15.5px] text-[#525252] dark:text-zinc-300 darkroom:text-[#D5B2AE]">
              <span className="inline-flex items-center rounded-full bg-[#141414] dark:bg-[#172554]/85 border border-black/10 dark:border-[#3B82F6]/30 px-2.5 py-0.5 text-[11.5px] font-semibold text-white dark:text-[#93C5FD]">
                Batch 01 price
              </span>
              <span>
                $49 for Batch 01, then $69. Pay once: no subscription, no tiers.
              </span>
            </div>
          </MotionReveal>

          {/* Centered Tactile Industrial Hardware Keypad Console */}
          <div style={{ perspective: '1400px' }} className="relative z-10 mx-auto mt-10 sm:mt-13 max-w-[780px]">
            <motion.div
              ref={cardRef}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              style={{
                y: cardParallaxY,
                rotateX: cardRotateX,
                rotateY: cardRotateY,
              }}
              className="relative flex items-stretch rounded-[18px] sm:rounded-[22px] shadow-[0_42px_100px_rgba(0,0,0,0.78),0_12px_32px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.08)] will-change-transform"
            >
              {/* Left CNC Anodized Copper / Walnut Cheek Rail */}
              <div
                aria-hidden="true"
                className="relative w-[13px] sm:w-[17px] shrink-0 rounded-l-[18px] sm:rounded-l-[22px] bg-gradient-to-r from-[#3A190C] via-[#A85938] to-[#5E2A15] border-y border-l border-[#E69D7E]/30 shadow-[inset_1.5px_0_0_rgba(255,220,200,0.22),inset_-2px_0_5px_rgba(0,0,0,0.65)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/45" />
                <span className="absolute top-3 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#2B1208] ring-1 ring-white/15" />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#2B1208] ring-1 ring-white/15" />
              </div>

              {/* Main Machined Aluminum Chassis */}
              <div className="flex-1 min-w-0 bg-gradient-to-b from-[#232429] via-[#1A1B20] to-[#131418] px-3.5 sm:px-5 pt-2.5 pb-4 sm:pb-5 border-y border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.6)]">
                {/* Top Micro-Bezel: Anti-Reflective Sensor Lens & Speaker Toggle */}
                <div className="flex items-center justify-between px-1 pb-2.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                    KM-01
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#07080B] ring-1 ring-white/15 shadow-[inset_0_0_2px_rgba(77,166,235,0.55)]"
                  />
                  <button
                    type="button"
                    onClick={() => setKeypadSound((s) => !s)}
                    aria-label={keypadSound ? 'Mute keypad clicks' : 'Enable keypad clicks'}
                    className="inline-flex h-5 w-5 items-center justify-center rounded text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {keypadSound ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
                  </button>
                </div>

                {/* Full-Width Glossy Recessed OLED Display */}
                <div className="relative overflow-hidden rounded-[11px] sm:rounded-[13px] bg-[#040507] border border-white/[0.07] px-3.5 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between gap-3 shadow-[inset_0_4px_12px_rgba(0,0,0,0.98),0_1px_0_rgba(255,255,255,0.08)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_0)] [background-size:3px_3px]"
                  />
                  <div className="relative z-10 min-w-0 flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#30D158] shadow-[0_0_8px_#30D158] shrink-0" aria-hidden="true" />
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={oledReadout}
                        initial={{ opacity: 0, y: 3, filter: 'blur(3px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -3, filter: 'blur(3px)' }}
                        transition={{ duration: 0.16 }}
                        className="font-mono text-[12px] sm:text-[13.5px] font-medium text-[#F4F4F5] truncate"
                      >
                        {oledReadout}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="relative z-10 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.12em] text-zinc-400 shrink-0">
                    {reservation ? 'PASS READY' : 'BATCH 01 · $0 TODAY'}
                  </span>
                </div>

                {/* 2-Row Sculpted Keycap Matrix */}
                <div className="mt-3 sm:mt-3.5 rounded-[14px] bg-[#0E0F12] p-1.5 sm:p-2 border border-white/[0.04] shadow-[inset_0_2px_8px_rgba(0,0,0,0.85)] grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                  {ROW_ONE_KEYS.map((spec, idx) => {
                    const active = activeKeyIndex === idx;
                    return (
                      <button
                        key={spec.key}
                        type="button"
                        onClick={() => {
                          setActiveKeyIndex(idx);
                          if (keypadSound) playShutterClick('shutter');
                        }}
                        aria-pressed={active}
                        className={`${KEYCAP_BASE} ${active ? KEYCAP_ACTIVE : KEYCAP_IDLE}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-zinc-400 group-hover:text-zinc-200 leading-none">
                            {spec.key}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full transition-all ${
                              active
                                ? 'bg-[#30D158] shadow-[0_0_6px_#30D158]'
                                : 'bg-white/10 group-hover:bg-white/25'
                            }`}
                          />
                        </div>
                        <span className="text-[13px] sm:text-[13.5px] font-bold tracking-[-0.01em] text-zinc-100 leading-tight">
                          {spec.label}
                        </span>
                      </button>
                    );
                  })}

                  {ROW_TWO_KEYS.map((spec, idx) => {
                    const matrixIdx = ROW_ONE_KEYS.length + idx;
                    const active = activeKeyIndex === matrixIdx;
                    return (
                      <button
                        key={spec.key}
                        type="button"
                        onClick={() => {
                          setActiveKeyIndex(matrixIdx);
                          if (keypadSound) playShutterClick('shutter');
                        }}
                        aria-pressed={active}
                        className={`${KEYCAP_BASE} ${active ? KEYCAP_ACTIVE : KEYCAP_IDLE}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[13px] font-semibold text-zinc-400 group-hover:text-zinc-200 leading-none">
                            {spec.key}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full transition-all ${
                              active
                                ? 'bg-[#30D158] shadow-[0_0_6px_#30D158]'
                                : 'bg-white/10 group-hover:bg-white/25'
                            }`}
                          />
                        </div>
                        <span className="text-[12.5px] sm:text-[13px] font-semibold text-zinc-200 leading-tight">
                          {spec.label}
                        </span>
                      </button>
                    );
                  })}

                  {/* Wide 2u Burnt-Orange Tactile Enter Key */}
                  <button
                    type="button"
                    onClick={handleEnterKeyClick}
                    className="group relative col-span-2 h-[86px] sm:h-[98px] rounded-[13px] sm:rounded-[15px] bg-gradient-to-b from-[#EB743F] via-[#DF5F2B] to-[#C24B1B] border border-[#F5A37D]/35 border-b-[3px] border-b-[#692408] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 text-white shadow-[inset_0_1px_0_rgba(255,235,220,0.38),inset_0_-2px_8px_rgba(90,25,4,0.35),0_8px_22px_rgba(224,100,45,0.28)] hover:from-[#F07E4A] hover:to-[#CA5120] hover:-translate-y-[0.5px] active:translate-y-[2px] active:border-b-[1px] active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.35)] transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <span className="flex items-center gap-3 sm:gap-3.5">
                      <span className="font-[var(--font-display)] text-[32px] sm:text-[38px] font-extrabold tracking-[-0.045em] leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.22)]">
                        $49
                      </span>
                      <span className="flex flex-col text-left">
                        <span className="text-[13.5px] sm:text-[15px] font-bold tracking-[-0.01em] text-white leading-tight">
                          {reservation ? 'Open Founding Pass' : 'Reserve Koma'}
                        </span>
                        <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.08em] text-white/80 mt-0.5 whitespace-nowrap">
                          Lifetime v1 · $0 today
                        </span>
                      </span>
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/15 border border-white/15 group-hover:bg-black/25 transition-colors shrink-0">
                      <CornerDownLeft className="h-4 w-4 opacity-95" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Right CNC Anodized Copper / Walnut Cheek Rail */}
              <div
                aria-hidden="true"
                className="relative w-[13px] sm:w-[17px] shrink-0 rounded-r-[18px] sm:rounded-r-[22px] bg-gradient-to-l from-[#3A190C] via-[#A85938] to-[#5E2A15] border-y border-r border-[#E69D7E]/30 shadow-[inset_-1.5px_0_0_rgba(255,220,200,0.22),inset_2px_0_5px_rgba(0,0,0,0.65)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/45" />
                <span className="absolute top-3 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#2B1208] ring-1 ring-white/15" />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#2B1208] ring-1 ring-white/15" />
              </div>
            </motion.div>
          </div>

          {/* Inline Batch 01 Reservation Bar / Confirmed Pass */}
          <div className="relative z-10 mx-auto mt-8 sm:mt-10 max-w-[540px]">
            {reservation ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="rounded-2xl bg-white dark:bg-white/[0.06] darkroom:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.14] px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#22C55E] dark:bg-[#28CD41] text-white dark:text-[#051B0B] shrink-0">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#141414] dark:text-white darkroom:text-[#F8EAE8] truncate">
                      Reserved for {reservation.email}
                    </p>
                    <p className="font-mono text-[11px] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692] truncate">
                      Pass {reservation.passCode} · {journeyNote} · {scenarioInfo.reclaimedLine}
                    </p>
                  </div>
                </div>
                <AppLink
                  to="/reserve"
                  onNavigate={onNavigate}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141414] dark:bg-white px-4 py-2 text-[12.5px] font-semibold text-white dark:text-[#141414] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span>View pass</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </motion.div>
            ) : (
              <div>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl sm:rounded-full sm:bg-white dark:sm:bg-white/[0.06] darkroom:sm:bg-white/[0.06] sm:border sm:p-1.5 sm:shadow-[0_10px_30px_rgba(17,18,20,0.06)] dark:sm:shadow-none transition-all duration-300 ${
                    inputHighlighted
                      ? 'sm:border-[#E06D3B]/80 sm:ring-2 sm:ring-[#E06D3B]/35'
                      : 'sm:border-black/[0.09] dark:sm:border-white/[0.12]'
                  }`}
                >
                  <label htmlFor="waitlist-email" className="sr-only">
                    Email address for Koma Founding Edition waitlist
                  </label>
                  <input
                    ref={emailInputRef}
                    id="waitlist-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@studio.co"
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    className="flex-1 rounded-full bg-white dark:bg-white/[0.07] sm:bg-transparent dark:sm:bg-transparent border border-black/[0.1] dark:border-white/[0.14] sm:border-0 px-5 py-2.5 text-[14px] text-[#141414] dark:text-white darkroom:text-[#F8EAE8] placeholder:text-[#767676] dark:placeholder:text-zinc-500 focus:outline-none"
                  />
                  <MagneticWrap strength={0.12} className="w-full sm:w-auto">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] dark:bg-white px-5 py-2.5 text-[13.5px] font-semibold text-white dark:text-[#141414] shadow-[0_8px_24px_rgba(0,0,0,0.18)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Reserve · $0 today</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </MagneticWrap>
                </form>

                {error && (
                  <p role="alert" className="mt-2 text-center text-[12.5px] font-semibold text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Concise Trust Guarantees */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[#525252] dark:text-zinc-400 darkroom:text-[#C49692]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#22C55E] dark:bg-[#28CD41] text-white dark:text-[#051B0B]">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>100% local &amp; offline</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] dark:bg-[#28CD41]" aria-hidden="true" />
              <span>14-day free trial · 30-day guarantee</span>
            </span>
            <AppLink
              to="/reserve"
              onNavigate={onNavigate}
              className="font-medium text-[#141414] dark:text-zinc-300 darkroom:text-[#F8EAE8] underline underline-offset-4 hover:opacity-75 transition-opacity"
            >
              Compare editions
            </AppLink>
          </div>
        </div>
      </section>

      {/* Editorial FAQ Accordion */}
      <section
        id="faq"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 pt-10 sm:pt-20 pb-16 sm:pb-24 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <MotionReveal className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
              Common questions
            </p>
            <h2 className="text-[clamp(1.75rem,3.6vw,3.1rem)] font-extrabold tracking-[-0.04em] leading-[1.04] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
              Everything clear, nothing hidden.
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE] max-w-[44ch]">
              Local-first on your drive, native camera RAW from day one, and completely non-destructive.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7 space-y-2.5">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={item.question}
                  layout
                  transition={SPRING_LIQUID}
                  className={`rounded-[20px] border transition-colors ${
                    isOpen
                      ? 'bg-white dark:bg-[#141417] darkroom:bg-[#191112] border-black/[0.11] dark:border-white/[0.12] darkroom:border-red-500/30 shadow-[0_12px_32px_rgba(17,17,17,0.05)]'
                      : 'bg-white/65 dark:bg-[#101013] darkroom:bg-[#140D0E]/75 border-black/[0.07] dark:border-white/[0.07] darkroom:border-red-500/15 hover:bg-white dark:hover:bg-[#141417] darkroom:hover:bg-[#191112]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-6 py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  >
                    <span className="text-[15.5px] sm:text-[16.5px] font-bold tracking-[-0.015em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F2EE] dark:bg-white/[0.08] darkroom:bg-red-950/60 text-[#525252] dark:text-zinc-300 darkroom:text-[#E7B8B4] shrink-0"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 pt-0.5 text-[14.5px] sm:text-[15px] leading-[1.64] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE] max-w-[66ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
