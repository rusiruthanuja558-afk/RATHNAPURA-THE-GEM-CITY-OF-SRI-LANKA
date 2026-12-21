import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDirectionsUrl,
  buildMapsSearchUrl,
  filterAttractions,
  filterGallery,
  normalizeLanguage,
  validateContactForm,
} from './filters';
import { ATTRACTIONS } from '../data/attractions';
import { GEMSTONES } from '../data/gems';
import { GALLERY_ITEMS } from '../data/guide';

test('normalizeLanguage defaults to en and accepts si', () => {
  assert.equal(normalizeLanguage(null), 'en');
  assert.equal(normalizeLanguage('fr'), 'en');
  assert.equal(normalizeLanguage('si'), 'si');
});

test('gemstones exhibition contains all 8 requested stones', () => {
  const names = GEMSTONES.map((g) => g.id);
  for (const expected of [
    'blue-sapphire',
    'star-sapphire',
    'ruby',
    'cats-eye',
    'alexandrite',
    'spinel',
    'garnet',
    'topaz',
  ]) {
    assert.ok(names.includes(expected), `missing gemstone: ${expected}`);
  }
});

test('filterAttractions distinguishes city vs district and supports Sinhala search', () => {
  const city = filterAttractions(ATTRACTIONS, 'city');
  const district = filterAttractions(ATTRACTIONS, 'district');
  assert.ok(city.length > 0 && district.length > 0);
  assert.equal(city.length + district.length, ATTRACTIONS.length);

  const bopath = filterAttractions(ATTRACTIONS, 'all', 'බෝපත්');
  assert.equal(bopath.length, 1);
  assert.equal(bopath[0].id, 'bopath-ella');

  const waterfalls = filterAttractions(ATTRACTIONS, 'all', '', 'waterfall');
  assert.ok(waterfalls.length >= 3);
});

test('filterGallery filters accurately by category', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'all').length, GALLERY_ITEMS.length);
  const gems = filterGallery(GALLERY_ITEMS, 'gems');
  assert.ok(gems.length >= 2);
  assert.ok(gems.every((g) => g.category === 'gems'));
});

test('Google Maps URL builders encode destinations properly', () => {
  assert.equal(
    buildDirectionsUrl(6.7989, 80.3694),
    'https://www.google.com/maps/dir/?api=1&destination=6.7989%2C80.3694'
  );
  assert.equal(
    buildMapsSearchUrl('hotels in Ratnapura'),
    'https://www.google.com/maps/search/?api=1&query=hotels%20in%20Ratnapura'
  );
});

test('validateContactForm catches missing fields and passes valid input', () => {
  const bad = validateContactForm({ name: '', email: 'nope', topic: 'tourism', message: 'hi' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name && bad.errors.email && bad.errors.message);

  const good = validateContactForm({
    name: 'Nimal Perera',
    email: 'nimal@example.org',
    topic: 'tourism',
    message: 'Looking forward to visiting Bopath Ella and the gem museum.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});
