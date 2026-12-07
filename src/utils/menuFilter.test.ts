import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS, BUSINESS_INFO, HERO_SLIDES } from '../data/warungData';
import {
  buildGoogleMapsSearchUrl,
  buildWhatsAppUrl,
  filterMenuItems,
  formatRupiah,
  getMenuCounts,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
} from './menuFilter';

test('filterMenuItems returns expected counts for each filter tab', () => {
  assert.equal(filterMenuItems(MENU_ITEMS, 'all').length, 9);
  assert.equal(filterMenuItems(MENU_ITEMS, 'food').length, 5);
  assert.equal(filterMenuItems(MENU_ITEMS, 'drink').length, 4);
  assert.equal(filterMenuItems(MENU_ITEMS, 'bestseller').length, 3);
});

test('all food items are priced at Rp 5.000 and drinks at Rp 3.000 or Rp 4.000', () => {
  const foods = filterMenuItems(MENU_ITEMS, 'food');
  for (const food of foods) {
    assert.equal(food.price, 5000);
    assert.equal(formatRupiah(food.price), 'Rp 5.000');
  }

  const drinks = filterMenuItems(MENU_ITEMS, 'drink');
  for (const drink of drinks) {
    assert.ok(drink.price === 3000 || drink.price === 4000);
  }
});

test('getMenuCounts matches menu breakdown', () => {
  const counts = getMenuCounts(MENU_ITEMS);
  assert.deepEqual(counts, {
    all: 9,
    food: 5,
    drink: 4,
    bestseller: 3,
  });
});

test('WhatsApp and Google Maps links encode contact and address properly', () => {
  const wa = buildWhatsAppUrl(BUSINESS_INFO.whatsappDigits, 'Halo Mba Mery');
  assert.equal(wa, 'https://wa.me/6285291821818?text=Halo%20Mba%20Mery');

  const maps = buildGoogleMapsSearchUrl(BUSINESS_INFO.address);
  assert.ok(maps.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(maps.includes('Surakarta'));
});

test('Hero slider helpers wrap around and resolve swipe gestures accurately', () => {
  assert.ok(HERO_SLIDES.length >= 3);
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getPrevSlideIndex(0, 4), 3);
  assert.equal(getPrevSlideIndex(2, 4), 1);

  assert.equal(resolveSwipeDirection(-80, 0), 'next');
  assert.equal(resolveSwipeDirection(80, 0), 'prev');
  assert.equal(resolveSwipeDirection(-25, -450), 'next');
  assert.equal(resolveSwipeDirection(25, 450), 'prev');
  assert.equal(resolveSwipeDirection(10, 50), null);
});
