import { ArrowRight, Check, Cpu, HardDrive, ShieldCheck } from 'lucide-react';
import {
  MagneticWrap,
  MotionReveal,
} from '@/components/effects/MotionPrimitives';

interface PricingAndBenchmarksProps {
  onNavigate: (to: string) => void;
}

const BENCHMARKS = [
  {
    metric: '1,200 photos / min',
    label: 'Apple Silicon M3 Pro indexing',
    detail: 'Perceptual color, sharpness scoring, and scene embeddings computed locally on Neural Engine.',
    icon: Cpu,
  },
  {
    metric: '0 bytes uploaded',
    label: '100% local-first privacy',
    detail: 'Your RAW, HEIC, and client shoots never leave your Mac or touch third-party training pipelines.',
    icon: ShieldCheck,
  },
  {
    metric: '< 180 MB index',
    label: 'Per 10,000 RAW + JPEG frames',
    detail: 'Lightweight sidecar previews let you search unplugged external SSDs in under 40 milliseconds.',
    icon: HardDrive,
  },
] as const;

const TESTIMONIALS = [
  {
    quote:
      'After a 4-day Kyoto trip with 2,800 Fujifilm RAFs, Koma stacked every near-duplicate burst and surfaced the exact lantern alley frames in seconds.',
    author: 'Kenji Takahashi',
    role: 'Editorial & Street Photographer · Tokyo',
  },
  {
    quote:
      'Finally a Mac photo organizer that doesn’t lock my archive into a proprietary catalog or charge me monthly just to search my own external drives.',
    author: 'Elena Vance',
    role: 'Art Director · Studio Vance',
  },
  {
    quote:
      'Searching “terracotta arch afternoon shadow” offline on a flight and pulling the exact shoot reference from an unplugged SSD feels like magic.',
    author: 'Marcus Lindqvist',
    role: 'Commercial Product Photographer · Stockholm',
  },
] as const;

const PLANS = [
  {
    name: '14-Day Local Trial',
    price: '$0',
    cadence: 'No credit card required',
    description: 'Point Koma at any Mac folder or external SSD and test full local indexing on your own library.',
    features: [
      'Full Apple Silicon scene, color & OCR search',
      'Non-destructive burst stacking & sharpness scoring',
      'Untouched original RAW & HEIC files on disk',
    ],
    cta: 'Download free trial',
    highlight: false,
  },
  {
    name: 'Founding Edition · Mac Only',
    price: '$49',
    cadence: 'One-time v1 license',
    description: 'Own Koma v1 permanently on macOS with zero recurring subscription fees.',
    features: [
      'Everything in the 14-day local trial',
      'Perpetual v1 license for up to 2 Macs',
      'Offline external SSD preview cache + all v1.x updates',
    ],
    cta: 'Reserve Mac Edition',
    highlight: true,
  },
  {
    name: 'Founding Edition · Mac + iOS',
    price: '$69',
    cadence: 'One-time v1 bundle',
    description: 'Desktop curation on macOS paired with the iPhone & iPad companion over local Wi-Fi.',
    features: [
      'Everything in Mac Only Founding Edition',
      'iOS & iPadOS camera-roll triage companion',
      'Direct peer-to-peer local network sync (no cloud)',
    ],
    cta: 'Reserve Mac + iOS',
    highlight: false,
  },
] as const;

