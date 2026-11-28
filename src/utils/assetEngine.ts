import type { AssetCategory, VisualAsset } from '../data/assets';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface SearchFilters {
  query: string;
  category: AssetCategory | 'All';
  colorHex: string | null;
  lighting: string | 'All';
  referenceAssetId: string | null;
  sortBy: 'relevance' | 'color' | 'newest' | 'name';
}

export interface RankedAsset {
  asset: VisualAsset;
  score: number;
  similarityPercent: number | null;
  colorDistanceScore: number | null;
  matchReasons: string[];
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'or',
  'with',
  'in',
  'on',
  'of',
  'at',
  'by',
  'for',
  'to',
  'from',
  'near',
  'photo',
  'image',
  'picture',
  'shot',
  'frame',
]);

const COLOR_SYNONYMS: Record<string, string[]> = {
  terracotta: ['terracotta', 'clay', 'rust', 'sienna', 'earthy', 'orange', 'warm'],
  orange: ['orange', 'amber', 'terracotta', 'sunset', 'warm'],
  amber: ['amber', 'gold', 'lantern', 'sunset', 'warm'],
  gold: ['gold', 'golden', 'ochre', 'amber', 'sand', 'warm'],
  green: ['green', 'emerald', 'matcha', 'botanical', 'leaf', 'leaves', 'foliage', 'fern', 'moss'],
  emerald: ['emerald', 'green', 'forest', 'moss', 'foliage'],
  teal: ['teal', 'ocean', 'blue', 'sea', 'coastal', 'cool'],
  blue: ['blue', 'indigo', 'teal', 'slate', 'sky', 'twilight', 'cool'],
  beige: ['beige', 'cream', 'sand', 'travertine', 'chalk', 'neutral', 'oak'],
  gray: ['gray', 'grey', 'silver', 'aluminum', 'concrete', 'charcoal', 'monochrome'],
  silver: ['silver', 'aluminum', 'metal', 'metallic', 'alloy', 'gray'],
  dark: ['dark', 'night', 'moody', 'shadow', 'charcoal', 'basalt', 'black'],
  warm: ['warm', 'golden', 'sunset', 'terracotta', 'amber', 'sunlit'],
  cool: ['cool', 'teal', 'slate', 'blue', 'mist', 'overcast', 'dawn'],
};

export function hexToRgb(hex: string): RgbColor | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return null;
  }
  return {
    r: parseInt(cleaned.slice(0, 2), 16),
    g: parseInt(cleaned.slice(2, 4), 16),
    b: parseInt(cleaned.slice(4, 6), 16),
  };
}

/**
 * Redmean weighted perceptual RGB distance (0 = identical, ~765 = max opposite).
 */
export function colorDistance(hexA: string, hexB: string): number {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return 999;

  const rMean = (a.r + b.r) / 2;
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;

  return Math.sqrt(
    (2 + rMean / 256) * dr * dr +
      4 * dg * dg +
      (2 + (255 - rMean) / 256) * db * db
  );
}

export function minPaletteDistance(targetHex: string, asset: VisualAsset): number {
  if (!asset.colors.length) return 999;
  let best = 999;
  for (const c of asset.colors) {
    const dist = colorDistance(targetHex, c.hex);
    if (dist < best) best = dist;
  }
  return best;
}

export function tokenizeQuery(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9#\s-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function tokenMatchesPhrase(phrase: string, token: string): boolean {
  const words = phrase.toLowerCase().split(/[\s-]+/).filter(Boolean);
  const t = token.toLowerCase();
  const tStem = t.endsWith('es') && t.length > 4 ? t.slice(0, -2) : t.endsWith('s') && t.length > 3 ? t.slice(0, -1) : t;
  return words.some((w) => {
    const wStem = w.endsWith('es') && w.length > 4 ? w.slice(0, -2) : w.endsWith('s') && w.length > 3 ? w.slice(0, -1) : w;
    return w === t || wStem === tStem || (t.length >= 4 && w.startsWith(t)) || (w.length >= 4 && t.startsWith(w));
  });
}

