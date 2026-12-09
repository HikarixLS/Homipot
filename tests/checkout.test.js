import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateOrderTotals, formatOrderForCopy } from '../src/utils/checkout.js';

const itemsWithSubtotal = (subtotal) => [{ unitPrice: subtotal, quantity: 1 }];

test('stacks eligible discount vouchers and applies the percentage cap', () => {
  const totals = calculateOrderTotals(itemsWithSubtotal(600000), [
    'HOMIPOT10',
    'GIAM30K',
  ]);

  assert.equal(totals.discount, 80000);
  assert.equal(totals.shippingFee, 0);
  assert.equal(totals.grandTotal, 520000);
});

test('keeps free shipping stacked with discounts and skips unmet minimums', () => {
  const totals = calculateOrderTotals(itemsWithSubtotal(100000), [
    'GIAM30K',
    'HOMIPOT10',
    'FREESHIP',
  ]);

  assert.equal(totals.discount, 10000);
  assert.equal(totals.shippingFee, 0);
  assert.equal(totals.grandTotal, 90000);
  assert.equal(totals.hasFreeShippingPromo, true);
});

test('supports the legacy single-code format and ignores duplicate codes', () => {
  const singleCodeTotals = calculateOrderTotals(itemsWithSubtotal(100000), 'HOMIPOT10');
  const duplicateCodeTotals = calculateOrderTotals(itemsWithSubtotal(100000), [
    'HOMIPOT10',
    'HOMIPOT10',
  ]);

  assert.equal(singleCodeTotals.discount, 10000);
  assert.equal(duplicateCodeTotals.discount, 10000);
});

test('includes every applied code in the copied order receipt', () => {
  const receipt = formatOrderForCopy({
    orderCode: '#HP-20261234',
    fullName: 'Test',
    phone: '0123456789',
    address: 'Test address',
    items: [],
    promoCodes: ['HOMIPOT10', 'FREESHIP'],
    subtotal: 100000,
    discount: 10000,
    shippingFee: 0,
    total: 90000,
    paymentMethod: 'cod',
  });

  assert.match(receipt, /Mã giảm giá: HOMIPOT10, FREESHIP/);
});
