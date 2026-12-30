import assert from "node:assert/strict";
import test from "node:test";
import { formatQuantity, parseQuantity } from "./blend.ts";

test("one unit is 0.00000001 PXJ, and 99999999 is still under 1", () => {
  assert.equal(formatQuantity(1n, "8,PXJ"), "0.00000001 PXJ");
  assert.equal(formatQuantity(99_999_999n, "8,PXJ"), "0.99999999 PXJ");
  assert.equal(formatQuantity(100_000_000n, "8,PXJ"), "1.00000000 PXJ");
  assert.equal(parseQuantity("0.00000001 PXJ").amount, 1n);
});
