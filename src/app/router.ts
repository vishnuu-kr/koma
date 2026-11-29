export type RouteId =
  | 'home'
  | 'product'
  | 'reserve'
  | 'help'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refunds'
  | 'not-found';

export interface RouteMeta {
  id: RouteId;
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
}

export const ROUTES: Record<Exclude<RouteId, 'not-found'>, RouteMeta> = {
  home: {
    id: 'home',
    path: '/',
    title: 'Koma — Local-First AI Photo Sorter for Desktop & Mobile',
    description:
      'Drop messy camera rolls, trips, and shoots into Koma to auto-sort albums, stack blurry bursts, and curate your sharpest photos locally on your device.',
  },
  product: {
    id: 'product',
    path: '/product',
    title: 'Product & Technical Specs — Koma Visual Asset Manager',
    description:
      'Explore how Koma indexes RAW photography, design exports, and camera rolls locally across macOS, Windows, Linux, iOS, and Android with zero cloud lock-in.',
  },
  reserve: {
    id: 'reserve',
    path: '/reserve',
    title: 'Download Koma — 14-Day Free Local Trial',
    description:
      'Download Koma for macOS, Windows, or Linux with a free 14-day local trial, zero credit card required, and untouched original RAW and HEIC files.',
  },
  help: {
    id: 'help',
    path: '/help',
    title: 'Help Center & FAQ — Koma Support',
    description:
      'Search answers on local-first indexing, supported RAW formats, free trial details, privacy, getting started, and drive troubleshooting.',
  },
  about: {
    id: 'about',
    path: '/about',
    title: 'About Koma — Built for Calm, Local-First Photo Archives',
    description:
      'Why we built Koma (コマ): local-first software that respects your drive, your photography, and permanent ownership over monthly cloud subscriptions.',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    title: 'Contact & Support — Koma Studio',
    description:
      'Reach the Koma team for desktop or mobile trial questions, camera RAW format requests, studio licensing, or website feedback.',
  },
  privacy: {
    id: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy — Koma',
    description:
      'How Koma handles your website inquiries, downloads, and local-first photo library—with zero ad trackers and zero AI training on your archive.',
  },
  terms: {
    id: 'terms',
    path: '/terms',
    title: 'Terms of Service — Koma',
    description:
      'Plain-language terms governing Koma 14-day local trials, perpetual v1 software licensing, and your complete ownership of your creative files.',
  },
  refunds: {
    id: 'refunds',
    path: '/refunds',
    title: 'Refund & Cancellation Policy — Koma',
    description:
      'Try Koma free for 14 days with no card required, and receive an unconditional 30-day refund on any optional v1 license purchase.',
  },
};

export const NOT_FOUND_META: RouteMeta = {
  id: 'not-found',
  path: '/404',
  title: 'Page Not Found (404) — Koma',
  description:
    'The page you requested could not be found. Return to Koma to explore local-first visual search, product specs, or the Help Center.',
  noIndex: true,
};

export function normalizePathname(rawPathname: string): string {
  const cleaned = rawPathname.split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') return '/';
  const withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function resolveRoute(rawPathname: string): RouteMeta {
  const normalized = normalizePathname(rawPathname);
  const match = Object.values(ROUTES).find((route) => route.path === normalized);
  return match ?? NOT_FOUND_META;
}

export function applyDocumentMeta(meta: RouteMeta): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;

  const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);

  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${meta.id === 'not-found' ? window.location.pathname : meta.path}`
      : meta.path;

  setMetaTag('property', 'og:url', canonicalUrl);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  if (meta.noIndex) {
    setMetaTag('name', 'robots', 'noindex, nofollow');
  } else {
    const robotsEl = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.setAttribute('content', 'index, follow');
    }
  }
}
