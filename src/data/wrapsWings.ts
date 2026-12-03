export interface WrapCalzoneItem {
  id: string;
  name: string;
  price: string;
  category: "Wrap" | "Baked";
}

export interface RollItem {
  id: string;
  name: string;
  price: string;
}

export interface WingsItem {
  id: string;
  name: string;
  pcs5: string;
  pcs10: string;
}

export const WRAPS_CALZONE_ITEMS: WrapCalzoneItem[] = [
  { id: "flame9-wrap", name: "Flame9 Wrap", price: "650/-", category: "Wrap" },
  { id: "monster-wrap", name: "Monster Wrap", price: "650/-", category: "Wrap" },
  { id: "turkish-wrap", name: "Turkish Wrap", price: "650/-", category: "Wrap" },
  { id: "calzone", name: "Calzone", price: "1050/-", category: "Baked" },
  {
    id: "cheesy-sticks",
    name: "Cheesy Sticks",
    price: "550/-",
    category: "Baked",
  },
  {
    id: "pizza-pocket",
    name: "Pizza Pocket",
    price: "550/-",
    category: "Baked",
  },
];

export const ROLL_ITEMS: RollItem[] = [
  {
    id: "stuffed-chicken-roll",
    name: "Stuffed Chicken Roll (4-Pcs)",
    price: "590/-",
  },
  {
    id: "stuffed-kabab-roll",
    name: "Stuffed Kabab Roll (4-Pcs)",
    price: "650/-",
  },
  {
    id: "tempeli-roll",
    name: "Tempeli Roll (4-Pcs)",
    price: "650/-",
  },
  {
    id: "behari-roll",
    name: "Behari Roll (4-Pcs)",
    price: "650/-",
  },
];

export const WINGS_ITEMS: WingsItem[] = [
  { id: "honey-wings", name: "Honey Wings", pcs5: "400/-", pcs10: "750/-" },
  {
    id: "special-baked-wings",
    name: "Special Baked Wings",
    pcs5: "450/-",
    pcs10: "850/-",
  },
  {
    id: "crispy-hot-wings",
    name: "Crispy Hot Wings",
    pcs5: "370/-",
    pcs10: "700/-",
  },
  {
    id: "oven-baked-wings",
    name: "Oven Baked Wings",
    pcs5: "370/-",
    pcs10: "700/-",
  },
];
