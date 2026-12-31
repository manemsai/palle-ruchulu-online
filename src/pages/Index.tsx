import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FlashSaleBanner from "@/components/FlashSaleBanner";
import CategoryTiles from "@/components/CategoryTiles";
import Shop, { ShopProduct } from "@/components/Shop";
import Craft from "@/components/Craft";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import WhatsappPromo from "@/components/WhatsappPromo";
import About from "@/components/About";
import Faq from "@/components/Faq";
import ReturnPolicy from "@/components/ReturnPolicy";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { vegPickles, nonVegPickles, karamPowders } from "@/lib/picklePrices";
import allamImg from "@/assets/Allam (Ginger).png";
import mangoImg from "@/assets/avakaya.png";
import gonguraImg from "@/assets/Gongura.png";
import panduMirchiGonguraImg from "@/assets/Pandu Mirchi (Gongura).png";
import lemonImg from "@/assets/Lemon.png";
import cauliflowerImg from "@/assets/Cauliflower.png";
import kakarakayaImg from "@/assets/Kakarakaya.png";
import panduMirchiImg from "@/assets/Pandu Mirchi.png";
import tomatoImg from "@/assets/tomato.png";
import kandaImg from "@/assets/Kanda Onion.png";
import drumstickImg from "@/assets/Munagakaya.png";
import pudinaImg from "@/assets/Pudina.png";
import amlaImg from "@/assets/Usirikaya (Amla).png";
import chickenBoneImg from "@/assets/chicken bone.png";
import chickenBonelessImg from "@/assets/chicken boneless.png";
import gonguraChickenImg from "@/assets/Gongura Chicken.png";
import muttonImg from "@/assets/mutton.png";
import gonguraMuttonImg from "@/assets/Gongura Mutton.png";
import botiImg from "@/assets/Gongura Boti.png";
import prawnsImg from "@/assets/prawns.png";
import gonguraChittiRoyyaluImg from "@/assets/Gongura Chitti Royyala Pachadi.png";
import eggImg from "@/assets/egg.png";
import koramenuImg from "@/assets/Koramenu Fish.png";
import nallaKaramImg from "@/assets/karam-nalla.jpg";
import karivepakuKaramImg from "@/assets/karam-karivepaku.jpg";
import velluliKaramImg from "@/assets/karam-velluli.jpg";
import munagakuKaramImg from "@/assets/karam-munagaku.jpg";
import kandhiKaramImg from "@/assets/karam-kandhi.jpg";
import kakarakayaKaramImg from "@/assets/karam-kakarakaya.jpg";

const comboPacks = [
  { title: "Veg Family Pack — Any 4 × 250g", price: "Rs 999", badge: "9% OFF", mrp: "Rs 1,100", detail: "Any 4 veg pickles × 250g each (total pickle weight 1kg) + free 100g karam podi. Separate price Rs 1,100 — you save Rs 101.", message: "Hi Palle Ruchulu! I want to order the Veg Family Pack (any 4 veg pickles × 250g each, total pickle weight 1kg) for Rs 999 delivered, with free 100g karam podi. My 4 veg pickle flavour choices: " },
  { title: "Non-Veg Trio — Chicken + Mutton + Prawns", price: "Rs 1,499", badge: "11% OFF", mrp: "Rs 1,675", detail: "Chicken (with bone) 250g + Mutton 250g + Prawns 250g = 750g total + free 100g karam podi. Separate price Rs 1,675 — you save Rs 176.", message: "Hi Palle Ruchulu! I want to order the Non-Veg Trio (Chicken with bone 250g + Mutton 250g + Prawns 250g = 750g total) for Rs 1,499 delivered, with free 100g karam podi. My free karam podi flavour choice: " },
  { title: "Taste of Andhra", price: "Rs 1,249", badge: "11% OFF", mrp: "Rs 1,400", detail: "Any 2 veg pickles × 500g each (1kg) + Chicken (with bone) 250g = 1.25kg total + free 100g karam podi. Separate price Rs 1,400 — you save Rs 151.", message: "Hi Palle Ruchulu! I want to order the Taste of Andhra pack (any 2 veg pickles × 500g each + Chicken with bone 250g = 1.25kg total) for Rs 1,249 delivered, with free 100g karam podi. My 2 veg pickle flavour choices: " },
];

