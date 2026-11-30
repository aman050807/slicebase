#!/usr/bin/env node
// Applies verified Avg/Current Rental Yield read from fully loaded Lofty property pages.
// Input: JSON [{source, avg:"12.79%", current:"1.61%", price:"$61.50", settled:true}]
// Only entries with settled:true and both percentages are applied.
import { readFileSync, writeFileSync } from "node:fs";
const P = new URL("../src/listings.json", import.meta.url);
const L = JSON.parse(readFileSync(P, "utf8"));
const rows = JSON.parse(readFileSync(process.argv[2], "utf8"));
const out = { applied: [], skipped: [] };
for (const r of rows) {
  const rec = L.find((l) => l.platform === "Lofty" && l.source === r.source);
  const ok = rec && r.settled === true && /^[\d.]+%$/.test(r.avg || "") && /^[\d.]+%$/.test(r.current || "");
  if (!ok) { out.skipped.push(r.source); continue; }
  if (rec.yieldText !== r.avg) out.applied.push(`${rec.name}: ${rec.yieldText} -> ${r.avg} (current ${r.current})`);
  else out.applied.push(`${rec.name}: ${r.avg} confirmed (current ${r.current})`);
  rec.yieldText = r.avg; rec.yieldCurrent = r.current; rec.yieldVerified = true;
  if (r.price) rec.pagePrice = r.price;
}
writeFileSync(P, JSON.stringify(L, null, 2) + "\n");
console.log(JSON.stringify(out, null, 1));
