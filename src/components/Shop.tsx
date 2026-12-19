import { useEffect, useMemo, useState } from "react";
import { ArrowUpDown } from "lucide-react";
import ProductCard, { PriceTiers } from "./ProductCard";

export type ShopCategory = "veg" | "nonveg" | "powder";

export interface ShopProduct {
  name: string;
  description: string;
  image: string;
  badge?: string;
  prices?: PriceTiers;
  category: ShopCategory;
}

type Filter = "all" | ShopCategory;
type Sort = "featured" | "price-asc" | "price-desc" | "name";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg Pickles" },
  { id: "nonveg", label: "Non-Veg Pickles" },
  { id: "powder", label: "Karam Powders" },
];

const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name: A to Z" },
];

export const SHOP_FILTER_EVENT = "palle:set-shop-filter";

const priceOf = (p: ShopProduct) => p.prices?.["250"] ?? Number.POSITIVE_INFINITY;

const Shop = ({ products }: { products: ShopProduct[] }) => {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => {
    const onFilter = (e: Event) => {
      const detail = (e as CustomEvent<Filter>).detail;
      if (detail) setFilter(detail);
    };
    window.addEventListener(SHOP_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(SHOP_FILTER_EVENT, onFilter);
  }, []);

  const visible = useMemo(() => {
    const filtered =
      filter === "all"
        ? products
        : products.filter((p) => p.category === filter);
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => priceOf(a) - priceOf(b));
    else if (sort === "price-desc") sorted.sort((a, b) => priceOf(b) - priceOf(a));
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, filter, sort]);

  return (
    <section id="shop" className="scroll-mt-28 py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-primary">
            The collection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Shop all pickles &amp; podis
          </h2>
          <p className="text-muted-foreground mt-2">
            {products.length} homemade products · Made fresh in small batches
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3 sticky top-[68px] z-20 bg-background/95 backdrop-blur-sm py-3 -mx-4 px-4 border-y border-border/60">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === f.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground/70 hover:border-primary/60"
                }`}
              >
                {f.label}
                <span className="ml-1 text-xs opacity-80">
                  (
                  {f.id === "all"
                    ? products.length
                    : products.filter((p) => p.category === f.id).length}
                  )
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 md:ml-auto">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground/85 focus:outline-none focus:border-primary cursor-pointer"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Showing {visible.length} of {products.length} products
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visible.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              description={product.description}
              image={product.image}
              badge={product.badge}
              prices={product.prices}
              sale={product.category !== "powder"}
              category={product.category}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-muted-foreground py-10">
            No products in this category yet — check back soon.
          </p>
        )}
      </div>
    </section>
  );
};

export default Shop;
