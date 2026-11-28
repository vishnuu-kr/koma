import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_ASSETS } from '../data/assets';
import {
  colorDistance,
  computeVisualSimilarity,
  filterAndSortAssets,
  hexToRgb,
  scoreAssetForQuery,
} from './assetEngine';

test('hexToRgb parses valid hex colors and rejects malformed values', () => {
  assert.deepEqual(hexToRgb('#B56B45'), { r: 181, g: 107, b: 69 });
  assert.deepEqual(hexToRgb('2B4A50'), { r: 43, g: 74, b: 80 });
  assert.equal(hexToRgb('not-a-hex'), null);
});

test('colorDistance returns 0 for identical colors and higher values for opposite hues', () => {
  assert.equal(colorDistance('#B56B45', '#B56B45'), 0);
  const warmClose = colorDistance('#B56B45', '#D98A46');
  const warmVsTeal = colorDistance('#B56B45', '#2B4A50');
  assert.ok(warmClose < warmVsTeal, 'Terracotta should be closer to ochre than deep teal');
});

test('natural language query ranks terracotta architecture first for sunlit arches', () => {
  const results = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'warm sunlit terracotta arches',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.ok(results.length >= 1);
  assert.equal(results[0].asset.id, 'koma-01');
  assert.ok(results[0].matchReasons.length > 0);
});

test('natural language query finds ceramic vessel and rainy Tokyo lanterns accurately', () => {
  const ceramic = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'minimal ceramic vase',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.equal(ceramic[0].asset.id, 'koma-02');

  const tokyo = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'rainy tokyo lanterns',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.equal(tokyo[0].asset.id, 'koma-05');
});

test('color swatch filter filters and sorts by closest perceptual palette match', () => {
  const greens = filterAndSortAssets(INITIAL_ASSETS, {
    query: '',
    category: 'All',
    colorHex: '#4E7D34',
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'color',
  });
  assert.ok(greens.length >= 2);
  const topIds = greens.slice(0, 2).map((r) => r.asset.id);
  assert.ok(topIds.includes('koma-04') && topIds.includes('koma-06'));
});

test('visual similarity ranks reference asset at 100% and warm dunes near warm arches', () => {
  const arch = INITIAL_ASSETS.find((a) => a.id === 'koma-01')!;
  const dunes = INITIAL_ASSETS.find((a) => a.id === 'koma-08')!;
  const cliffs = INITIAL_ASSETS.find((a) => a.id === 'koma-03')!;

  const selfSim = computeVisualSimilarity(arch, arch);
  assert.equal(selfSim.percent, 100);

  const warmPair = computeVisualSimilarity(arch, dunes);
  const coolPair = computeVisualSimilarity(arch, cliffs);
  assert.ok(
    warmPair.percent > coolPair.percent,
    `Expected warm dunes (${warmPair.percent}%) to score higher than cool cliffs (${coolPair.percent}%) against terracotta arches`
  );
});

test('unmatched natural language query returns empty array cleanly', () => {
  const results = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'submarine underwater volcano',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.equal(results.length, 0);
});

test('hex code typed directly into search bar matches close palette assets', () => {
  const res = scoreAssetForQuery(INITIAL_ASSETS[0], '#B56B45');
  assert.ok(res.score >= 90);
});
