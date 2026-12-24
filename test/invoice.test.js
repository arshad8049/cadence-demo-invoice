import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtotal, tax, shipping, invoice, formatCents } from '../src/invoice.js';

test('subtotal multiplies price by quantity', () => {
  assert.equal(subtotal([{ priceCents: 500, qty: 2 }, { priceCents: 1000, qty: 1 }]), 2000);
});

test('tax on $20.00 is $1.65', () => {
  assert.equal(tax(2000), 165);
});

test('tax rounds a half cent up: $10.00 -> $0.83', () => {
  assert.equal(tax(1000), 83);
});

test('invoice adds tax and shipping to the subtotal', () => {
  assert.deepEqual(invoice([{ priceCents: 2000, qty: 2 }]), { subtotal: 4000, tax: 330, total: 4929 });
});

test('shipping is free over $50.00, otherwise $5.99', () => {
  assert.equal(shipping(6000), 0);
  assert.equal(shipping(5000), 599);
  assert.equal(shipping(4000), 599);
  assert.equal(invoice([{ priceCents: 3000, qty: 2 }]).total, 6495);
});

test('formatCents prints dollars with two decimals', () => {
  assert.equal(formatCents(4330), '$43.30');
});
