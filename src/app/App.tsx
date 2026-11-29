import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Flame, Volume2, VolumeX } from 'lucide-react';
import { INITIAL_ASSETS, type ScenarioId } from '@/features/showcase/assets';
import { applyDocumentMeta, resolveRoute } from '@/app/router';
import { playShutterClick } from '@/lib/shutterAudio';
import { submitReservationLead } from '@/lib/submissions';
import {
  generatePassCode,
  type PlatformEdition,
  type ReservationRecord,
} from '@/lib/validation';
import { Navbar } from '@/components/layout/Navbar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { EASE_EDITORIAL } from '@/components/effects/MotionPrimitives';
import { HomePage } from '@/pages/HomePage';

const ExifLoupeModal = lazy(() =>
  import('@/components/modals/ExifLoupeModal').then((m) => ({ default: m.ExifLoupeModal })),
);

const ProductPage = lazy(() =>
  import('@/pages/ProductPage').then((m) => ({ default: m.ProductPage })),
);
const ReservePage = lazy(() =>
  import('@/pages/ReservePage').then((m) => ({ default: m.ReservePage })),
);
const HelpPage = lazy(() =>
  import('@/pages/HelpPage').then((m) => ({ default: m.HelpPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const LegalPage = lazy(() =>
  import('@/pages/LegalPage').then((m) => ({ default: m.LegalPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

const RESERVATION_STORAGE_KEY = 'koma_founding_reservation_v1';
const DARKROOM_SESSION_KEY = 'koma_safelight_darkroom_v1';
const APPEARANCE_STORAGE_KEY = 'koma_appearance_v1';

export type AppearanceMode = 'light' | 'dark' | 'system';

function loadSavedAppearance(): AppearanceMode {
  try {
    const raw = window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

function loadSavedReservation(): ReservationRecord | null {
  try {
    const raw = window.localStorage.getItem(RESERVATION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ReservationRecord>;
    if (
      typeof parsed.email === 'string' &&
      typeof parsed.passCode === 'string' &&
      typeof parsed.platform === 'string'
    ) {
      const rawPlatform = String(parsed.platform);
      const normalizedPlatform: PlatformEdition =
        rawPlatform === 'desktop-only' || rawPlatform === 'mac-only'
          ? 'desktop-only'
          : 'desktop-mobile';
      return {
        email: parsed.email,
        platform: normalizedPlatform,
        passCode: parsed.passCode,
        reservedAt: parsed.reservedAt ?? new Date().toISOString(),
        coverAssetId: parsed.coverAssetId ?? INITIAL_ASSETS[0].id,
        journeyNote: parsed.journeyNote ?? 'Selected cover',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [reservation, setReservation] = useState<ReservationRecord | null>(() => loadSavedReservation());
  const [selectedFrameId, setSelectedFrameId] = useState<string>(
    () => loadSavedReservation()?.coverAssetId ?? INITIAL_ASSETS[0].id,
  );
  const [journeyNote, setJourneyNote] = useState<string>(
    () => loadSavedReservation()?.journeyNote ?? 'Selected cover',
  );
  const [activeScenarioId, setActiveScenarioId] = useState<ScenarioId>('trip');
  const [darkroomMode, setDarkroomMode] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(DARKROOM_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [appearance, setAppearance] = useState<AppearanceMode>(() => loadSavedAppearance());
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  );
  const [loupeAssetId, setLoupeAssetId] = useState<string | null>(null);
  const [hasLoadedLoupe, setHasLoadedLoupe] = useState<boolean>(false);
  const [shutterSoundOn, setShutterSoundOn] = useState<boolean>(true);
  const [darkroomTapHint, setDarkroomTapHint] = useState<string | null>(null);

  const mainRef = useRef<HTMLElement>(null);
  const logoTapCountRef = useRef(0);
  const logoTapTimerRef = useRef<number | null>(null);
  const scrollCancelRef = useRef<(() => void) | null>(null);

  const currentRoute = useMemo(() => resolveRoute(pathname), [pathname]);

  const selectedAsset = useMemo(
    () => INITIAL_ASSETS.find((asset) => asset.id === selectedFrameId) ?? INITIAL_ASSETS[0],
    [selectedFrameId],
  );

  // Sync root data-darkroom & data-theme attributes for Tailwind v4 variants
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemPrefersDark(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDarkTheme = !darkroomMode && (appearance === 'dark' || (appearance === 'system' && systemPrefersDark));

  useEffect(() => {
    document.documentElement.dataset.darkroom = darkroomMode ? 'true' : 'false';
    document.documentElement.dataset.theme = isDarkTheme ? 'dark' : 'light';
    const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        darkroomMode ? '#0D0909' : isDarkTheme ? '#09090B' : '#FAFAF7',
      );
    }
    try {
      window.sessionStorage.setItem(DARKROOM_SESSION_KEY, darkroomMode ? 'true' : 'false');
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, appearance);
    } catch {
      // Ignore storage errors gracefully
    }
  }, [darkroomMode, isDarkTheme, appearance]);

  // Keep browser title, meta description, canonical, and Open Graph tags synchronized per route
  useEffect(() => {
    applyDocumentMeta(currentRoute);
  }, [currentRoute]);

  const scrollToTargetWithRetry = useCallback((targetId: string) => {
    if (scrollCancelRef.current) {
      scrollCancelRef.current();
      scrollCancelRef.current = null;
    }

    let cancelled = false;
    let rafId = 0;
    let settleTimer = 0;
    const deadline = performance.now() + 1400;

    const scrollElIntoView = (el: HTMLElement, behavior: ScrollBehavior) => {
      const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - 88));
      window.scrollTo({ top, behavior });
    };

    const attempt = () => {
      if (cancelled) return;
      const el = document.getElementById(targetId);
      if (el) {
        scrollElIntoView(el, 'smooth');
        // Verify alignment after entrance animations & layout settle
        settleTimer = window.setTimeout(() => {
          if (cancelled) return;
          const settledEl = document.getElementById(targetId);
          if (!settledEl) return;
          const delta = Math.abs(settledEl.getBoundingClientRect().top - 88);
          if (delta > 64) {
            scrollElIntoView(settledEl, 'smooth');
          }
          scrollCancelRef.current = null;
        }, 420);
        return;
      }
      if (performance.now() < deadline) {
        rafId = window.requestAnimationFrame(attempt);
      } else {
        scrollCancelRef.current = null;
      }
    };

    rafId = window.requestAnimationFrame(attempt);
    scrollCancelRef.current = () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, []);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      if (window.location.hash) {
        scrollToTargetWithRetry(window.location.hash.slice(1));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTargetWithRetry]);

  const toggleDarkroom = useCallback(() => {
    setDarkroomMode((prev) => !prev);
    if (shutterSoundOn) {
      playShutterClick('safelight');
    }
  }, [shutterSoundOn]);

  const handleOpenLoupe = useCallback(
    (id: string) => {
      setHasLoadedLoupe(true);
      setLoupeAssetId(id);
      if (shutterSoundOn) {
        playShutterClick('shutter');
      }
    },
    [shutterSoundOn],
  );

  // Global keyboard Easter eggs: Shift+D toggles Red-Safelight Darkroom, I opens EXIF Loupe
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditing) return;

      if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleDarkroom();
      } else if (!e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'i') {
        if (!loupeAssetId) {
          e.preventDefault();
          handleOpenLoupe(selectedFrameId);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleDarkroom, handleOpenLoupe, loupeAssetId, selectedFrameId]);

  const handleBrandLogoTap = useCallback(() => {
    logoTapCountRef.current += 1;
    if (logoTapTimerRef.current) window.clearTimeout(logoTapTimerRef.current);

    if (logoTapCountRef.current >= 5) {
      logoTapCountRef.current = 0;
      setDarkroomTapHint(null);
      toggleDarkroom();
      return;
    }

    if (logoTapCountRef.current === 3) {
      setDarkroomTapHint(darkroomMode ? '2 more taps for daylight…' : '2 more taps for darkroom…');
    } else if (logoTapCountRef.current === 4) {
      setDarkroomTapHint(darkroomMode ? '1 more tap for daylight…' : '1 more tap for darkroom…');
    }

    logoTapTimerRef.current = window.setTimeout(() => {
      logoTapCountRef.current = 0;
      setDarkroomTapHint(null);
    }, 1800);
  }, [darkroomMode, toggleDarkroom]);

  useEffect(() => {
    return () => {
      if (logoTapTimerRef.current) window.clearTimeout(logoTapTimerRef.current);
      if (scrollCancelRef.current) scrollCancelRef.current();
    };
  }, []);

  const navigate = useCallback(
    (target: string) => {
      const [rawPath, rawHash] = target.split('#');
      const nextPath = rawPath || '/';
      const hash = rawHash ? `#${rawHash}` : '';
      const fullUrl = `${nextPath}${hash}`;

      const isSamePath = window.location.pathname === nextPath;

      if (!isSamePath) {
        window.history.pushState({}, '', fullUrl);
        setPathname(nextPath);
      } else if (hash) {
        window.history.replaceState({}, '', fullUrl);
      }

      if (hash) {
        scrollToTargetWithRetry(hash.slice(1));
      } else {
        if (scrollCancelRef.current) {
          scrollCancelRef.current();
          scrollCancelRef.current = null;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.setTimeout(() => {
          mainRef.current?.focus({ preventScroll: true });
        }, 60);
      }
    },
    [scrollToTargetWithRetry],
  );

  const handleSelectFrame = useCallback(
    (id: string, sourceNote: string) => {
      setSelectedFrameId(id);
      setJourneyNote(sourceNote);
      if (shutterSoundOn) {
        playShutterClick('soft');
      }
      setReservation((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, coverAssetId: id, journeyNote: sourceNote };
        try {
          window.localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors gracefully
        }
        return updated;
      });
    },
    [shutterSoundOn],
  );

  const handleReserve = useCallback(
    (email: string, platform: PlatformEdition): ReservationRecord => {
      const record: ReservationRecord = {
        email,
        platform,
        passCode: generatePassCode(email),
        reservedAt: new Date().toISOString(),
        coverAssetId: selectedFrameId,
        journeyNote: darkroomMode ? 'Safelight Darkroom cover' : journeyNote,
      };
      setReservation(record);
      try {
        window.localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage quota errors gracefully
      }
      void submitReservationLead({
        email: record.email,
        platform: record.platform,
        passCode: record.passCode,
        coverAssetId: record.coverAssetId,
      });
      return record;
    },
    [selectedFrameId, journeyNote, darkroomMode],
  );

  const handleCancelReservation = useCallback(() => {
    setReservation(null);
    try {
      window.localStorage.removeItem(RESERVATION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#FAFAF7] dark:bg-[#09090B] darkroom:bg-[#0D0909] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F6E9E7] transition-colors duration-500">
        <Navbar
          currentRoute={currentRoute.id}
          accentHex={selectedAsset.colors[0].hex}
          hasReservation={Boolean(reservation)}
          darkroomMode={darkroomMode}
          isDarkTheme={isDarkTheme}
          onToggleTheme={() => setAppearance(isDarkTheme ? 'light' : 'dark')}
          darkroomTapHint={darkroomTapHint}
          onBrandLogoTap={handleBrandLogoTap}
          onNavigate={navigate}
        />

        <main ref={mainRef} id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center">
                <span className="type-mono text-[#767676] darkroom:text-[#B88985]">Loading…</span>
              </div>
            }
          >
            <motion.div
              key={currentRoute.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className="will-change-transform"
            >
              {currentRoute.id === 'home' && (
                <HomePage
                  assets={INITIAL_ASSETS}
                  selectedAsset={selectedAsset}
                  selectedFrameId={selectedFrameId}
                  journeyNote={journeyNote}
                  activeScenarioId={activeScenarioId}
                  reservation={reservation}
                  darkroomMode={darkroomMode}
                  isDarkTheme={isDarkTheme}
                  onScenarioChange={setActiveScenarioId}
                  onSelectFrame={handleSelectFrame}
                  onOpenLoupe={handleOpenLoupe}
                  onReserve={handleReserve}
                  onNavigate={navigate}
                />
              )}

              {currentRoute.id === 'product' && (
                <ProductPage
                  assets={INITIAL_ASSETS}
                  selectedAsset={selectedAsset}
                  onSelectFrame={(id) => handleSelectFrame(id, 'Inspected on Product specs')}
                  onOpenLoupe={handleOpenLoupe}
                  onNavigate={navigate}
                />
              )}

              {currentRoute.id === 'reserve' && (
                <ReservePage
                  assets={INITIAL_ASSETS}
                  selectedAsset={selectedAsset}
                  journeyNote={journeyNote}
                  activeScenarioId={activeScenarioId}
                  reservation={reservation}
                  onSelectFrame={handleSelectFrame}
                  onReserve={handleReserve}
                  onCancelReservation={handleCancelReservation}
                  onNavigate={navigate}
                />
              )}

              {currentRoute.id === 'help' && <HelpPage onNavigate={navigate} />}

              {currentRoute.id === 'about' && (
                <AboutPage
                  assets={INITIAL_ASSETS}
                  featuredAsset={selectedAsset}
                  onSelectFrame={(id) => handleSelectFrame(id, 'Chosen from About filmstrip')}
                  onOpenLoupe={handleOpenLoupe}
                  onNavigate={navigate}
                />
              )}

              {currentRoute.id === 'contact' && <ContactPage onNavigate={navigate} />}

              {currentRoute.id === 'privacy' && (
                <LegalPage docType="privacy" onNavigate={navigate} />
              )}

              {currentRoute.id === 'terms' && (
                <LegalPage docType="terms" onNavigate={navigate} />
              )}

              {currentRoute.id === 'refunds' && (
                <LegalPage docType="refunds" onNavigate={navigate} />
              )}

              {currentRoute.id === 'not-found' && (
                <NotFoundPage requestedPath={pathname} onNavigate={navigate} />
              )}
            </motion.div>
          </Suspense>
        </main>

        <SiteFooter
          currentRoute={currentRoute.id}
          appearance={appearance}
          onChangeAppearance={setAppearance}
          onNavigate={navigate}
        />

        {/* Interactive Optical EXIF Loupe Lightbox (Double-click any photo or press I) */}
        {hasLoadedLoupe && (
          <Suspense fallback={null}>
            <ExifLoupeModal
              assets={INITIAL_ASSETS}
              activeAssetId={loupeAssetId}
              shutterSoundOn={shutterSoundOn}
              darkroomMode={darkroomMode}
              onToggleSound={() => setShutterSoundOn((prev) => !prev)}
              onStepAsset={(nextId) => {
                setLoupeAssetId(nextId);
                if (shutterSoundOn) playShutterClick('shutter');
              }}
              onSetCover={(id) => handleSelectFrame(id, 'Inspected in 2× EXIF Loupe')}
              onClose={() => setLoupeAssetId(null)}
            />
          </Suspense>
        )}

        {/* Subtle Bottom Viewport Progressive Blur Feather */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-12 sm:h-14"
        >
          <div className="progressive-blur-layer progressive-blur-bottom-1" />
          <div className="progressive-blur-layer progressive-blur-bottom-2" />
        </div>

        {/* Quiet Floating Safelight Darkroom Indicator Pill (Only visible when secret darkroom is active) */}
        <AnimatePresence>
          {darkroomMode && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full bg-[#1C0B0C]/95 backdrop-blur-md border border-red-500/35 px-3.5 py-2 text-[11.5px] font-medium text-red-100 shadow-[0_14px_38px_rgba(0,0,0,0.55)]"
            >
              <Flame className="h-3.5 w-3.5 text-red-400 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold">Safelight Darkroom</span>
              <button
                type="button"
                onClick={() => setShutterSoundOn((prev) => !prev)}
                aria-label={shutterSoundOn ? 'Mute shutter audio' : 'Unmute shutter audio'}
                className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-red-100 hover:bg-white/20 transition-colors cursor-pointer"
              >
                {shutterSoundOn ? (
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleDarkroom}
                className="ml-0.5 rounded-full bg-red-500/25 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-red-100 hover:bg-red-500/40 transition-colors cursor-pointer"
              >
                Exit · Shift+D
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
