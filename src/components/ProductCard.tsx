import { useState } from "react";
import { Check, MessageCircle, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "./CartContext";
import { waLink } from "@/lib/site";
import { FREE_PODI_SIZE, saleDiscount, saleUnitPrice, struckPrice } from "@/lib/sale";

export type PriceTiers = {
  "250": number;
  "500"?: number;
  "1000"?: number;
};

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  badge?: string;
  prices?: PriceTiers;
  /** True for pickles (veg + non-veg) during the December Flash Sale. Karam podis pass false. */
  sale?: boolean;
  /** Product category ("veg" | "nonveg" | "powder") — veg discounts are tiered by size. */
  category?: string;
}

const SIZES = [
  { key: "250" as const, label: "250g" },
  { key: "500" as const, label: "500g" },
  { key: "1000" as const, label: "1kg" },
];

const ProductCard = ({ name, description, image, badge, prices, sale, category }: ProductCardProps) => {
  const { addItem, openCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<"250" | "500" | "1000">("250");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const availableSizes = prices ? SIZES.filter((s) => prices[s.key] !== undefined) : [];
  const basePrice = prices?.[selectedSize];
  const unitPrice = basePrice !== undefined ? saleUnitPrice(basePrice, !!sale) : undefined;
  const discount = saleDiscount(category, selectedSize);

  const handleAdd = () => {
    if (unitPrice === undefined) return;
    addItem({
      id: `${name}-${selectedSize}`,
      name,
      size: selectedSize,
      unitPrice,
      qty,
    });
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 2000);
  };

  const orderMessage = unitPrice !== undefined
    ? `Hello Palle Ruchulu, I want to order ${qty} x ${name} (${selectedSize === "1000" ? "1kg" : `${selectedSize}g`}) — ₹${unitPrice * qty}. Please confirm availability and delivery.`
    : `Hello Palle Ruchulu, I want to order ${name}. Please share the price and details.`;

  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border/60 hover:-translate-y-1 flex flex-col">
      <div className="relative overflow-hidden aspect-[4/3] shrink-0">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {badge && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide">
            {badge}
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col grow">
        <h3 className="font-serif text-lg font-semibold text-foreground mb-1.5 leading-tight">{name}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{description}</p>

        {prices && unitPrice !== undefined && (
          <>
            <div className="flex gap-2 mb-4">
              {availableSizes.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSelectedSize(s.key)}
                  aria-pressed={selectedSize === s.key}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-colors ${
                    selectedSize === s.key
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="flex items-end gap-2 mb-1">
              {sale && basePrice !== undefined && (
                <span className="text-muted-foreground line-through text-base leading-none pb-1">
                  ₹{struckPrice(basePrice, true, category, selectedSize)}
                </span>
              )}
              <span className="font-serif text-3xl font-bold text-foreground leading-none">₹{unitPrice}</span>
            </div>

            {sale && (
              <div className="flex flex-wrap items-center gap-2 mb-3 mt-2">
                <span className="sale-badge text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wide">
                  Rs {discount} OFF
                </span>
                <span className="text-[11px] font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full uppercase tracking-wide">
                  FREE Delivery
                </span>
                {selectedSize === FREE_PODI_SIZE && (
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full uppercase tracking-wide">
                    + FREE 100g Podi
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between mb-4 mt-auto pt-2">
              <span className="text-sm font-medium text-muted-foreground">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-40"
                  disabled={qty <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-semibold text-foreground" aria-live="polite">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-40"
                  disabled={qty >= 20}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`w-full inline-flex items-center justify-center gap-2 font-semibold px-4 py-3 rounded-xl transition-colors ${
                added
                  ? "bg-green-600 text-white"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
              {added ? "Added to Cart" : "Add to Cart"}
            </button>
          </>
        )}

        <a
          href={waLink(orderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#128C4B] hover:text-[#0e6e3b] transition-colors ${prices ? "mt-3" : "mt-auto"}`}
        >
          <MessageCircle className="h-4 w-4" />
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