export function scoreAssetForQuery(
  asset: VisualAsset,
  rawQuery: string
): { score: number; reasons: string[] } {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return { score: 0, reasons: [] };
  }

  // Direct hex code search support (e.g. "#B56B45")
  if (/^#?[0-9a-fA-F]{6}$/.test(trimmed)) {
    const normalized = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
    const dist = minPaletteDistance(normalized, asset);
    if (dist <= 220) {
      const score = Math.round(Math.max(10, 100 - dist * 0.4));
      return { score, reasons: [`Color proximity to ${normalized.toUpperCase()}`] };
    }
    return { score: 0, reasons: [] };
  }

  const tokens = tokenizeQuery(trimmed);
  if (tokens.length === 0) {
    return { score: 0, reasons: [] };
  }

  const objectsLower = asset.objects.map((o) => o.toLowerCase());
  const moodLower = asset.mood.map((m) => m.toLowerCase());
  const colorNamesLower = asset.colors.map((c) => c.name.toLowerCase());
  const familiesLower = asset.colorFamilies.map((f) => f.toLowerCase());

  let totalScore = 0;
  const reasons: string[] = [];
  const addedReasons = new Set<string>();

  const addReason = (label: string) => {
    if (!addedReasons.has(label) && reasons.length < 3) {
      addedReasons.add(label);
      reasons.push(label);
    }
  };

  for (const token of tokens) {
    let tokenMatched = false;

    if (tokenMatchesPhrase(asset.title, token)) {
      totalScore += 28;
      tokenMatched = true;
      addReason(`Title: ${token}`);
    }

    const matchedObj = objectsLower.find((o) => tokenMatchesPhrase(o, token));
    if (matchedObj) {
      totalScore += 26;
      tokenMatched = true;
      addReason(`Object: ${matchedObj}`);
    }

    if (tokenMatchesPhrase(asset.category, token) || tokenMatchesPhrase(asset.collection, token)) {
      totalScore += 20;
      tokenMatched = true;
      addReason(`Category: ${asset.category}`);
    }

    if (tokenMatchesPhrase(asset.lighting, token)) {
      totalScore += 22;
      tokenMatched = true;
      addReason(`Lighting: ${asset.lighting}`);
    }

    const matchedMood = moodLower.find((m) => tokenMatchesPhrase(m, token));
    if (matchedMood) {
      totalScore += 16;
      tokenMatched = true;
      addReason(`Mood: ${matchedMood}`);
    }

    const matchedColorName = colorNamesLower.find((c) => tokenMatchesPhrase(c, token));
    if (matchedColorName || familiesLower.some((f) => tokenMatchesPhrase(f, token))) {
      totalScore += 22;
      tokenMatched = true;
      addReason(`Color: ${matchedColorName ?? token}`);
    }

    if (tokenMatchesPhrase(asset.caption, token)) {
      totalScore += 14;
      tokenMatched = true;
    }

    // Synonym expansion for natural-language queries
    if (!tokenMatched && COLOR_SYNONYMS[token]) {
      const synonyms = COLOR_SYNONYMS[token];
      const synHit = synonyms.find(
        (syn) =>
          familiesLower.some((f) => tokenMatchesPhrase(f, syn)) ||
          moodLower.some((m) => tokenMatchesPhrase(m, syn)) ||
          tokenMatchesPhrase(asset.caption, syn)
      );
      if (synHit) {
        totalScore += 12;
        addReason(`Tone: ${token}`);
      }
    }
  }

  return { score: totalScore, reasons };
}

/**
 * Computes visual similarity (0-100) between a reference asset and a candidate asset
 * based on perceptual palette harmony, lighting, mood, category, and shared objects.
 */
