import { pct } from "./range.js";

export function summarize(values) {
  const total = values.reduce((sum, value) => sum + value, 0);
  return {
    total,
    mean: values.length === 0 ? 0 : Math.round(total / values.length),
    share: pct(total, 100)
  };
}
export function median(values) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}
