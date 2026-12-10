import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../src/total.js";

test("summarize reports total, mean, and share", () => {
  assert.deepEqual(summarize([10, 20, 30]), { total: 60, mean: 20, share: 60 });
});

test("summarize handles an empty list", () => {
  assert.deepEqual(summarize([]), { total: 0, mean: 0, share: 0 });
});
