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
  kyoto: '/src/assets/images/koma_burst_01.webp',
  wedding: '/src/assets/images/koma_burst_02.webp',
} as const;

export const SCENARIO_META: Record<
  ScenarioId,
  {
    id: ScenarioId;
    label: string;
    shortTitle: string;
    subtitle: string;
    totalFrames: number;
    duplicatesStacked: number;
    keepersCount: number;
    albumNames: string[];
    reclaimedLine: string;
    timeSaved: string;
  }
> = {
  trip: {
    id: 'trip',
    label: 'Field & Wildlife Roll',
    shortTitle: 'Field & Wildlife Roll',
    subtitle: 'Mixed Sony, Fuji, Nikon & phone shots sorted by sharpest keeper',
    totalFrames: 420,
    duplicatesStacked: 148,
    keepersCount: 16,
    albumNames: ['Wildlife · Sharp', 'Botanical · Daylight', 'Field · Notes'],
    reclaimedLine: '148 burst duplicates stacked · 16 sharpest keepers promoted',
    timeSaved: '~42 min saved',
  },
  event: {
    id: 'event',
    label: 'Street & Night Walk',
    shortTitle: 'Street & Night Walk',
    subtitle: 'Evening neon, candid portraits & twilight silhouettes organized cleanly',
    totalFrames: 685,
    duplicatesStacked: 240,
    keepersCount: 22,
    albumNames: ['Street · Night', 'Candid · Portraits', 'Dusk · Silhouettes'],
    reclaimedLine: '240 near-misses folded · 22 clean frames surfaced',
    timeSaved: '~1 hr 15 min saved',
  },
  shoot: {
    id: 'shoot',
    label: 'Architecture & Editorial',
    shortTitle: 'Architecture & Editorial',
    subtitle: 'High-res RAW exports & iPhone ProRAW frames grouped by color & geometry',
    totalFrames: 184,
    duplicatesStacked: 62,
    keepersCount: 12,
    albumNames: ['Geometry · Steel', 'Brick · Murals', 'Editorial · Light'],
    reclaimedLine: '62 bracketed takes grouped · 12 hero selects ready',
    timeSaved: '~25 min saved',
  },
};

