import { Check, Cloud, Folder, X } from 'lucide-react';
import { BrandMark } from '@/components/layout/BrandMark';
import { MotionReveal } from '@/components/effects/MotionPrimitives';

interface CompareCell {
  text: string;
  positive?: boolean;
  isNo?: boolean;
}

interface CompareRow {
  feature: string;
  folders: CompareCell;
  cloud: CompareCell;
  koma: string;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    feature: 'Search by memory & color',
    folders: { text: 'Filenames only' },
    cloud: { text: 'Requires cloud sync' },
    koma: '30 ms local AI search',
  },
  {
    feature: 'Burst & blink stacking',
    folders: { text: 'Manual review' },
    cloud: { text: 'Basic duplicates' },
    koma: 'Auto-stack & score',
  },
  {
    feature: 'Works on unplugged SSDs',
    folders: { text: 'Drive plugged in' },
    cloud: { text: 'No', isNo: true },
    koma: 'Offline previews',
  },
  {
    feature: 'Original RAW & folders',
    folders: { text: 'Untouched', positive: true },
    cloud: { text: 'Locked in vault' },
    koma: 'Zero files moved',
  },
  {
    feature: 'RAW + 2× EXIF loupe',
    folders: { text: 'Preview only' },
    cloud: { text: 'Compressed proxy' },
    koma: 'Full RAW + 2× loupe',
  },
  {
    feature: 'Cross-platform',
    folders: { text: 'OS-bound' },
    cloud: { text: 'Browser / app' },
    koma: 'Desktop & Mobile',
  },
  {
    feature: 'Zero uploads or AI training',
    folders: { text: 'Local', positive: true },
    cloud: { text: 'Uploaded to servers' },
    koma: '100% on-device',
  },
  {
    feature: 'Holds palette & notes offline',
    folders: { text: 'No', isNo: true },
    cloud: { text: 'Cloud only' },
    koma: 'Saved per roll',
  },
  {
    feature: 'Ownership & pricing',
    folders: { text: 'Free', positive: true },
    cloud: { text: '$9.99–$19.99 / mo' },
    koma: '$49 once, yours for v1',
  },
];

const GRID_TRACKS = 'grid-cols-[1.35fr_1fr_1fr_1.18fr]';

function MutedCellContent({ cell }: { cell: CompareCell }) {
  if (cell.isNo) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[#737373] dark:text-zinc-500 darkroom:text-[#B88985]">
        <X className="h-3.5 w-3.5 opacity-75 shrink-0" aria-hidden="true" />
        <span>{cell.text}</span>
      </span>
    );
  }
  return (
    <span className="text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
      {cell.text}
    </span>
  );
}

