export interface BeverageItem {
  id: string;
  name: string;
  price: string;
  note?: string;
}

export interface SauceExtraItem {
  id: string;
  name: string;
  price: string;
}

export interface SizeToppingItem {
  id: string;
  name: string;
  prices: {
    S: string;
    M: string;
    L: string;
    XL: string;
  };
}

export const COLD_BEVERAGES: BeverageItem[] = [
  { id: "tin-pack", name: "Tin-Pack", price: "130/-" },
  { id: "500ml", name: "500ml", price: "130/-" },
  { id: "1-liter", name: "1 Liter", price: "180/-" },
  { id: "1-5-liter", name: "1.5 Liter", price: "230/-" },
  {
    id: "water",
    name: "Water",
    price: "S-70/- / L-130/-",
    note: "Small & Large",
  },
];

export const EXTRA_SAUCES: SauceExtraItem[] = [
  { id: "extra-dip-sauce", name: "Extra Dip Sauce", price: "80/-" },
  { id: "special-sauce", name: "Special Sauce", price: "80/-" },
  { id: "thousand-sauce", name: "Thousand Sauce", price: "80/-" },
];

export const EXTRA_SIZE_TOPPINGS: SizeToppingItem[] = [
  {
    id: "chicken-topping",
    name: "Chicken",
    prices: { S: "100/-", M: "140/-", L: "200/-", XL: "250/-" },
  },
  {
    id: "cheese-topping",
    name: "Cheese",
    prices: { S: "100/-", M: "140/-", L: "200/-", XL: "250/-" },
  },
];
