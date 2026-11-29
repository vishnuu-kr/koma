export type HelpCategory =
  | 'All'
  | 'Getting Started'
  | 'Indexing & Search'
  | 'Privacy & Storage'
  | 'Trial & Ownership'
  | 'Troubleshooting';

export interface HelpArticle {
  id: string;
  category: Exclude<HelpCategory, 'All'>;
  question: string;
  summary: string;
  answer: string[];
  keywords: string[];
  relatedRoute?: { label: string; to: string };
}

export const HELP_CATEGORIES: HelpCategory[] = [
  'All',
  'Getting Started',
  'Indexing & Search',
  'Privacy & Storage',
  'Trial & Ownership',
  'Troubleshooting',
];

export const GETTING_STARTED_STEPS = [
  {
    step: '01',
    title: 'Point Koma at existing folders',
    detail:
      'Add your external SSD, Pictures folder, SD card dumps, or Figma export directory. Koma indexes files in place and never moves, renames, or locks your originals.',
  },
  {
    step: '02',
    title: 'Let on-device indexing run once',
    detail:
      'On-device neural engines and GPUs decode subjects, lighting, scene descriptions, text OCR, and perceptual color channels silently in the background.',
  },
  {
    step: '03',
    title: 'Search how you actually remember',
    detail:
      'Type natural phrases like "rainy lanterns at dusk", pick a dominant color swatch, or click any photograph to surface its visual siblings.',
  },
  {
    step: '04',
    title: 'Curate bursts and export clean sequences',
    detail:
      'Review auto-stacked bursts, drag your favorite frame to Cover · 01, and export ready-to-share sequences without touching the original RAW files.',
  },
] as const;

