const round = require('lodash/round');

function calculateTotal({ quantity, unitPrice, discountPercent = 0, taxPercent = 0 }) {
  const subtotal = quantity * unitPrice;
  const discount = subtotal * (discountPercent / 100);
  const total = (subtotal - discount) * (1 + taxPercent / 100);
  return round(total, 2);
}

module.exports = { calculateTotal };