export const INITIAL_ASSETS: VisualAsset[] = [
  {
    id: 'koma-01',
    title: 'Crimson Dahlia Blooms',
    originalFilename: 'DSC01008.ARW',
    src: '/src/assets/images/koma_01.webp',
    category: 'Botanical',
    caption: 'Deep crimson dahlia blossoms framed against sunlit garden foliage with crisp petal texture.',
    objects: ['dahlia', 'petals', 'leaves', 'garden', 'stems', 'buds'],
    lighting: 'Afternoon sun',
    mood: ['vivid', 'botanical', 'crisp'],
    colors: [
      { hex: '#B30E1F', name: 'Crimson' },
      { hex: '#6B6E3D', name: 'Olive Leaf' },
      { hex: '#3C2013', name: 'Umber' },
      { hex: '#BEBF5E', name: 'Sunlit Moss' },
    ],
    colorFamilies: ['crimson', 'red', 'green', 'warm'],
    dimensions: '7008 × 4672',
    fileSize: '11.4 MB',
    camera: 'Sony ILCE-7M5',
    focalLength: '400mm',
    aperture: 'f/9.0',
    shutterSpeed: '1/125s',
    iso: 1000,
    location: 'Botanical Garden',
    sharpnessScore: 98,
    capturedAt: 'Sep 13, 14:35',
    indexedMs: 11,
    collection: 'Botanical · Daylight',
    opticalPins: [
      { label: 'Petal detail', detail: '400mm telephoto compression', x: 46, y: 48 },
      { label: 'Foliage bokeh', detail: 'f/9.0 natural separation', x: 76, y: 32 },
    ],
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.kyoto,
    burstReason: 'Slightly softer focus plane',
  },
  {
    id: 'koma-02',
    title: 'Midtown Glass & Concrete',
    originalFilename: 'FP_00013.DNG',
    src: '/src/assets/images/koma_02.webp',
    category: 'Architecture',
    caption: 'Layered apartment balconies, concrete terraces, and glass tower facades in even city daylight.',
    objects: ['building', 'balcony', 'windows', 'concrete', 'facade', 'trees'],
    lighting: 'Overcast daylight',
    mood: ['architectural', 'urban', 'structured'],
    colors: [
      { hex: '#394446', name: 'Slate Steel' },
      { hex: '#96ADB2', name: 'Cool Concrete' },
      { hex: '#697272', name: 'Pewter' },
      { hex: '#212727', name: 'Shadow' },
    ],
    colorFamilies: ['slate', 'cool', 'blue', 'charcoal'],
    dimensions: '4012 × 6016',
    fileSize: '15.4 MB',
    camera: 'Sigma FP2',
    focalLength: '35mm',
    aperture: 'f/8.0',
    shutterSpeed: '1/60s',
    iso: 400,
    location: 'Downtown Grid',
    sharpnessScore: 96,
    capturedAt: 'Oct 25, 20:13',
    indexedMs: 12,
    collection: 'Geometry · Steel',
    opticalPins: [
      { label: 'Facade grid', detail: '35mm rectilinear edge', x: 52, y: 42 },
      { label: 'Balcony rail', detail: 'f/8.0 deep focus', x: 35, y: 66 },
    ],
  },
  {
    id: 'koma-03',
    title: 'Twilight Streetlamp Silhouette',
    originalFilename: 'DSC_0249.NEF',
    src: '/src/assets/images/koma_03.webp',
    category: 'Street',
    caption: 'Three-globe streetlamp silhouetted against soft blue dusk clouds between brick apartment blocks.',
    objects: ['streetlamp', 'clouds', 'sky', 'building', 'silhouettes', 'trees'],
    lighting: 'Blue hour dusk',
    mood: ['quiet', 'twilight', 'graphic'],
    colors: [
      { hex: '#6D8BA7', name: 'Dusk Blue' },
      { hex: '#060606', name: 'Ink Black' },
      { hex: '#9EB1BE', name: 'Pale Cloud' },
      { hex: '#2E3439', name: 'Charcoal' },
    ],
    colorFamilies: ['blue', 'slate', 'charcoal', 'cool'],
    dimensions: '6048 × 4032',
    fileSize: '10.0 MB',
    camera: 'Nikon Z5 II',
    focalLength: '55mm',
    aperture: 'f/3.2',
    shutterSpeed: '1/400s',
    iso: 100,
    location: 'Evening Block',
    sharpnessScore: 97,
    capturedAt: 'Nov 17, 16:16',
    indexedMs: 9,
    collection: 'Dusk · Silhouettes',
    opticalPins: [
      { label: 'Lamp silhouette', detail: 'Clean edge contrast', x: 45, y: 38 },
      { label: 'Dusk gradient', detail: 'ISO 100 smooth sky', x: 74, y: 28 },
    ],
  },
  {
    id: 'koma-04',
    title: 'Pasture Bay Horse Grazing',
    originalFilename: 'IMG_20260829_134300.jpg',
    src: '/src/assets/images/koma_04.webp',
    category: 'Landscape',
    caption: 'Bay horse grazing across bright green lawn framed by clipped hedges and mature shade trees.',
    objects: ['horse', 'grass', 'hedge', 'trees', 'lawn', 'mane'],
    lighting: 'Open shade',
    mood: ['calm', 'pastoral', 'green'],
    colors: [
      { hex: '#374226', name: 'Deep Hedge' },
      { hex: '#1E2312', name: 'Forest Shade' },
      { hex: '#A4B942', name: 'Meadow Green' },
      { hex: '#6A7E40', name: 'Moss' },
    ],
    colorFamilies: ['green', 'emerald', 'natural', 'warm'],
    dimensions: '4096 × 3072',
    fileSize: '8.1 MB',
    camera: 'POCO F9 Ultra',
    focalLength: '17mm',
    aperture: 'f/3.0',
    shutterSpeed: '1/106s',
    iso: 50,
    location: 'Countryside Paddock',
    sharpnessScore: 95,
    capturedAt: 'Aug 29, 13:43',
    indexedMs: 10,
    collection: 'Field · Notes',
    opticalPins: [
      { label: 'Bay coat', detail: 'Natural mid-day tone', x: 52, y: 50 },
      { label: 'Lawn texture', detail: 'ISO 50 clean greens', x: 34, y: 74 },
    ],
  },
  {
    id: 'koma-05',
    title: 'Yellow Neon Street Tunnel',
    originalFilename: 'FP_00045.DNG',
    src: '/src/assets/images/koma_05.webp',
    category: 'Street',
    caption: 'Illuminated yellow steel frame walkway glowing at night beside a brick storefront and damp asphalt.',
    objects: ['frames', 'neon', 'street', 'night', 'storefront', 'pavement'],
    lighting: 'Night street',
    mood: ['cinematic', 'electric', 'nocturnal'],
    colors: [
      { hex: '#050408', name: 'Night Black' },
      { hex: '#5B4324', name: 'Amber Brick' },
      { hex: '#9B823B', name: 'Sodium Yellow' },
      { hex: '#321B12', name: 'Dark Roast' },
    ],
    colorFamilies: ['amber', 'gold', 'charcoal', 'warm'],
    dimensions: '6016 × 4012',
    fileSize: '13.3 MB',
    camera: 'Sigma FP2',
    focalLength: '35mm',
    aperture: 'f/5.6',
    shutterSpeed: '1/125s',
    iso: 12800,
    location: 'Downtown Arcade',
    sharpnessScore: 94,
    capturedAt: 'Oct 25, 22:14',
    indexedMs: 13,
    collection: 'Street · Night',
    opticalPins: [
      { label: 'Light tunnel', detail: '35mm 1-point perspective', x: 54, y: 50 },
      { label: 'ISO 12800 grain', detail: 'Organic low-light texture', x: 24, y: 42 },
    ],
  },
  {
    id: 'koma-06',
    title: 'Cormorant on Shore Bench',
    originalFilename: 'DSCF0170.RAF',
    src: '/src/assets/images/koma_06.webp',
    category: 'Landscape',
    caption: 'Cormorant perched atop a weathered wooden picnic table beside calm coastal water and reeds.',
    objects: ['bird', 'cormorant', 'bench', 'water', 'grass', 'shore'],
    lighting: 'Morning sun',
    mood: ['serene', 'coastal', 'observational'],
    colors: [
      { hex: '#787F73', name: 'Driftwood' },
      { hex: '#7F8E8C', name: 'Bay Water' },
      { hex: '#5B5F51', name: 'Reed Green' },
      { hex: '#9FA79E', name: 'Sea Mist' },
    ],
    colorFamilies: ['green', 'teal', 'slate', 'cool'],
    dimensions: '7728 × 5152',
    fileSize: '19.3 MB',
    camera: 'Fujifilm X-H2',
    focalLength: '400mm',
    aperture: 'f/8.0',
    shutterSpeed: '1/800s',
    iso: 500,
    location: 'Coastal Marsh',
    sharpnessScore: 97,
    capturedAt: 'Sep 01, 09:00',
    indexedMs: 12,
    collection: 'Wildlife · Sharp',
    opticalPins: [
      { label: 'Cormorant profile', detail: '400mm sharp silhouette', x: 56, y: 44 },
      { label: 'Weathered timber', detail: 'f/8.0 crisp grain', x: 38, y: 62 },
    ],
  },
  {
    id: 'koma-07',
    title: 'Moorhen in Still Pond',
    originalFilename: 'DSC_0872.NEF',
    src: '/src/assets/images/koma_07.webp',
    category: 'Landscape',
    caption: 'Common moorhen gliding across duckweed-speckled water with subtle concentric ripples.',
    objects: ['bird', 'moorhen', 'water', 'pond', 'ripples', 'duckweed'],
    lighting: 'Diffused overcast',
    mood: ['still', 'minimal', 'wildlife'],
    colors: [
      { hex: '#79787F', name: 'Pond Slate' },
      { hex: '#87878D', name: 'Silver Ripple' },
      { hex: '#97979A', name: 'Mist Grey' },
      { hex: '#5C5A5E', name: 'Plumage' },
    ],
    colorFamilies: ['silver', 'slate', 'charcoal', 'cool'],
    dimensions: '8256 × 5504',
    fileSize: '8.6 MB',
    camera: 'Nikon Z 8',
    focalLength: '300mm',
    aperture: 'f/2.8',
    shutterSpeed: '1/320s',
    iso: 100,
    location: 'Wetland Reserve',
    sharpnessScore: 99,
    capturedAt: 'Jan 01, 00:00',
    indexedMs: 10,
    collection: 'Wildlife · Sharp',
    opticalPins: [
      { label: 'Red beak & eye', detail: '300mm f/2.8 tack sharp', x: 48, y: 48 },
      { label: 'Water surface', detail: 'Smooth specular falloff', x: 70, y: 66 },
    ],
  },
  {
    id: 'koma-08',
    title: 'Carriage Horse in Harness',
    originalFilename: '4221364255.ARW',
    src: '/src/assets/images/koma_08.webp',
    category: 'Editorial',
    caption: 'Chestnut carriage horse in leather tack and brass fittings standing beneath dappled park trees.',
    objects: ['horse', 'harness', 'leather', 'trees', 'bridle', 'fence'],
    lighting: 'Dappled shade',
    mood: ['classic', 'textured', 'earthy'],
    colors: [
      { hex: '#0F1507', name: 'Deep Canopy' },
      { hex: '#59562E', name: 'Olive Bark' },
      { hex: '#332A18', name: 'Saddle Brown' },
      { hex: '#959065', name: 'Warm Khaki' },
    ],
    colorFamilies: ['warm', 'beige', 'amber', 'green'],
    dimensions: '9984 × 6656',
    fileSize: '29.0 MB',
    camera: 'Sony ILCE-7RM6',
    focalLength: '268mm',
    aperture: 'f/4.5',
    shutterSpeed: '1/400s',
    iso: 200,
    location: 'Park Avenue',
    sharpnessScore: 98,
    capturedAt: 'May 13, 10:44',
    indexedMs: 14,
    collection: 'Field · Notes',
    opticalPins: [
      { label: 'Leather bridle', detail: '61MP fine stitch detail', x: 35, y: 45 },
      { label: 'Coat sheen', detail: 'Dappled sunlit highlight', x: 68, y: 52 },
    ],
  },
  {
    id: 'koma-09',
    title: 'Yellow Cap Under Arena Lights',
    originalFilename: '1008869269.ARW',
    src: '/src/assets/images/koma_09.webp',
    category: 'Street',
    caption: 'Portrait in a bright yellow cap and glasses caught in dramatic side light against dark stadium bokeh.',
    objects: ['portrait', 'cap', 'glasses', 'person', 'bokeh', 'lights'],
    lighting: 'Stage spotlight',
    mood: ['dramatic', 'editorial', 'contrast'],
    colors: [
      { hex: '#050814', name: 'Arena Midnight' },
      { hex: '#A29465', name: 'Warm Highlight' },
      { hex: '#2E2E37', name: 'Slate Shadow' },
      { hex: '#3D080A', name: 'Deep Burgundy' },
    ],
    colorFamilies: ['gold', 'amber', 'charcoal', 'blue'],
    dimensions: '6656 × 9984',
    fileSize: '18.3 MB',
    camera: 'Sony ILCE-7RM6',
    focalLength: '400mm',
    aperture: 'f/4.5',
    shutterSpeed: '1/400s',
    iso: 160,
    location: 'Evening Arena',
    sharpnessScore: 99,
    capturedAt: 'May 13, 12:24',
    indexedMs: 11,
    collection: 'Candid · Portraits',
    opticalPins: [
      { label: 'Eye & glasses', detail: '400mm f/4.5 razor focus', x: 48, y: 48 },
      { label: 'Arena bokeh', detail: 'Circular specular orbs', x: 72, y: 24 },
    ],
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.kyoto,
    burstReason: 'Alternate framing in burst',
  },
  {
    id: 'koma-10',
    title: 'Brick Alleyway Portrait',
    originalFilename: '5861560005.RW2',
    src: '/src/assets/images/koma_10.webp',
    category: 'Editorial',
    caption: 'Natural-light portrait in black frames and dark scarf standing beside weathered red brick.',
    objects: ['portrait', 'glasses', 'brick', 'wall', 'scarf', 'doorway'],
    lighting: 'Soft window bounce',
    mood: ['honest', 'intimate', 'natural'],
    colors: [
      { hex: '#6C5349', name: 'Weathered Brick' },
      { hex: '#150F10', name: 'Deep Coat' },
      { hex: '#39302E', name: 'Mortar Shadow' },
      { hex: '#957871', name: 'Warm Stone' },
    ],
    colorFamilies: ['terracotta', 'warm', 'charcoal'],
    dimensions: '8144 × 5424',
    fileSize: '10.7 MB',
    camera: 'Lumix DC-S1RM2',
    focalLength: '40mm',
    aperture: 'f/2.8',
    shutterSpeed: '1/125s',
    iso: 80,
    location: 'Brick Courtyard',
    sharpnessScore: 97,
    capturedAt: 'Apr 17, 20:59',
    indexedMs: 10,
    collection: 'Candid · Portraits',
    opticalPins: [
      { label: 'Catchlight', detail: '40mm f/2.8 natural falloff', x: 46, y: 42 },
      { label: 'Brick texture', detail: 'Soft background blur', x: 22, y: 36 },
    ],
    burstNearMissSrc: BURST_NEAR_MISS_ASSETS.wedding,
    burstReason: 'Slight head turn take',
  },
  {
    id: 'koma-11',
    title: 'Backlit Autumn Maple Leaves',
    originalFilename: 'DSC_0003.NEF',
    src: '/src/assets/images/koma_11.webp',
    category: 'Botanical',
    caption: 'Burnt orange maple leaves glowing in low afternoon sunlight against dark townhouse windows.',
    objects: ['leaves', 'maple', 'autumn', 'branches', 'sunlight', 'windows'],
    lighting: 'Golden hour',
    mood: ['autumnal', 'warm', 'luminous'],
    colors: [
      { hex: '#5D1E05', name: 'Burnt Sienna' },
      { hex: '#211612', name: 'Dark Bark' },
      { hex: '#5C3622', name: 'Chestnut' },
      { hex: '#8B6342', name: 'Amber Leaf' },
    ],
    colorFamilies: ['terracotta', 'amber', 'warm'],
    dimensions: '4032 × 6048',
    fileSize: '11.8 MB',
    camera: 'Nikon Z5 II',
    focalLength: '85mm',
    aperture: 'f/1.8',
    shutterSpeed: '1/2500s',
    iso: 100,
    location: 'Townhouse Street',
    sharpnessScore: 96,
    capturedAt: 'Jan 01, 00:00',
    indexedMs: 9,
    collection: 'Botanical · Daylight',
    opticalPins: [
      { label: 'Translucent veins', detail: '85mm f/1.8 backlight', x: 52, y: 46 },
      { label: 'Shadow frame', detail: '1/2500s crisp leaf edge', x: 24, y: 68 },
    ],
  },
  {
    id: 'koma-12',
    title: 'Cafe Window Portrait & Plant',
    originalFilename: 'R__00377.DNG',
    src: '/src/assets/images/koma_12.webp',
    category: 'Editorial',
    caption: 'Candid indoor portrait by a bright window with rustic wood paneling and a potted green plant.',
    objects: ['portrait', 'glasses', 'plant', 'wood', 'cafe', 'window'],
    lighting: 'Morning window',
    mood: ['warm', 'candid', 'editorial'],
    colors: [
      { hex: '#1E1215', name: 'Espresso' },
      { hex: '#6B604E', name: 'Aged Wood' },
      { hex: '#3E392E', name: 'Foliage Shadow' },
      { hex: '#B09E90', name: 'Warm Plaster' },
    ],
    colorFamilies: ['warm', 'beige', 'charcoal'],
    dimensions: '6016 × 4012',
    fileSize: '10.1 MB',
    camera: 'Sigma FP2',
    focalLength: '40mm',
    aperture: 'f/2.5',
    shutterSpeed: '1/125s',
    iso: 1000,
    location: 'Neighborhood Cafe',
    sharpnessScore: 95,
    capturedAt: 'Nov 07, 11:58',
    indexedMs: 11,
    collection: 'Editorial · Light',
    opticalPins: [
      { label: 'Window key light', detail: '40mm f/2.5 gentle wrap', x: 64, y: 40 },
      { label: 'Potted greenery', detail: 'Background color balance', x: 20, y: 54 },
    ],
  },
  {
    id: 'koma-13',
    title: 'Red Steel Truss Against Sky',
    originalFilename: '9965091543.RW2',
    src: '/src/assets/images/koma_13.webp',
    category: 'Architecture',
    caption: 'Diagonal red-painted steel tower lattice cutting cleanly across crisp blue sky and white clouds.',
    objects: ['tower', 'steel', 'truss', 'sky', 'clouds', 'hedge'],
    lighting: 'Direct midday sun',
    mood: ['graphic', 'bold', 'minimal'],
    colors: [
      { hex: '#5D3824', name: 'Rust Red' },
      { hex: '#536A77', name: 'Cerulean Sky' },
      { hex: '#BEBFCC', name: 'Cloud White' },
      { hex: '#263B38', name: 'Deep Hedge' },
    ],
    colorFamilies: ['terracotta', 'blue', 'cream'],
    dimensions: '5424 × 8144',
    fileSize: '16.5 MB',
    camera: 'Lumix DC-S1RM2',
    focalLength: '40mm',
    aperture: 'f/8.0',
    shutterSpeed: '1/320s',
    iso: 80,
    location: 'Industrial Park',
    sharpnessScore: 99,
    capturedAt: 'Apr 16, 12:56',
    indexedMs: 9,
    collection: 'Geometry · Steel',
    opticalPins: [
      { label: 'Steel rivets', detail: 'f/8.0 edge-to-edge sharpness', x: 54, y: 38 },
      { label: 'Sky contrast', detail: 'ISO 80 clean gradient', x: 76, y: 24 },
    ],
  },
  {
    id: 'koma-14',
    title: 'Brick Wall Murals & Shadows',
    originalFilename: 'IMG_4661.DNG',
    src: '/src/assets/images/koma_14.webp',
    category: 'Street',
    caption: 'Painted mountain and retro sign murals mounted on sun-baked brick above alley dumpsters.',
    objects: ['brick', 'mural', 'alley', 'shadow', 'street', 'paintings'],
    lighting: 'Late afternoon sun',
    mood: ['urban', 'textured', 'warm'],
    colors: [
      { hex: '#A87E65', name: 'Sunlit Brick' },
      { hex: '#6D5E52', name: 'Mortar Taupe' },
      { hex: '#877365', name: 'Warm Clay' },
      { hex: '#35302E', name: 'Hard Shadow' },
    ],
    colorFamilies: ['terracotta', 'warm', 'beige'],
    dimensions: '6048 × 8064',
    fileSize: '30.4 MB',
    camera: 'iPhone 18 Pro Max',
    focalLength: '7mm',
    aperture: 'f/1.8',
    shutterSpeed: '1/1900s',
    iso: 64,
    location: 'Alleyway Gallery',
    sharpnessScore: 97,
    capturedAt: 'Sep 22, 16:56',
    indexedMs: 11,
    collection: 'Brick · Murals',
    opticalPins: [
      { label: 'Mural brushwork', detail: '48MP ProRAW brick detail', x: 64, y: 36 },
      { label: 'Raking shadow', detail: 'Clean afternoon angle', x: 74, y: 68 },
    ],
  },
  {
    id: 'koma-15',
    title: 'Grey Squirrel on Fence Post',
    originalFilename: 'DSCF0380.RAF',
    src: '/src/assets/images/koma_15.webp',
    category: 'Landscape',
    caption: 'Alert eastern grey squirrel perched on a weathered cedar fence with soft golden-green bokeh behind.',
    objects: ['squirrel', 'fence', 'wood', 'tail', 'wildlife', 'fur'],
    lighting: 'Soft afternoon light',
    mood: ['alert', 'intimate', 'natural'],
    colors: [
      { hex: '#3F3E40', name: 'Slate Fur' },
      { hex: '#5E5F52', name: 'Olive Bokeh' },
      { hex: '#2A2A2A', name: 'Cedar Shadow' },
      { hex: '#8A8D78', name: 'Sage Mist' },
    ],
    colorFamilies: ['silver', 'green', 'charcoal', 'cool'],
    dimensions: '7728 × 5152',
    fileSize: '15.3 MB',
    camera: 'Fujifilm X-H2',
    focalLength: '400mm',
    aperture: 'f/4.5',
    shutterSpeed: '1/250s',
    iso: 640,
    location: 'Backyard Garden',
    sharpnessScore: 99,
    capturedAt: 'Sep 01, 17:58',
    indexedMs: 10,
    collection: 'Wildlife · Sharp',
    opticalPins: [
      { label: 'Eye & whiskers', detail: '400mm f/4.5 tack sharp', x: 58, y: 42 },
      { label: 'Weathered cedar', detail: 'Smooth background melt', x: 34, y: 76 },
    ],
  },
];

