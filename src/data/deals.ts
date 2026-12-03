export type DealMiniIcon =
  | "pizza"
  | "drink"
  | "wings"
  | "pasta"
  | "wrap"
  | "burger"
  | "roll";

export interface DealItem {
  id: string;
  title: string;
  badge?: string;
  price: string;
  items: string[];
  icons: DealMiniIcon[];
}

export const DEAL_ZONE_ITEMS: DealItem[] = [
  {
    id: "deal-01",
    title: "Deal 01",
    price: "1770/-",
    items: ["1 Signature Large Pizza", "1 Liter Drink"],
    icons: ["pizza", "drink"],
  },
  {
    id: "deal-02",
    title: "Deal 02",
    price: "1690/-",
    items: ["1 Signature Medium Pizza", "5 Hot Wings", "1 Liter Drink"],
    icons: ["pizza", "wings", "drink"],
  },
  {
    id: "deal-03",
    title: "Deal 03",
    price: "2990/-",
    items: [
      "1 Signature Large Pizza",
      "1 Signature Medium Pizza",
      "1.5 Liter Drink",
    ],
    icons: ["pizza", "pizza", "drink"],
  },
  {
    id: "deal-04",
    title: "Deal 04",
    price: "2290/-",
    items: [
      "1 Signature Large Pizza",
      "1 Signature Half Pasta",
      "1.5 Liter Drink",
    ],
    icons: ["pizza", "pasta", "drink"],
  },
  {
    id: "deal-05",
    title: "Deal 05",
    price: "3480/-",
    items: ["2 Signature Large Pizza", "1.5 Liter Drink"],
    icons: ["pizza", "pizza", "drink"],
  },
  {
    id: "deal-06",
    title: "Deal 06",
    price: "3290/-",
    items: [
      "2 Signature Medium Pizza",
      "10 Hot Wings",
      "1.5 Liter Drink",
    ],
    icons: ["pizza", "wings", "drink"],
  },
  {
    id: "deal-07",
    title: "Deal 07",
    price: "1960/-",
    items: ["1 Signature Medium Pizza", "1 Monster Wrap", "1 Liter Drink"],
    icons: ["pizza", "wrap", "drink"],
  },
  {
    id: "deal-08",
    title: "Deal 08",
    price: "1690/-",
    items: [
      "2 Signature Small Pizza",
      "1 Half Classic Pasta",
      "1 Liter Drink",
    ],
    icons: ["pizza", "pasta", "drink"],
  },
  {
    id: "deal-09",
    title: "Deal 09",
    price: "2500/-",
    items: ["1 Signature Xl-Large Pizza", "1.5 Liter Drink"],
    icons: ["pizza", "drink"],
  },
  {
    id: "deal-10",
    title: "Deal 10",
    price: "4760/-",
    items: [
      "1 Signature Xl-Large Pizza",
      "1 Signature Large Pizza",
      "10 Hot Wings",
      "1.5 Liter Drink",
    ],
    icons: ["pizza", "wings", "drink"],
  },
  {
    id: "deal-11",
    title: "Deal 11",
    price: "2530/-",
    items: ["4 Zinger Burger", "1 Monster Wrap", "1.5 Liter Drink"],
    icons: ["burger", "wrap", "drink"],
  },
  {
    id: "deal-12",
    title: "Deal 12",
    price: "2180/-",
    items: ["1 Signature Medium Pizza", "2 Zinger", "1 Liter Drink"],
    icons: ["pizza", "burger", "drink"],
  },
  {
    id: "deal-13",
    title: "Deal 13 Birthday",
    badge: "Party Pack",
    price: "5830/-",
    items: [
      "2 Signature Xl-Large Pizza",
      "1 Signature Full Pasta",
      "2 1.5 Liter Drink",
    ],
    icons: ["pizza", "pasta", "drink"],
  },
  {
    id: "deal-14",
    title: "Deal 14 Birthday Pro",
    badge: "Mega Feast",
    price: "6600/-",
    items: [
      "3 Signature Large Pizza",
      "20 Hot Wings",
      "2 Liter Drink",
    ],
    icons: ["pizza", "wings", "drink"],
  },
  {
    id: "deal-15",
    title: "Deal 15",
    price: "5600/-",
    items: [
      "1 Signature Xl-Large Pizza",
      "1 Signature Large Pizza",
      "1 Signature Medium Pizza",
      "2 1.5 Liter Drink",
    ],
    icons: ["pizza", "pizza", "drink"],
  },
  {
    id: "deal-16",
    title: "Deal 16",
    badge: "Jumbo Combo",
    price: "7100/-",
    items: [
      "2 Signature Xl-Large Pizza",
      "1 Signature Full Pasta",
      "20 Hot Wings",
      "2 1.5 Liter Drink",
    ],
    icons: ["pizza", "pasta", "wings", "drink"],
  },
];

export const GENZ_DEALS_ITEMS: DealItem[] = [
  {
    id: "genz-01",
    title: "Gen-Z Deal 01",
    price: "1550/-",
    items: [
      "1 Signature Small Pizza",
      "5 Pcs Hot Wings",
      "1 Classic Half Pasta",
      "1 Liter Drink",
    ],
    icons: ["pizza", "wings", "pasta", "drink"],
  },
  {
    id: "genz-02",
    title: "Gen-Z Deal 02",
    price: "1900/-",
    items: [
      "1 Signature Medium Pizza",
      "1 Chicken Stuffed Roll",
      "1 Liter Drink",
    ],
    icons: ["pizza", "roll", "drink"],
  },
  {
    id: "genz-03",
    title: "Gen-Z Deal 03",
    price: "1530/-",
    items: [
      "1 Chicken Stuffed Roll",
      "2 Zinger Burger",
      "1 Liter Drink",
    ],
    icons: ["roll", "burger", "drink"],
  },
  {
    id: "genz-04",
    title: "Gen-Z Deal 04",
    price: "2800/-",
    items: [
      "1 Signature Large Pizza",
      "1 Chicken Stuffed Roll",
      "5 Hot Wings",
      "1.5 Liter Drink",
    ],
    icons: ["pizza", "roll", "wings", "drink"],
  },
];
