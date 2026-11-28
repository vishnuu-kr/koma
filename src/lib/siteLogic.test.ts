import test from 'node:test';
import assert from 'node:assert/strict';
import { NOT_FOUND_META, ROUTES, normalizePathname, resolveRoute } from '../app/router.ts';
import { HELP_ARTICLES } from '../features/help/helpData.ts';
import { filterHelpArticles } from '../features/help/helpSearch.ts';
import {
  generatePassCode,
  generateSupportTicketId,
  hasValidationErrors,
  validateContactForm,
  validateEmail,
} from './validation.ts';

test('router normalizes paths and resolves all launch pages accurately', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/help/'), '/help');
  assert.equal(normalizePathname('/product?ref=nav#specs'), '/product');

  assert.equal(resolveRoute('/').id, 'home');
  assert.equal(resolveRoute('/product').id, 'product');
  assert.equal(resolveRoute('/reserve/').id, 'reserve');
  assert.equal(resolveRoute('/help').id, 'help');
  assert.equal(resolveRoute('/about').id, 'about');
  assert.equal(resolveRoute('/contact').id, 'contact');
  assert.equal(resolveRoute('/privacy').id, 'privacy');
  assert.equal(resolveRoute('/terms').id, 'terms');
  assert.equal(resolveRoute('/refunds').id, 'refunds');
  assert.equal(resolveRoute('/unknown-url-path').id, 'not-found');
  assert.equal(NOT_FOUND_META.noIndex, true);
});

test('every public route defines unique SEO title and meta description within healthy lengths', () => {
  const routes = Object.values(ROUTES);
  const titles = new Set(routes.map((r) => r.title));
  const descriptions = new Set(routes.map((r) => r.description));

  assert.equal(titles.size, routes.length);
  assert.equal(descriptions.size, routes.length);

  for (const route of routes) {
    assert.ok(route.title.length >= 20 && route.title.length <= 75, `Title out of range: ${route.title}`);
    assert.ok(
      route.description.length >= 90 && route.description.length <= 185,
      `Description out of range: ${route.description}`,
    );
  }
});

test('help search filters by category, matches keywords, and returns clean empty state', () => {
  const allResults = filterHelpArticles(HELP_ARTICLES, '', 'All');
  assert.equal(allResults.articles.length, HELP_ARTICLES.length);

  const rawSearch = filterHelpArticles(HELP_ARTICLES, 'ProRAW', 'All');
  assert.ok(rawSearch.articles.length >= 1);
  assert.equal(rawSearch.articles[0].id, 'supported-formats');

  const categoryOnly = filterHelpArticles(HELP_ARTICLES, '', 'Privacy & Storage');
  assert.ok(categoryOnly.articles.length >= 2);
  assert.ok(categoryOnly.articles.every((a) => a.category === 'Privacy & Storage'));

  const noResults = filterHelpArticles(HELP_ARTICLES, 'zzzz_nonexistent_term', 'All');
  assert.equal(noResults.articles.length, 0);
});

test('email and contact validation enforce real rules and deterministic codes', () => {
  assert.ok(validateEmail('') !== null);
  assert.ok(validateEmail('not-an-email') !== null);
  assert.equal(validateEmail('alex@studio.co'), null);

  const codeA = generatePassCode('Alex@Studio.co');
  const codeB = generatePassCode('alex@studio.co');
  assert.equal(codeA, codeB);
  assert.match(codeA, /^#KM-\d{4}$/);

  const ticket = generateSupportTicketId('alex@studio.co', 'Camera RAW Request');
  assert.match(ticket, /^SUP-\d{4}$/);

  const badContact = validateContactForm({
    name: 'A',
    email: 'bad',
    topic: '',
    message: 'Too short',
  });
  assert.equal(hasValidationErrors(badContact), true);
  assert.ok(badContact.name && badContact.email && badContact.topic && badContact.message);

  const goodContact = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@studio.co',
    topic: 'Camera RAW Request',
    message: 'Will Koma v1 support Leica SL3 DNG files natively on launch?',
  });
  assert.equal(hasValidationErrors(goodContact), false);
});
