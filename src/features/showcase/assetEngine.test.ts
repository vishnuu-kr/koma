import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_ASSETS } from './assets.ts';
import {
  colorDistance,
  computeVisualSimilarity,
  filterAndSortAssets,
  hexToRgb,
  scoreAssetForQuery,
} from './assetEngine.ts';

test('hexToRgb parses valid hex colors and rejects malformed values', () => {
  assert.deepEqual(hexToRgb('#B30E1F'), { r: 179, g: 14, b: 31 });
  assert.deepEqual(hexToRgb('394446'), { r: 57, g: 68, b: 70 });
  assert.equal(hexToRgb('not-a-hex'), null);
});

test('colorDistance returns 0 for identical colors and higher values for opposite hues', () => {
  assert.equal(colorDistance('#B30E1F', '#B30E1F'), 0);
  const warmClose = colorDistance('#B30E1F', '#A87E65');
  const warmVsBlue = colorDistance('#B30E1F', '#6D8BA7');
  assert.ok(warmClose < warmVsBlue, 'Crimson should be closer to terracotta than dusk blue');
});

test('natural language query ranks crimson dahlia blooms first', () => {
  const results = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'crimson dahlia blooms',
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

test('natural language query finds yellow neon street tunnel and red steel truss accurately', () => {
  const neon = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'yellow neon street tunnel',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.equal(neon[0].asset.id, 'koma-05');

  const truss = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'red steel truss tower',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.equal(truss[0].asset.id, 'koma-13');
});

test('color swatch filter filters and sorts by closest perceptual palette match', () => {
  const greens = filterAndSortAssets(INITIAL_ASSETS, {
    query: '',
    category: 'All',
    colorHex: '#6A7E40',
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'color',
  });
  assert.ok(greens.length >= 1);
  assert.equal(greens[0].asset.id, 'koma-04');
});

test('visual similarity ranks reference asset at 100% and warm brick near warm brick', () => {
  const brickPortrait = INITIAL_ASSETS.find((a) => a.id === 'koma-10')!;
  const brickMural = INITIAL_ASSETS.find((a) => a.id === 'koma-14')!;
  const duskLamp = INITIAL_ASSETS.find((a) => a.id === 'koma-03')!;

  const selfSim = computeVisualSimilarity(brickPortrait, brickPortrait);
  assert.equal(selfSim.percent, 100);

  const warmPair = computeVisualSimilarity(brickPortrait, brickMural);
  const coolPair = computeVisualSimilarity(brickPortrait, duskLamp);
  assert.ok(
    warmPair.percent > coolPair.percent,
    `Expected warm brick mural (${warmPair.percent}%) to score higher than dusk lamp (${coolPair.percent}%) against brick portrait`,
  );
});

test('unmatched natural language query returns empty array cleanly', () => {
  const results = filterAndSortAssets(INITIAL_ASSETS, {
    query: 'astronaut spaceship moonwalk',
    category: 'All',
    colorHex: null,
    lighting: 'All',
    referenceAssetId: null,
    sortBy: 'relevance',
  });
  assert.equal(results.length, 0);
});

test('hex code typed directly into search bar matches close palette assets', () => {
  const res = scoreAssetForQuery(INITIAL_ASSETS[0], '#B30E1F');
  assert.ok(res.score >= 90);
});
