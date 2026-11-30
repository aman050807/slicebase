// Classify an Oceanpoint grid sweep. Absence from a sweep is never proof of
// delisting: the marketplace header count (78) does not match the rendered
// list (21), so a sweep cannot be called a complete enumeration, and there is
// no independent per-listing status. Missing rows are reported, never delisted.
export function classifySweep(grid, activeAssets) {
  if (!grid || !Array.isArray(grid.out) || grid.n !== grid.out.length || grid.n === 0) {
    return { mode: "none", present: [], missing: [] };
  }
  const seen = new Set(grid.out.map((o) => o.asset));
  const missing = activeAssets.filter((a) => !seen.has(a));
  return { mode: missing.length === 0 ? "full" : "partial", present: [...seen], missing };
}
// Delisting from Oceanpoint is never automatic.
export function mayDelist() { return false; }
