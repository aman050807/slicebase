// Run in a Lofty property page (execute-js). Waits for the page to settle (Avg + Current yield and
// Buy/Sell buttons, price and Valuation block present (avg yield can change after first paint), same values on two reads), then returns the figures.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const read = () => {
  const t = document.body.innerText;
  const g = (label) => { const m = t.match(new RegExp(label + "\\s*\\n\\s*([\\d.]+%)")); return m ? m[1] : null; };
  const price = (t.match(/\$[\d,.]+\s*\n\s*\/share/) || [])[0];
  return { avg: g("Avg Rental Yield"), current: g("Current Rental Yield"), price: price ? price.replace(/\s*\n\s*/, "") : null,
    buttons: /\bBuy\b/.test(t) && /\bSell\b/.test(t), valuation: /Valuation/.test(t) };
};
let prev = null, settled = false, cur = null;
for (let i = 0; i < 18; i++) {
  await sleep(1500);
  cur = read();
  if (cur.avg && cur.current && cur.buttons && cur.valuation && cur.price && prev && prev.avg === cur.avg && prev.current === cur.current) { settled = true; break; }
  prev = cur;
}
return { url: location.pathname, avg: cur.avg, current: cur.current, price: cur.price, settled };
