export type AssetCategory =
  | 'Architecture'
  | 'Product'
  | 'Landscape'
  | 'Editorial'
  | 'Street'
  | 'Botanical';

export interface AssetColor {
  hex: string;
  name: string;
}

export type ScenarioId = 'trip' | 'event' | 'shoot';

export interface OpticalPin {
  label: string;
  detail: string;
  x: number;
  y: number;
}

export interface VisualAsset {
  id: string;
  title: string;
  originalFilename: string;
  src: string;
  category: AssetCategory;
  caption: string;
  objects: string[];
  lighting: string;
  mood: string[];
  colors: AssetColor[];
  colorFamilies: string[];
  dimensions: string;
  fileSize: string;
  camera: string;
  focalLength: string;
  aperture: string;
  shutterSpeed: string;
  iso: number;
  location: string;
  sharpnessScore: number;
  capturedAt: string;
  indexedMs: number;
  collection: string;
  opticalPins: OpticalPin[];
  burstNearMissSrc?: string;
  burstReason?: string;
  isUserUpload?: boolean;
}

export const BURST_NEAR_MISS_ASSETS = {
  kyoto: '/src/assets/images/burst_kyoto_nearmiss_1795175397617.jpg',
  wedding: '/src/assets/images/burst_wedding_nearmiss_1795175397826.jpg',
} as const;

export const SCENARIO_META: Record<
  ScenarioId,
  {
    label: string;
    shortTitle: string;
    timeSaved: string;
    reclaimedLine: string;
  }
> = {
  trip: {
    label: 'Trip → Instagram',
    shortTitle: 'Kyoto & Coast Trip',
    timeSaved: '4 hrs of swiping → 3.2 sec',
    reclaimedLine: 'Reclaimed 4 hours from 842 camera-roll shots',
  },
  event: {
    label: 'Function → Highlights',
    shortTitle: 'Weekend Wedding & Dinner',
    timeSaved: '6 hrs of culling → 4.1 sec',
    reclaimedLine: 'Reclaimed 6 hours from 1,420 multi-camera frames',
  },
  shoot: {
    label: 'Shoot → Client Deck',
    shortTitle: 'Autumn Brand Campaign',
    timeSaved: '3 hrs of sorting → 2.4 sec',
    reclaimedLine: 'Reclaimed 3 hours from 610 unlabeled RAW files',
  },
};

