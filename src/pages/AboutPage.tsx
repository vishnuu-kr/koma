import { motion } from 'motion/react';
import { ArrowRight, ScanEye } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import {
  MagneticWrap,
  MotionReveal,
  SPRING_TACTILE,
} from '@/components/effects/MotionPrimitives';
import type { VisualAsset } from '@/features/showcase/assets';

interface AboutPageProps {
  assets: VisualAsset[];
  featuredAsset: VisualAsset;
  onSelectFrame: (id: string) => void;
  onOpenLoupe: (id: string) => void;
  onNavigate: (to: string) => void;
}

const PRINCIPLES = [
  {
    title: 'Your files belong on your drive',
    detail:
      'Photos should never be trapped inside a proprietary cloud vault or held behind a recurring monthly storage tier. Koma indexes your existing folders non-destructively.',
  },
  {
    title: 'Fast enough to disappear',
    detail:
      'Opening a folder from last weekend should feel instant. Building natively across macOS, Windows, Linux, and mobile lets Koma stay light on memory and responsive on large RAW libraries.',
  },
  {
    title: 'Quiet software',
    detail:
      'No social feeds, no prompts nagging you to upgrade cloud storage, and no visual clutter competing with your photographs.',
  },
] as const;

export function AboutPage({
  assets,
  featuredAsset,
  onSelectFrame,
  onOpenLoupe,
  onNavigate,
}: AboutPageProps) {
  const filmstripAssets = assets.slice(0, 6);

  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="max-w-[720px]">
          <p className="type-eyebrow text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
            About Koma
          </p>
          <h1 className="mt-2.5 type-page-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            Built for people who love taking photos, not managing folders.
          </h1>
          <p className="mt-4 type-lead text-[#404040] dark:text-[#A1A1AA] darkroom:text-[#DFBEBA]">
            Koma is an independent software studio focused on fast, local-first tools for
            photographers, designers, and anyone with a growing camera roll.
          </p>
        </div>
      </PageHeaderStage>

      <article className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 sm:pt-18">
        <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 type-body text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
            <h2 className="type-subsection text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
              Why we built Koma
            </h2>
            <p>
              Every trip, family gathering, or studio shoot leaves behind the same aftermath: hundreds
              of nearly identical frames, half-focused bursts, and folders named{' '}
              <span className="font-mono text-[13.5px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                DCIM_104
              </span>{' '}
              sitting on an external drive.
            </p>
            <p>
              Most modern photo tools solve this by asking you to upload everything to remote servers
              and pay a monthly subscription forever. We wanted the opposite—a calm, native app
              that works directly with your existing folders, runs completely on-device, and respects
              your archive.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/25 p-4 premium-bevel">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[#ECECE6] dark:bg-[#060608]">
                <img loading="lazy" decoding="async"
                  src={featuredAsset.src}
                  alt={featuredAsset.title}
                  onClick={() => onOpenLoupe(featuredAsset.id)}
                  className="h-full w-full object-cover cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onOpenLoupe(featuredAsset.id)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-black transition-colors cursor-pointer"
                >
                  <ScanEye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect in 2× Loupe</span>
                </button>
              </div>

              <div className="mt-3 grid grid-cols-6 gap-2 rounded-xl bg-[#F5F4EF] dark:bg-[#060608] border border-black/[0.06] dark:border-white/[0.07] p-1.5">
                {filmstripAssets.map((item) => {
                  const active = item.id === featuredAsset.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_TACTILE}
                      onClick={() => onSelectFrame(item.id)}
                      aria-pressed={active}
                      aria-label={`Select ${item.title}`}
                      className={`aspect-[4/3] overflow-hidden rounded-lg cursor-pointer transition-all ${
                        active
                          ? 'ring-2 ring-[#141414] dark:ring-white darkroom:ring-red-400'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img loading="lazy" decoding="async" src={item.src} alt={item.title} className="h-full w-full object-cover" />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-14 pt-12 border-t border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINCIPLES.map((item, idx) => (
            <MotionReveal
              key={item.title}
              delay={idx * 0.06}
              className="rounded-[22px] bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 p-5 sm:p-6 premium-bevel"
            >
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
                0{idx + 1} · Principle
              </span>
              <h3 className="mt-2.5 type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                {item.title}
              </h3>
              <p className="mt-2 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                {item.detail}
              </p>
            </MotionReveal>
          ))}
        </div>

        <MotionReveal className="mt-14 pt-10 border-t border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="type-subsection text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
              Ready to try Koma?
            </h2>
            <p className="mt-1 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
              Free for 14 days on macOS, Windows &amp; Linux—no account required.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticWrap strength={0.12}>
              <AppLink
                to="/reserve"
                onNavigate={onNavigate}
                className="inline-flex items-center justify-center rounded-full bg-[#141414] dark:bg-[#F4F4F5] darkroom:bg-[#EF4444] px-6 py-2.5 type-body-sm font-semibold text-white dark:text-[#141414] hover:bg-[#272A30] dark:hover:bg-white transition-colors"
              >
                Download Koma
              </AppLink>
            </MagneticWrap>
            <AppLink
              to="/contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1 type-body-sm font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] hover:opacity-75"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </MotionReveal>
      </article>
    </div>
  );
}
