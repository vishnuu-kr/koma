import { Monitor, Moon, Sun } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { BrandMark } from '@/components/layout/BrandMark';
import type { RouteId } from '@/app/router';
import type { AppearanceMode } from '@/app/App';

interface SiteFooterProps {
  currentRoute?: RouteId;
  appearance: AppearanceMode;
  onChangeAppearance: (mode: AppearanceMode) => void;
  onNavigate: (to: string) => void;
}

const AI_PROVIDERS = [
  {
    name: 'ChatGPT',
    href: 'https://chatgpt.com/?q=Tell+me+about+Koma+(koma-lime.vercel.app),+a+local-first+AI+photo+sorter+for+macOS,+Windows,+Linux,+and+mobile+with+one-time+pricing',
    color: 'text-[#10A37F]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 3.5a4.5 4.5 0 0 1 4.1 2.65 4.5 4.5 0 0 1 2.9 6.6 4.5 4.5 0 0 1-2.65 6.45 4.5 4.5 0 0 1-8.7 0A4.5 4.5 0 0 1 5 12.75a4.5 4.5 0 0 1 2.9-6.6A4.5 4.5 0 0 1 12 3.5Z" />
        <circle cx="12" cy="12" r="2.2" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    href: 'https://claude.ai/new?q=Summarize+Koma+(koma-lime.vercel.app),+a+local-first+AI+photo+sorter+and+burst+culling+app',
    color: 'text-[#D97757]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
      </svg>
    ),
  },
  {
    name: 'Perplexity',
    href: 'https://www.perplexity.ai/search?q=Koma+local-first+AI+photo+sorter+koma-lime.vercel.app',
    color: 'text-[#20B8CD]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18M6 7l6 5 6-5M6 17l6-5 6 5M5 7h14v10H5z" />
      </svg>
    ),
  },
  {
    name: 'AI Mode',
    href: 'https://www.google.com/search?udm=50&q=Koma+local-first+AI+photo+sorter+koma-lime.vercel.app',
    color: 'text-[#4285F4]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
        <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
      </svg>
    ),
  },
  {
    name: 'Grok',
    href: 'https://x.com/i/grok?text=Tell+me+about+Koma+(koma-lime.vercel.app),+a+local-first+AI+photo+sorter',
    color: 'text-[#52525B] dark:text-zinc-300',
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <path d="M7.5 16.5 17 7" />
      </svg>
    ),
  },
] as const;