export function CompareSection() {
  return (
    <section
      id="compare"
      className="mx-auto max-w-[1380px] px-4 sm:px-6 pt-12 sm:pt-20 pb-10 sm:pb-14 scroll-mt-24"
    >
      <MotionReveal className="mx-auto max-w-[720px] text-center">
        <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
          05 · Compare
        </p>
        <h2 className="mt-2.5 text-[clamp(1.75rem,3.6vw,3.1rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
          Same folders. Totally different speed.
        </h2>
        <p className="mx-auto mt-3.5 max-w-[56ch] text-[15px] sm:text-[16px] leading-[1.58] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
          Keep the control of plain folders and external drives, without giving up instant visual search or paying a monthly cloud toll.
        </p>
      </MotionReveal>

      <MotionReveal delay={0.08} className="mt-9 sm:mt-12">
        <div className="overflow-x-auto no-scrollbar py-5">
          <div
            role="table"
            aria-label="Comparison between OS Folders, Cloud Photo Apps, and Koma"
            className="relative min-w-[680px] rounded-[24px] sm:rounded-[28px] border border-black/[0.08] dark:border-white/[0.09] darkroom:border-red-500/20 bg-[#F4F3ED] dark:bg-[#0B0C0F] darkroom:bg-[#120809] shadow-[inset_0_1px_3px_rgba(0,0,0,0.03),0_18px_50px_rgba(17,18,20,0.05)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.7)]"
          >
            {/* Elevated floating backdrop column for Koma */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-0 grid ${GRID_TRACKS}`}
            >
              <div className="col-start-4 -my-3.5 sm:-my-4 mr-2.5 sm:mr-4 rounded-[20px] sm:rounded-[24px] border border-black/[0.12] dark:border-white/[0.15] darkroom:border-red-500/35 bg-gradient-to-b from-white via-[#FDFCF9] to-[#F7F6F1] dark:from-[#22242B] dark:via-[#1A1C22] dark:to-[#14161B] darkroom:from-[#261114] darkroom:via-[#1D0D10] darkroom:to-[#15090B] shadow-[0_26px_64px_rgba(17,18,20,0.16),0_6px_18px_rgba(17,18,20,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_30px_76px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]" />
            </div>

            {/* Header Row */}
            <div
              role="row"
              className={`relative z-10 grid ${GRID_TRACKS} items-center border-b border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/15`}
            >
              <div role="columnheader" className="py-5 px-5 sm:px-7">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#737373] dark:text-zinc-500">
                  Capability
                </span>
              </div>
              <div
                role="columnheader"
                className="py-5 px-4 sm:px-5 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]"
              >
                <Folder className="h-3.5 w-3.5 opacity-75 shrink-0" aria-hidden="true" />
                <span>OS Folders</span>
              </div>
              <div
                role="columnheader"
                className="py-5 px-4 sm:px-5 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]"
              >
                <Cloud className="h-3.5 w-3.5 opacity-75 shrink-0" aria-hidden="true" />
                <span>Cloud Apps</span>
              </div>
              <div
                role="columnheader"
                className="py-5 pl-5 sm:pl-6 pr-7 sm:pr-10 inline-flex items-center justify-between gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <BrandMark size="sm" />
                  <span>Koma</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A]/12 dark:bg-[#30D158]/15 border border-[#16A34A]/25 dark:border-[#30D158]/25 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#15803D] dark:text-[#30D158]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] dark:bg-[#30D158]" aria-hidden="true" />
                  <span>Local</span>
                </span>
              </div>
            </div>

            {/* Body Rows */}
            <div className="relative z-10 divide-y divide-black/[0.06] dark:divide-white/[0.06] darkroom:divide-red-500/15 text-[13.5px]">
              {COMPARE_ROWS.map((row) => (
                <div
                  key={row.feature}
                  role="row"
                  className={`grid ${GRID_TRACKS} items-center transition-colors duration-150 hover:bg-black/[0.02] dark:hover:bg-white/[0.03] darkroom:hover:bg-red-500/[0.06]`}
                >
                  <div
                    role="rowheader"
                    className="py-3.5 sm:py-4 px-5 sm:px-7 font-semibold text-[#141414] dark:text-zinc-100 darkroom:text-[#F8EAE8]"
                  >
                    {row.feature}
                  </div>
                  <div role="cell" className="py-3.5 sm:py-4 px-4 sm:px-5">
                    <MutedCellContent cell={row.folders} />
                  </div>
                  <div role="cell" className="py-3.5 sm:py-4 px-4 sm:px-5">
                    <MutedCellContent cell={row.cloud} />
                  </div>
                  <div
                    role="cell"
                    className="py-3.5 sm:py-4 pl-5 sm:pl-6 pr-7 sm:pr-10 font-semibold text-[#141414] dark:text-white darkroom:text-[#F8EAE8]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#22C55E] dark:bg-[#28CD41] text-white dark:text-[#051B0B] shadow-[0_1px_4px_rgba(34,197,94,0.35)] shrink-0">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{row.koma}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-2 text-center text-[12.5px] text-[#737373] dark:text-zinc-500 darkroom:text-[#B88985]">
          Koma works on the folders you already have. If you archive onto external SSDs too, your originals stay right where they are.
        </p>
      </MotionReveal>
    </section>
  );
}