export const INITIAL_ASSETS: VisualAsset[] = [
  {
    id: 'koma-01',
    title: 'Terracotta Courtyard Arches',
    originalFilename: 'IMG_4892.HEIC',
    src: '/src/assets/images/asset_terracotta_arch_1795152618566.jpg',
    category: 'Architecture',
    caption:
      'Sunlit terracotta stucco courtyard with sweeping curved arches, an olive tree in stone gravel, and crisp diagonal afternoon shadows.',
    objects: ['arch', 'courtyard', 'olive tree', 'stucco wall', 'stone bench', 'terracotta tile', 'sky'],
    lighting: 'Golden hour',
    mood: ['warm', 'minimalist', 'mediterranean', 'geometric', 'sunlit'],
    colors: [
      { hex: '#B56B45', name: 'Terracotta' },
      { hex: '#D8A47F', name: 'Warm Clay' },
      { hex: '#B9D6E8', name: 'Pale Sky' },
      { hex: '#3B312B', name: 'Deep Umber' },
    ],
    colorFamilies: ['terracotta', 'warm', 'orange', 'brown', 'blue'],
    dimensions: '4096 × 3072',
    fileSize: '8.4 MB',
    camera: 'Leica Q3 · 28mm f/5.6',
    focalLength: '28mm',
    aperture: 'f/5.6',
    shutterSpeed: '1/640s',
    iso: 100,
    location: 'Palma de Mallorca',
    sharpnessScore: 98,
    capturedAt: 'Oct 14, 2026',
    indexedMs: 38,
    collection: 'Warm Architecture',
    burstReason: 'Handheld stride blur · 1/30s',
    opticalPins: [
      { label: 'Stucco Arch', detail: 'Geometry · #B56B45', x: 64, y: 28 },
      { label: 'Olive Canopy', detail: 'Organic contrast', x: 34, y: 48 },
      { label: 'Diagonal Shadow', detail: 'Golden hour · 4:40 PM', x: 56, y: 74 },
    ],
  },
  {
    id: 'koma-02',
    title: 'Stoneware Ceramic Vessel',
    originalFilename: 'DSC09214.ARW',
    src: '/src/assets/images/asset_ceramic_vessel_1795152618295.jpg',
    category: 'Product',
    caption:
      'Handmade matte off-white stoneware vase holding dried eucalyptus stems on a porous travertine plinth in soft studio side light.',
    objects: ['ceramic vase', 'eucalyptus', 'travertine block', 'linen curtain', 'wood table', 'pottery'],
    lighting: 'Diffused studio',
    mood: ['calm', 'scandinavian', 'tactile', 'minimalist', 'neutral'],
    colors: [
      { hex: '#DDD4C7', name: 'Warm Chalk' },
      { hex: '#B9A68F', name: 'Travertine' },
      { hex: '#848C7C', name: 'Dried Sage' },
      { hex: '#5C4D3E', name: 'Walnut' },
    ],
    colorFamilies: ['beige', 'cream', 'warm', 'neutral', 'white'],
    dimensions: '5472 × 4104',
    fileSize: '14.2 MB',
    camera: 'Sony A7R V · 85mm f/2.8',
    focalLength: '85mm',
    aperture: 'f/2.8',
    shutterSpeed: '1/250s',
    iso: 200,
    location: 'Copenhagen Studio',
    sharpnessScore: 97,
    capturedAt: 'Oct 12, 2026',
    indexedMs: 31,
    collection: 'Object Studies',
    opticalPins: [
      { label: 'Dried Eucalyptus', detail: 'Muted sage · #848C7C', x: 58, y: 24 },
      { label: 'Matte Stoneware', detail: 'Tactile ceramic grain', x: 50, y: 55 },
      { label: 'Travertine Plinth', detail: 'Diffused side light', x: 38, y: 78 },
    ],
  },
  {
    id: 'koma-03',
    title: 'North Atlantic Sea Cliffs',
    originalFilename: 'RAW_8841_DNG.dng',
    src: '/src/assets/images/asset_coastal_mist_1795152618954.jpg',
    category: 'Landscape',
    caption:
      'Dark basalt sea cliffs towering over white-capped deep teal ocean waves beneath low coastal fog and overcast dawn clouds.',
    objects: ['cliff', 'ocean', 'waves', 'fog', 'basalt rock', 'coastline', 'water'],
    lighting: 'Overcast dawn',
    mood: ['moody', 'atmospheric', 'dramatic', 'cool', 'nordic'],
    colors: [
      { hex: '#2B4A50', name: 'Deep Teal' },
      { hex: '#7A8694', name: 'Storm Slate' },
      { hex: '#1C2629', name: 'Basalt' },
      { hex: '#C7D1D9', name: 'Sea Mist' },
    ],
    colorFamilies: ['teal', 'blue', 'slate', 'dark', 'cool'],
    dimensions: '6240 × 4680',
    fileSize: '21.6 MB',
    camera: 'Fujifilm GFX 100S · 45mm f/8',
    focalLength: '45mm',
    aperture: 'f/8.0',
    shutterSpeed: '1/125s',
    iso: 160,
    location: 'Faroe Islands',
    sharpnessScore: 96,
    capturedAt: 'Oct 09, 2026',
    indexedMs: 44,
    collection: 'Atmospheric Landscapes',
    opticalPins: [
      { label: 'Coastal Mist', detail: 'Overcast dawn · #C7D1D9', x: 52, y: 24 },
      { label: 'Basalt Cliff', detail: 'Dark mineral relief', x: 32, y: 52 },
      { label: 'Atlantic Swell', detail: 'Deep teal · #2B4A50', x: 64, y: 74 },
    ],
  },
  {
    id: 'koma-04',
    title: 'Morning Matcha & Croissant',
    originalFilename: 'final_cafe_v3_REAL.jpg',
    src: '/src/assets/images/asset_matcha_cafe_1795152619185.jpg',
    category: 'Editorial',
    caption:
      'Iced emerald matcha latte in a fluted glass beside a flaky golden butter croissant on a sunlit pale oak cafe table.',
    objects: ['matcha latte', 'croissant', 'ribbed glass', 'ceramic plate', 'oak table', 'metal straw', 'fork'],
    lighting: 'Morning window',
    mood: ['fresh', 'bright', 'editorial', 'cozy', 'natural'],
    colors: [
      { hex: '#4E7D34', name: 'Matcha Green' },
      { hex: '#C98C47', name: 'Baked Crust' },
      { hex: '#D8C3A5', name: 'Pale Oak' },
      { hex: '#F1ECE4', name: 'Linen' },
    ],
    colorFamilies: ['green', 'beige', 'warm', 'gold'],
    dimensions: '4800 × 3600',
    fileSize: '6.8 MB',
    camera: 'Canon R5 · 50mm f/2.0',
    focalLength: '50mm',
    aperture: 'f/2.0',
    shutterSpeed: '1/500s',
    iso: 100,
    location: 'Nakagyo Ward, Kyoto',
    sharpnessScore: 97,
    capturedAt: 'Oct 08, 2026',
    indexedMs: 29,
    collection: 'Editorial Table',
    opticalPins: [
      { label: 'Fluted Glass', detail: 'Matcha emerald · #4E7D34', x: 36, y: 42 },
      { label: 'Butter Croissant', detail: 'Baked ochre · #C98C47', x: 65, y: 56 },
      { label: 'Pale Oak Grain', detail: 'Morning window light', x: 52, y: 80 },
    ],
  },
  {
    id: 'koma-05',
    title: 'Rainy Shinjuku Lantern Alley',
    originalFilename: 'L1004291.JPG',
    src: '/src/assets/images/asset_tokyo_rain_alley_1795152618694.jpg',
    category: 'Street',
    caption:
      'Rain-slicked Tokyo alleyway at blue hour where glowing warm amber paper lanterns reflect beside silhouettes with umbrellas on wet cobblestones.',
    objects: ['lantern', 'umbrella', 'alleyway', 'cobblestone', 'rain', 'pedestrian', 'wooden storefront'],
    lighting: 'Twilight glow',
    mood: ['cinematic', 'moody', 'urban', 'night', 'tokyo'],
    colors: [
      { hex: '#E67E22', name: 'Lantern Amber' },
      { hex: '#3B5B78', name: 'Blue Hour' },
      { hex: '#1A1E24', name: 'Wet Asphalt' },
      { hex: '#F5B041', name: 'Warm Glow' },
    ],
    colorFamilies: ['amber', 'orange', 'blue', 'dark', 'warm'],
    dimensions: '4096 × 3072',
    fileSize: '9.1 MB',
    camera: 'Leica M11 · 35mm f/1.4',
    focalLength: '35mm',
    aperture: 'f/1.4',
    shutterSpeed: '1/125s',
    iso: 800,
    location: 'Shinjuku, Tokyo',
    sharpnessScore: 95,
    capturedAt: 'Oct 05, 2026',
    indexedMs: 41,
    collection: 'Night & Rain',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.kyoto,
    burstReason: 'Walking shake · 1/15s',
    opticalPins: [
      { label: 'Paper Lanterns', detail: 'Warm amber · #E67E22', x: 28, y: 40 },
      { label: 'Blue Hour Sky', detail: 'Twilight contrast · #3B5B78', x: 64, y: 20 },
      { label: 'Wet Cobblestones', detail: 'Specular rain reflection', x: 54, y: 76 },
    ],
  },
  {
    id: 'koma-06',
    title: 'Conservatory Monstera Foliage',
    originalFilename: 'Screenshot_2026-10-03.png',
    src: '/src/assets/images/asset_botanical_leaves_1795152619249.jpg',
    category: 'Botanical',
    caption:
      'Macro close-up of rain-beaded deep emerald monstera and delicate fern fronds layered inside a misty glasshouse.',
    objects: ['monstera leaf', 'fern', 'water droplets', 'foliage', 'plant', 'greenery'],
    lighting: 'Diffused greenhouse',
    mood: ['lush', 'organic', 'serene', 'botanical', 'dark'],
    colors: [
      { hex: '#234B2E', name: 'Forest Emerald' },
      { hex: '#48794B', name: 'Fern Leaf' },
      { hex: '#122618', name: 'Deep Moss' },
      { hex: '#8AB084', name: 'Dew Sage' },
    ],
    colorFamilies: ['green', 'emerald', 'dark'],
    dimensions: '4608 × 3456',
    fileSize: '11.3 MB',
    camera: 'Nikon Z8 · 105mm Macro f/4',
    focalLength: '105mm',
    aperture: 'f/4.0',
    shutterSpeed: '1/200s',
    iso: 320,
    location: 'Kew Glasshouse',
    sharpnessScore: 99,
    capturedAt: 'Oct 03, 2026',
    indexedMs: 35,
    collection: 'Botanical Textures',
    opticalPins: [
      { label: 'Monstera Blade', detail: 'Forest emerald · #234B2E', x: 42, y: 34 },
      { label: 'Water Droplets', detail: '105mm macro clarity', x: 64, y: 54 },
      { label: 'Fern Layering', detail: 'Diffused glasshouse', x: 34, y: 72 },
    ],
  },
  {
    id: 'koma-07',
    title: 'Brushed Aluminum Headphones',
    originalFilename: 'PROD_AUDIO_07_FINAL.tif',
    src: '/src/assets/images/asset_studio_headphones_1795152619346.jpg',
    category: 'Product',
    caption:
      'Anodized silver aluminum and matte charcoal leather studio headphones with braided cable resting on a smooth concrete desk.',
    objects: ['headphones', 'aluminum', 'leather', 'braided cable', 'concrete desk', 'audio gear'],
    lighting: 'Crisp studio',
    mood: ['industrial', 'minimalist', 'modern', 'clean', 'monochrome'],
    colors: [
      { hex: '#8E9296', name: 'Brushed Alloy' },
      { hex: '#2A2C2E', name: 'Charcoal Leather' },
      { hex: '#C7C9CB', name: 'Concrete Mist' },
      { hex: '#5B5F63', name: 'Graphite' },
    ],
    colorFamilies: ['silver', 'gray', 'charcoal', 'neutral', 'cool'],
    dimensions: '5120 × 3840',
    fileSize: '18.5 MB',
    camera: 'Hasselblad X2D · 90mm f/4',
    focalLength: '90mm',
    aperture: 'f/4.0',
    shutterSpeed: '1/160s',
    iso: 64,
    location: 'Zurich Atelier',
    sharpnessScore: 99,
    capturedAt: 'Sep 29, 2026',
    indexedMs: 33,
    collection: 'Object Studies',
    opticalPins: [
      { label: 'Anodized Alloy', detail: 'Brushed metal · #8E9296', x: 44, y: 34 },
      { label: 'Charcoal Leather', detail: 'Matte cushion texture', x: 64, y: 54 },
      { label: 'Concrete Surface', detail: 'Crisp studio key light', x: 38, y: 76 },
    ],
  },
  {
    id: 'koma-08',
    title: 'Golden Sunset Sand Dunes',
    originalFilename: 'DJI_0419_RAW.dng',
    src: '/src/assets/images/asset_desert_dunes_1795152618721.jpg',
    category: 'Landscape',
    caption:
      'Sweeping golden ochre desert dunes carved by wind into a sharp S-curve ridge dividing warm sunset sand from cool slate indigo shadow.',
    objects: ['sand dune', 'desert', 'ridge', 'horizon', 'sunset', 'shadow'],
    lighting: 'Golden hour',
    mood: ['dramatic', 'warm', 'minimalist', 'expansive', 'cinematic'],
    colors: [
      { hex: '#D98A46', name: 'Desert Ochre' },
      { hex: '#2E3B4E', name: 'Dusk Indigo' },
      { hex: '#F2BE7E', name: 'Sunlit Sand' },
      { hex: '#6E4B32', name: 'Roasted Sienna' },
    ],
    colorFamilies: ['gold', 'amber', 'terracotta', 'warm', 'blue'],
    dimensions: '5472 × 4104',
    fileSize: '16.9 MB',
    camera: 'Hasselblad L2D · 24mm f/5.6',
    focalLength: '24mm',
    aperture: 'f/5.6',
    shutterSpeed: '1/1000s',
    iso: 100,
    location: 'Sossusvlei, Namibia',
    sharpnessScore: 97,
    capturedAt: 'Sep 25, 2026',
    indexedMs: 39,
    collection: 'Atmospheric Landscapes',
    opticalPins: [
      { label: 'S-Curve Ridge', detail: 'Wind-carved leading line', x: 48, y: 34 },
      { label: 'Sunlit Ochre', detail: 'Golden hour · #D98A46', x: 34, y: 60 },
      { label: 'Indigo Shadow', detail: 'Cool contrast · #2E3B4E', x: 68, y: 66 },
    ],
  },
  {
    id: 'koma-09',
    title: 'Sunlit Kyoto Machiya Alley',
    originalFilename: 'L1040812.DNG',
    src: '/src/assets/images/trip_kyoto_street_1795166330706.jpg',
    category: 'Street',
    caption:
      'Quiet historic Kyoto alleyway lined with warm cedar lattice facades, linen noren curtains, and golden afternoon light across stone pavement.',
    objects: ['alleyway', 'wooden lattice', 'noren curtain', 'stone path', 'lantern', 'kyoto'],
    lighting: 'Golden hour',
    mood: ['serene', 'warm', 'travel', 'historic', 'editorial'],
    colors: [
      { hex: '#9C6B3F', name: 'Warm Cedar' },
      { hex: '#D8B384', name: 'Linen Noren' },
      { hex: '#4B3729', name: 'Aged Cypress' },
      { hex: '#8E8B82', name: 'Stone Path' },
    ],
    colorFamilies: ['warm', 'amber', 'beige', 'gold'],
    dimensions: '6000 × 4500',
    fileSize: '15.2 MB',
    camera: 'Leica Q3 · 28mm f/4.0',
    focalLength: '28mm',
    aperture: 'f/4.0',
    shutterSpeed: '1/500s',
    iso: 100,
    location: 'Higashiyama, Kyoto',
    sharpnessScore: 99,
    capturedAt: 'Oct 11, 2026',
    indexedMs: 34,
    collection: 'Kyoto & Coast',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.kyoto,
    burstReason: 'Motion blur + tilted horizon · 1/15s',
    opticalPins: [
      { label: 'Cedar Lattice', detail: 'Warm wood · #9C6B3F', x: 26, y: 38 },
      { label: 'Linen Noren', detail: 'Golden hour · #D8B384', x: 44, y: 26 },
      { label: 'Stone Paving', detail: 'Leading perspective', x: 56, y: 74 },
    ],
  },
  {
    id: 'koma-10',
    title: 'Candlelit Courtyard Dinner',
    originalFilename: 'IMG_7294.CR3',
    src: '/src/assets/images/event_candlelit_dinner_1795166330278.jpg',
    category: 'Editorial',
    caption:
      'Outdoor twilight reception dinner beneath glowing string lights with beeswax taper candles, olive sprigs, linen table runners, and laughing guests.',
    objects: ['dinner table', 'candles', 'wine glasses', 'string lights', 'linen', 'olive branch', 'celebration'],
    lighting: 'Candlelit twilight',
    mood: ['joyful', 'warm', 'intimate', 'celebration', 'wedding'],
    colors: [
      { hex: '#E0A13B', name: 'Taper Gold' },
      { hex: '#D9CFC1', name: 'Table Linen' },
      { hex: '#383A2F', name: 'Olive Dusk' },
      { hex: '#1F1B18', name: 'Evening Shadow' },
    ],
    colorFamilies: ['gold', 'amber', 'warm', 'beige'],
    dimensions: '5472 × 4104',
    fileSize: '18.1 MB',
    camera: 'Canon R5 · 35mm f/1.8',
    focalLength: '35mm',
    aperture: 'f/1.8',
    shutterSpeed: '1/160s',
    iso: 1250,
    location: 'Val d’Orcia, Tuscany',
    sharpnessScore: 96,
    capturedAt: 'Oct 06, 2026',
    indexedMs: 37,
    collection: 'Evening Highlights',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.wedding,
    burstReason: 'Off-angle hand blur · 1/20s',
    opticalPins: [
      { label: 'String Lights', detail: 'Warm bokeh · #E0A13B', x: 30, y: 26 },
      { label: 'Taper Candles', detail: 'Candlelit twilight', x: 50, y: 54 },
      { label: 'Linen Place Setting', detail: 'Olive sprigs · #D9CFC1', x: 66, y: 76 },
    ],
  },
  {
    id: 'koma-11',
    title: 'Golden Hour Champagne Toast',
    originalFilename: 'DSC04819.ARW',
    src: '/src/assets/images/event_champagne_toast_1795166331778.jpg',
    category: 'Editorial',
    caption:
      'Candid close-up of crystal champagne coupes clinking in warm sunset backlight at an intimate garden reception surrounded by smiling friends.',
    objects: ['champagne glasses', 'toast', 'celebration', 'sunset light', 'garden', 'wedding'],
    lighting: 'Sunset backlight',
    mood: ['celebratory', 'candid', 'warm', 'joyful', 'golden'],
    colors: [
      { hex: '#E6A84C', name: 'Champagne Glow' },
      { hex: '#7A5438', name: 'Warm Amber' },
      { hex: '#2B2420', name: 'Evening Coat' },
      { hex: '#F3DFC1', name: 'Sunlit Rim' },
    ],
    colorFamilies: ['gold', 'amber', 'warm'],
    dimensions: '6000 × 4500',
    fileSize: '14.8 MB',
    camera: 'Sony A7R V · 50mm f/1.4',
    focalLength: '50mm',
    aperture: 'f/1.4',
    shutterSpeed: '1/800s',
    iso: 200,
    location: 'Val d’Orcia, Tuscany',
    sharpnessScore: 98,
    capturedAt: 'Oct 06, 2026',
    indexedMs: 32,
    collection: 'Evening Highlights',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.wedding,
    burstReason: 'Soft focus burst · -0.4 EV',
    opticalPins: [
      { label: 'Crystal Coupes', detail: 'Champagne glow · #E6A84C', x: 48, y: 46 },
      { label: 'Sunset Backlight', detail: 'Golden rim flare', x: 66, y: 24 },
      { label: 'Garden Table', detail: 'Candid bokeh depth', x: 34, y: 72 },
    ],
  },
  {
    id: 'koma-12',
    title: 'Titanium Watch on Travertine',
    originalFilename: 'HBL_CAMPAIGN_04.3FR',
    src: '/src/assets/images/shoot_editorial_watch_1795166331250.jpg',
    category: 'Product',
    caption:
      'Brushed titanium mechanical timepiece resting on porous warm travertine stone beside crisp geometric studio window shadows.',
    objects: ['watch', 'titanium', 'travertine stone', 'window shadow', 'timepiece', 'luxury product'],
    lighting: 'Directional studio',
    mood: ['minimalist', 'luxury', 'sculptural', 'clean', 'architectural'],
    colors: [
      { hex: '#C6B39A', name: 'Warm Travertine' },
      { hex: '#7A7B7C', name: 'Brushed Titanium' },
      { hex: '#EAE5DC', name: 'Studio Plaster' },
      { hex: '#4B4845', name: 'Slate Dial' },
    ],
    colorFamilies: ['beige', 'silver', 'warm', 'neutral'],
    dimensions: '8256 × 6192',
    fileSize: '26.4 MB',
    camera: 'Hasselblad X2D · 90mm f/5.6',
    focalLength: '90mm',
    aperture: 'f/5.6',
    shutterSpeed: '1/200s',
    iso: 64,
    location: 'Geneva Studio',
    sharpnessScore: 99,
    capturedAt: 'Oct 02, 2026',
    indexedMs: 36,
    collection: 'Object Studies',
    opticalPins: [
      { label: 'Brushed Titanium', detail: 'Matte bezel · #7A7B7C', x: 52, y: 48 },
      { label: 'Window Geometry', detail: 'Directional studio key', x: 26, y: 28 },
      { label: 'Travertine Ledge', detail: 'Porous stone · #C6B39A', x: 62, y: 76 },
    ],
  },
  {
    id: 'koma-13',
    title: 'Arashiyama Bamboo Footpath',
    originalFilename: 'L1041098.DNG',
    src: '/src/assets/images/kyoto_arashiyama_bamboo_1795175396863.jpg',
    category: 'Landscape',
    caption:
      'Towering emerald Arashiyama bamboo grove filtering golden late-afternoon sunbeams across a weathered stone lantern and footpath.',
    objects: ['bamboo', 'stone lantern', 'footpath', 'kyoto', 'forest', 'sunbeams'],
    lighting: 'Golden hour',
    mood: ['serene', 'travel', 'natural', 'kyoto', 'lush'],
    colors: [
      { hex: '#3B5934', name: 'Bamboo Jade' },
      { hex: '#C79E54', name: 'Filtered Gold' },
      { hex: '#635C4F', name: 'Weathered Stone' },
      { hex: '#1E2C1B', name: 'Grove Shadow' },
    ],
    colorFamilies: ['green', 'gold', 'warm', 'emerald'],
    dimensions: '6000 × 4500',
    fileSize: '16.4 MB',
    camera: 'Leica Q3 · 28mm f/4.0',
    focalLength: '28mm',
    aperture: 'f/4.0',
    shutterSpeed: '1/320s',
    iso: 160,
    location: 'Arashiyama, Kyoto',
    sharpnessScore: 98,
    capturedAt: 'Oct 11, 2026',
    indexedMs: 33,
    collection: 'Kyoto & Coast',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.kyoto,
    burstReason: 'Handheld stride shake · 1/15s',
    opticalPins: [
      { label: 'Stone Lantern', detail: 'Moss texture · #635C4F', x: 76, y: 54 },
      { label: 'Sunlit Canopy', detail: 'Filtered amber · #C79E54', x: 52, y: 26 },
      { label: 'Flagstone Trail', detail: 'Leading depth line', x: 46, y: 78 },
    ],
  },
  {
    id: 'koma-14',
    title: 'Pontocho Lantern Counter',
    originalFilename: 'L1041420.DNG',
    src: '/src/assets/images/kyoto_evening_ramen_1795175396481.jpg',
    category: 'Street',
    caption:
      'Blue-hour Kyoto alleyway eatery with a glowing hand-painted paper lantern beside an indigo linen noren curtain and warm kitchen steam.',
    objects: ['lantern', 'noren curtain', 'alleyway', 'ramen', 'izakaya', 'kyoto', 'steam'],
    lighting: 'Blue hour glow',
    mood: ['cinematic', 'warm', 'intimate', 'travel', 'kyoto'],
    colors: [
      { hex: '#E39A46', name: 'Paper Lantern' },
      { hex: '#283F62', name: 'Indigo Noren' },
      { hex: '#5D4432', name: 'Charred Cedar' },
      { hex: '#19222C', name: 'Dusk Slate' },
    ],
    colorFamilies: ['amber', 'blue', 'warm', 'dark'],
    dimensions: '6000 × 4500',
    fileSize: '17.1 MB',
    camera: 'Leica M11 · 35mm f/1.4',
    focalLength: '35mm',
    aperture: 'f/1.4',
    shutterSpeed: '1/160s',
    iso: 640,
    location: 'Pontocho, Kyoto',
    sharpnessScore: 97,
    capturedAt: 'Oct 11, 2026',
    indexedMs: 36,
    collection: 'Kyoto & Coast',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.kyoto,
    burstReason: 'Crowd pass-through · 1/15s',
    opticalPins: [
      { label: 'Paper Lantern', detail: 'Warm filament · #E39A46', x: 47, y: 28 },
      { label: 'Indigo Noren', detail: 'Dyed linen · #283F62', x: 62, y: 46 },
      { label: 'Kitchen Steam', detail: '35mm f/1.4 depth', x: 79, y: 54 },
    ],
  },
  {
    id: 'koma-15',
    title: 'Twilight Courtyard First Dance',
    originalFilename: 'IMG_7418.CR3',
    src: '/src/assets/images/wedding_first_dance_1795175397521.jpg',
    category: 'Editorial',
    caption:
      'Candid joyful first dance beneath warm hanging courtyard fairy lights framed by weathered limestone walls and olive boughs at dusk.',
    objects: ['first dance', 'wedding', 'couple', 'fairy lights', 'courtyard', 'celebration'],
    lighting: 'Twilight fairy lights',
    mood: ['joyful', 'romantic', 'celebration', 'wedding', 'warm'],
    colors: [
      { hex: '#E5B45B', name: 'Fairy Gold' },
      { hex: '#2C3D55', name: 'Evening Suit' },
      { hex: '#D8CFC2', name: 'Lace Ivory' },
      { hex: '#4B4437', name: 'Courtyard Stone' },
    ],
    colorFamilies: ['gold', 'warm', 'blue', 'beige'],
    dimensions: '5472 × 4104',
    fileSize: '19.4 MB',
    camera: 'Leica SL3 · 50mm f/1.4',
    focalLength: '50mm',
    aperture: 'f/1.4',
    shutterSpeed: '1/250s',
    iso: 1000,
    location: 'Val d’Orcia, Tuscany',
    sharpnessScore: 98,
    capturedAt: 'Oct 06, 2026',
    indexedMs: 35,
    collection: 'Evening Highlights',
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.wedding,
    burstReason: 'Motion blur + off-peak blink · 1/20s',
    opticalPins: [
      { label: 'Fairy Light Bokeh', detail: '50mm f/1.4 · #E5B45B', x: 38, y: 26 },
      { label: 'Peak Expression', detail: 'Eye-level lock · 98%', x: 52, y: 42 },
      { label: 'Courtyard Stone', detail: 'Balanced dusk exposure', x: 46, y: 82 },
    ],
  },
];

