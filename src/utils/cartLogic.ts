import type { CartItem, Product } from '../types/furniture';

export const FREE_DELIVERY_THRESHOLD_ETB = 90000;
export const STANDARD_DELIVERY_FEE_ETB = 2500;

export interface CartTotals {
  itemCount: number;
  subtotalETB: number;
  deliveryFeeETB: number;
  totalETB: number;
  qualifiesForFreeDelivery: boolean;
}

export function addCartItem(
  items: CartItem[],
  productId: string,
  colorId: string,
  quantity = 1,
): CartItem[] {
  const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
  const existingIndex = items.findIndex(
    (item) => item.productId === productId && item.colorId === colorId,
  );

  if (existingIndex === -1) {
    return [...items, { productId, colorId, quantity: safeQty }];
  }

  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: Math.min(20, item.quantity + safeQty) }
      : item,
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  productId: string,
  colorId: string,
  nextQuantity: number,
): CartItem[] {
  if (nextQuantity <= 0) {
    return removeCartItem(items, productId, colorId);
  }
  const clamped = Math.min(20, Math.floor(nextQuantity));
  return items.map((item) =>
    item.productId === productId && item.colorId === colorId
      ? { ...item, quantity: clamped }
      : item,
  );
}

export function removeCartItem(
  items: CartItem[],
  productId: string,
  colorId: string,
): CartItem[] {
  return items.filter(
    (item) => !(item.productId === productId && item.colorId === colorId),
  );
}

export function calculateCartTotals(items: CartItem[], products: Product[]): CartTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotalETB = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) continue;
    itemCount += item.quantity;
    subtotalETB += product.priceETB * item.quantity;
  }

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotalETB: 0,
      deliveryFeeETB: 0,
      totalETB: 0,
      qualifiesForFreeDelivery: false,
    };
  }

  const qualifiesForFreeDelivery = subtotalETB >= FREE_DELIVERY_THRESHOLD_ETB;
  const deliveryFeeETB = qualifiesForFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_ETB;

  return {
    itemCount,
    subtotalETB,
    deliveryFeeETB,
    totalETB: subtotalETB + deliveryFeeETB,
    qualifiesForFreeDelivery,
  };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}
