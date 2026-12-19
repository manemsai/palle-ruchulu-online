// Delivered pricing (owner-approved relaunch).
// Sale pricing is computed from the base prices in picklePrices.ts.
// The base price data is never rewritten, so the sale can be reverted
// by removing the sale usage in the components.

export const SALE_ACTIVE = true;

/** Rupees taken off every pickle unit during the sale. */
export const SALE_DISCOUNT_RUPEES = 50;

/** Rupees added to the base price for the struck-through reference price. */
export const SALE_STRUCK_MARKUP_RUPEES = 50;

/**
 * Displayed discount (struck MRP minus pay price) by category and size.
 * Veg pickles are tiered by size; everything else is Rs 100 OFF.
 * Pay prices are unchanged — only the struck MRP and badge vary.
 */
export const VEG_SALE_DISCOUNTS: Record<string, number> = {
  "250": 50,
  "500": 75,
  "1000": 100,
};

export const DEFAULT_SALE_DISCOUNT_RUPEES = 100;

/** Discount shown for one unit, based on its category and size. */
export function saleDiscount(category?: string, size?: string): number {
  if (category === "powder") { return 50; } if (category === "veg" && size) {
    return VEG_SALE_DISCOUNTS[size] ?? DEFAULT_SALE_DISCOUNT_RUPEES;
  }
  return DEFAULT_SALE_DISCOUNT_RUPEES;
}

/** Pickle size that earns the free podi. */
export const FREE_PODI_SIZE = "500";

export const FREE_PODI_LABEL =
  "FREE 100g Podi (choose flavour on WhatsApp)";

/** Price the customer pays for one unit during the sale. */
export function saleUnitPrice(basePrice: number, onSale: boolean): number {
  return onSale ? basePrice - SALE_DISCOUNT_RUPEES : basePrice;
}

/**
 * Struck-through reference price shown next to the sale price:
 * pay price plus the category/size discount.
 */
export function struckPrice(
  basePrice: number,
  onSale: boolean,
  category?: string,
  size?: string,
): number {
  return onSale
    ? saleUnitPrice(basePrice, true) + saleDiscount(category, size)
    : basePrice;
}

/** True when the cart earns the one free podi (any 500g pickle). */
export function cartEarnsFreePodi(items: { size: string }[]): boolean {
  return items.some((item) => (item.size === FREE_PODI_SIZE || item.size === "1000"));
}
