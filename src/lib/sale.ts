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
export const DELIVERY_VALUES: Record<string, number> = { "250": 75, "500": 150, "1000": 250 };

export const DEFAULT_SALE_DISCOUNT_RUPEES = 75;

/** Free-delivery value for one unit, based on its size. */
export function saleDiscount(category?: string, size?: string): number {
  return DELIVERY_VALUES[size ?? "250"] ?? 75;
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

/** Free-delivery value for a cart, based on total weight. */
export function cartDeliveryValue(items: { size: string; quantity: number }[]): number {
  const grams = items.reduce((sum, i) => sum + (parseInt(i.size) || 250) * i.quantity, 0);
  if (grams <= 250) return 75;
  if (grams <= 500) return 150;
  return 250 * Math.ceil(grams / 1000);
}
