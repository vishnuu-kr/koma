import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, ScanEye } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import {
  EASE_EDITORIAL,
  MagneticWrap,
  MotionReveal,
  SPRING_TACTILE,
} from '@/components/effects/MotionPrimitives';
import type { VisualAsset } from '@/features/showcase/assets';

interface ProductPageProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  onSelectFrame: (id: string) => void;
  onOpenLoupe: (id: string) => void;
  onNavigate: (to: string) => void;
}

const CAPABILITIES = [
  {
    title: 'In-place folder indexing',
    detail:
      'Point Koma at your Pictures directory, external SSD, or SD card folder. It builds a lightweight local index beside your archive without moving or renaming original files.',
  },
  {
    title: 'Non-destructive burst stacking',
    detail:
      'Near-duplicate shots from rapid bursts are grouped behind the sharpest frame automatically. Every alternate take stays untouched and one click away.',
  },
  {
    title: 'Visual & color search',
    detail:
      'Describe a scene in plain words, pick a dominant color tone, or search visible text inside screenshots—computed locally on your hardware.',
  },
  {
    title: 'Offline external SSD previews',
    detail:
      'Compact previews stay searchable on your Mac even when an external archive drive is unplugged. Reconnect the drive whenever you need the full RAW file.',
  },
] as const;

const FORMAT_GROUPS = [
  {
    group: 'Camera RAW',
    formats: ['Apple ProRAW', 'Sony ARW', 'Canon CR3 / CR2', 'Nikon NEF', 'Fujifilm RAF', 'Adobe DNG', 'Hasselblad 3FR'],
  },
  {
    group: 'Everyday & Editorial',
    formats: ['HEIC / HEIF', 'JPEG', 'PNG', 'WebP', 'TIFF', 'AVIF'],
  },
  {
    group: 'Design & Screenshots',
    formats: ['SVG previews', 'Figma PNG exports', 'Screenshots with text search'],
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'Where your originals live',
    koma: 'Your own desktop folders & external SSDs',
    cloud: 'Uploaded to remote cloud servers',
  },
  {
    feature: 'Search while offline',
    koma: 'Full scene, color & text search offline',
    cloud: 'Requires internet connection',
  },
  {
    feature: 'File naming & folder structure',
    koma: 'Left completely untouched on disk',
    cloud: 'Imported into proprietary database',
  },
  {
    feature: 'AI model training on photos',
    koma: 'Never',
    cloud: 'Often opt-out or unclear',
  },
  {
    feature: 'Pricing model',
    koma: '14-day free trial, optional one-time v1 license',
    cloud: 'Recurring monthly storage fee',
  },
] as const;

