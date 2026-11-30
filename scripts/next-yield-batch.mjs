#!/usr/bin/env node
// Prints the next N Lofty listings whose avg yield is not yet verified (oldest id first),
// as JSON [{id,name,source}]. Usage: node scripts/next-yield-batch.mjs [N=10]
import { readFileSync } from "node:fs";
const n = Number(process.argv[2] || 10);
const L = JSON.parse(readFileSync(new URL("../src/listings.json", import.meta.url), "utf8"));
const todo = L.filter((l) => l.platform === "Lofty" && !l.delisted && l.yieldVerified !== true);
console.log(JSON.stringify({ remaining: todo.length, batch: todo.slice(0, n).map((l) => ({ id: l.id, name: l.name, source: l.source })) }));
