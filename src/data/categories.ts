export type MenuIconKind =
  | "deals"
  | "genz"
  | "fries"
  | "drumstick"
  | "platter"
  | "pizza"
  | "pasta"
  | "burger"
  | "sandwich"
  | "wrap"
  | "wings"
  | "beverage";

export interface CategoryTile {
  id: string;
  label: string;
  shortLabel: string;
  partNumber: number;
  icon: MenuIconKind;
  accentColor: string;
}

export const MENU_CATEGORIES: CategoryTile[] = [
  {
    id: "fries-chicken",
    label: "Fries & Chicken",
    shortLabel: "Fries",
    partNumber: 1,
    icon: "fries",
    accentColor: "#f5a623",
  },
  {
    id: "crispy-drumsticks",
    label: "Crispy Drumsticks",
    shortLabel: "Drumsticks",
    partNumber: 1,
    icon: "drumstick",
    accentColor: "#d92027",
  },
  {
    id: "pasta-burgers",
    label: "Pasta & Burgers",
    shortLabel: "Pasta & Burgers",
    partNumber: 2,
    icon: "burger",
    accentColor: "#f5a623",
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    shortLabel: "Sandwich",
    partNumber: 2,
    icon: "sandwich",
    accentColor: "#d92027",
  },
  {
    id: "wraps-wings",
    label: "Wraps, Rolls & Wings",
    shortLabel: "Wraps & Wings",
    partNumber: 3,
    icon: "wrap",
    accentColor: "#fde100",
  },
  {
    id: "pizzas",
    label: "Pizza House",
    shortLabel: "Pizzas",
    partNumber: 4,
    icon: "pizza",
    accentColor: "#d92027",
  },
  {
    id: "platters",
    label: "Platters",
    shortLabel: "Platters",
    partNumber: 5,
    icon: "platter",
    accentColor: "#d92027",
  },
  {
    id: "genz",
    label: "Gen-Z Deals",
    shortLabel: "Gen-Z",
    partNumber: 6,
    icon: "genz",
    accentColor: "#fde100",
  },
  {
    id: "deals",
    label: "The Deal Zone",
    shortLabel: "Deals",
    partNumber: 6,
    icon: "deals",
    accentColor: "#d92027",
  },
  {
    id: "beverages-extras",
    label: "Beverage & Toppings",
    shortLabel: "Drinks",
    partNumber: 7,
    icon: "beverage",
    accentColor: "#d92027",
  },
];
