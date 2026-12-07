import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PRODUCTS } from '../data/products';
import {
  addCartItem,
  calculateCartTotals,
  FREE_DELIVERY_THRESHOLD_ETB,
  removeCartItem,
  STANDARD_DELIVERY_FEE_ETB,
  updateCartItemQuantity,
  validateEmail,
  validatePhone,
} from './cartLogic';

test('addCartItem adds new items and merges matching product+color variants', () => {
  let cart = addCartItem([], 'cff-14', 'navy', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addCartItem(cart, 'cff-14', 'navy', 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  cart = addCartItem(cart, 'cff-14', 'cream', 1);
  assert.equal(cart.length, 2);
});

test('updateCartItemQuantity removes item when set to zero and clamps upper limit', () => {
  let cart = addCartItem([], 'cff-08', 'walnut', 2);
  cart = updateCartItemQuantity(cart, 'cff-08', 'walnut', 25);
  assert.equal(cart[0].quantity, 20);

  cart = updateCartItemQuantity(cart, 'cff-08', 'walnut', 0);
  assert.equal(cart.length, 0);
});

test('calculateCartTotals computes subtotal, illustrative delivery fee, and free delivery threshold', () => {
  const emptyTotals = calculateCartTotals([], INITIAL_PRODUCTS);
  assert.equal(emptyTotals.totalETB, 0);
  assert.equal(emptyTotals.deliveryFeeETB, 0);

  const smallCart = addCartItem([], 'cff-14', 'navy', 1); // ETB 23,500
  const smallTotals = calculateCartTotals(smallCart, INITIAL_PRODUCTS);
  assert.equal(smallTotals.subtotalETB, 23500);
  assert.equal(smallTotals.deliveryFeeETB, STANDARD_DELIVERY_FEE_ETB);
  assert.equal(smallTotals.totalETB, 23500 + STANDARD_DELIVERY_FEE_ETB);
  assert.equal(smallTotals.qualifiesForFreeDelivery, false);

  const largeCart = addCartItem([], 'cff-02', 'cream', 1); // ETB 96,000 >= 90,000
  const largeTotals = calculateCartTotals(largeCart, INITIAL_PRODUCTS);
  assert.ok(largeTotals.subtotalETB >= FREE_DELIVERY_THRESHOLD_ETB);
  assert.equal(largeTotals.deliveryFeeETB, 0);
  assert.equal(largeTotals.totalETB, largeTotals.subtotalETB);
  assert.equal(largeTotals.qualifiesForFreeDelivery, true);

  const cleared = removeCartItem(largeCart, 'cff-02', 'cream');
  assert.equal(cleared.length, 0);
});

test('validateEmail and validatePhone enforce real input rules', () => {
  assert.equal(validateEmail('hana@example.com'), true);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validatePhone('+251 911 000 000'), true);
  assert.equal(validatePhone('12345'), false);
});
