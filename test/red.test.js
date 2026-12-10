import test from "node:test";
import assert from "node:assert/strict";

test("this release is not green", () => {
  assert.equal(1, 2);
});
