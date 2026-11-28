export type HeroSortModeId = 'raw' | 'picks' | 'color' | 'albums';

export interface HeroSortMode {
  id: HeroSortModeId;
  label: string;
  statusHeadline: string;
  footerSummary: string;
  metricText: string;
  order: string[];
  topIds: string[];
  albumLabels: Record<string, string>;
}

export const HERO_ASSET_IDS = [
  'koma-09',
  'koma-15',
  'koma-13',
  'koma-11',
  'koma-14',
  'koma-10',
  'koma-01',
  'koma-04',
];

export const SORT_MODES: HeroSortMode[] = [
  {
    id: 'picks',
    label: 'Best Picks',
    statusHeadline: '4 sharpest keepers promoted · 314 burst duplicates folded neatly',
    footerSummary:
      'Ranked by eye-level sharpness, golden light & balance — double-click any frame for 2× EXIF loupe',
    metricText: '4 keepers · 3.2 s',
    order: ['koma-09', 'koma-15', 'koma-13', 'koma-11', 'koma-14', 'koma-10', 'koma-01', 'koma-04'],
    topIds: ['koma-09', 'koma-15', 'koma-13', 'koma-11'],
    albumLabels: {
      'koma-09': 'Pick · 01',
      'koma-15': 'Pick · 02',
      'koma-13': 'Pick · 03',
      'koma-11': 'Pick · 04',
      'koma-14': 'Stacked · 3×',
      'koma-10': 'Stacked · 5×',
      'koma-01': 'Stacked · 2×',
      'koma-04': 'Stacked · 4×',
    },
  },
  {
    id: 'color',
    label: 'Color Flow',
    statusHeadline: 'Sequenced terracotta → cedar gold → fairy twilight → bamboo jade → indigo',
    footerSummary: 'Harmonized by perceptual hue continuity so every frame flows effortlessly',
    metricText: '98% tonal flow',
    order: ['koma-01', 'koma-09', 'koma-11', 'koma-10', 'koma-15', 'koma-04', 'koma-13', 'koma-14'],
    topIds: ['koma-01', 'koma-09', 'koma-11', 'koma-10', 'koma-15', 'koma-04', 'koma-13', 'koma-14'],
    albumLabels: {
      'koma-01': 'Terracotta',
      'koma-09': 'Warm Cedar',
      'koma-11': 'Champagne',
      'koma-10': 'Taper Gold',
      'koma-15': 'Fairy Dusk',
      'koma-04': 'Matcha Cafe',
      'koma-13': 'Bamboo Jade',
      'koma-14': 'Indigo Noren',
    },
  },
  {
    id: 'albums',
    label: 'Auto-Albums',
    statusHeadline: '4 story albums formed automatically — zero folder dragging',
    footerSummary: 'Kyoto Diary · Tuscan Wedding · Warm Architecture · Morning Table',
    metricText: '4 smart albums',
    order: ['koma-09', 'koma-13', 'koma-14', 'koma-15', 'koma-10', 'koma-11', 'koma-01', 'koma-04'],
    topIds: ['koma-09', 'koma-13', 'koma-14', 'koma-15', 'koma-10', 'koma-11', 'koma-01', 'koma-04'],
    albumLabels: {
      'koma-09': 'Album · Kyoto',
      'koma-13': 'Album · Kyoto',
      'koma-14': 'Album · Kyoto',
      'koma-15': 'Album · Wedding',
      'koma-10': 'Album · Wedding',
      'koma-11': 'Album · Wedding',
      'koma-01': 'Album · Warmth',
      'koma-04': 'Album · Table',
    },
  },
  {
    id: 'raw',
    label: 'Raw Roll',
    statusHeadline: '842 unsorted shots mixed across 3 SD cards & iPhone roll',
    footerSummary: 'Blurred walking bursts, off-angle toasts & raw filenames before Koma steps in',
    metricText: '842 unsorted files',
    order: ['koma-14', 'koma-04', 'koma-15', 'koma-09', 'koma-10', 'koma-11', 'koma-01', 'koma-13'],
    topIds: [],
    albumLabels: {
      'koma-14': 'Motion blur',
      'koma-04': 'Unsorted',
      'koma-15': 'Soft burst',
      'koma-09': 'Shaky 1/15s',
      'koma-10': '6× burst',
      'koma-11': 'Off-angle',
      'koma-01': 'Unsorted',
      'koma-13': '3× burst',
    },
  },
];

export const RAW_TILTS = [-1.4, 1.1, -1.0, 1.3, 1.0, -1.2, 0.9, -1.1];