const Benefits = () => (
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

const OfferStrip = () => (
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

const ComboPacks = () => (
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

const FinalPrice = () => (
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

const MobileBottomBar = () => {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const item = "flex flex-col items-center gap-0.5 py-2 text-[11px] font-extrabold text-[#3a2200]";
  return (
    <nav aria-label="Quick actions" className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/97 backdrop-blur border-t-4 border-[#f5a800] shadow-[0_-6px_20px_rgba(0,0,0,0.12)]">
      <div className="grid grid-cols-4">
        <button onClick={() => go("shop")} className={`${item} text-[#1e7a34]`}><span className="text-lg leading-none">⌂</span>Shop</button>
        <button onClick={() => go("combos")} className={item}><span className="text-lg leading-none text-[#c8102e]">★</span>Combos</button>
        <a href="https://wa.me/919848803193?text=Hi%20Palle%20Ruchulu!%20I%20want%20to%20order%20pickles.%20Please%20help%20me%20place%20my%20order." target="_blank" rel="noopener noreferrer" className={item}>
          <span className="text-lg leading-none text-[#1e7a34]">☎</span>WhatsApp
        </a>
        <button onClick={() => go("reviews")} className={item}><span className="text-lg leading-none text-[#f5a800]">★</span>Reviews</button>
      </div>
    </nav>
  );
};

const Index = () => {
  const veg: ShopProduct[] = [
    { name: "Mango (Avakaya)", description: "The legendary Andhra mango pickle — sun-matured raw mango in fiery mustard-spiced oil.", image: mangoImg, badge: "Bestseller", category: "veg" },
    { name: "Pandu Mirchi", description: "Plump raw chilies pickled whole with authentic roasted spices.", image: panduMirchiImg, category: "veg" },
    { name: "Pandu Mirchi (Gongura)", description: "Raw chilies layered with tangy gongura leaves — heat meets sour.", image: panduMirchiGonguraImg, category: "veg" },
    { name: "Gongura", description: "The classic sorrel-leaf pickle every Andhra home swears by.", image: gonguraImg, badge: "Bestseller", category: "veg" },
    { name: "Lemon", description: "Zesty lemons cured with turmeric and spice — bright, tangy, addictive.", image: lemonImg, category: "veg" },
    { name: "Allam (Ginger)", description: "Fiery ginger pickle; a spoonful wakes up any meal — and digestion.", image: allamImg, category: "veg" },
    { name: "Pudina", description: "Fresh mint leaves pounded with aromatic spices — cooling with a kick.", image: pudinaImg, category: "veg" },
    { name: "Usirikaya (Amla)", description: "Vitamin-C rich amla in traditional spiced oil — health in a jar.", image: amlaImg, category: "veg" },
    { name: "Cauliflower", description: "Crunchy cauliflower florets in homestyle masala — texture in every bite.", image: cauliflowerImg, category: "veg" },
    { name: "Kakarakaya", description: "Bitter gourd balanced with spice — bittersweet and bold.", image: kakarakayaImg, category: "veg" },
    { name: "Munagakaya", description: "Drumstick in a traditional Andhra masala — deep, earthy flavour.", image: drumstickImg, category: "veg" },
    { name: "Tomato", description: "Slow-cooked tomato thokku with roasted spices — sweet, sour, spicy.", image: tomatoImg, category: "veg" },
    { name: "Kanda", description: "Traditional yam pickle with rich Andhra spices — hearty and rustic.", image: kandaImg, category: "veg" },
  ];

  const nonVeg: ShopProduct[] = [
    { name: "Chicken (with Bone)", description: "Bone-in chicken steeped in fiery homestyle masala — the classic.", image: chickenBoneImg, category: "nonveg" },
    { name: "Chicken (Boneless)", description: "Tender boneless chicken pieces in rich, spicy pickle masala.", image: chickenBonelessImg, badge: "Bestseller", category: "nonveg" },
    { name: "Gongura Chicken", description: "Chicken meets tangy gongura — Andhra's most loved combination.", image: gonguraChickenImg, badge: "Bestseller", category: "nonveg" },
    { name: "Mutton (with Bone)", description: "Slow-marinated mutton on the bone in deep, traditional spices.", image: muttonImg, category: "nonveg" },
    { name: "Gongura Mutton", description: "Mutton folded into sour gongura — rich, tangy, unforgettable.", image: gonguraMuttonImg, category: "nonveg" },
    { name: "Prawns", description: "Coastal-style prawns in a fiery, aromatic pickle masala.", image: prawnsImg, badge: "Bestseller", category: "nonveg" },
    { name: "Egg", description: "Homestyle egg pickle — simple, spicy, and deeply comforting.", image: eggImg, category: "nonveg" },
    { name: "Koramenu Fish", description: "Traditional murrel fish pickle, made the old village way.", image: koramenuImg, category: "nonveg" },
    { name: "Gongura Boti", description: "Tender mutton pieces with gongura — spicy, tangy, bold.", image: botiImg, category: "nonveg" },
    { name: "Gongura Chitti Royyalu", description: "Tiny prawns in zesty gongura masala — a coastal delicacy.", image: gonguraChittiRoyyaluImg, category: "nonveg" },
  ];

  const powders: ShopProduct[] = [
    { name: "Nalla Karam", description: "Roasted black sesame & lentil podi — nutty, deep, and intensely savoury.", image: nallaKaramImg, badge: "Bestseller", category: "powder" },
    { name: "Karivepaku Karam", description: "Curry-leaf podi, stone-ground — aromatic and full of iron.", image: karivepakuKaramImg, category: "powder" },
    { name: "Velluli Karam", description: "Garlic podi with roasted lentils — bold flavour for rice and ghee.", image: velluliKaramImg, category: "powder" },
    { name: "Munagaku Karam", description: "Moringa-leaf podi — the nutritious green powder of Andhra kitchens.", image: munagakuKaramImg, category: "powder" },
    { name: "Kandhi Karam", description: "Pure red-chili & toor-dal podi — the fiery classic.", image: kandhiKaramImg, category: "powder" },
    { name: "Kakarakaya Karam", description: "Bitter-gourd podi — a healthy, bittersweet blend.", image: kakarakayaKaramImg, category: "powder" },
  ];

  const priceList = [...vegPickles, ...nonVegPickles, ...karamPowders];

  const allProducts: ShopProduct[] = [...veg, ...nonVeg, ...powders].map((item) => {
    const priceInfo = priceList.find((p) => p.name.toLowerCase() === item.name.toLowerCase());
    return { ...item, prices: priceInfo?.prices };
  });

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <FlashSaleBanner />
      <Hero />
      <Benefits />
      <OfferStrip />
      <ComboPacks />
      <section className="bg-[#fff3d6] py-8">
        <div className="container flex flex-col items-center gap-3 text-center">
          <p className="text-lg tracking-widest text-[#f5a800]" aria-hidden="true">★★★★★</p>
          <h2 className="font-display text-2xl font-bold text-foreground">Tasted our pickles?</h2>
          <p className="max-w-xl text-sm text-muted-foreground">Tell us how it was. Your review helps the next family choose.</p>
          <a href="#reviews" className="inline-flex h-11 items-center justify-center rounded-full bg-[#c8102e] px-6 text-sm font-extrabold text-white shadow hover:bg-[#a50d26]">Write a review</a>
        </div>
      </section>
      <CategoryTiles />
      <Shop products={allProducts} />
      <Craft />
      <WhyUs />
      <HowItWorks />
      <About />
      <Reviews />
      <FinalPrice />
      <Faq />
      <ReturnPolicy />
      <WhatsappPromo />
      <Footer />
      <WhatsAppFloat />
      <MobileBottomBar />
    </div>
  );
};

export default Index;
