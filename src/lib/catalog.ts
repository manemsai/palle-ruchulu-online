import type { ShopProduct } from "@/components/Shop";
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
export const comboPacks = [
  { title: "Veg Family Pack — Any 4 × 250g", price: "Rs 999", badge: "9% OFF", mrp: "Rs 1,100", detail: "Any 4 veg pickles × 250g each (total pickle weight 1kg) + free 100g karam podi. Separate price Rs 1,100 — you save Rs 101.", message: "Hi Palle Ruchulu! I want to order the Veg Family Pack (any 4 veg pickles × 250g each, total pickle weight 1kg) for Rs 999 delivered, with free 100g karam podi. My 4 veg pickle flavour choices: " },
  { title: "Non-Veg Trio — Chicken + Mutton + Prawns", price: "Rs 1,499", badge: "11% OFF", mrp: "Rs 1,675", detail: "Chicken (with bone) 250g + Mutton 250g + Prawns 250g = 750g total + free 100g karam podi. Separate price Rs 1,675 — you save Rs 176.", message: "Hi Palle Ruchulu! I want to order the Non-Veg Trio (Chicken with bone 250g + Mutton 250g + Prawns 250g = 750g total) for Rs 1,499 delivered, with free 100g karam podi. My free karam podi flavour choice: " },
  { title: "Taste of Andhra", price: "Rs 1,249", badge: "11% OFF", mrp: "Rs 1,400", detail: "Any 2 veg pickles × 500g each (1kg) + Chicken (with bone) 250g = 1.25kg total + free 100g karam podi. Separate price Rs 1,400 — you save Rs 151.", message: "Hi Palle Ruchulu! I want to order the Taste of Andhra pack (any 2 veg pickles × 500g each + Chicken with bone 250g = 1.25kg total) for Rs 1,249 delivered, with free 100g karam podi. My 2 veg pickle flavour choices: " },
];
const priceList = [...vegPickles, ...nonVegPickles, ...karamPowders];
const withPrices=(items:ShopProduct[]):ShopProduct[]=>items.map(item=>({...item,prices:priceList.find(p=>p.name.toLowerCase()===item.name.toLowerCase())?.prices}));
const vegRaw: ShopProduct[] = [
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

const nonVegRaw: ShopProduct[] = [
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

const karamRaw: ShopProduct[] = [
  { name: "Nalla Karam", description: "Roasted black sesame & lentil podi — nutty, deep, and intensely savoury.", image: nallaKaramImg, badge: "Bestseller", category: "powder" },
  { name: "Karivepaku Karam", description: "Curry-leaf podi, stone-ground — aromatic and full of iron.", image: karivepakuKaramImg, category: "powder" },
  { name: "Velluli Karam", description: "Garlic podi with roasted lentils — bold flavour for rice and ghee.", image: velluliKaramImg, category: "powder" },
  { name: "Munagaku Karam", description: "Moringa-leaf podi — the nutritious green powder of Andhra kitchens.", image: munagakuKaramImg, category: "powder" },
  { name: "Kandhi Karam", description: "Pure red-chili & toor-dal podi — the fiery classic.", image: kandhiKaramImg, category: "powder" },
  { name: "Kakarakaya Karam", description: "Bitter-gourd podi — a healthy, bittersweet blend.", image: kakarakayaKaramImg, category: "powder" },
];
export const vegProducts=withPrices(vegRaw);
export const nonVegProducts=withPrices(nonVegRaw);
export const karamProducts=withPrices(karamRaw);
export const allProducts=[...vegProducts,...nonVegProducts,...karamProducts];
export const bestsellers=allProducts.filter(p=>p.badge);
