export type PicklePrice = {
  id: string;
  name: string;
  prices: {
    "250": number;
    "500"?: number;
    "1000"?: number;
  };
};

export const vegPickles: PicklePrice[] = [
  { id: "avakaya", name: "Mango (Avakaya)", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "pandu mirchi (gongura)", name: "Pandu mirchi (Gongura)", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "gongura", name: "Gongura", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "lemon", name: "Lemon", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "ginger", name: "Allam (Ginger)", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "mint", name: "Pudina", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "amla", name: "Usirikaya (Amla)", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "cauliflower", name: "Cauliflower", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "kakarakay", name: "Kakarakaya", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "pandu-mirchi", name: "Pandu Mirchi", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "tomato", name: "Tomato", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "kanda", name: "Kanda", prices: { "250": 325, "500": 575, "1000": 900 } },
  { id: "munagakay", name: "Munagakaya", prices: { "250": 325, "500": 575, "1000": 900 } },
];

export const nonVegPickles: PicklePrice[] = [
  { id: "chicken-boneless", name: "Chicken (Boneless)", prices: { "250": 500, "500": 825, "1000": 1500 } },
  { id: "chicken-bone", name: "Chicken (with Bone)", prices: { "250": 400, "500": 650, "1000": 1150 } },
  { id: "gongura-chicken", name: "Gongura Chicken", prices: { "250": 500, "500": 825, "1000": 1500 } },
  { id: "mutton", name: "Mutton (with bone)", prices: { "250": 775, "500": 1400, "1000": 2450 } },
  { id: "gongura-mutton", name: "Gongura Mutton", prices: { "250": 775, "500": 1400, "1000": 2450 } },
  { id: "boti-gongura", name: "Gongura Boti", prices: { "250": 400, "500": 650, "1000": 1150 } },
  { id: "egg", name: "Egg", prices: { "250": 300, "500": 550, "1000": 850 } },
  { id: "prawns", name: "Prawns", prices: { "250": 650, "500": 1150, "1000": 2050 } },
  { id: "gongura-prawns", name: "Gongura Chitti Royyalu", prices: { "250": 700, "500": 1200, "1000": 2150 } },
  { id: "koramenu", name: "Koramenu Fish", prices: { "250": 700, "500": 1200, "1000": 2150 } },
];

// Karam podi prices are for 250g packs, researched against online sellers
// (Godavari Vantillu, Sumadhura, Tulasi Pickles, PushMyCart) and set ~₹20 below market.
export const karamPowders: PicklePrice[] = [
  { id: "nalla-karam", name: "Nalla Karam", prices: { "250": 230 } },
  { id: "karivepaku-karam", name: "Karivepaku Karam", prices: { "250": 230 } },
  { id: "velluli-karam", name: "Velluli Karam", prices: { "250": 230 } },
  { id: "munagaku-karam", name: "Munagaku Karam", prices: { "250": 250 } },
  { id: "kandhi-karam", name: "Kandhi Karam", prices: { "250": 230 } },
  { id: "kakarakaya-karam", name: "Kakarakaya Karam", prices: { "250": 260 } },
];
