import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { BrandMark } from '@/components/layout/BrandMark';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import {
  EASE_EDITORIAL,
  MagneticWrap,
  MotionReveal,
  SPRING_TACTILE,
} from '@/components/effects/MotionPrimitives';
import {
  SCENARIO_META,
  type ScenarioId,
  type VisualAsset,
} from '@/features/showcase/assets';
import {
  validateEmail,
  type PlatformEdition,
  type ReservationRecord,
} from '@/lib/validation';

export type { ReservationRecord };

interface ReservePageProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  journeyNote: string;
  activeScenarioId: ScenarioId;
  reservation: ReservationRecord | null;
  onSelectFrame: (id: string, sourceNote: string) => void;
  onReserve: (email: string, platform: PlatformEdition) => ReservationRecord;
  onCancelReservation: () => void;
  onNavigate: (to: string) => void;
}

const EDITIONS: Array<{
  id: PlatformEdition;
  title: string;
  subtitle: string;
  detail: string;
}> = [
  {
    id: 'desktop-mobile',
    title: 'Desktop + Mobile Bundle',
    subtitle: 'macOS, Windows & Linux + iOS & Android companion',
    detail: '14-day free local trial · Optional $69 one-time v1 bundle',
  },
  {
    id: 'desktop-only',
    title: 'Desktop Only',
    subtitle: 'Native desktop app for macOS, Windows & Linux',
    detail: '14-day free local trial · Optional $49 one-time Founding Edition',
  },
];