export function PricingAndBenchmarks({ onNavigate }: PricingAndBenchmarksProps) {
  return (
    <section
      id="benchmarks-pricing"
      aria-labelledby="benchmarks-heading"
      className="mx-auto max-w-[1160px] px-5 sm:px-8 py-20 sm:py-28 space-y-20"
    >
      {/* Apple Silicon Benchmarks */}
      <div>
        <MotionReveal className="max-w-[680px]">
          <p className="type-eyebrow text-[#525252] darkroom:text-[#D5B2AE]">
            Measured on Apple Silicon
          </p>
          <h2 id="benchmarks-heading" className="mt-2.5 type-section text-[#141414] darkroom:text-[#F8EAE8]">
            Built to feel instantaneous, even on 50,000-photo archives.
          </h2>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {BENCHMARKS.map((item) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.label}
                className="rounded-[24px] bg-white darkroom:bg-[#170F10] border border-black/[0.08] darkroom:border-red-500/20 p-6 sm:p-7 shadow-[0_14px_40px_rgba(17,17,17,0.04)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3F2EE] darkroom:bg-[#251315] text-[#141414] darkroom:text-[#F8EAE8]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <p className="mt-5 font-mono text-2xl font-bold tracking-tight text-[#141414] darkroom:text-[#F8EAE8]">
                  {item.metric}
                </p>
                <p className="mt-1.5 type-card-title text-[#141414] darkroom:text-[#F8EAE8]">
                  {item.label}
                </p>
                <p className="mt-2 type-body-sm text-[#525252] darkroom:text-[#D5B2AE]">
                  {item.detail}
                </p>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Early Photographer & Studio Notes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t) => (
          <MotionReveal
            key={t.author}
            className="rounded-[24px] bg-[#F3F2EE]/80 darkroom:bg-[#160D0E] border border-black/[0.06] darkroom:border-red-500/15 p-6 flex flex-col justify-between gap-5"
          >
            <p className="type-body-sm text-[#262626] darkroom:text-[#EED8D5] leading-relaxed">
              “{t.quote}”
            </p>
            <div>
              <p className="text-[13.5px] font-semibold text-[#141414] darkroom:text-[#F8EAE8]">
                {t.author}
              </p>
              <p className="type-caption text-[#666666] darkroom:text-[#B88985]">{t.role}</p>
            </div>
          </MotionReveal>
        ))}
      </div>

      {/* Transparent Founding Edition Pricing */}
      <div>
        <MotionReveal className="max-w-[680px]">
          <p className="type-eyebrow text-[#525252] darkroom:text-[#D5B2AE]">
            Simple, Honest Ownership
          </p>
          <h3 className="mt-2.5 type-section text-[#141414] darkroom:text-[#F8EAE8]">
            Try free for 14 days. Pay once if you keep it.
          </h3>
          <p className="mt-3 type-lead text-[#525252] darkroom:text-[#D5B2AE]">
            No subscriptions, no cloud storage tax, and a 30-day unconditional refund on any v1 license.
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <MotionReveal
              key={plan.name}
              className={`rounded-[26px] p-6 sm:p-7 flex flex-col justify-between border transition-colors ${
                plan.highlight
                  ? 'bg-[#141414] text-white border-[#141414] darkroom:bg-[#241113] darkroom:border-red-500/40 shadow-[0_24px_60px_rgba(17,17,17,0.16)]'
                  : 'bg-white darkroom:bg-[#170F10] text-[#141414] darkroom:text-[#F8EAE8] border-black/[0.08] darkroom:border-red-500/20 shadow-[0_14px_40px_rgba(17,17,17,0.04)]'
              }`}
            >
              <div>
                <p
                  className={`type-eyebrow ${
                    plan.highlight
                      ? 'text-white/70 darkroom:text-red-300'
                      : 'text-[#666666] darkroom:text-[#B88985]'
                  }`}
                >
                  {plan.name}
                </p>
                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span
                    className={`type-mono ${
                      plan.highlight
                        ? 'text-white/70 darkroom:text-red-200/80'
                        : 'text-[#666666] darkroom:text-[#B88985]'
                    }`}
                  >
                    {plan.cadence}
                  </span>
                </div>
                <p
                  className={`mt-3 type-body-sm ${
                    plan.highlight
                      ? 'text-white/80 darkroom:text-[#EED8D5]'
                      : 'text-[#525252] darkroom:text-[#D5B2AE]'
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[13.5px]">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          plan.highlight
                            ? 'text-emerald-400'
                            : 'text-[#141414] darkroom:text-red-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          plan.highlight
                            ? 'text-white/90 darkroom:text-[#F8EAE8]'
                            : 'text-[#333333] darkroom:text-[#DFBEBA]'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <MagneticWrap className="w-full">
                  <button
                    type="button"
                    onClick={() => onNavigate('/reserve')}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      plan.highlight
                        ? 'bg-white text-[#141414] hover:bg-white/90 darkroom:bg-red-500 darkroom:text-white darkroom:hover:bg-red-400'
                        : 'bg-[#141414] text-white hover:bg-[#2a2a2a] darkroom:bg-red-500/20 darkroom:text-red-100 darkroom:hover:bg-red-500/35'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </MagneticWrap>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
