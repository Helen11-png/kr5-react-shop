// cartUtils.js — расчёты корзины. Корзина — массив { id, quantity } (часы занятий).
import { getFinalPrice } from './productUtils';

export const MAX_HOURS = 20;

export const PROMO_CODES = {
  SUPER10: { type: 'percent', value: 10, label: 'Скидка 10%' },
  FRIEND500: { type: 'fixed', value: 500, label: 'Скидка 500 ₽ (приведи друга)' }
};

// Соединяем позиции корзины с товарами; позиции удалённых товаров отбрасываем.
export function getCartLines(cart, products) {
  return cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.id) }))
    .filter((line) => line.product);
}

export function calculateBase(lines) {
  return lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
}

export function calculateSubtotal(lines) {
  return lines.reduce((sum, line) => sum + getFinalPrice(line.product) * line.quantity, 0);
}

export function calculatePromoDiscount(subtotal, promoCode) {
  const promo = PROMO_CODES[promoCode];
  if (!promo) return 0;
  if (promo.type === 'percent') return Math.round((subtotal * promo.value) / 100);
  return Math.min(promo.value, subtotal);
}

export function calculateTotals(lines, promoCode) {
  const base = calculateBase(lines);
  const subtotal = calculateSubtotal(lines);
  const promoDiscount = calculatePromoDiscount(subtotal, promoCode);
  return {
    base,
    courseDiscount: base - subtotal,
    promoDiscount,
    total: subtotal - promoDiscount
  };
}
