export interface PastaItem {
  id: string;
  name: string;
  halfPrice: string;
  fullPrice: string;
}

export interface BurgerItem {
  id: string;
  name: string;
  price: string;
  isCustom?: boolean;
  subtitle?: string;
}

export interface SandwichItem {
  id: string;
  name: string;
  price: string;
}

export const PASTA_ITEMS: PastaItem[] = [
  { id: "flame9-pasta", name: "Flame9 Pasta", halfPrice: "500/-", fullPrice: "850/-" },
  {
    id: "chicken-kabab-pasta",
    name: "Chicken Kabab Pasta",
    halfPrice: "500/-",
    fullPrice: "850/-",
  },
  {
    id: "mexican-crispy-pasta",
    name: "Mexican Crispy Pasta",
    halfPrice: "500/-",
    fullPrice: "850/-",
  },
  { id: "classic-pasta", name: "Classic Pasta", halfPrice: "500/-", fullPrice: "850/-" },
];

export const BURGER_ITEMS: BurgerItem[] = [
  {
    id: "flame9-signature-burger",
    name: "Flame9 Signature Burger",
    price: "600/-",
  },
  { id: "wehshi-burger", name: "Wehshi Burger", price: "550/-" },
  { id: "zinger-burger", name: "Zinger Burger", price: "420/-" },
  { id: "tender-chicken", name: "Tender Chicken", price: "390/-" },
  { id: "crunchy-madness", name: "Crunchy Madness", price: "390/-" },
  { id: "patty-burger", name: "Patty Burger", price: "320/-" },
  { id: "chapli-burger", name: "Chapli Burger", price: "320/-" },
  {
    id: "make-your-own-burger",
    name: "Make Your Own Burger",
    price: "?",
    isCustom: true,
    subtitle: "Custom choice • Ask at counter",
  },
];

export const SANDWICH_ITEMS: SandwichItem[] = [
  { id: "flame9-sandwich", name: "Flame9 Sandwich", price: "790/-" },
  { id: "mexican-sandwich", name: "Mexican Sandwich", price: "740/-" },
  { id: "kabab-sandwich", name: "Kabab Sandwich", price: "740/-" },
];