export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'no-renaming-needed',
    category: 'Getting Started',
    question: 'Do I have to rename files or reorganize folders before importing?',
    summary: 'No. Koma reads your existing folders non-destructively in place.',
    answer: [
      'Never. Point Koma at any messy drive, SD card archive, Figma export folder, or camera roll. Your original folder hierarchy and filenames stay untouched on disk.',
      'Koma builds a lightweight local semantic index beside your archive so you can keep working with Finder, Lightroom, Capture One, or Figma without breaking file links.',
    ],
    keywords: ['import', 'folders', 'rename', 'non-destructive', 'finder', 'lightroom'],
    relatedRoute: { label: 'Inspect technical specifications', to: '/product' },
  },
  {
    id: 'system-requirements',
    category: 'Getting Started',
    question: 'Which desktop and mobile devices are supported at launch?',
    summary: 'macOS 14+, Windows 10/11, Linux, iOS 17+, and Android 14+.',
    answer: [
      'Koma v1 runs natively across macOS 14+ (Apple Silicon & Intel), Windows 10/11 (64-bit with DirectML/NPU acceleration), Linux (AppImage/Flatpak), iOS 17+ (iPhone & iPad), and Android 14+.',
      'Using on-device neural engines and GPU acceleration allows Koma to run semantic vision, perceptual color extraction, and text OCR completely offline without draining battery or requiring a cloud GPU subscription.',
    ],
    keywords: ['macos', 'ios', 'apple silicon', 'm1', 'm2', 'm3', 'm4', 'iphone', 'ipad', 'windows', 'requirements'],
    relatedRoute: { label: 'View full system specs', to: '/product' },
  },
  {
    id: 'external-drives',
    category: 'Getting Started',
    question: 'Can Koma index photos stored on external SSDs or NAS drives?',
    summary: 'Yes—and previews stay searchable even when the drive is unplugged.',
    answer: [
      'Yes. You can attach one or multiple external SSDs or mounted network volumes. Koma stores compact visual previews and semantic embeddings locally on your Mac.',
      'Even when an external drive is unplugged, you can still search across your entire archive by natural language or color. Reconnect the drive whenever you need to export the full-resolution RAW file.',
    ],
    keywords: ['external drive', 'ssd', 'nas', 'offline', 'unplugged', 'storage'],
  },
  {
    id: 'how-natural-search-works',
    category: 'Indexing & Search',
    question: 'How does natural language search actually find my images?',
    summary: 'On-device semantic embeddings combined with perceptual color and lighting channels.',
    answer: [
      'Traditional tools only match exact filenames or manually typed keywords. Koma computes a multi-modal visual representation of each frame locally—capturing objects, atmosphere, lighting direction, composition, and readable text.',
      'When you type "iced matcha on an oak table" or "moody dark ocean cliffs in fog", Koma ranks frames by combined semantic relevance and tonal alignment in milliseconds.',
    ],
    keywords: ['natural language', 'ai search', 'semantic', 'captions', 'objects', 'lighting'],
    relatedRoute: { label: 'Try local photo search', to: '/#search' },
  },
  {
    id: 'supported-formats',
    category: 'Indexing & Search',
    question: 'What camera RAW files and design formats are supported?',
    summary: 'Apple ProRAW, Sony ARW, Canon CR3, Nikon NEF, Fujifilm RAF, Adobe DNG, plus HEIC, PNG, JPEG, WebP, TIFF, and SVG.',
    answer: [
      'Koma natively decodes standard and studio formats: JPEG, PNG, WebP, HEIC, TIFF, and SVG—alongside major camera RAW formats including Apple ProRAW, Sony ARW, Canon CR3/CR2, Nikon NEF, Fujifilm RAF, Leica/Adobe DNG, and Hasselblad 3FR.',
      'Screenshots and UI exports also run through on-device optical character recognition (OCR), letting you search text visible inside slides, receipts, or interface mockups.',
    ],
    keywords: ['raw', 'proraw', 'arw', 'cr3', 'nef', 'raf', 'dng', 'heic', 'tiff', 'svg', 'webp', 'ocr', 'formats'],
    relatedRoute: { label: 'See full format matrix', to: '/product' },
  },
  {
    id: 'burst-stacking',
    category: 'Indexing & Search',
    question: 'How does automatic burst stacking choose the cover frame?',
    summary: 'Koma detects near-duplicate sequences and promotes the sharpest, cleanest exposure non-destructively.',
    answer: [
      'When you shoot multiple frames within seconds or keep iterative crops, Koma groups them into a single clean stack and promotes the sharpest, best-exposed frame to the front.',
      'No files are ever deleted automatically. You can fan open any stack with one click, pick a different cover frame, or drag frames into your preferred order.',
    ],
    keywords: ['burst', 'duplicates', 'stacks', 'sharpest', 'cover', 'auto sort', 'carousel'],
    relatedRoute: { label: 'Compare burst stacking', to: '/#culling' },
  },
  {
    id: 'color-spectrum-search',
    category: 'Indexing & Search',
    question: 'How is Koma’s color search different from basic RGB filters?',
    summary: 'Koma measures perceptual color proximity and palette balance rather than exact pixel hex matches.',
    answer: [
      'Basic RGB matching fails when warm light shifts a hue slightly. Koma extracts the top four dominant inks from each photograph and computes perceptual distance in color space.',
      'This lets art directors and photographers pull harmonious spreads—such as terracotta architecture paired with golden desert light—or match a brand hex code directly.',
    ],
    keywords: ['color', 'palette', 'hex', 'swatch', 'perceptual', 'brand'],
  },
  {
    id: 'where-photos-live',
    category: 'Privacy & Storage',
    question: 'Where do my photos live—on my device or in someone else’s cloud?',
    summary: '100% on your device and drives. Zero forced uploads and zero AI training.',
    answer: [
      'Your photographs remain exclusively on your Mac, iPhone, iPad, or external drives. Koma does not require uploading your archive to remote servers to index or search it.',
      'We never train AI models on your photographs, never sell metadata, and never hold your archive hostage behind a monthly cloud storage bill.',
    ],
    keywords: ['privacy', 'cloud', 'local', 'offline', 'ai training', 'security', 'data'],
    relatedRoute: { label: 'Read full Privacy Policy', to: '/privacy' },
  },
  {
    id: 'index-disk-footprint',
    category: 'Privacy & Storage',
    question: 'How much disk space does the local Koma index use?',
    summary: 'Typically under 1.5% of your archive size—around 250 MB for 10,000 photos.',
    answer: [
      'Koma stores compact semantic vectors, color histograms, and fast thumbnail caches rather than duplicating your original multi-megabyte RAW files.',
      'For a typical 10,000-photo library (often 80–200 GB of RAW and HEIC files), the Koma index uses roughly 200–350 MB of local storage and can be cleared or rebuilt at any time.',
    ],
    keywords: ['disk space', 'storage', 'footprint', 'cache', 'index size', 'mb', 'gb'],
  },
  {
    id: 'one-time-vs-subscription',
    category: 'Trial & Ownership',
    question: 'Is Koma a monthly subscription or can I own it outright?',
    summary: 'Start with a free 14-day local trial, then own Koma v1 outright with zero monthly subscriptions.',
    answer: [
      'You own it outright—no recurring subscriptions ever. Every download includes a full-featured 14-day local trial on your real folders and SD cards with zero credit card required.',
      'If Koma earns its place in your workflow, unlock perpetual v1 ownership once across your desktop and mobile devices, including every v1.x feature and maintenance update. Because indexing runs on your own hardware rather than rented cloud GPUs, we don’t charge a monthly toll to search your own memories.',
    ],
    keywords: ['price', 'pricing', 'cost', 'subscription', 'one-time', 'trial', 'license', 'own'],
    relatedRoute: { label: 'Download Koma for Mac', to: '/reserve' },
  },
  {
    id: 'how-reservation-works',
    category: 'Trial & Ownership',
    question: 'Do I need a credit card or account to start the 14-day trial?',
    summary: 'No card and no account required—request your download link and sort locally right away.',
    answer: [
      'No payment, credit card, or cloud account is required to try Koma. Enter your email to receive your private desktop or mobile download link and invite code.',
      'Test Koma on your toughest trips, wedding shoots, or RAW archives completely offline for 14 days. You only ever unlock a perpetual license if and when you choose to keep using it.',
    ],
    keywords: ['charged', 'payment', 'card', 'trial', 'download', 'account', 'free'],
    relatedRoute: { label: 'Read Refund & Cancellation Policy', to: '/refunds' },
  },
  {
    id: 'refund-guarantee',
    category: 'Trial & Ownership',
    question: 'What is your refund and cancellation policy?',
    summary: 'Zero obligation during your 14-day trial, plus a 30-day unconditional refund guarantee after purchase.',
    answer: [
      'Your 14-day local trial carries zero financial obligation and never auto-bills when it ends.',
      'If you choose to unlock a perpetual v1 license, you also have 30 full days to keep testing Koma on your drives and shoots. If it doesn’t save you hours, write to us and we will issue a full 100% refund.',
    ],
    keywords: ['refund', 'cancel', 'guarantee', '30-day', 'money back'],
    relatedRoute: { label: 'View Refund Policy', to: '/refunds' },
  },
  {
    id: 'troubleshoot-slow-first-index',
    category: 'Troubleshooting',
    question: 'My library has 50,000+ RAW files—how long will initial indexing take?',
    summary: 'Initial indexing runs quietly in the background and makes newly indexed frames searchable immediately.',
    answer: [
      'Koma streams results as it indexes, so you can begin searching within the first minute even on huge archives. On modern desktop hardware, indexing typically processes 20–45 frames per second depending on RAW resolution and drive speed.',
      'If your Mac is on battery power, Koma automatically throttles background indexing to preserve battery life and resumes full speed when plugged in.',
    ],
    keywords: ['slow', 'indexing', 'battery', '50000', 'performance', 'speed', 'large library'],
  },
  {
    id: 'troubleshoot-raw-camera-missing',
    category: 'Troubleshooting',
    question: 'What if my camera’s newest RAW format isn’t decoding yet?',
    summary: 'Koma leverages Apple RAW decoding plus our own fallback previews—and you can request any camera model directly.',
    answer: [
      'Koma supports every major camera body’s native RAW format plus embedded high-resolution JPEG previews inside newer RAW containers, so even newly released bodies remain immediately indexable.',
      'If you shoot on a specialized medium-format or newly released body and want confirmed native decoding in Koma v1, send us your camera model via the Contact form.',
    ],
    keywords: ['camera', 'missing raw', 'decode', 'medium format', 'support', 'new camera'],
    relatedRoute: { label: 'Request a camera format', to: '/contact' },
  },
];

export const TROUBLESHOOTING_CHECKS = [
  {
    title: 'External drive showing offline previews',
    fix: 'Reconnect the volume via USB-C/Thunderbolt; Koma automatically relinks original file paths without re-indexing.',
  },
  {
    title: 'Want to exclude screenshots or work folders',
    fix: 'Add any folder to Koma’s Ignore List in Preferences so sensitive or temporary directories stay completely unindexed.',
  },
  {
    title: 'Moving your photo library to a larger SSD',
    fix: 'Copy your folder to the new drive and point Koma to the new root path—checksum matching preserves all collections and stacks.',
  },
] as const;
