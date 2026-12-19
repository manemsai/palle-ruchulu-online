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
  { id: "powder", label: "Karam Podis" },
];

const CATEGORY_LABELS: Record<ShopCategory, string> = {
  veg: "Veg Pickles",
  nonveg: "Non-Veg Pickles",
  powder: "Karam Podis",
};

interface ShopProps {
  products: ShopProduct[];
}

const Shop = ({ products }: ShopProps) => {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  // Allow links from the category tiles / footer to pre-select a filter.
  useEffect(() => {
    const applyHashFilter = () => {
      const match = window.location.hash.match(/^#shop-(veg|nonveg|powder)$/);
      if (match) setFilter(match[1] as ShopCategory);
    };
    applyHashFilter();
    window.addEventListener("hashchange", applyHashFilter);
    return () => window.removeEventListener("hashchange", applyHashFilter);
  }, []);

  const visible = useMemo(() => {
    const filtered = filter === "all" ? [...products] : products.filter((p) => p.category === filter);
    switch (sort) {
      case "price-asc":
        return filtered.sort((a, b) => (a.prices?.["250"] ?? Infinity) - (b.prices?.["250"] ?? Infinity));
      case "price-desc":
        return filtered.sort((a, b) => (b.prices?.["250"] ?? -Infinity) - (a.prices?.["250"] ?? -Infinity));
      case "name":
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return filtered;
    }
  }, [products, filter, sort]);

  return (
    <section id="shop" className="py-16 sm:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Menu</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Pickles &amp; Karam Podis
          </h2>
          <p className="text-muted-foreground">
            Every pickle is made fresh to order in small batches — no preservatives, no compromise.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter products">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  filter === f.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary/60 hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowUpDown className="h-4 w-4" />
            <span className="sr-only">Sort products</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>

        <p className="text-sm text-muted-foreground mb-6" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "item" : "items"}
          {filter !== "all" && <> in {CATEGORY_LABELS[filter]}</>}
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
      </div>
    </section>
  );
};

export default Shop;
