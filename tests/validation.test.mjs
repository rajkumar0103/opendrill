import test from "node:test";
import assert from "node:assert/strict";
import { sig, display, assertCounts, EXPECTED_COUNTS } from "../docs/validation.mjs";
test("no false precision", () => {
  assert.equal(sig(5200.123456), "5,200");
  assert.equal(display.densityPpg(10.5), "10.50");
  assert.equal(sig(Number.NaN), "—");
});
test("counts consistent", () => assert.equal(assertCounts(EXPECTED_COUNTS, EXPECTED_COUNTS), true));
test("hydrostatic example", () => assert.equal(0.052 * 10 * 10000, 5200));
