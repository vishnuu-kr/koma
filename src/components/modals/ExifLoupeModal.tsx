import { useEffect, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  MapPin,
  ScanEye,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { VisualAsset } from '@/features/showcase/assets';
import { EASE_EDITORIAL } from '@/components/effects/MotionPrimitives';

interface ExifLoupeModalProps {
  assets: VisualAsset[];
  activeAssetId: string | null;
  shutterSoundOn: boolean;
  darkroomMode: boolean;
  onToggleSound: () => void;
  onStepAsset: (nextId: string) => void;
  onSetCover: (id: string) => void;
  onClose: () => void;
}

export function ExifLoupeModal({
  assets,
  activeAssetId,
  shutterSoundOn,
  darkroomMode,
  onToggleSound,
  onStepAsset,
  onSetCover,
  onClose,
}: ExifLoupeModalProps) {
  const [peekBurst, setPeekBurst] = useState(false);
  const [loupePoint, setLoupePoint] = useState<{ x: number; y: number } | null>(null);
  const [coverSaved, setCoverSaved] = useState(false);

  const asset = activeAssetId ? assets.find((item) => item.id === activeAssetId) ?? null : null;
  const currentIndex = asset ? assets.findIndex((item) => item.id === asset.id) : -1;

  useEffect(() => {
    setPeekBurst(false);
    setCoverSaved(false);
    setLoupePoint(null);
  }, [activeAssetId]);

  useEffect(() => {
    if (!asset) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && assets.length > 1) {
        const nextIdx = (currentIndex + 1) % assets.length;
        onStepAsset(assets[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && assets.length > 1) {
        const prevIdx = (currentIndex - 1 + assets.length) % assets.length;
        onStepAsset(assets[prevIdx].id);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [asset, assets, currentIndex, onClose, onStepAsset]);

  const handleStep = (delta: number) => {
    if (!asset || assets.length <= 1) return;
    const nextIdx = (currentIndex + delta + assets.length) % assets.length;
    onStepAsset(assets[nextIdx].id);
  };

  const handleImagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLoupePoint({ x, y });
  };

  const activeSrc =
    asset && peekBurst && asset.burstNearMissSrc ? asset.burstNearMissSrc : asset?.src ?? '';

  return (
    <AnimatePresence>
      {asset && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`2× EXIF optical loupe: ${asset.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 backdrop-blur-md p-2.5 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[1080px] max-h-[94dvh] overflow-hidden rounded-[20px] sm:rounded-[24px] border shadow-[0_36px_96px_rgba(0,0,0,0.55)] flex flex-col ${
              darkroomMode
                ? 'bg-[#170D0E] border-red-500/30 text-[#F8EAE8]'
                : 'bg-white dark:bg-[#141519] border-black/[0.12] dark:border-white/[0.12] text-[#141414] dark:text-[#F4F4F5]'
            }`}
          >
            {/* Window Top Bar */}
            <div
              className={`flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b ${
                darkroomMode
                  ? 'bg-[#1F1012] border-red-500/20'
                  : 'bg-[#FAF9F6] dark:bg-[#1A1B21] border-black/[0.07] dark:border-white/[0.08]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#141414] dark:bg-white darkroom:bg-red-500/25 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-white dark:text-[#141414] darkroom:text-white shrink-0">
                  <ScanEye className="h-3 w-3" aria-hidden="true" />
                  <span>2× Loupe</span>
                </span>
                <span className="font-mono text-[12px] text-[#666666] dark:text-zinc-400 darkroom:text-[#D5B2AE] truncate">
                  {asset.originalFilename}
                </span>
                <span className="hidden sm:inline text-[#A3A3A3] dark:text-zinc-600">·</span>
                <span className="hidden sm:inline text-[13px] font-bold truncate">
                  {asset.title}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={shutterSoundOn ? 'Mute shutter click' : 'Unmute shutter click'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.12] darkroom:border-red-500/25 bg-white dark:bg-white/[0.07] darkroom:bg-[#261416] text-[#141414] dark:text-zinc-200 hover:opacity-80 transition-opacity cursor-pointer"
                >
                  {shutterSoundOn ? (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                {assets.length > 1 && (
                  <div className="flex items-center gap-1 mx-1">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous photo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.12] darkroom:border-red-500/25 bg-white dark:bg-white/[0.07] darkroom:bg-[#261416] text-[#141414] dark:text-zinc-200 hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next photo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.12] darkroom:border-red-500/25 bg-white dark:bg-white/[0.07] darkroom:bg-[#261416] text-[#141414] dark:text-zinc-200 hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inspector"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.12] darkroom:border-red-500/25 bg-white dark:bg-white/[0.07] darkroom:bg-[#261416] text-[#141414] dark:text-zinc-200 hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body: Interactive 2× Magnifier Stage + EXIF Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 flex-1 overflow-y-auto">
              <div className="lg:col-span-8 bg-[#0E0F12] flex flex-col items-center justify-center p-3 sm:p-6 relative min-h-[210px] sm:min-h-[320px] select-none overflow-hidden">
                <div
                  onPointerMove={handleImagePointerMove}
                  onPointerLeave={() => setLoupePoint(null)}
                  className="relative inline-flex items-center justify-center max-w-full cursor-crosshair"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${asset.id}-${peekBurst ? 'burst' : 'keep'}`}
                      src={activeSrc}
                      alt={asset.title}
                      initial={{ opacity: 0.45, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.45, scale: 0.99 }}
                      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                      className="max-h-[58vh] w-auto max-w-full rounded-[12px] object-contain shadow-[0_18px_48px_rgba(0,0,0,0.55)]"
                    />
                  </AnimatePresence>

                  {/* Real-time 2× Optical Loupe Lens anchored accurately to the image box */}
                  {loupePoint && (
                    <div
                      aria-hidden="true"
                      style={{
                        left: `${loupePoint.x}%`,
                        top: `${loupePoint.y}%`,
                        backgroundImage: `url(${activeSrc})`,
                        backgroundPosition: `${loupePoint.x}% ${loupePoint.y}%`,
                        backgroundSize: '240%',
                        backgroundRepeat: 'no-repeat',
                      }}
                      className="pointer-events-none hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 h-36 w-36 rounded-full border-2 border-white/95 bg-[#0E0F12] shadow-[0_18px_46px_rgba(0,0,0,0.65)] ring-1 ring-black/45"
                    />
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  {asset.burstNearMissSrc && (
                    <button
                      type="button"
                      onClick={() => setPeekBurst((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {peekBurst ? 'Show sharpest kept frame' : 'Compare stacked burst duplicate'}
                      </span>
                    </button>
                  )}
                  <span className="font-mono text-[11px] text-white/65">
                    {peekBurst && asset.burstReason
                      ? `Folded reason: ${asset.burstReason}`
                      : `Sharpness ${asset.sharpnessScore}% · Hover photo for 2× optical loupe`}
                  </span>
                </div>
              </div>

              <div
                className={`lg:col-span-4 p-5 sm:p-6 border-t lg:border-t-0 lg:border-l space-y-5 flex flex-col justify-between ${
                  darkroomMode
                    ? 'bg-[#170D0E] border-red-500/20'
                    : 'bg-white dark:bg-[#141519] border-black/[0.08] dark:border-white/[0.08]'
                }`}
              >
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#666666] dark:text-zinc-400 darkroom:text-[#C99E9A]">
                      {asset.collection} · Indexed in {asset.indexedMs} ms
                    </p>
                    <h2 className="mt-1 text-[20px] font-extrabold tracking-[-0.025em]">
                      {asset.title}
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
                      {asset.caption}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-4 border-t border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 text-[12.5px]">
                    <div>
                      <dt className="text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A]">Camera</dt>
                      <dd className="mt-0.5 font-semibold">
                        {asset.camera.split('·')[0].trim()}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A]">Exposure</dt>
                      <dd className="mt-0.5 font-mono">
                        {asset.focalLength} · {asset.aperture} · {asset.shutterSpeed}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A]">ISO</dt>
                      <dd className="mt-0.5 font-mono">ISO {asset.iso}</dd>
                    </div>
                    <div>
                      <dt className="text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A]">File</dt>
                      <dd className="mt-0.5 font-mono">
                        {asset.dimensions} · {asset.fileSize}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A]">Location & Date</dt>
                      <dd className="mt-0.5 flex items-center gap-1.5 font-semibold">
                        <MapPin className="h-3.5 w-3.5 text-[#767676] dark:text-zinc-400" aria-hidden="true" />
                        <span>
                          {asset.location} · {asset.capturedAt}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20">
                    <p className="text-[12px] font-semibold text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A] mb-2.5">
                      Detected palette
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {asset.colors.map((swatch) => (
                        <div
                          key={swatch.hex}
                          className="flex items-center gap-2 rounded-lg border border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 bg-[#F7F6F2] dark:bg-white/[0.05] darkroom:bg-[#211214] px-2.5 py-1.5"
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/15 dark:border-white/20 shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-[12px] font-semibold truncate">{swatch.name}</p>
                            <p className="font-mono text-[10px] text-[#767676] dark:text-zinc-400 darkroom:text-[#C99E9A]">
                              {swatch.hex}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/20 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSetCover(asset.id);
                      setCoverSaved(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] dark:bg-white darkroom:bg-[#EF4444] px-4 py-2.5 text-[13px] font-semibold text-white dark:text-[#141414] darkroom:text-white hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {coverSaved && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{coverSaved ? 'Synced as Album Cover' : 'Carry as Album Cover'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
