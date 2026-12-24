// Invoice calculator. All money is integer cents.
export const TAX_RATE = 0.0825;

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
}

// Tax is computed on the item subtotal and rounded half-up to the cent.
export function tax(subtotalCents) {
  return Math.round(subtotalCents * TAX_RATE);
}

export function invoice(items) {
  const sub = subtotal(items);
  const t = tax(sub);
  return { subtotal: sub, tax: t, total: sub + t };
}

export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
