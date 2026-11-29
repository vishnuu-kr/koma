import type { ScenarioId, VisualAsset } from '@/features/showcase/assets';
import {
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

const OUTCOME_METRICS = [
  {
    type: 'counter' as const,
    value: 3,
    suffix: ' sec',
    label: 'to sort a 1,000-photo roll',
  },
  {
    type: 'counter' as const,
    value: 98,
    suffix: '%',
    label: 'color & feed consistency',
  },
  {
    type: 'counter' as const,
    value: 64,
    suffix: '%',
    label: 'burst duplicates stacked',
  },
  {
    type: 'text' as const,
    text: 'Zero',
    label: 'cloud uploads required',
  },
];

export function IntelligenceSection({
  assets,
  activeScenarioId,
  onScenarioChange,
  onSelectCover,
  onOpenLoupe,
}: IntelligenceSectionProps) {
  return (
    <section
      id="intelligence"
      className="relative mx-auto max-w-[1440px] px-3 sm:px-6 pt-14 sm:pt-32 pb-10 sm:pb-16 scroll-mt-20"
    >
      {/* Foreground Content Layer */}
      <div className="relative z-10 mx-auto max-w-[1220px]">
        {/* Section Header */}
        <MotionReveal className="mx-auto max-w-[720px] text-center px-1 sm:px-0">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C99E9A]">
            01. Auto-Sort
          </p>
          <h2 className="mt-2.5 text-[clamp(1.75rem,3.9vw,3.35rem)] font-extrabold tracking-[-0.045em] leading-[1.04] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
            <span className="block">Four hours of culling.</span>
            <span className="block text-[#737373] dark:text-zinc-400 darkroom:text-[#C49692]">
              Done in three seconds.
            </span>
          </h2>
          <p className="mx-auto mt-3.5 max-w-[540px] text-[15.5px] sm:text-[16.5px] leading-[1.58] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
            Pick a camera roll below to see bursts stacked and keepers promoted. Drag any frame into{' '}
            <strong className="font-semibold text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">Cover · 01</strong> to set it as your album cover.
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

        {/* Minimalist Outcome Metrics Bar */}
        <MotionReveal delay={0.12} className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5 pt-7 border-t border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20">
          {OUTCOME_METRICS.map((metric) => (
            <div key={metric.label} className="text-center lg:text-left">
              <p className="font-[var(--font-display)] text-[clamp(1.65rem,2.6vw,2.2rem)] font-extrabold tracking-[-0.035em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                {metric.type === 'counter' ? (
                  <ScrollCounter target={metric.value} suffix={metric.suffix} />
                ) : (
                  metric.text
                )}
              </p>
              <p className="mt-1 text-[13px] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
                {metric.label}
              </p>
            </div>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
