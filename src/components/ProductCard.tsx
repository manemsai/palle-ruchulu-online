import { useState } from "react";
import { Check, MessageCircle, Minus, Plus } from "lucide-react";
import { useCart } from "./CartContext";
import { waLink } from "@/lib/site";
import { FREE_PODI_SIZE, saleDiscount, saleUnitPrice } from "@/lib/sale";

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
  sale?: boolean;
  category?: string;
}

const sizeLabels: Record<keyof PriceTiers, string> = {
  "250": "250g",
  "500": "500g",
  "1000": "1kg",
};

const spiceLevel = (name: string, category?: string) => {
  const n = name.toLowerCase();
  if (n.includes("pandu mirchi") || n.includes("kandhi")) return 5;
  if (n.includes("gongura chicken") || n.includes("gongura mutton") || n.includes("allam")) return 4;
  if (n.includes("lemon") || n.includes("pudina") || n.includes("usirikaya")) return 2;
  if (category === "powder") return 3;
  return 3;
};

const ProductCard = ({ name, description, image, badge, prices, sale, category }: ProductCardProps) => {
  const availableSizes = prices
    ? (Object.keys(sizeLabels) as (keyof PriceTiers)[]).filter((s) => prices[s] !== undefined)
    : [];
  const [size, setSize] = useState<keyof PriceTiers>(availableSizes[0] ?? "250");
  const [added, setAdded] = useState(false);
  const { cart, addToCart, updateQuantity } = useCart();
  const basePrice = prices?.[size];
  const deliveryValue = saleDiscount(category, size);
  const spice = spiceLevel(name, category);

  const handleAdd = () => {
    if (basePrice === undefined) return;
    addToCart({ name, image, size, price: sale ? saleUnitPrice(basePrice, true) : basePrice, quantity: 1 });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const inCartQty = prices
    ? cart.filter((i) => i.name === name && i.size === size).reduce((n, i) => n + i.quantity, 0)
    : 0;

  const stepDown = () => {
    if (inCartQty > 0) updateQuantity(name, size, inCartQty - 1);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white border-2 border-[#f5a800]/50 shadow-sm transition hover:shadow-warm hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
        <img
          src={image}
          alt={`${name} ${category === "powder" ? "karam podi" : "pickle"} – Palle Ruchulu`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-2 top-2 rounded-full bg-[#c8102e] px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wide text-white shadow">
            ★ {badge}
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-[#1e7a34] px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold text-white shadow">
          FREE delivery
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="font-display text-base sm:text-xl font-bold text-foreground mb-1 leading-snug">{name}</h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2 line-clamp-3">{description}</p>
        <p className="text-xs font-bold text-[#c8102e] mb-3" aria-label={`Spice level ${spice} of 5`}>
          Spice {"★".repeat(spice)}<span className="text-[#f5a800]">{"★".repeat(5 - spice)}</span>
        </p>

        {prices ? (
          <div className="mt-auto space-y-3">
            <div className="flex gap-1.5">
              {availableSizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`flex-1 rounded-full border-2 px-1 py-1.5 text-[11px] sm:text-xs font-extrabold transition-colors ${
                    size === s
                      ? "border-[#f5a800] bg-[#f5a800] text-[#3a2200]"
                      : "border-border bg-[#fff7e0] text-foreground/70 hover:border-[#f5a800]"
                  }`}
                >
                  {sizeLabels[s]}
                </button>
              ))}
            </div>

            <div>
              {sale && basePrice !== undefined ? (
                <>
                  <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground">FREE delivery · You save Rs {deliveryValue} · Packing FREE</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#1e7a34]">Rs {saleUnitPrice(basePrice, true)}</p>
                  <p className="text-[11px] text-muted-foreground">{sizeLabels[size]} pack · Total at your door: Rs {saleUnitPrice(basePrice, true)}</p>
                  {(size === FREE_PODI_SIZE || size === "1000") && category !== "powder" && (
                    <p className="mt-0.5 text-[11px] font-extrabold text-[#c8102e]">+ FREE 100g PODI</p>
                  )}
                </>
              ) : (
                <>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#1e7a34]">Rs {prices[size] ?? "—"}</p>
                  <p className="text-[11px] text-muted-foreground">{sizeLabels[size]} pack</p>
                </>
              )}
            </div>

            {inCartQty > 0 ? (
              <div className="flex w-full items-center justify-between rounded-full border-2 border-[#1e7a34]/40 bg-[#1e7a34]/5 p-1">
                <button onClick={stepDown} aria-label="Remove one" className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1e7a34] shadow-sm">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-extrabold text-[#1e7a34]">{inCartQty} in cart</span>
                <button onClick={handleAdd} aria-label="Add one more" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1e7a34] text-white shadow-sm">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-extrabold text-white shadow ${added ? "bg-[#c8102e]" : "bg-[#1e7a34] hover:bg-[#17632a]"}`}
              >
                {added ? (<><Check className="h-4 w-4" /> Added</>) : "ADD +"}
              </button>
            )}
          </div>
        ) : (
          <div className="mt-auto">
            <button
              onClick={() => window.open(waLink(`Hi! I'd like to know the price of ${name} (Karam Powder).`), "_blank")}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#1FA855] py-2.5 text-sm font-bold text-[#178A45] hover:bg-[#1FA855] hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> Ask price on WhatsApp
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
