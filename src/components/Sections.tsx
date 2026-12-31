import { Link } from "react-router-dom";
import { comboPacks } from "@/lib/catalog";

export const Benefits = () => (
  <section className="px-4 py-6 bg-background">
    <div className="max-w-6xl mx-auto grid grid-cols-4 gap-2 sm:gap-3">
      {[
        { icon: "✓", title: "Free Delivery", sub: "Every order" },
        { icon: "✓", title: "No Preservatives", sub: "Nothing artificial" },
        { icon: "★", title: "Small Batch Fresh", sub: "Packed after order" },
        { icon: "→", title: "Pan-India", sub: "7–10 days" },
      ].map((b) => (
        <div key={b.title} className="bg-white rounded-2xl border-2 border-[#f5a800]/50 px-2 py-4 text-center shadow-sm">
          <p className="text-xl font-extrabold text-[#c8102e]">{b.icon}</p>
          <p className="text-xs sm:text-base font-extrabold leading-tight mt-1">{b.title}</p>
          <p className="text-[11px] sm:text-sm text-muted-foreground">{b.sub}</p>
        </div>
      ))}
    </div>
  </section>
);

export const OfferStrip = () => (
  <section className="px-4 pb-6 bg-background">
    <div className="max-w-6xl mx-auto grid gap-3 sm:grid-cols-3">
      {[
        { title: "FREE Delivery", sub: "Every order" },
        { title: "FREE 100g Podi", sub: "On 500g+ pickles" },
        { title: "Save up to Rs 176", sub: "On combo packs" },
      ].map((o) => (
        <div key={o.title} className="bg-[#1e7a34] text-white rounded-2xl px-5 py-4 text-center shadow">
          <p className="text-xl font-extrabold">{o.title}</p>
          <p className="text-amber-100">{o.sub}</p>
        </div>
      ))}
    </div>
  </section>
);

export const ComboPacks = () => (
  <section id="combos" className="scroll-mt-36 py-12 px-4 bg-[#fff3d6]">
    <div className="max-w-6xl mx-auto">
      <div className="kolam-border kolam-red mb-6" aria-hidden="true" />
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-2 text-[#c8102e]">🌾 January Pongal Combo Offer</h2>
      <p className="text-center text-[#1e7a34] font-bold mb-8">
        Till Pongal (Jan 14) — Save Rs 101 / Rs 176 / Rs 151 on combos + FREE 100g podi<br />
        FREE delivery on every order · You save Rs 75 on 250g · Rs 150 on 500g · Rs 250 on 1kg<br />
        No packing charges. Price you see is price you pay.
      </p>
      <div className="grid gap-6 md:grid-cols-3">
        {comboPacks.map((combo) => (
          <div key={combo.title} className="relative bg-white rounded-3xl shadow-md border-2 border-[#f5a800]/60 p-6 flex flex-col">
            <span className="absolute top-4 right-4 bg-[#c8102e] text-white text-sm font-extrabold rounded-lg px-3 py-1">{combo.badge}</span>
            <h3 className="text-xl font-bold mb-3 pr-20">{combo.title}</h3>
            <p className="mb-2">
              <span className="text-3xl font-extrabold text-[#c8102e]">{combo.price}</span>
              <span className="line-through text-muted-foreground ml-2">{combo.mrp}</span>
            </p>
            <p className="text-muted-foreground mb-3">{combo.detail}</p>
            <p className="text-[#1e7a34] font-bold mb-6">FREE delivery · Packing FREE<br />Total at your door: {combo.price}</p>
            <a
              href={"https://wa.me/919848803193?text=" + encodeURIComponent(combo.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-block text-center bg-[#25D366] text-white font-extrabold rounded-full px-5 py-3"
            >
              Order on WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FinalPrice = () => (
  <section className="py-12 px-4 bg-emerald-50">
    <div className="max-w-3xl mx-auto text-center">
      <div className="kolam-border kolam-red mb-6" aria-hidden="true" />
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Check the final price, not the sticker price</h2>
      <p className="text-lg leading-relaxed">
        Some websites show a low sticker price and add delivery when you check out. With us, delivery is FREE — you save Rs 75 on 250g, Rs 150 on 500g and Rs 250 on 1kg — there are no packing charges, and the price on the pack is the total at your door — Hyderabad, Bangalore, anywhere in India. Rs 275 means Rs 275. Delivered to your home. Order on WhatsApp 98488 03193.
      </p>
    </div>
  </section>
);
export const MobileBottomBar = () => {
  const item = "flex flex-col items-center gap-0.5 py-2 text-[11px] font-extrabold text-[#3a2200]";
  return (
    <nav aria-label="Quick actions" className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur border-t-4 border-[#f5a800] shadow-[0_-6px_20px_rgba(0,0,0,0.12)]">
      <div className="grid grid-cols-4">
        <Link to="/veg-pickles" className={`${item} text-[#1e7a34]`}><span className="text-lg leading-none">⌂</span>Shop</Link>
        <Link to="/combos" className={item}><span className="text-lg leading-none text-[#c8102e]">★</span>Combos</Link>
        <a href="https://wa.me/919848803193?text=Hi%20Palle%20Ruchulu!%20I%20want%20to%20order%20pickles.%20Please%20help%20me%20place%20my%20order." target="_blank" rel="noopener noreferrer" className={item}><span className="text-lg leading-none text-[#1e7a34]">☎</span>WhatsApp</a>
        <Link to="/reviews" className={item}><span className="text-lg leading-none text-[#f5a800]">★</span>Reviews</Link>
      </div>
    </nav>
  );
};