export const COLOR_SWATCHES = [
  { hex: '#B56B45', label: 'Terracotta' },
  { hex: '#D98A46', label: 'Golden Amber' },
  { hex: '#DDD4C7', label: 'Warm Sand' },
  { hex: '#4E7D34', label: 'Emerald Green' },
  { hex: '#2B4A50', label: 'Deep Teal' },
  { hex: '#8E9296', label: 'Cool Alloy' },
] as const;

export const QUICK_QUERIES = [
  'warm sunlit terracotta arches',
  'kyoto lantern bamboo alley',
  'wedding first dance fairy lights',
  'rainy tokyo lanterns at night',
  'deep emerald leaves with water drops',
  'iced matcha and croissant morning',
] as const;

export const WORKFLOW_FORMATS = [
  { id: 'shoots', label: 'Trip Camera Rolls', subtitle: '1,000+ iPhone & RAW' },
  { id: 'moodboards', label: 'Weddings & Events', subtitle: 'Toasts & candid bursts' },
  { id: 'brand', label: 'Instagram Feeds', subtitle: 'Color-matched sets' },
  { id: 'exports', label: 'Burst Stacks', subtitle: 'Sharpest pick promoted' },
  { id: 'raw', label: 'RAW & DNG Cards', subtitle: 'CR3 · ARW · NEF' },
  { id: 'screenshots', label: 'Client Selects', subtitle: 'Instant review decks' },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'How does Koma sort a messy 1,000-photo camera roll automatically?',
    answer:
      'Drop in any vacation folder, wedding SD card, or iPhone roll. Koma reads every shot on-device—grouping matching scenes into clean albums, stacking duplicate bursts behind the sharpest frame, and surfacing your best picks in seconds.',
  },
  {
    question: 'Can I try Koma on my own photos before deciding?',
    answer:
      'Yes. Download Koma for Mac and sort your own camera rolls free for 14 days—no account or credit card required. If it becomes part of your workflow, you can unlock it permanently with a single one-time license and zero monthly subscriptions.',
  },
  {
    question: 'Does auto-culling delete my blurry shots or burst duplicates?',
    answer:
      'Never. Koma is 100% non-destructive. Burst duplicates, blinks, and soft frames are folded neatly underneath the sharpest pick so your grid stays spotless—while every original file stays untouched on your drive.',
  },
  {
    question: 'Where do my photos live—on my device or in someone else’s cloud?',
    answer:
      'On your drive. Koma runs local-first on Apple Silicon and iOS with zero forced uploads, zero AI training on your archive, and optional encrypted sync only when you choose to share an album.',
  },
  {
    question: 'What camera RAW files and phone formats can Koma sort?',
    answer:
      'Koma natively sorts HEIC, JPEG, PNG, WebP, TIFF, and major camera RAW formats including Apple ProRAW, Sony ARW, Canon CR3, Nikon NEF, Fujifilm RAF, and Adobe DNG straight off your memory card.',
  },
];
