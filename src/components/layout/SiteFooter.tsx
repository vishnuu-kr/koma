import { AppLink } from '@/components/layout/AppLink';
import { BrandMark } from '@/components/layout/BrandMark';
import type { RouteId } from '@/app/router';

interface SiteFooterProps {
  currentRoute?: RouteId;
  onNavigate: (to: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="relative z-10 border-t border-black/[0.08] darkroom:border-red-500/20 bg-[#F5F4F0] darkroom:bg-[#110A0B] transition-colors duration-500">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 pt-14 pb-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-black/[0.07] darkroom:border-red-500/15">
          <div className="md:col-span-5 space-y-3.5">
            <AppLink
              to="/"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5 text-[15.5px] font-bold tracking-[-0.02em] leading-none text-[#141414] darkroom:text-[#F8EAE8]"
            >
              <BrandMark size="sm" />
              <span className="font-[var(--font-display)]">Koma</span>
            </AppLink>
            <p className="max-w-[360px] text-[13.5px] leading-[1.6] text-[#525252] darkroom:text-[#D5B2AE]">
              コマ Koma means <em>frame</em> in Japanese. Local-first AI photo sorter for trips,
              weddings, and shoots—turning messy camera rolls into clean albums and ready-to-post
              sequences.
            </p>
            <p className="font-mono text-[11.5px] text-[#666666] darkroom:text-[#C99E9A]">
              macOS, Windows, Linux &amp; Mobile · Free 14-day local trial
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-7 text-[13.5px]">
            <div className="space-y-3">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#141414] darkroom:text-[#F8EAE8]">
                Product
              </h2>
              <ul className="space-y-2.5 text-[#525252] darkroom:text-[#D5B2AE]">
                <li>
                  <AppLink
                    to="/"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Overview
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/product"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Capabilities & Specs
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/#intelligence"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Live Auto-Sort Demo
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/reserve"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Download Koma
                  </AppLink>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#141414] darkroom:text-[#F8EAE8]">
                Support
              </h2>
              <ul className="space-y-2.5 text-[#525252] darkroom:text-[#D5B2AE]">
                <li>
                  <AppLink
                    to="/help"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Help Center & FAQ
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/help#getting-started"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Getting Started
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/contact"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Contact Support
                  </AppLink>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#141414] darkroom:text-[#F8EAE8]">
                Company & Legal
              </h2>
              <ul className="space-y-2.5 text-[#525252] darkroom:text-[#D5B2AE]">
                <li>
                  <AppLink
                    to="/about"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    About Koma
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/privacy"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/terms"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Terms of Service
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/refunds"
                    onNavigate={onNavigate}
                    className="hover:text-[#141414] darkroom:hover:text-white transition-colors"
                  >
                    Refund & Cancellation Policy
                  </AppLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12px] text-[#666666] darkroom:text-[#C99E9A]">
          <p>© 2026 Koma Studio. Built for people who care about their archive.</p>
          <p className="font-mono text-[11px]">
            Local-first · Press I for 2× EXIF loupe · Shift+D for safelight
          </p>
        </div>
      </div>
    </footer>
  );
}
