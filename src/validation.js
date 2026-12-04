function isValidPercent(v) {
  return Number.isFinite(v) && v >= 0 && v <= 100;
}
module.exports = { isValidPercent };