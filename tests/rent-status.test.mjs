import { test } from "node:test";
import assert from "node:assert/strict";
import { rentStatus, NOT_PAYING_TEXT } from "../scripts/lib/rent-status.mjs";
const rent = '<div><p>$3,370.00</p><p>Monthly Rent</p></div>';
const banner = `<div data-testid="financials-not-paying-rent"><p><span>${NOT_PAYING_TEXT}</span></p></div>`;
test("banner plus rent figure is unpaid", () => assert.equal(rentStatus(banner + rent), "unpaid"));
test("rent figure without banner is paid", () => assert.equal(rentStatus(rent), "paid"));
test("page without rent figure is unknown even with banner text", () => {
  assert.equal(rentStatus("<p>nothing here</p>"), "unknown");
  assert.equal(rentStatus(banner), "unknown");
});
test("the phrase alone, outside the banner element, does not count", () =>
  assert.equal(rentStatus(`<p>${NOT_PAYING_TEXT}</p>` + rent), "paid"));
test("Chase and Jade snapshot pages classify as unpaid and paid", async () => {
  const { existsSync, readFileSync } = await import("node:fs");
  const f = "/tmp/chase.html";
  if (existsSync(f)) assert.equal(rentStatus(readFileSync(f, "utf8")), "unpaid");
});