export const COLOR_SWATCHES = [
  { label: 'Crimson', hex: '#B30E1F' },
  { label: 'Terracotta', hex: '#A87E65' },
  { label: 'Amber', hex: '#9B823B' },
  { label: 'Meadow', hex: '#6A7E40' },
  { label: 'Dusk Blue', hex: '#6D8BA7' },
  { label: 'Slate', hex: '#394446' },
] as const;

export const LIGHTING_FILTERS = [
  'All',
  'Afternoon sun',
  'Blue hour dusk',
  'Night street',
  'Golden hour',
  'Morning window',
] as const;

export const CATEGORY_FILTERS: Array<'All' | AssetCategory> = [
  'All',
  'Architecture',
  'Landscape',
  'Editorial',
  'Street',
  'Botanical',
];

export const HERO_PILLS = [
  { id: 'shoots', label: 'Trip Camera Rolls', subtitle: '1,000+ iPhone & RAW' },
  { id: 'moodboards', label: 'Wildlife & Field', subtitle: '400mm burst keepers' },
  { id: 'brand', label: 'Instagram Feeds', subtitle: 'Color-matched sets' },
  { id: 'exports', label: 'Burst Stacks', subtitle: 'Sharpest pick promoted' },
  { id: 'raw', label: 'RAW & DNG Cards', subtitle: 'ARW · RAF · NEF' },
  { id: 'screenshots', label: 'Client Selects', subtitle: 'Instant review decks' },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Does Koma upload my photos or train AI on my archive?',
    answer:
      'Never. Every vision index, sharpness check, duplicate stack, and search embedding runs locally on your Mac using Apple Silicon. Your original RAW, HEIC, and JPEG files stay untouched in your own folders.',
  },
  {
    question: 'What happens to my existing folders and filenames?',
    answer:
      'Nothing is moved, renamed, or locked inside a proprietary vault. Koma reads your existing folders and external SSDs in place, building a tiny local index beside your archive.',
  },
  {
    question: 'How does burst stacking and auto-culling work?',
    answer:
      'When you shoot rapid bursts of a trip, street scene, or portrait, Koma scores eye sharpness, exposure, and framing, promotes the cleanest frame to the top, and neatly folds near-duplicates underneath without deleting anything.',
  },
  {
    question: 'Can I search photos on an unplugged external SSD?',
    answer:
      'Yes. Koma keeps compact searchable previews locally so you can browse, search by scene or color, and organize albums even when your external archive drives are disconnected.',
  },
  {
    question: 'What is included when Early Access opens?',
    answer:
      'Waitlist members receive first access to the Apple Silicon macOS build with a 14-day free local trial (no card required), followed by an optional $49 one-time Founding Edition v1 license.',
  },
] as const;
