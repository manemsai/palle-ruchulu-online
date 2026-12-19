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
  { id: "avakaya", name: "Mango (Avakaya)", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "pandu mirchi (gongura)", name: "Pandu mirchi (Gongura)", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "gongura", name: "Gongura", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "lemon", name: "Lemon", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "ginger", name: "Allam (Ginger)", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "mint", name: "Pudina", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "amla", name: "Usirikaya (Amla)", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "cauliflower", name: "Cauliflower", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "kakarakay", name: "Kakarakaya", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "pandu-mirchi", name: "Pandu Mirchi", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "tomato", name: "Tomato", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "kanda", name: "Kanda", prices: { "250": 275, "500": 480, "1000": 749 } },
  { id: "munagakay", name: "Munagakaya", prices: { "250": 275, "500": 480, "1000": 749 } },
];

export const nonVegPickles: PicklePrice[] = [
  { id: "chicken-boneless", name: "Chicken (Boneless)", prices: { "250": 429, "500": 749, "1000": 1349 } },
  { id: "chicken-bone", name: "Chicken (with Bone)", prices: { "250": 350, "500": 599, "1000": 1049 } },
  { id: "gongura-chicken", name: "Gongura Chicken", prices: { "250": 429, "500": 749, "1000": 1349 } },
  { id: "mutton", name: "Mutton (with bone)", prices: { "250": 599, "500": 1099, "1000": 2049 } },
  { id: "gongura-mutton", name: "Gongura Mutton", prices: { "250": 599, "500": 1099, "1000": 2049 } },
  { id: "boti-gongura", name: "Gongura Boti", prices: { "250": 349, "500": 599, "1000": 1049 } },
  { id: "egg", name: "Egg", prices: { "250": 249, "500": 399, "1000": 649 } },
  { id: "prawns", name: "Prawns", prices: { "250": 549, "500": 999, "1000": 1849 } },
  { id: "gongura-prawns", name: "Gongura Chitti Royyalu", prices: { "250": 549, "500": 999, "1000": 1849 } },
  { id: "koramenu", name: "Koramenu Fish", prices: { "250": 549, "500": 999, "1000": 1849 } },
];

// Karam podi prices are for 250g packs, researched against online sellers
// (Godavari Vantillu, Sumadhura, Tulasi Pickles, PushMyCart) and set ~₹20 below market.
export const karamPowders: PicklePrice[] = [
  { id: "nalla-karam", name: "Nalla Karam", prices: { "250": 219 } },
  { id: "karivepaku-karam", name: "Karivepaku Karam", prices: { "250": 219 } },
  { id: "velluli-karam", name: "Velluli Karam", prices: { "250": 219 } },
  { id: "munagaku-karam", name: "Munagaku Karam", prices: { "250": 229 } },
  { id: "kandhi-karam", name: "Kandhi Karam", prices: { "250": 219 } },
  { id: "kakarakaya-karam", name: "Kakarakaya Karam", prices: { "250": 229 } },
];
