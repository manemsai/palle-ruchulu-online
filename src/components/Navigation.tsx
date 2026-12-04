import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { waLink } from "@/lib/site";
import logo from "@/assets/logo.png";
import { SHOP_FILTER_EVENT } from "@/components/Shop";
import type { ShopProduct } from "@/components/Shop";

type ShopFilter = ShopProduct["category"];

const links: { label: string; id?: string; filter?: ShopFilter }[] = [
  { label: "Veg Pickles", id: "shop", filter: "veg" },
  { label: "Non-Veg Pickles", id: "shop", filter: "nonveg" },
  { label: "Karam Powders", id: "shop", filter: "powder" },
  { label: "Our Story", id: "about" },
  { label: "FAQ", id: "faq" },
];

const Navigation = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const scrollToSection = (id: string, filter?: ShopFilter) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (filter) {
      window.dispatchEvent(new CustomEvent(SHOP_FILTER_EVENT, { detail: filter }));
    }
  };

  return (
    <>
      {/* December Flash Sale strips */}
      <div className="sale-strip sale-strip-gold px-4 py-2 text-center">
        <p className="sale-strip-text text-xs font-bold tracking-wide sm:text-sm">
          DECEMBER FLASH SALE - FREE DELIVERY - Rs 100 OFF EVERY PICKLE - Ends Dec 31
        </p>
      </div>
      <div className="sale-strip sale-strip-mint px-4 py-2 text-center">
        <p className="sale-strip-text text-xs font-bold tracking-wide sm:text-sm">
          BUY ANY 500g PICKLE - GET 1 PODI (100g) FREE
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container mx-auto px-4 flex h-[68px] items-center justify-between gap-4">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5"
          >
            <img
              src={logo}
              alt="Palle Ruchulu"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="leading-tight">
              <p className="font-display text-lg font-bold text-foreground">
                Palle Ruchulu
              </p>
              <p className="text-[11px] text-muted-foreground">
                Authentic Andhra Homemade Pickles
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => link.id && scrollToSection(link.id, link.filter)}
                className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 hover:bg-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCartOpen(true)}
              className="relative"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Button>

            <Button asChild className="hidden sm:inline-flex">
              <a
                href={waLink("Hi Palle Ruchulu! I'd like to order some pickles.")}
                target="_blank"
                rel="noreferrer"
              >
                <Phone className="h-4 w-4 mr-2" /> Order Now
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-border bg-background px-4 py-2 lg:hidden" aria-label="Mobile">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => link.id && scrollToSection(link.id, link.filter)}
                className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-foreground/85 hover:bg-muted transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href={waLink("Hi Palle Ruchulu! I'd like to order some pickles.")}
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center gap-2 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-bold text-white"
            >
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
