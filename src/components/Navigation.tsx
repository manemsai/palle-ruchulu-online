import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { waLink } from "@/lib/site";
import logo from "@/assets/logo.png";
import { SHOP_FILTER_EVENT, SHOP_SEARCH_EVENT } from "@/components/Shop";
import type { ShopProduct } from "@/components/Shop";

type ShopFilter = ShopProduct["category"];

const links: { label: string; id?: string; filter?: ShopFilter }[] = [
  { label: "Veg Pickles", id: "shop", filter: "veg" },
  { label: "Non-Veg Pickles", id: "shop", filter: "nonveg" },
  { label: "Karam Podi", id: "shop", filter: "powder" },
  { label: "Combos", id: "combos" },
  { label: "Our Story", id: "about" },
  { label: "FAQ", id: "faq" },
  { label: "Reviews", id: "reviews" },
];

const Navigation = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const scrollToSection = (id: string, filter?: ShopFilter) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (filter) window.dispatchEvent(new CustomEvent(SHOP_FILTER_EVENT, { detail: filter }));
  };

  const onSearch = (value: string) => {
    window.dispatchEvent(new CustomEvent(SHOP_SEARCH_EVENT, { detail: value }));
    if (value.trim()) document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="sale-strip sale-strip-mint px-4 pt-2 pb-3 text-center">
        <div className="kolam-border kolam-cream mb-1" aria-hidden="true" />
        <p className="sale-strip-text font-bold">
          🌾 January Pongal Offer — Save up to Rs 176 + FREE 100g podi + FREE delivery · Delivery is FREE — we pay it, you don't · No packing charges
        </p>
      </div>
      <div className="sale-strip sale-strip-gold px-4 py-2 text-center">
        <p className="sale-strip-text font-bold">Rs 275 means Rs 275. Delivered to your home.</p>
      </div>

      <header className="sticky top-0 z-40 border-b-4 border-[#c8102e] bg-[#f5a800] shadow-md">
        <div className="container mx-auto px-4 flex h-[68px] items-center justify-between gap-3">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img src={logo} alt="Palle Ruchulu" className="h-11 w-11 rounded-full object-cover ring-2 ring-white" />
            <div className="leading-tight">
              <p className="font-display text-xl font-extrabold text-[#c8102e]">Palle Ruchulu</p>
              <p className="text-[11px] font-semibold text-[#3a2200]">Taste of the village</p>
            </div>
          </a>

          <div className="relative hidden md:block flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search avakaya, gongura, prawns..."
              aria-label="Search pickles"
              className="w-full rounded-full border-0 bg-white py-2.5 pl-11 pr-4 text-sm font-medium shadow-inner focus:outline-none focus:ring-2 focus:ring-[#c8102e]"
            />
          </div>

          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => link.id && scrollToSection(link.id, link.filter)}
                className="rounded-full px-3 py-2 text-sm font-bold text-[#3a2200] hover:bg-white/40 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => scrollToSection("shop")} className="relative bg-white rounded-full md:hidden" aria-label="Search pickles">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setCartOpen(true)} className="relative bg-white rounded-full" aria-label="Open cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#c8102e] text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Button>
            <Button asChild className="hidden sm:inline-flex bg-[#1e7a34] hover:bg-[#17632a] text-white rounded-full font-bold">
              <a href={waLink()} target="_blank" rel="noreferrer">
                <Phone className="h-4 w-4 mr-2" /> Order Now
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="xl:hidden bg-white rounded-full" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={menuOpen}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#c8102e]/30 bg-[#fff3d6] px-4 py-2 xl:hidden" aria-label="Mobile">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => link.id && scrollToSection(link.id, link.filter)}
                className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-bold text-[#3a2200] hover:bg-white transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-1 flex items-center gap-2 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-bold text-white">
              <Phone className="h-4 w-4" /> WhatsApp Us
            </a>
          </nav>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navigation;