export function ProductPage({
  assets,
  selectedAsset,
  onSelectFrame,
  onOpenLoupe,
  onNavigate,
}: ProductPageProps) {
  const sampleAssets = assets.slice(0, 6);
  const activeAsset =
    sampleAssets.find((a) => a.id === selectedAsset.id) ?? selectedAsset ?? sampleAssets[0];

  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="max-w-[740px]">
          <p className="type-eyebrow text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
            Product & Specifications
          </p>
          <h1 className="mt-2.5 type-page-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            Built natively for desktop, mobile, and real photo folders.
          </h1>
          <p className="mt-4 type-lead text-[#404040] dark:text-[#A1A1AA] darkroom:text-[#DFBEBA]">
            Koma keeps your library fast, local, and calm—whether you are sorting 800 frames from a
            trip or managing multi-terabyte client archives across external SSDs.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <MagneticWrap strength={0.12}>
              <AppLink
                to="/reserve"
                onNavigate={onNavigate}
                className="inline-flex items-center justify-center rounded-full bg-[#141414] dark:bg-[#F4F4F5] darkroom:bg-[#EF4444] px-6 py-2.5 type-body-sm font-semibold text-white dark:text-[#141414] hover:bg-[#272A30] dark:hover:bg-white transition-colors shadow-sm"
              >
                Download Koma
              </AppLink>
            </MagneticWrap>
            <AppLink
              to="/help"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 type-body-sm font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] hover:opacity-75 transition-opacity"
            >
              <span>Read documentation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </PageHeaderStage>

      {/* Core Capabilities */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 py-16 sm:py-22">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {CAPABILITIES.map((cap, index) => (
            <MotionReveal
              key={cap.title}
              delay={index * 0.05}
              className="rounded-[24px] bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 p-6 sm:p-7 premium-bevel"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C49692]">
                  0{index + 1} · Local Engine
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] dark:bg-[#30D158]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                {cap.title}
              </h2>
              <p className="mt-2 type-body text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                {cap.detail}
              </p>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* Local Metadata Specimen Inspector with Smooth Crossfade & 2x Loupe */}
      {activeAsset && (
        <section className="mx-auto max-w-[1380px] px-3 sm:px-5 py-6">
          <MotionReveal className="rounded-[28px] bg-white dark:bg-[#15171C] darkroom:bg-[#160E0F] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/25 p-6 sm:p-10 specular-edge">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <h2 className="type-section text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                  What Koma reads from a single frame.
                </h2>
                <p className="type-body text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                  Every photo is analyzed locally on your device for EXIF camera data, dominant color tones,
                  lighting, and visual subjects—without writing proprietary sidecar clutter into your
                  folders.
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {sampleAssets.map((item) => {
                    const active = item.id === activeAsset.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectFrame(item.id)}
                        aria-pressed={active}
                        className={`relative aspect-[4/3] overflow-hidden rounded-[12px] transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#141414] dark:ring-white darkroom:ring-red-400 shadow-md'
                            : 'opacity-75 hover:opacity-100 ring-1 ring-black/[0.08] dark:ring-white/[0.1]'
                        }`}
                      >
                        <img loading="lazy" decoding="async"
                          src={item.src}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        {active && (
                          <motion.span
                            layoutId="product-specimen-ring"
                            transition={SPRING_TACTILE}
                            className="pointer-events-none absolute inset-0 rounded-[12px] ring-2 ring-inset ring-white/80"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-[20px] bg-[#FAF9F6] dark:bg-[#1C1F26] darkroom:bg-[#1E1214] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-6 relative bg-[#ECEBE6] dark:bg-[#111318] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeAsset.id}
                      src={activeAsset.src}
                      alt={activeAsset.title}
                      initial={{ opacity: 0.35, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35, scale: 0.99 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      onClick={() => onOpenLoupe(activeAsset.id)}
                      className="h-full w-full object-cover min-h-[260px] cursor-pointer"
                    />
                  </AnimatePresence>
                  <button
                    type="button"
                    onClick={() => onOpenLoupe(activeAsset.id)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-black transition-colors cursor-pointer"
                  >
                    <ScanEye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>2× EXIF Loupe</span>
                  </button>
                </div>

                <div className="sm:col-span-6 p-5 sm:p-6 space-y-4">
                  <div>
                    <p className="type-mono text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">
                      {activeAsset.originalFilename} · {activeAsset.indexedMs} ms
                    </p>
                    <h3 className="mt-1 type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                      {activeAsset.title}
                    </h3>
                    <p className="mt-1.5 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                      {activeAsset.caption}
                    </p>
                  </div>

                  <dl className="space-y-2 pt-3 border-t border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 type-caption">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Camera</dt>
                      <dd className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                        {activeAsset.camera.split('·')[0].trim()}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Exposure</dt>
                      <dd className="type-mono text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                        {activeAsset.focalLength} · {activeAsset.aperture} · {activeAsset.shutterSpeed}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Lighting</dt>
                      <dd className="text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                        {activeAsset.lighting}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-3 border-t border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20">
                    <p className="type-caption text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A] mb-2">
                      Extracted palette
                    </p>
                    <div className="flex items-center gap-2">
                      {activeAsset.colors.map((swatch) => (
                        <span
                          key={swatch.hex}
                          title={`${swatch.name} (${swatch.hex})`}
                          className="h-5 w-5 rounded-full border border-black/15 dark:border-white/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </section>
      )}

      {/* Supported Formats & System Requirements */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <MotionReveal className="lg:col-span-5">
            <h2 className="type-section text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
              Formats & system requirements.
            </h2>
            <p className="mt-3 type-body text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
              Koma decodes standard image formats alongside native camera RAW files directly
              from your memory cards and external drives.
            </p>

            <dl className="mt-6 space-y-3 pt-5 border-t border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 type-body-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Desktop</dt>
                <dd className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] text-right">
                  macOS 14+, Windows 10/11, Linux
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Acceleration</dt>
                <dd className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] text-right">
                  Apple Silicon, DirectML / NPU, CUDA, CPU
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Mobile</dt>
                <dd className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] text-right">
                  iOS 17+ &amp; Android 14+
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Index footprint</dt>
                <dd className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] tabular-nums">
                  ~250 MB per 10,000 photos
                </dd>
              </div>
            </dl>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7 space-y-5">
            {FORMAT_GROUPS.map((item) => (
              <div
                key={item.group}
                className="rounded-[18px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 p-5 premium-bevel"
              >
                <h3 className="type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                  {item.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                  {item.formats.map((fmt) => (
                    <li key={fmt} className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#4DA6EB]" aria-hidden="true" />
                      <span>{fmt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Local-First Comparison Table */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-4">
        <MotionReveal>
          <h2 className="type-section text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            How Koma differs from cloud photo libraries.
          </h2>

          <div className="mt-8 overflow-x-auto rounded-[20px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 premium-bevel">
            <table className="w-full text-left border-collapse type-body-sm">
              <thead>
                <tr className="border-b border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 bg-[#FAF9F6] dark:bg-[#1C1F26] darkroom:bg-[#211214]">
                  <th className="py-3.5 px-5 type-eyebrow text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">
                    Aspect
                  </th>
                  <th className="py-3.5 px-5 type-eyebrow text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                    Koma (Desktop &amp; Mobile)
                  </th>
                  <th className="py-3.5 px-5 type-eyebrow text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">
                    Cloud photo subscriptions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.07] dark:divide-white/[0.07] darkroom:divide-red-500/15">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-5 font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                      {row.koma}
                    </td>
                    <td className="py-4 px-5 text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                      {row.cloud}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}
