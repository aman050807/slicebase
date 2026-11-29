// Classifies a Lofty property page by its Financials panel.
// "unpaid": the panel carries Lofty's own not-paying-rent banner (data-testid="financials-not-paying-rent").
// "paid": the panel shows a Monthly Rent figure and no banner.
// "unknown": no Monthly Rent figure in the page (page not rendered as expected); callers must not change data.
export const NOT_PAYING_TEXT = "Not paying rent right now";
export function rentStatus(html) {
  const t = html.replace(/<[^>]+>/g, "|").replace(/\|[\s|]*\|/g, "|");
  const hasRent = /(\$[\d,]+(?:\.\d+)?)\|\s*Monthly Rent/.test(t);
  if (!hasRent) return "unknown";
  const banner = /data-testid="financials-not-paying-rent"/.test(html) && html.includes(NOT_PAYING_TEXT);
  return banner ? "unpaid" : "paid";
}
