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
      'Ranked by eye-level sharpness, light & balance — double-click any frame for 2× EXIF loupe',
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
    statusHeadline: 'Sequenced crimson → amber maple → brick warmth → meadow green → steel sky',
    footerSummary: 'Harmonized by perceptual hue continuity so every frame flows effortlessly',
    metricText: '98% tonal flow',
    order: ['koma-01', 'koma-11', 'koma-14', 'koma-10', 'koma-09', 'koma-04', 'koma-15', 'koma-13'],
    topIds: ['koma-01', 'koma-11', 'koma-14', 'koma-10', 'koma-09', 'koma-04', 'koma-15', 'koma-13'],
    albumLabels: {
      'koma-01': 'Crimson',
      'koma-11': 'Burnt Maple',
      'koma-14': 'Sunlit Brick',
      'koma-10': 'Warm Stone',
      'koma-09': 'Arena Gold',
      'koma-04': 'Meadow',
      'koma-15': 'Sage Bokeh',
      'koma-13': 'Cerulean',
    },
  },
  {
    id: 'albums',
    label: 'Auto-Albums',
    statusHeadline: '4 story albums formed automatically — zero folder dragging',
    footerSummary: 'Street & Portraits · Wildlife & Field · Architecture · Botanical',
    metricText: '4 smart albums',
    order: ['koma-09', 'koma-10', 'koma-14', 'koma-13', 'koma-15', 'koma-04', 'koma-01', 'koma-11'],
    topIds: ['koma-09', 'koma-10', 'koma-14', 'koma-13', 'koma-15', 'koma-04', 'koma-01', 'koma-11'],
    albumLabels: {
      'koma-09': 'Album · Street',
      'koma-10': 'Album · Portrait',
      'koma-14': 'Album · Street',
      'koma-13': 'Album · Steel',
      'koma-15': 'Album · Wildlife',
      'koma-04': 'Album · Field',
      'koma-01': 'Album · Garden',
      'koma-11': 'Album · Autumn',
    },
  },
  {
    id: 'raw',
    label: 'Raw Roll',
    statusHeadline: '842 unsorted shots mixed across SD cards, ProRAW & camera rolls',
    footerSummary: 'Motion-blurred bursts, alternate takes & raw filenames before Koma steps in',
    metricText: '842 unsorted files',
    order: ['koma-14', 'koma-04', 'koma-15', 'koma-09', 'koma-10', 'koma-11', 'koma-01', 'koma-13'],
    topIds: [],
    albumLabels: {
      'koma-14': 'ProRAW',
      'koma-04': 'Unsorted',
      'koma-15': '400mm burst',
      'koma-09': '3× burst',
      'koma-10': 'Alternate take',
      'koma-11': 'RAW NEF',
      'koma-01': 'Unsorted',
      'koma-13': 'RAW RW2',
    },
  },
];

export const RAW_TILTS = [-1.4, 1.1, -1.0, 1.3, 1.0, -1.2, 0.9, -1.1];
