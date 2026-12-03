export interface FriesItem {
  id: string;
  name: string;
  prices: [string, string];
  note?: string;
}

export interface NuggetItem {
  id: string;
  name: string;
  pcs5: string;
  pcs10: string;
}

export interface DrumstickTier {
  qty: string;
  price: string;
}

export interface PlatterItem {
  id: string;
  name: string;
  price: string;
  items: string[];
}

export const FRIES_ITEMS: FriesItem[] = [
  { id: "pizza-fries", name: "Pizza Fries", prices: ["500/-", "950/-"] },
  {
    id: "loaded-crunchy-fries",
    name: "Loaded Crunchy Fries",
    prices: ["550/-", "1050/-"],
  },
  { id: "loaded-fries", name: "Loaded Fries", prices: ["500/-", "900/-"] },
  { id: "mayo-fries", name: "Mayo Fries", prices: ["350/-", "650/-"] },
  {
    id: "plain-masala-fries",
    name: "Plain / Masala Fries",
    prices: ["290/-", "550/-"],
  },
];

export const NUGGET_ITEMS: NuggetItem[] = [
  { id: "nuggets", name: "Nuggets", pcs5: "280/-", pcs10: "550/-" },
  {
    id: "arabian-nuggets",
    name: "Arabian Nuggets",
    pcs5: "350/-",
    pcs10: "650/-",
  },
];

export const DRUMSTICK_TIERS: DrumstickTier[] = [
  { qty: "2-PCS", price: "480/-" },
  { qty: "4-PCS", price: "920/-" },
  { qty: "6-PCS", price: "1400/-" },
];

export const PLATTER_ITEMS: PlatterItem[] = [
  {
    id: "flame9-platter",
    name: "Flame9 Platter",
    price: "1270/-",
    items: [
      "4 Pcs Stuffed Rolls",
      "6 Pcs Oven Baked Wings",
      "French Fries",
      "1 Dip",
    ],
  },
  {
    id: "malai-boti-platter",
    name: "Malai Boti Platter",
    price: "1310/-",
    items: [
      "4 Pcs Spin Rolls",
      "6 Pcs Hot Wings",
      "French Fries",
      "1 Dip Sauce",
    ],
  },
];
