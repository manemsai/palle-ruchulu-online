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
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { vegPickles, nonVegPickles, karamPowders } from "@/lib/picklePrices";
// Veg images
import allamImg from "@/assets/Allam (Ginger).png";
import mangoImg from "@/assets/avakaya.png";
import gonguraImg from "@/assets/Gongura.png";
import gonguraMirchiImg from "@/assets/Pandu Mirchi (Gongura).png";
import lemonImg from "@/assets/Lemon.png";
import cauliflowerImg from "@/assets/Cauliflower.png";
import kakarakayaImg from "@/assets/Kakarakaya.png";
import panduMirchiImg from "@/assets/Pandu Mirchi.png";
import tomatoImg from "@/assets/tomato.png";
import kandaImg from "@/assets/Kanda Onion.png";
import munagakayaImg from "@/assets/Munagakaya.png";
import pudinaImg from "@/assets/Pudina.png";
import usirikayaImg from "@/assets/Usirikaya (Amla).png";
// Non-veg images
import chickenBoneImg from "@/assets/chicken bone.png";
import chickenBonelessImg from "@/assets/chicken boneless.png";
import gonguraChickenImg from "@/assets/Gongura Chicken.png";
import gonguraMuttonImg from "@/assets/Gongura Mutton.png";
import botiImg from "@/assets/Gongura Boti.png";
import prawnsImg from "@/assets/Prawns.png";
import gonguraPrawnsImg from "@/assets/Gongura Chitti Royyala Pachadi.png";
import eggImg from "@/assets/Egg.png";
import koramenuImg from "@/assets/Koramenu.png";
// Powders
import nallaKaramImg from "@/assets/Nalla Karam Podi.jpg";
import karivepakuImg from "@/assets/Karivepaku Karam.jpg";
import velluliImg from "@/assets/Velluli Karam.jpg";
import munagakuImg from "@/assets/Munagaku Karam.jpg";
import kandhiImg from "@/assets/Kandhi Karam.jpg";
import kakarakayaPowderImg from "@/assets/Kakarakaya Karam.jpg";

const imageMap: Record<string, string> = {
  "Mango (Avakaya)": mangoImg,
  "Pandu Mirchi": panduMirchiImg,
  "Pandu Mirchi (Gongura)": gonguraMirchiImg,
  Gongura: gonguraImg,
  Lemon: lemonImg,
  "Allam (Ginger)": allamImg,
  Pudina: pudinaImg,
  "Usirikaya (Amla)": usirikayaImg,
  Cauliflower: cauliflowerImg,
  Kakarakaya: kakarakayaImg,
  Munagakaya: munagakayaImg,
  Tomato: tomatoImg,
  Kanda: kandaImg,
  "Chicken (with Bone)": chickenBoneImg,
  "Chicken (Boneless)": chickenBonelessImg,
  "Gongura Chicken": gonguraChickenImg,
  "Mutton (with Bone)": gonguraMuttonImg,
  "Gongura Mutton": gonguraMuttonImg,
  "Gongura Boti": botiImg,
  Prawns: prawnsImg,
  "Gongura Chitti Royyalu": gonguraPrawnsImg,
  Egg: eggImg,
  "Koramenu Fish": koramenuImg,
  "Nalla Karam": nallaKaramImg,
  "Karivepaku Karam": karivepakuImg,
  "Velluli Karam": velluliImg,
  "Munagaku Karam": munagakuImg,
  "Kandhi Karam": kandhiImg,
  "Kakarakaya Karam": kakarakayaPowderImg,
};

function toShopProducts(
  list: { name: string; prices: { "250": number; "500"?: number; "1000"?: number } }[],
  category: ShopProduct["category"],
  badge?: string
): ShopProduct[] {
  return list.map((p) => ({
    name: p.name,
    description: "",
    image: imageMap[p.name] ?? mangoImg,
    badge,
    prices: p.prices,
    category,
  }));
}

function getDescriptions(): Record<string, string> {
  const map: Record<string, string> = {};
  const add = (name: string, d: string) => {
    map[name] = d;
  };
  add("Mango (Avakaya)", "Andhra's iconic pickle — raw mangoes, mustard, and sun-dried chillies.");
  add("Gongura", "Tangy sorrel leaves pounded with garlic and chillies.");
  add("Pandu Mirchi", "Sun-dried red chillies with mustard and tamarind.");
  add("Pandu Mirchi (Gongura)", "Fiery red chillies folded into tangy gongura.");
  add("Lemon", "Sun-cured lemons in mustard oil with green chillies.");
  add("Allam (Ginger)", "Fresh ginger, tamarind, and jaggery — sweet, sour, spicy.");
  add("Pudina", "Fresh mint leaves, green chillies, and garlic.");
  add("Usirikaya (Amla)", "Tangy gooseberries in a mustard and chilli tempering.");
  add("Cauliflower", "Crisp florets in a tangy mustard and chilli brine.");
  add("Kakarakaya", "Bitter gourd tamed with tamarind, jaggery, and chillies.");
  add("Munagakaya", "Drumstick pieces in a fiery garlic-tamarind masala.");
  add("Tomato", "Slow-cooked tomatoes, garlic, and chillies.");
  add("Kanda", "Farm onions pickled with tamarind and red chillies.");
  add("Chicken (with Bone)", "Country-style chicken pickle — rich, spicy, homely.");
  add("Chicken (Boneless)", "Tender boneless chicken in a fiery Andhra masala.");
  add("Gongura Chicken", "Boneless chicken folded into tangy gongura leaves.");
  add("Mutton (with Bone)", "Slow-cooked mutton pieces in a bold chilli masala.");
  add("Gongura Mutton", "Mutton simmered with sorrel leaves and spices.");
  add("Gongura Boti", "Traditional boti cooked with gongura and chillies.");
  add("Prawns", "Juicy prawns in a tangy, spicy Andhra masala.");
  add("Gongura Chitti Royyalu", "Tiny prawns tossed with gongura and green chillies.");
  add("Egg", "Boiled eggs steeped in a spicy tamarind masala.");
  add("Koramenu Fish", "Freshwater Koramenu fish in a fiery Andhra masala.");
  add("Nalla Karam", "Roasted chillies and garlic — the classic Andhra podi.");
  add("Karivepaku Karam", "Curry leaves, dals, and chillies — fragrant and nutty.");
  add("Velluli Karam", "Garlic-forward podi with red chillies and roasted dal.");
  add("Munagaku Karam", "Drumstick leaves with dals and chillies.");
  add("Kandhi Karam", "Toor dal, red chillies, and garlic — a breakfast classic.");
  add("Kakarakaya Karam", "Bitter gourd podi — bold, earthy, and delicious.");
  return map;
}

const allProducts: ShopProduct[] = (() => {
  const descs = getDescriptions();
  const badgeFor = (name: string): string | undefined =>
    name === "Mango (Avakaya)" || name === "Gongura" || name === "Chicken (Boneless)" || name === "Gongura Chicken" || name === "Prawns" || name === "Nalla Karam" ? "Bestseller" : undefined;
  const products = [
    ...toShopProducts(vegPickles, "veg"),
    ...toShopProducts(nonVegPickles, "nonveg"),
    ...toShopProducts(karamPowders, "powder"),
  ];
  return products.map((p) => ({
    ...p,
    description: descs[p.name] ?? "",
    badge: badgeFor(p.name),
  }));
})();

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <FlashSaleBanner />
        <CategoryTiles />
        <Shop products={allProducts} />
        <Craft />
        <WhyUs />
        <HowItWorks />
        <About />
        <Faq />
        <ReturnPolicy />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
