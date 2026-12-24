import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtotal, tax, invoice, formatCents } from '../src/invoice.js';

test('subtotal multiplies price by quantity', () => {
  assert.equal(subtotal([{ priceCents: 500, qty: 2 }, { priceCents: 1000, qty: 1 }]), 2000);
});

test('tax on $20.00 is $1.65', () => {
  assert.equal(tax(2000), 165);
});

test('invoice adds tax to the subtotal', () => {
  assert.deepEqual(invoice([{ priceCents: 2000, qty: 2 }]), { subtotal: 4000, tax: 330, total: 4330 });
});

test('formatCents prints dollars with two decimals', () => {
  assert.equal(formatCents(4330), '$43.30');
});
