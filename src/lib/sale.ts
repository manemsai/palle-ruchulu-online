// December Flash Sale (ends Dec 31).
// Sale pricing is computed from the base prices in picklePrices.ts.
// The base price data is never rewritten, so the sale can be reverted
// by removing the sale usage in the components.

export const SALE_ACTIVE = true;

/** Rupees taken off every pickle unit during the sale. */
export const SALE_DISCOUNT_RUPEES = 50;

/** Rupees added to the base price for the struck-through reference price. */
export const SALE_STRUCK_MARKUP_RUPEES = 50;

/** Pickle size that earns the free podi. */
export const FREE_PODI_SIZE = "500";

export const FREE_PODI_LABEL =
  "FREE 100g Podi (choose flavour on WhatsApp)";

/** Price the customer pays for one unit during the sale. */
export function saleUnitPrice(basePrice: number, onSale: boolean): number {
  return onSale ? basePrice - SALE_DISCOUNT_RUPEES : basePrice;
}

/** Struck-through reference price shown next to the sale price. */
export function struckPrice(basePrice: number, onSale: boolean): number {
  return onSale ? basePrice + SALE_STRUCK_MARKUP_RUPEES : basePrice;
}

/** True when the cart earns the one free podi (any 500g pickle). */
export function cartEarnsFreePodi(items: { size: string }[]): boolean {
  return items.some((item) => item.size === FREE_PODI_SIZE);
}
