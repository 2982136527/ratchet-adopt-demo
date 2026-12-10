import test from "node:test";
import assert from "node:assert/strict";
import { clamp, pct } from "../src/range.js";

test("clamp keeps values inside the range", () => {
  assert.equal(clamp(5, 1, 10), 5);
  assert.equal(clamp(-2, 1, 10), 1);
  assert.equal(clamp(20, 1, 10), 10);
});

test("pct avoids dividing by zero", () => {
  assert.equal(pct(1, 0), 0);
  assert.equal(pct(1, 4), 25);
});
