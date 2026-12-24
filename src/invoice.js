// Invoice calculator. All money is integer cents.
export const TAX_RATE = 0.0825;
export const FREE_SHIPPING_OVER_CENTS = 5000;
export const SHIPPING_CENTS = 599;

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
}

// Tax is computed on the item subtotal and rounded half-up to the cent.
export function tax(subtotalCents) {
  return Math.round(subtotalCents * TAX_RATE);
}

// Shipping is free when the item subtotal is over $50.00, otherwise a flat $5.99.
export function shipping(subtotalCents) {
  return subtotalCents > FREE_SHIPPING_OVER_CENTS ? 0 : SHIPPING_CENTS;
}

export function invoice(items) {
  const sub = subtotal(items);
  const t = tax(sub);
  const ship = shipping(sub);
  return { subtotal: sub, tax: t, shipping: ship, total: sub + t + ship };
}

export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