export function ReservePage({
  assets,
  selectedAsset,
  journeyNote,
  activeScenarioId,
  reservation,
  onSelectFrame,
  onReserve,
  onCancelReservation,
  onNavigate,
}: ReservePageProps) {
  const [email, setEmail] = useState(reservation?.email ?? '');
  const [platform, setPlatform] = useState<PlatformEdition>(reservation?.platform ?? 'desktop-mobile');
  const [error, setError] = useState<string | null>(null);

  const scenarioInfo = SCENARIO_META[activeScenarioId] ?? SCENARIO_META.trip;
  const coverChoices = assets.slice(0, 6);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }
    setError(null);
    onReserve(email.trim(), platform);
  };

  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="max-w-[700px]">
          <p className="type-eyebrow text-[#525252] darkroom:text-[#D5B2AE]">
            Download Koma
          </p>
          <h1 className="mt-2.5 type-page-title text-[#141414] darkroom:text-[#F8EAE8]">
            Try Koma free for 14 days on your own library.
          </h1>
          <p className="mt-4 type-lead text-[#404040] darkroom:text-[#DFBEBA]">
            No credit card and no cloud account required. Point Koma at any photo folder or external
            SSD and sort locally on macOS, Windows, or Linux.
          </p>
        </div>
      </PageHeaderStage>

      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Form or Confirmation Card */}
          <MotionReveal className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {reservation ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="rounded-[24px] bg-white darkroom:bg-[#170F10] border border-black/[0.08] darkroom:border-red-500/25 p-6 sm:p-8 space-y-6 shadow-[0_18px_48px_rgba(17,17,17,0.05)]"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141414] darkroom:bg-red-500 text-white shrink-0">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="type-subsection text-[#141414] darkroom:text-[#F8EAE8]">
                        Your Koma trial link is ready
                      </h2>
                      <p className="mt-1 type-body-sm text-[#525252] darkroom:text-[#D5B2AE]">
                        Prepared for{' '}
                        <span className="font-semibold text-[#141414] darkroom:text-[#F8EAE8]">
                          {reservation.email}
                        </span>
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[16px] bg-[#FAF9F6] darkroom:bg-[#211214] border border-black/[0.07] darkroom:border-red-500/20 p-4 text-[13.5px]">
                    <div>
                      <dt className="text-[#666666] darkroom:text-[#C99E9A]">Installer build</dt>
                      <dd className="mt-0.5 font-semibold text-[#141414] darkroom:text-[#F8EAE8]">
                        {reservation.platform === 'desktop-mobile' ? 'Desktop + Mobile Bundle' : 'Desktop Only'} (macOS / Win / Linux)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#666666] darkroom:text-[#C99E9A]">Pass code</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[#141414] darkroom:text-[#F8EAE8]">
                        {reservation.passCode}
                      </dd>
                    </div>
                    <div className="sm:col-span-2 pt-2 border-t border-black/[0.06] darkroom:border-red-500/15">
                      <dt className="text-[#666666] darkroom:text-[#C99E9A]">Selected workspace cover</dt>
                      <dd className="mt-0.5 font-medium text-[#141414] darkroom:text-[#F8EAE8]">
                        {selectedAsset.title} ({journeyNote})
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <AppLink
                      to="/help"
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] darkroom:bg-[#EF4444] px-5 py-2.5 text-[14px] font-semibold text-white hover:opacity-90 transition-opacity"
                    >
                      <span>Getting started guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </AppLink>

                    <button
                      type="button"
                      onClick={() => {
                        onCancelReservation();
                        setEmail('');
                      }}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#525252] darkroom:text-[#D5B2AE] hover:text-[#141414] darkroom:hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Use a different email</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="rounded-[24px] bg-white darkroom:bg-[#170F10] border border-black/[0.08] darkroom:border-red-500/25 p-6 sm:p-8 space-y-6 shadow-[0_18px_48px_rgba(17,17,17,0.05)]"
                >
                  <div>
                    <label
                      htmlFor="reserve-email"
                      className="block text-[14px] font-bold text-[#141414] darkroom:text-[#F8EAE8]"
                    >
                      Email address
                    </label>
                    <p className="mt-0.5 text-[13px] text-[#666666] darkroom:text-[#C99E9A]">
                      We’ll notify you as soon as Batch 01 opens for your platform.
                    </p>
                    <input
                      id="reserve-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="alex@studio.com"
                      autoComplete="email"
                      aria-invalid={Boolean(error)}
                      className="mt-2.5 w-full rounded-xl bg-[#FAF9F6] darkroom:bg-[#211214] border border-black/[0.12] darkroom:border-red-500/30 px-4 py-3 text-[15px] text-[#141414] darkroom:text-[#F8EAE8] placeholder:text-[#767676] focus:outline-none focus:ring-2 focus:ring-[#141414] darkroom:focus:ring-red-400"
                    />
                    {error && (
                      <p role="alert" className="mt-2 text-[13px] font-semibold text-[#C93B2B]">
                        {error}
                      </p>
                    )}
                  </div>

                  <fieldset>
                    <legend className="text-[14px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                      Choose platform edition
                    </legend>
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {EDITIONS.map((option) => {
                        const active = platform === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setPlatform(option.id)}
                            aria-pressed={active}
                            className={`relative text-left rounded-[16px] p-4 border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#FAF9F6] darkroom:bg-[#241315] border-[#141414] darkroom:border-red-400 ring-1 ring-[#141414] darkroom:ring-red-400'
                                : 'bg-white darkroom:bg-[#1A0F11] border-black/[0.09] darkroom:border-red-500/20 hover:border-black/25'
                            }`}
                          >
                            <p className="text-[14.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                              {option.title}
                            </p>
                            <p className="mt-1 text-[13px] text-[#525252] darkroom:text-[#D5B2AE]">
                              {option.subtitle}
                            </p>
                            <p className="mt-2.5 font-mono text-[11px] text-[#666666] darkroom:text-[#C99E9A]">
                              {option.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Choose Initial Workspace Cover Photo */}
                  <div>
                    <p className="text-[13.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                      Default workspace cover frame
                    </p>
                    <div className="mt-2.5 grid grid-cols-6 gap-2">
                      {coverChoices.map((asset) => {
                        const isSelected = asset.id === selectedAsset.id;
                        return (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() => onSelectFrame(asset.id, 'Chosen on Download page')}
                            aria-pressed={isSelected}
                            aria-label={`Choose ${asset.title} as cover`}
                            className={`relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer transition-all ${
                              isSelected
                                ? 'ring-2 ring-[#141414] darkroom:ring-red-400 scale-[1.03]'
                                : 'opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img loading="lazy" decoding="async"
                              src={asset.src}
                              alt={asset.title}
                              className="h-full w-full object-cover"
                            />
                            {isSelected && (
                              <motion.span
                                layoutId="reserve-cover-ring"
                                transition={SPRING_TACTILE}
                                className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/80"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-1">
                    <MagneticWrap strength={0.12}>
                      <button
                        type="submit"
                        className="w-full sm:w-auto rounded-full bg-[#141414] darkroom:bg-[#EF4444] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(20,20,20,0.2)] hover:bg-[#272A30] active:scale-[0.98] transition-all cursor-pointer"
                      >
                        Get Download Link
                      </button>
                    </MagneticWrap>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </MotionReveal>

          {/* Right Live Mac Preview Card + Plain Details */}
          <MotionReveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="rounded-[22px] bg-white darkroom:bg-[#170F10] border border-black/[0.08] darkroom:border-red-500/25 p-4 sm:p-5 shadow-[0_16px_44px_rgba(17,17,17,0.06)]">
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#141414] darkroom:text-[#F8EAE8]">
                  <BrandMark size="xs" />
                  <span>Koma Desktop &amp; Mobile</span>
                </span>
                <span className="font-mono text-[11px] text-[#666666] darkroom:text-[#C99E9A]">
                  {scenarioInfo.timeSaved}
                </span>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#ECECE6]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedAsset.id}
                    src={selectedAsset.src}
                    alt={selectedAsset.title}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4, scale: 0.99 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute top-2.5 left-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/72 backdrop-blur-md px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white">
                    <span>{journeyNote}</span>
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[13.5px] font-bold text-[#141414] darkroom:text-[#F8EAE8] truncate">
                  {selectedAsset.title}
                </p>
                <span className="font-mono text-[11px] text-[#666666] darkroom:text-[#C99E9A]">
                  {selectedAsset.colors[0]?.hex}
                </span>
              </div>
            </div>

            <div className="rounded-[20px] bg-white/80 darkroom:bg-[#170F10]/90 border border-black/[0.08] darkroom:border-red-500/20 p-5">
              <h2 className="type-card-title text-[#141414] darkroom:text-[#F8EAE8]">
                What’s included in the trial
              </h2>
              <ul className="mt-3 space-y-2.5 type-body-sm text-[#525252] darkroom:text-[#D5B2AE]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 text-[#4DA6EB] shrink-0" aria-hidden="true" />
                  <span>Full local indexing across unlimited Mac folders and external drives</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 text-[#4DA6EB] shrink-0" aria-hidden="true" />
                  <span>Automatic burst stacking and natural-language & color search</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 text-[#4DA6EB] shrink-0" aria-hidden="true" />
                  <span>Native camera RAW decoding (ProRAW, ARW, CR3, NEF, RAF, DNG)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 text-[#4DA6EB] shrink-0" aria-hidden="true" />
                  <span>Zero automatic billing when the 14 days end</span>
                </li>
              </ul>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
