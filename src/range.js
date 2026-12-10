export function clamp(value, min, max) {
  if (min > max) throw new RangeError("min must be <= max");
  return Math.min(Math.max(value, min), max);
}

export function pct(part, whole) {
  if (whole === 0) return 0;
  return Math.round((part / whole) * 100);
}