export function computeVisualSimilarity(
  reference: VisualAsset,
  candidate: VisualAsset
): { percent: number; reasons: string[] } {
  if (reference.id === candidate.id) {
    return { percent: 100, reasons: ['Reference frame'] };
  }

  const reasons: string[] = [];

  // 1. Perceptual palette similarity (up to 52 pts)
  let paletteDistSum = 0;
  for (const refColor of reference.colors) {
    paletteDistSum += minPaletteDistance(refColor.hex, candidate);
  }
  const avgDist = reference.colors.length ? paletteDistSum / reference.colors.length : 450;
  const paletteScore = Math.max(0, Math.min(52, 52 * (1 - avgDist / 480)));
  if (paletteScore >= 28) {
    reasons.push('Similar color palette');
  }

  // 2. Color family & warm/cool temperature harmony (up to 20 pts, penalize warm-vs-cool clash)
  const refFamilies = new Set(reference.colorFamilies.map((f) => f.toLowerCase()));
  const candFamilies = new Set(candidate.colorFamilies.map((f) => f.toLowerCase()));
  const sharedFamilies = candidate.colorFamilies.filter((f) =>
    refFamilies.has(f.toLowerCase())
  );
  let familyScore = Math.min(16, sharedFamilies.length * 6);
  const refWarm = refFamilies.has('warm');
  const refCool = refFamilies.has('cool');
  const candWarm = candFamilies.has('warm');
  const candCool = candFamilies.has('cool');
  if ((refWarm && candWarm) || (refCool && candCool)) {
    familyScore += 6;
  } else if ((refWarm && candCool && !candWarm) || (refCool && candWarm && !candCool)) {
    familyScore -= 12;
  }

  // 3. Mood & lighting overlap (up to 20 pts)
  const refMoods = new Set(reference.mood.map((m) => m.toLowerCase()));
  const sharedMoods = candidate.mood.filter((m) => refMoods.has(m.toLowerCase()));
  let moodScore = Math.min(12, sharedMoods.length * 6);
  if (reference.lighting.toLowerCase() === candidate.lighting.toLowerCase()) {
    moodScore += 8;
    reasons.push(`Same lighting: ${candidate.lighting}`);
  } else if (sharedMoods.length > 0) {
    reasons.push(`Shared mood: ${sharedMoods[0]}`);
  }

  // 4. Category & object overlap (up to 12 pts — secondary to visual color/tone harmony)
  let subjectScore = 0;
  if (reference.category === candidate.category) {
    subjectScore += 8;
    reasons.push(`Same category: ${candidate.category}`);
  }
  const refObjs = new Set(reference.objects.map((o) => o.toLowerCase()));
  const sharedObjs = candidate.objects.filter((o) => refObjs.has(o.toLowerCase()));
  if (sharedObjs.length > 0) {
    subjectScore += Math.min(4, sharedObjs.length * 3);
    reasons.push(`Shared object: ${sharedObjs[0]}`);
  }

  const percent = Math.max(18, Math.min(98, Math.round(paletteScore + familyScore + moodScore + subjectScore)));
  if (reasons.length === 0) {
    reasons.push('Compositional contrast');
  }

  return { percent, reasons: reasons.slice(0, 2) };
}

export function filterAndSortAssets(
  assets: VisualAsset[],
  filters: SearchFilters
): RankedAsset[] {
  const referenceAsset = filters.referenceAssetId
    ? assets.find((a) => a.id === filters.referenceAssetId) ?? null
    : null;

  const hasQuery = filters.query.trim().length > 0;
  const hasColor = Boolean(filters.colorHex);

  const ranked: RankedAsset[] = [];

  for (const asset of assets) {
    if (filters.category !== 'All' && asset.category !== filters.category) {
      continue;
    }

    if (
      filters.lighting !== 'All' &&
      asset.lighting.toLowerCase() !== filters.lighting.toLowerCase()
    ) {
      continue;
    }

    const reasons: string[] = [];
    let score = 50;

    if (hasQuery) {
      const qResult = scoreAssetForQuery(asset, filters.query);
      if (qResult.score <= 0) {
        continue;
      }
      score = qResult.score;
      reasons.push(...qResult.reasons);
    }

    let colorDistanceScore: number | null = null;
    if (hasColor && filters.colorHex) {
      const dist = minPaletteDistance(filters.colorHex, asset);
      colorDistanceScore = Math.round(dist);
      // Filter out clearly unrelated hues when color filter is active
      if (dist > 235) {
        continue;
      }
      const colorBoost = Math.max(0, 100 - dist * 0.42);
      score += colorBoost;
      reasons.unshift(`Palette match (${Math.round(Math.max(55, 100 - dist / 3.5))}%)`);
    }

    let similarityPercent: number | null = null;
    if (referenceAsset) {
      const sim = computeVisualSimilarity(referenceAsset, asset);
      similarityPercent = sim.percent;
      score = sim.percent * 2 + (hasQuery ? score * 0.4 : 0);
      reasons.unshift(...sim.reasons);
    }

    ranked.push({
      asset,
      score,
      similarityPercent,
      colorDistanceScore,
      matchReasons: Array.from(new Set(reasons)).slice(0, 3),
    });
  }

  ranked.sort((a, b) => {
    if (referenceAsset) {
      return (b.similarityPercent ?? 0) - (a.similarityPercent ?? 0);
    }
    if (filters.sortBy === 'color' && hasColor) {
      return (a.colorDistanceScore ?? 999) - (b.colorDistanceScore ?? 999);
    }
    if (filters.sortBy === 'name') {
      return a.asset.title.localeCompare(b.asset.title);
    }
    if (filters.sortBy === 'newest') {
      return b.asset.id.localeCompare(a.asset.id);
    }
    if (hasQuery || hasColor) {
      return b.score - a.score;
    }
    return 0;
  });

  return ranked;
}
