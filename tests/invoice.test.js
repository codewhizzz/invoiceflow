const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/invoice');

test('no discount or tax', () => {
  assert.strictEqual(calculateTotal({ quantity: 2, unitPrice: 100 }), 200);
});

test('discount only', () => {
  assert.strictEqual(calculateTotal({ quantity: 2, unitPrice: 100, discountPercent: 10 }), 180);
});

test('discount before tax', () => {
  assert.strictEqual(
    calculateTotal({ quantity: 2, unitPrice: 100, discountPercent: 10, taxPercent: 5}), 189
  );
});