const FOOTER_LINKS: Array<{ to: string; label: string }> = [
  { to: '/#intelligence', label: 'How it works' },
  { to: '/#indexing', label: 'Smart culling' },
  { to: '/#recall', label: 'Visual search' },
  { to: '/#compare', label: 'Compare' },
  { to: '/#waitlist', label: 'Pricing' },
  { to: '/product', label: 'Specs' },
  { to: '/help', label: 'Help' },
  { to: '/reserve', label: 'Download' },
  { to: '/about', label: 'About' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
  { to: '/refunds', label: 'Refunds' },
  { to: '/contact', label: 'Contact' },
];

function LaurelBranch({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 36 64"
      className={`h-11 w-6 text-[#525252] dark:text-zinc-400 darkroom:text-[#C49692] ${flip ? '-scale-x-100' : ''}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M27 57c-9-8-14.5-20.5-15-34.5-.2-5.5.8-10.5 2.4-14.5-3.4 4.2-5.4 10-5.4 16.4 0 14.3 6.2 27.2 15.8 34.8L27 57Z" opacity="0.45" />
      <ellipse cx="11.5" cy="12" rx="4.2" ry="2.2" transform="rotate(-35 11.5 12)" />
      <ellipse cx="8.5" cy="21" rx="4.5" ry="2.3" transform="rotate(-24 8.5 21)" />
      <ellipse cx="7.8" cy="30.5" rx="4.6" ry="2.3" transform="rotate(-12 7.8 30.5)" />
      <ellipse cx="9.6" cy="40" rx="4.6" ry="2.3" transform="rotate(6 9.6 40)" />
      <ellipse cx="14.2" cy="48.5" rx="4.5" ry="2.2" transform="rotate(24 14.2 48.5)" />
      <ellipse cx="16.5" cy="17.5" rx="3.8" ry="2" transform="rotate(30 16.5 17.5)" />
      <ellipse cx="15.2" cy="27" rx="3.9" ry="2" transform="rotate(36 15.2 27)" />
      <ellipse cx="16" cy="36.5" rx="3.9" ry="2" transform="rotate(42 16 36.5)" />
      <ellipse cx="19.5" cy="44.5" rx="3.8" ry="2" transform="rotate(52 19.5 44.5)" />
    </svg>
  );
}

export function SiteFooter({ appearance, onChangeAppearance, onNavigate }: SiteFooterProps) {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 bg-[#F3F2EE] dark:bg-[#09090B] darkroom:bg-[#0D0708] transition-colors duration-500">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 pt-10 sm:pt-12">
        {/* Top Bar: Ask AI about Koma */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/15">
          <p className="text-[13.5px] font-bold tracking-[-0.015em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
            Ask AI about Koma
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {AI_PROVIDERS.map((ai) => (
              <a
                key={ai.name}
                href={ai.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/85 dark:bg-[#131417] darkroom:bg-[#180C0D] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/25 px-3.5 py-1.5 text-[12px] font-semibold text-[#141414] dark:text-zinc-200 darkroom:text-[#F8EAE8] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-black/25 dark:hover:border-white/25 hover:bg-white dark:hover:bg-[#191B20] transition-all"
              >
                <span className={ai.color}>{ai.icon}</span>
                <span>{ai.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Middle Row: Brand + Tagline + Compact Appearance Switcher */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <AppLink
            to="/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2.5 text-[15.5px] font-bold tracking-[-0.02em] leading-none text-[#141414] dark:text-white darkroom:text-[#F8EAE8]"
          >
            <BrandMark size="sm" />
            <span className="font-[var(--font-display)]">Koma</span>
          </AppLink>

          <p className="text-[13px] text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
            Every photo roll, its own desk. Built for people who care about their archive.
          </p>

          <div
            role="group"
            aria-label="Appearance theme"
            className="inline-flex self-start md:self-auto items-center gap-0.5 rounded-xl bg-black/[0.05] dark:bg-[#131418] darkroom:bg-[#180C0D] p-1 border border-black/[0.07] dark:border-white/[0.1] darkroom:border-red-500/20"
          >
            {(
              [
                { id: 'system' as const, label: 'Auto appearance', Icon: Monitor },
                { id: 'light' as const, label: 'Light appearance', Icon: Sun },
                { id: 'dark' as const, label: 'Dark appearance', Icon: Moon },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = appearance === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-pressed={active}
                  onClick={() => onChangeAppearance(id)}
                  className={`inline-flex h-7 w-8 items-center justify-center rounded-lg transition-all cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#23252C] darkroom:bg-[#2B1215] text-[#141414] dark:text-white shadow-[0_1px_3px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'text-[#666666] dark:text-zinc-500 hover:text-[#141414] dark:hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Single-Row Horizontal Navigation Links */}
        <nav aria-label="Footer navigation" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[12.5px] font-medium text-[#525252] dark:text-zinc-400 darkroom:text-[#D5B2AE]">
          {FOOTER_LINKS.map((link) => (
            <AppLink
              key={link.to}
              to={link.to}
              onNavigate={onNavigate}
              className="hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white transition-colors"
            >
              {link.label}
            </AppLink>
          ))}
        </nav>

        {/* Centered Laurel Craft Crest */}
        <div className="mt-10 sm:mt-12 flex flex-col items-center justify-center gap-2 text-center">
          <div className="inline-flex items-center gap-2.5">
            <LaurelBranch />
            <div className="flex items-center gap-2 px-1">
              <BrandMark size="sm" />
              <div className="text-left leading-tight">
                <span className="block text-[9.5px] font-mono uppercase tracking-[0.08em] text-[#737373] dark:text-zinc-400 darkroom:text-[#C49692]">
                  100% On-Device
                </span>
                <span className="block text-[15px] font-bold tracking-[-0.02em] text-[#141414] dark:text-white darkroom:text-[#F8EAE8]">
                  Local-First
                </span>
              </div>
            </div>
            <LaurelBranch flip />
          </div>
          <p className="font-mono text-[10.5px] text-[#737373] dark:text-zinc-500 darkroom:text-[#B88985]">
            © 2026 Koma Studio · Press I for 2× loupe · Shift+D for safelight
          </p>
        </div>
      </div>

      {/* Giant Architectural Louvered Wordmark Bleeding Off Bottom Edge */}
      <div aria-hidden="true" className="mx-auto max-w-[1280px] px-3 sm:px-6 pt-5 sm:pt-7 select-none pointer-events-none">
        <svg
          viewBox="0 0 1200 265"
          className="block w-full h-auto translate-y-[12%]"
          role="presentation"
        >
          <defs>
            {/* Vertical scanline louvers */}
            <pattern id="koma-louver-pattern" width="7" height="10" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="3.3" height="10" fill="white" />
            </pattern>
            <mask id="koma-louver-mask">
              <rect width="1200" height="265" fill="url(#koma-louver-pattern)" />
            </mask>

            {/* Warm iridescent dusk spectrum across center letters */}
            <linearGradient id="koma-wordmark-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="22%" stopColor="currentColor" stopOpacity="0.26" />
              <stop offset="36%" stopColor="#9333EA" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#E11D48" stopOpacity="0.88" />
              <stop offset="64%" stopColor="#EA580C" stopOpacity="0.8" />
              <stop offset="78%" stopColor="currentColor" stopOpacity="0.26" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.22" />
            </linearGradient>

            {/* Vertical fade toward bottom bleed */}
            <linearGradient id="koma-wordmark-fade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="55%" stopColor="white" stopOpacity="0.85" />
              <stop offset="100%" stopColor="white" stopOpacity="0.16" />
            </linearGradient>
            <mask id="koma-fade-mask">
              <rect width="1200" height="265" fill="url(#koma-wordmark-fade)" />
            </mask>
          </defs>

          <g mask="url(#koma-fade-mask)" className="text-[#525252] dark:text-[#71717A] darkroom:text-[#B84A4A]">
            <g mask="url(#koma-louver-mask)">
              <text
                x="600"
                y="252"
                textAnchor="middle"
                fill="url(#koma-wordmark-spectrum)"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '335px',
                  letterSpacing: '-0.052em',
                }}
              >
                Koma
              </text>
            </g>
          </g>
        </svg>
      </div>
    </footer>
  );
}
