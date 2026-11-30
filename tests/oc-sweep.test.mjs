import { test } from "node:test";
import assert from "node:assert/strict";
import { classifySweep, mayDelist } from "../scripts/lib/oc-sweep.mjs";
const assets = Array.from({ length: 21 }, (_, i) => "BSPT-OCN-" + i);
const grid = (n) => ({ n, out: assets.slice(0, n).map((asset) => ({ asset })) });
test("full 21/21 sweep is full with nothing missing", () => {
  const r = classifySweep(grid(21), assets);
  assert.equal(r.mode, "full"); assert.equal(r.missing.length, 0);
});
test("18/21 partial never marks anything for delisting", () => {
  const r = classifySweep(grid(18), assets);
  assert.equal(r.mode, "partial"); assert.equal(r.missing.length, 3); assert.equal(mayDelist(r), false);
});
test("20/21 partial never marks anything for delisting", () => {
  const r = classifySweep(grid(20), assets);
  assert.equal(r.mode, "partial"); assert.equal(r.missing.length, 1); assert.equal(mayDelist(r), false);
});
test("empty or malformed sweep is ignored", () => {
  assert.equal(classifySweep(grid(0), assets).mode, "none");
  assert.equal(classifySweep(null, assets).mode, "none");
  assert.equal(classifySweep({ n: 5, out: [] }, assets).mode, "none");
});
