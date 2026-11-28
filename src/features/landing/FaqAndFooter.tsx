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
import { ArrowRight, Check, ChevronDown, HardDrive, Lock, Sparkles } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { BrandMark } from '@/components/layout/BrandMark';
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
  KineticHeadline,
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
  const prefersReducedMotion = useReducedMotion();
  const downloadStageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const scenarioInfo = SCENARIO_META[activeScenarioId] ?? SCENARIO_META.trip;
  const accentHex = selectedAsset.colors[0]?.hex ?? '#B56B45';

  // Smooth scroll-linked parallax on the closing Mac edition card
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
    prefersReducedMotion ? [0, 0, 0] : [18, 0, -14],
  );

  // Subtle pointer-responsive 3D tilt on the Mac Cover Card
  const rawCardX = useMotionValue(0);
  const rawCardY = useMotionValue(0);
  const smoothCardX = useSpring(rawCardX, { stiffness: 150, damping: 24 });
  const smoothCardY = useSpring(rawCardY, { stiffness: 150, damping: 24 });
  const cardRotateX = useTransform(
    smoothCardY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [3.2, -3.2],
  );
  const cardRotateY = useTransform(
    smoothCardX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-3.5, 3.5],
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
    onReserve(email.trim(), reservation?.platform ?? 'mac-ios');
  };

  return (
    <>
      {/* Editorial FAQ Accordion with Smooth Height Transitions */}
      <section
        id="faq"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 pt-24 sm:pt-32 pb-16 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <MotionReveal className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] darkroom:text-[#C49692]">
              Common questions
            </p>
            <KineticHeadline
              as="h2"
              lines={['Everything clear.', 'Nothing hidden.']}
              className="text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-[-0.04em] leading-[1.04] text-[#141414] darkroom:text-[#F8EAE8]"
            />
            <p className="text-[15.5px] leading-[1.6] text-[#525252] darkroom:text-[#D5B2AE] max-w-[44ch]">
              Local-first on your drive, native camera RAW from day one, and completely non-destructive.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-[13.5px] font-semibold">
              <AppLink
                to="/help"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 rounded-full bg-white darkroom:bg-[#191112] border border-black/[0.08] darkroom:border-red-500/25 px-4 py-2 text-[#141414] darkroom:text-[#F8EAE8] shadow-xs hover:border-black/25 transition-all"
              >
                <span>Browse full Help Center</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
              <AppLink
                to="/product"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 text-[#525252] darkroom:text-[#D5B2AE] hover:text-[#141414] darkroom:hover:text-white transition-colors"
              >
                <span>See camera RAW & system specs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>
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
                      ? 'bg-white darkroom:bg-[#191112] border-black/[0.11] darkroom:border-red-500/30 shadow-[0_12px_32px_rgba(17,17,17,0.05)]'
                      : 'bg-white/65 darkroom:bg-[#140D0E]/75 border-black/[0.07] darkroom:border-red-500/15 hover:bg-white darkroom:hover:bg-[#191112]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  >
                    <span className="text-[15.5px] sm:text-[16.5px] font-bold tracking-[-0.015em] text-[#141414] darkroom:text-[#F8EAE8]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F2EE] darkroom:bg-red-950/60 text-[#525252] darkroom:text-[#E7B8B4] shrink-0"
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
                        <p className="px-5 sm:px-6 pb-5 pt-0.5 text-[14.5px] sm:text-[15px] leading-[1.64] text-[#525252] darkroom:text-[#D5B2AE] max-w-[66ch]">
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

      {/* 04. Download for Mac — Personalized Album Cover Card & Trial Launchpad */}
      <section
        id="waitlist"
        ref={downloadStageRef}
        className="px-3 sm:px-5 pt-10 pb-20 sm:pb-28 scroll-mt-20"
      >
        <div
          className={`relative mx-auto max-w-[1380px] overflow-hidden rounded-[28px] sm:rounded-[36px] border p-6 sm:p-10 lg:p-12 transition-colors duration-500 ${
            darkroomMode
              ? 'bg-gradient-to-br from-[#230E10] via-[#170A0B] to-[#110809] border-red-500/25 shadow-[0_28px_80px_rgba(0,0,0,0.6)]'
              : 'bg-gradient-to-br from-[#EEF4FA] via-[#F5F4F0] to-[#F8EFE7] border-black/[0.08] shadow-[0_28px_72px_rgba(20,32,48,0.08)]'
          }`}
        >
          {/* Ambient color-synced glow */}
          <div
            aria-hidden="true"
            style={{ backgroundColor: darkroomMode ? '#DC2626' : accentHex }}
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-20 blur-3xl transition-colors duration-700"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Interactive 3D Tilting Album Cover Card Synced with Visitor's Chosen Frame */}
            <div
              style={{ perspective: '1200px' }}
              className="lg:col-span-5"
            >
              <motion.div
                ref={cardRef}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                style={{
                  y: cardParallaxY,
                  rotateX: cardRotateX,
                  rotateY: cardRotateY,
                }}
                className="rounded-[22px] bg-white darkroom:bg-[#1A1011] border border-black/[0.08] darkroom:border-red-500/25 p-4 sm:p-5 shadow-[0_24px_60px_rgba(17,17,17,0.12)] will-change-transform"
              >
                <div className="flex items-center justify-between gap-2 pb-3">
                  <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                    <BrandMark size="xs" />
                    <span>Koma for macOS</span>
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#666666] darkroom:text-[#C99E9A]">
                    v1.0 · Apple Silicon
                  </span>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#ECECE6] ring-1 ring-black/[0.08]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedAsset.id}
                      src={selectedAsset.src}
                      alt={`Selected album cover: ${selectedAsset.title}`}
                      initial={{ opacity: 0.4, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.4, scale: 0.99 }}
                      transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute top-2.5 left-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/72 backdrop-blur-md px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: accentHex }}
                      />
                      <span>{journeyNote}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <p className="text-[14px] font-bold text-[#141414] darkroom:text-[#F8EAE8] truncate">
                    {selectedAsset.title}
                  </p>
                  <span className="font-mono text-[11.5px] font-semibold text-[#525252] darkroom:text-[#D5B2AE]">
                    {accentHex}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#666666] darkroom:text-[#C99E9A]">
                  {scenarioInfo.reclaimedLine}
                </p>
              </motion.div>
            </div>

            {/* Right: Calm Trial Timeline & Download Form */}
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#525252] darkroom:text-[#D5B2AE]">
                04. Download for Mac
              </p>

              <KineticHeadline
                as="h2"
                lines={['Your camera roll,', 'finally calm.']}
                className="text-[clamp(2.1rem,3.9vw,3.35rem)] font-extrabold tracking-[-0.042em] leading-[1.03] text-[#141414] darkroom:text-[#F8EAE8]"
              />

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#404040] darkroom:text-[#DFBEBA] max-w-[56ch]">
                Drop in your last trip or shoot and watch Koma turn thousands of raw frames into clean albums and ready-to-share keepers—completely offline on Apple Silicon.
              </p>

              {/* 3-Step Frictionless Local Trial Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-white/85 darkroom:bg-[#191011]/90 border border-black/[0.07] darkroom:border-red-500/20 p-3.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                    <Sparkles className="h-3.5 w-3.5 text-[#4DA6EB]" aria-hidden="true" />
                    <span>Today</span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.48] text-[#525252] darkroom:text-[#D5B2AE]">
                    Drop any folder or SD card. Sort 7× faster locally for 14 days free.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/85 darkroom:bg-[#191011]/90 border border-black/[0.07] darkroom:border-red-500/20 p-3.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                    <HardDrive className="h-3.5 w-3.5 text-[#4DA6EB]" aria-hidden="true" />
                    <span>Always offline</span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.48] text-[#525252] darkroom:text-[#D5B2AE]">
                    Runs natively on Apple Silicon. Originals stay untouched on your drive.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/85 darkroom:bg-[#191011]/90 border border-black/[0.07] darkroom:border-red-500/20 p-3.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                    <Lock className="h-3.5 w-3.5 text-[#4DA6EB]" aria-hidden="true" />
                    <span>Zero subscriptions</span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.48] text-[#525252] darkroom:text-[#D5B2AE]">
                    No account required to start. Pay once later only if it earns its place.
                  </p>
                </div>
              </div>

              {reservation ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                  className="rounded-2xl bg-white darkroom:bg-[#191011] border border-black/[0.09] darkroom:border-red-500/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#141414] darkroom:bg-red-500 text-white shrink-0">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                        Mac download ready for {reservation.email}
                      </p>
                      <p className="font-mono text-[11.5px] text-[#666666] darkroom:text-[#C99E9A]">
                        Trial pass {reservation.passCode} · Apple Silicon DMG
                      </p>
                    </div>
                  </div>
                  <AppLink
                    to="/reserve"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] darkroom:bg-red-500 px-4 py-2 text-[13px] font-semibold text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <span>Open installer</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </AppLink>
                </motion.div>
              ) : (
                <div className="pt-1">
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-[540px]"
                  >
                    <label htmlFor="waitlist-email" className="sr-only">
                      Email address for Koma for Mac download
                    </label>
                    <input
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
                      className="flex-1 rounded-full bg-white darkroom:bg-[#191011] border border-black/[0.12] darkroom:border-red-500/30 px-5 py-3 text-[14.5px] text-[#141414] darkroom:text-[#F8EAE8] placeholder:text-[#767676] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#141414] darkroom:focus:ring-red-400"
                    />
                    <MagneticWrap strength={0.12}>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] darkroom:bg-[#EF4444] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_12px_28px_rgba(20,20,20,0.2)] hover:bg-[#262626] darkroom:hover:bg-[#DC2626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                      >
                        <span>Download for Mac</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </MagneticWrap>
                  </form>

                  {error && (
                    <p
                      role="alert"
                      className="mt-2 pl-4 text-[12.5px] font-semibold text-[#C93B2B] darkroom:text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-[#666666] darkroom:text-[#C99E9A]">
                    <span className="font-mono">macOS 14+ · Apple Silicon M1–M4</span>
                    <AppLink
                      to="/reserve"
                      onNavigate={onNavigate}
                      className="font-semibold text-[#141414] darkroom:text-[#F8EAE8] underline underline-offset-4 hover:opacity-75"
                    >
                      See system requirements & platforms
                    </AppLink>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
