import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Check, Menu, X } from 'lucide-react';
import { EASE_EDITORIAL, SPRING_TACTILE } from '@/components/effects/MotionPrimitives';
import { BrandMark } from '@/components/layout/BrandMark';
import { AppLink } from '@/components/layout/AppLink';
import type { RouteId } from '@/app/router';

interface NavbarProps {
  currentRoute: RouteId;
  accentHex: string;
  hasReservation: boolean;
  darkroomMode: boolean;
  darkroomTapHint: string | null;
  onBrandLogoTap: () => void;
  onNavigate: (to: string) => void;
}

const NAV_LINKS: Array<{ to: string; id: RouteId; label: string }> = [
  { to: '/product', id: 'product', label: 'Product' },
  { to: '/help', id: 'help', label: 'Help' },
  { to: '/about', id: 'about', label: 'About' },
  { to: '/contact', id: 'contact', label: 'Contact' },
];

export function Navbar({
  currentRoute,
  accentHex,
  hasReservation,
  darkroomMode,
  darkroomTapHint,
  onBrandLogoTap,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu when route changes or Escape is pressed
  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#141414] focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className={`fixed inset-x-0 z-40 px-3 sm:px-4 pointer-events-none transition-[top] duration-300 ${
          scrolled ? 'top-3 sm:top-4' : 'top-3.5 sm:top-7'
        }`}
      >
        <div className="relative mx-auto max-w-[860px] pointer-events-auto">
          <nav
            aria-label="Primary"
            className={`relative overflow-hidden flex items-center justify-between gap-3 sm:gap-6 md:gap-8 rounded-full backdrop-blur-xl px-3 sm:px-3.5 py-1.5 sm:py-2 transition-all duration-300 ${
              darkroomMode
                ? 'bg-[#1A0D0E]/92 border border-red-500/25 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
                : scrolled
                  ? 'bg-white/95 border border-black/[0.09] shadow-[0_14px_40px_rgba(17,17,17,0.11)] ring-1 ring-inset ring-white/85'
                  : 'bg-white/88 border border-white/80 shadow-[0_10px_32px_rgba(24,72,120,0.12)] ring-1 ring-inset ring-white/80'
            }`}
          >
            {/* Zone 1: Brand wordmark (5 rapid clicks unlock Red-Safelight Darkroom Easter Egg) */}
            <AppLink
              to="/"
              onNavigate={(to) => {
                onBrandLogoTap();
                if (currentRoute !== 'home') {
                  onNavigate(to);
                }
              }}
              aria-current={currentRoute === 'home' ? 'page' : undefined}
              className={`group flex items-center gap-2.5 pl-1 text-[15px] font-bold tracking-[-0.02em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 rounded-full transition-colors ${
                darkroomMode
                  ? 'text-[#F8EAE8] focus-visible:ring-red-400'
                  : 'text-[#141414] focus-visible:ring-[#141414]'
              }`}
            >
              <BrandMark
                size="md"
                className={`shadow-[0_2px_8px_rgba(20,20,20,0.22)] group-hover:scale-105 transition-transform duration-200 ${
                  darkroomMode ? 'ring-1 ring-red-400/50' : ''
                }`}
              />
              <span className="font-[var(--font-display)]">Koma</span>
            </AppLink>

            {/* Zone 2: 4 clean single-line navigation links */}
            <div className="hidden md:flex items-center gap-7 text-[13.5px] font-medium">
              {NAV_LINKS.map((link) => {
                const isActive = currentRoute === link.id;
                return (
                  <AppLink
                    key={link.to}
                    to={link.to}
                    onNavigate={onNavigate}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
                      darkroomMode
                        ? isActive
                          ? 'font-semibold text-[#F8EAE8] focus-visible:ring-red-400'
                          : 'text-[#D3AEAA] hover:text-white focus-visible:ring-red-400'
                        : isActive
                          ? 'font-semibold text-[#141414] focus-visible:ring-[#141414]'
                          : 'text-[#525252] hover:text-[#141414] focus-visible:ring-[#141414]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={SPRING_TACTILE}
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full ${
                          darkroomMode ? 'bg-red-400' : 'bg-[#141414]'
                        }`}
                      />
                    )}
                  </AppLink>
                );
              })}
            </div>

            {/* Zone 3: Single primary ownership CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <AppLink
                to="/reserve"
                onNavigate={onNavigate}
                aria-current={currentRoute === 'reserve' ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4.5 py-2 text-[12.5px] sm:text-[13px] font-semibold active:scale-[0.97] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  darkroomMode
                    ? 'bg-[#EF4444] text-white shadow-[0_4px_16px_rgba(220,38,38,0.35)] hover:bg-[#DC2626] focus-visible:ring-red-400'
                    : 'bg-[#141414] text-white shadow-[0_4px_14px_rgba(20,20,20,0.2),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#262626] hover:shadow-[0_8px_20px_rgba(20,20,20,0.26)] focus-visible:ring-[#141414]'
                }`}
              >
                {hasReservation && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{hasReservation ? 'Spot Reserved' : 'Join Waitlist'}</span>
              </AppLink>
              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileOpen((prev) => !prev)}
                className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                  darkroomMode
                    ? 'text-[#F8EAE8] hover:bg-white/10 focus-visible:ring-red-400'
                    : 'text-[#141414] hover:bg-black/5 focus-visible:ring-[#141414]'
                }`}
              >
                {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>

            {/* Subtle accent-tinted scroll progress hairline */}
            <motion.span
              aria-hidden="true"
              style={{
                scaleX: smoothProgress,
                transformOrigin: '0% 50%',
                backgroundColor: darkroomMode ? '#EF4444' : accentHex,
              }}
              className="pointer-events-none absolute bottom-0 inset-x-5 h-[2px] opacity-65 transition-colors duration-500"
            />
          </nav>

          {/* Whisper-quiet Darkroom Easter Egg tap progress tooltip */}
          <AnimatePresence>
            {darkroomTapHint && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute left-4 top-full mt-2 rounded-full bg-[#141414] px-3 py-1 font-mono text-[10.5px] font-semibold text-white shadow-lg border border-white/10"
              >
                {darkroomTapHint}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className={`mt-2 rounded-2xl backdrop-blur-xl border p-2.5 md:hidden flex flex-col gap-0.5 transition-colors ${
                  darkroomMode
                    ? 'bg-[#1A0D0E]/96 border-red-500/25 shadow-[0_18px_48px_rgba(0,0,0,0.55)]'
                    : 'bg-white/96 border-black/[0.08] shadow-[0_18px_48px_rgba(17,17,17,0.14)]'
                }`}
              >
                <AppLink
                  to="/"
                  onNavigate={onNavigate}
                  aria-current={currentRoute === 'home' ? 'page' : undefined}
                  className={`rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                    darkroomMode
                      ? currentRoute === 'home'
                        ? 'bg-red-500/15 font-semibold text-[#FCECEB]'
                        : 'text-[#E5B8B4] hover:bg-white/[0.06]'
                      : currentRoute === 'home'
                        ? 'bg-[#F4F3EE] font-semibold text-[#141414]'
                        : 'text-[#262626] hover:bg-black/[0.04]'
                  }`}
                >
                  Overview
                </AppLink>
                {NAV_LINKS.map((item) => {
                  const isActive = currentRoute === item.id;
                  return (
                    <AppLink
                      key={item.to}
                      to={item.to}
                      onNavigate={onNavigate}
                      aria-current={isActive ? 'page' : undefined}
                      className={`rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                        darkroomMode
                          ? isActive
                            ? 'bg-red-500/15 font-semibold text-[#FCECEB]'
                            : 'text-[#E5B8B4] hover:bg-white/[0.06]'
                          : isActive
                            ? 'bg-[#F4F3EE] font-semibold text-[#141414]'
                            : 'text-[#262626] hover:bg-black/[0.04]'
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  );
                })}
                <div
                  className={`mt-1 pt-2 border-t ${
                    darkroomMode ? 'border-red-500/20' : 'border-black/[0.07]'
                  }`}
                >
                  <AppLink
                    to="/reserve"
                    onNavigate={onNavigate}
                    className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[14.5px] font-semibold text-white transition-colors ${
                      darkroomMode
                        ? 'bg-[#EF4444] hover:bg-[#DC2626]'
                        : 'bg-[#141414] hover:bg-[#262626]'
                    }`}
                  >
                    {hasReservation ? 'Open Mac Download' : 'Download for Mac'}
                  </AppLink>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
