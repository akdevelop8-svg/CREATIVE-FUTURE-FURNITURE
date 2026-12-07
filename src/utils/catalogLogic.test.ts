import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BEFORE_AFTER_PAIRS, INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../data/products';
import {
  filterAndSortProducts,
  getRelatedProducts,
  matchesPriceBucket,
} from './catalogLogic';

test('INITIAL_PRODUCTS contains expanded catalog with unique slugs and unique public image assets', () => {
  assert.ok(INITIAL_PRODUCTS.length >= 20);
  const slugs = new Set(INITIAL_PRODUCTS.map((p) => p.slug));
  assert.equal(slugs.size, INITIAL_PRODUCTS.length);

  const photoUrls = new Set(INITIAL_PRODUCTS.map((p) => p.photoUrl));
  assert.equal(photoUrls.size, INITIAL_PRODUCTS.length);

  for (const product of INITIAL_PRODUCTS) {
    assert.ok(product.photoUrl.startsWith('/images/'));
    const diskPath = path.resolve(process.cwd(), 'public', product.photoUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing product image asset on disk: ${product.photoUrl}`);
  }

  for (const cat of INITIAL_CATEGORIES) {
    const count = INITIAL_PRODUCTS.filter((p) => p.category === cat.id).length;
    assert.ok(count >= 1, `Category ${cat.id} should contain at least 1 product`);
  }
});

test('BEFORE_AFTER_PAIRS point to existing photorealistic image assets', () => {
  assert.ok(BEFORE_AFTER_PAIRS.length >= 3);
  for (const pair of BEFORE_AFTER_PAIRS) {
    const beforePath = path.resolve(process.cwd(), 'public', pair.beforeUrl.replace(/^\//, ''));
    const afterPath = path.resolve(process.cwd(), 'public', pair.afterUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(beforePath), `Missing before image: ${pair.beforeUrl}`);
    assert.ok(fs.existsSync(afterPath), `Missing after image: ${pair.afterUrl}`);
  }
});

test('filterAndSortProducts filters by category and search in English and Amharic', () => {
  const living = filterAndSortProducts(INITIAL_PRODUCTS, {
    searchQuery: '',
    category: 'living-room',
    priceBucket: 'all',
    colorId: 'all',
    sortBy: 'popularity',
  });
  assert.ok(living.length >= 5);
  assert.ok(living.every((p) => p.category === 'living-room'));

  const amharicSearch = filterAndSortProducts(INITIAL_PRODUCTS, {
    searchQuery: 'ዋልነት',
    category: 'all',
    priceBucket: 'all',
    colorId: 'all',
    sortBy: 'popularity',
  });
  assert.ok(amharicSearch.length >= 5);
});

test('matchesPriceBucket partitions prices accurately', () => {
  assert.equal(matchesPriceBucket(23500, 'under-35k'), true);
  assert.equal(matchesPriceBucket(35000, 'under-35k'), false);
  assert.equal(matchesPriceBucket(48000, '35k-to-75k'), true);
  assert.equal(matchesPriceBucket(96000, 'above-75k'), true);
});

test('filterAndSortProducts sorts ascending and descending by ETB price', () => {
  const asc = filterAndSortProducts(INITIAL_PRODUCTS, {
    searchQuery: '',
    category: 'all',
    priceBucket: 'all',
    colorId: 'all',
    sortBy: 'price-asc',
  });
  for (let i = 1; i < asc.length; i += 1) {
    assert.ok(asc[i].priceETB >= asc[i - 1].priceETB);
  }

  const desc = filterAndSortProducts(INITIAL_PRODUCTS, {
    searchQuery: '',
    category: 'all',
    priceBucket: 'all',
    colorId: 'all',
    sortBy: 'price-desc',
  });
  for (let i = 1; i < desc.length; i += 1) {
    assert.ok(desc[i].priceETB <= desc[i - 1].priceETB);
  }
});

test('getRelatedProducts excludes current product and prioritizes same category', () => {
  const sofa = INITIAL_PRODUCTS[0];
  const related = getRelatedProducts(INITIAL_PRODUCTS, sofa, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((p) => p.id !== sofa.id));
  assert.equal(related[0].category, sofa.category);
});
