import { useEffect, useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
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

const FILTERS: { id: Filter; label: string; active: string }[] = [
  { id: "all", label: "All", active: "border-[#c8102e] bg-[#c8102e] text-white" },
  { id: "veg", label: "Veg", active: "border-[#1e7a34] bg-[#1e7a34] text-white" },
  { id: "nonveg", label: "Non-Veg", active: "border-[#b3542e] bg-[#b3542e] text-white" },
  { id: "powder", label: "Karam Podi", active: "border-[#f5a800] bg-[#f5a800] text-[#3a2200]" },
];

const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name: A to Z" },
];

export const SHOP_FILTER_EVENT = "palle:set-shop-filter";
export const SHOP_SEARCH_EVENT = "palle:set-shop-search";

const priceOf = (p: ShopProduct) => p.prices?.["250"] ?? Number.POSITIVE_INFINITY;

const Shop = ({ products }: { products: ShopProduct[] }) => {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onFilter = (e: Event) => {
      const detail = (e as CustomEvent<Filter>).detail;
      if (detail) setFilter(detail);
    };
    const onSearch = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === "string") setQuery(detail);
    };
    window.addEventListener(SHOP_FILTER_EVENT, onFilter);
    window.addEventListener(SHOP_SEARCH_EVENT, onSearch);
    return () => {
      window.removeEventListener(SHOP_FILTER_EVENT, onFilter);
      window.removeEventListener(SHOP_SEARCH_EVENT, onSearch);
    };
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const inCategory = filter === "all" || p.category === filter;
      const inSearch = !q || `${p.name} ${p.description}`.toLowerCase().includes(q);
      return inCategory && inSearch;
    });
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => priceOf(a) - priceOf(b));
    else if (sort === "price-desc") sorted.sort((a, b) => priceOf(b) - priceOf(a));
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)));
    return sorted;
  }, [products, filter, sort, query]);

  return (
    <section id="shop" className="scroll-mt-36 py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="kolam-border kolam-red mb-6" aria-hidden="true" />
        <div className="text-center mb-6">
          <p className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#c8102e]">★ Bestsellers first · The collection</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Shop all pickles &amp; podis</h2>
          <p className="text-muted-foreground mt-2">{products.length} homemade products · Made fresh in small batches</p>
        </div>

        <div className="relative max-w-xl mx-auto mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search avakaya, gongura, prawns..."
            aria-label="Search pickles"
            className="w-full rounded-full border-2 border-[#f5a800]/60 bg-white py-3 pl-12 pr-4 text-sm font-medium shadow-sm focus:outline-none focus:border-[#c8102e]"
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3 sticky top-[118px] sm:top-[124px] z-20 bg-background/95 backdrop-blur-sm py-3 -mx-4 px-4 border-y border-[#f5a800]/40">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors ${
                  filter === f.id ? f.active : "border-border bg-white text-foreground/75 hover:border-[#c8102e]/60"
                }`}
              >
                {f.label}
                <span className="ml-1 text-xs opacity-80">
                  ({f.id === "all" ? products.length : products.filter((p) => p.category === f.id).length})
                </span>
              </button>
            ))}
            <button
              onClick={() => document.getElementById("combos")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full border-2 border-border bg-white px-4 py-2 text-sm font-bold text-foreground/75 hover:border-[#c8102e]/60"
            >
              Combos
            </button>
          </div>
          <div className="flex items-center gap-2 md:ml-auto">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border-2 border-border bg-white px-4 py-2 text-sm font-bold text-foreground/85 focus:outline-none focus:border-[#c8102e] cursor-pointer"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6">Showing {visible.length} of {products.length} products</p>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {visible.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              description={product.description}
              image={product.image}
              badge={product.badge}
              prices={product.prices}
              sale
              category={product.category}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-muted-foreground py-10">
            No pickle found for “{query}” — try avakaya, gongura or prawns.
          </p>
        )}
      </div>
    </section>
  );
};

export default Shop;
