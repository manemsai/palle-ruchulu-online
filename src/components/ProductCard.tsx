import { useState } from "react";
import { Check, MessageCircle, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "./CartContext";
import { waLink } from "@/lib/site";
import { FREE_PODI_SIZE, saleUnitPrice, struckPrice } from "@/lib/sale";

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
}

const sizeLabels: Record<keyof PriceTiers, string> = {
  "250": "250g",
  "500": "500g",
  "1000": "1kg",
};

const ProductCard = ({ name, description, image, badge, prices, sale }: ProductCardProps) => {
  const availableSizes = prices
    ? (Object.keys(sizeLabels) as (keyof PriceTiers)[]).filter(
        (s) => prices[s] !== undefined
      )
    : [];
  const [size, setSize] = useState<keyof PriceTiers>(
    availableSizes[0] ?? "250"
  );
  const [added, setAdded] = useState(false);
  const { cart, addToCart, updateQuantity } = useCart();

  const inCart = prices
    ? cart.find((i) => i.name === name && i.size === size)
    : undefined;

  const basePrice = prices?.[size] ?? 0;
  const unitPrice = sale ? saleUnitPrice(basePrice, true) : basePrice;

  const handleAdd = () => {
    if (!prices) return;
    addToCart({
      name,
      image,
      size,
      price: unitPrice,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-warm">
      {badge && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground shadow">
          {badge}
        </span>
      )}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-bold leading-tight text-foreground">{name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        {prices ? (
          <>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-1" role="group" aria-label="Choose a size">
              {availableSizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    size === s
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  {sizeLabels[s]}
                </button>
              ))}
            </div>
            {sale ? (
              <div>
                <div className="flex flex-wrap items-end gap-2">
                  <span className="text-lg font-semibold text-muted-foreground line-through">
                    ₹{struckPrice(basePrice, true)}
                  </span>
                  <span className="text-2xl font-extrabold text-foreground">₹{unitPrice}</span>
                  <span className="mb-1 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                    Rs 100 OFF
                  </span>
                  <span className="text-xs text-muted-foreground mb-1">per {size}g jar</span>
                </div>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
                  FREE DELIVERY
                </p>
                {size === FREE_PODI_SIZE && (
                  <p className="mt-0.5 text-xs font-bold text-primary">+ FREE 100g PODI</p>
                )}
              </div>
            ) : (
              <div className="flex items-end gap-2">
                <span className="text-2xl font-extrabold text-foreground">₹{prices[size]}</span>
                <span className="text-xs text-muted-foreground mb-1">per {size}g jar</span>
              </div>
            )}
            {inCart ? (
              <div className="mt-1 flex items-center justify-between">
                <div className="flex items-center gap-1 rounded-full border border-border p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity(name, size, inCart.quantity - 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-foreground transition hover:bg-muted"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{inCart.quantity} in cart</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(name, size, inCart.quantity + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-foreground transition hover:bg-muted"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <Check className="h-4 w-4" /> Added
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow transition hover:brightness-110"
              >
                <ShoppingCart className="h-4 w-4" />
                {added ? "Added to cart" : "Add to Cart"}
              </button>
            )}
          </>
        ) : (
          <a
            href={waLink(`Hi Palle Ruchulu! I'd like to order ${name}. Could you share the price and delivery details?`)}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            Ask price on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
