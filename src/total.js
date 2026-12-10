import { pct } from "./range.js";

export function summarize(values) {
  const total = values.reduce((sum, value) => sum + value, 0);
  return {
    total,
    mean: values.length === 0 ? 0 : Math.round(total / values.length),
    share: pct(total, 100)
  };
}
