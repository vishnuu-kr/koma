# Koma — Landing Page & Early Access Showcase

**Koma** (コマ, *frame*) is a local-first AI photo organizer and visual asset manager for macOS Apple Silicon and iOS. This repository hosts the marketing landing page, interactive product demos, and Batch 01 Early Access waitlist.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans` + `JetBrains Mono`, including Safelight Darkroom theme)
- **Motion:** `motion/react`
- **Icons:** `lucide-react`
- **Deployment:** Vercel (SPA rewrites + immutable CDN caching in `vercel.json`)

---

## Project Structure

```text
koma/
├── public/
│   ├── gallery/             # 74 WebP-optimized real camera photos (koma_01.webp – koma_74.webp)
│   ├── brand-mark.png       # Brand mark & favicon
│   ├── device.webp          # Tight-cropped hardware frame for hero showcase
│   ├── _redirects           # Static host SPA fallback
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── App.tsx          # Root shell, lazy-loaded routes, global shortcuts & state
│   │   ├── main.tsx         # React entry point
│   │   └── router.ts        # Route definitions, path normalization & document meta sync
│   ├── components/
│   │   ├── effects/         # MotionPrimitives
│   │   ├── layout/          # Navbar, SiteFooter, PageHeaderStage, BrandMark, AppLink, ErrorBoundary
│   │   └── modals/          # ExifLoupeModal (2× optical loupe)
│   ├── features/
│   │   ├── landing/         # HeroSection, heroData, IntelligenceSection, SortingTheater,
│   │   │                    # AutoIndexShowcase, NaturalSearchSplit, FaqAndFooter
│   │   ├── showcase/        # assets.ts (74-photo EXIF catalog), assetEngine.ts, assetEngine.test.ts
│   │   └── help/            # helpData.ts, helpSearch.ts
│   ├── lib/                 # submissions.ts, validation.ts, shutterAudio.ts, siteLogic.test.ts
│   ├── pages/               # HomePage, ProductPage, ReservePage, HelpPage, AboutPage,
│   │                        # ContactPage, LegalPage, NotFoundPage
│   └── styles/
│       └── index.css        # Tailwind v4 theme tokens, typography & darkroom tokens
├── .env.example             # Optional local waitlist/contact endpoint variables
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run lint` | Run TypeScript type check (`tsc --noEmit`) |
| `npm test` | Run unit tests via Node native TypeScript runner |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |

---

## Waitlist & Contact Form Setup

Waitlist and contact submissions in `src/lib/submissions.ts` post JSON to:

- `VITE_WAITLIST_ENDPOINT`
- `VITE_CONTACT_ENDPOINT`

For **Google Apps Script** (`script.google.com`), requests automatically use `Content-Type: text/plain;charset=utf-8` with `mode: 'no-cors'` to bypass CORS preflight `OPTIONS` blocks while still delivering the JSON body to `e.postData.contents`.

For local testing, copy `.env.example` to `.env.local` and set your endpoint URLs. In production, configure them in **Vercel → Project Settings → Environment Variables**.

---

## Interactive Shortcuts

- **`I`** (or double-click any photo): Open the **2× EXIF Loupe** lightbox.
- **`Shift + D`** (or 5 rapid taps on the Koma logo): Toggle **Safelight Darkroom** mode.
