export interface PizzaSizePrice {
  code: "S" | "M" | "L" | "XL";
  inch: string;
  label: string;
  price: string;
}

export interface PizzaFlavour {
  id: string;
  name: string;
  description: string;
  badge?: string;
}

export interface PizzaTier {
  id: string;
  title: string;
  subtitle: string;
  theme: "red" | "white";
  sketch: "dripping" | "wheel" | "mascot" | "slice";
  sizes: PizzaSizePrice[];
  flavours: PizzaFlavour[];
}

export const PIZZA_TIERS: PizzaTier[] = [
  {
    id: "signature-flavours",
    title: "Signature Flavours",
    subtitle: "House-crafted FLAME 9 specialties",
    theme: "white",
    sketch: "slice",
    sizes: [
      { code: "S", inch: '7"', label: "SMALL", price: "580/-" },
      { code: "M", inch: '10"', label: "MEDIUM", price: "1230/-" },
      { code: "L", inch: '13"', label: "LARGE", price: "1680/-" },
      { code: "XL", inch: '16"', label: "X-LARGE", price: "2300/-" },
    ],
    flavours: [
      {
        id: "flame9-signature",
        name: "Flame9 Signature",
        description:
          "Fajita Chicken, Capsicum, Onion, Sausages, Olive, Tomato, Cheese, Special Sauce",
      },
      {
        id: "super-supreme",
        name: "Super Supreme",
        description:
          "Fajita Chicken, Onion, Cheese, Kabab, Capsicum, Olive, Special Sauce",
      },
      {
        id: "cheese-brust",
        name: "Cheese Brust",
        badge: "No Vegi",
        description:
          "Chicken, Fajita Chicken, Tikka Chicken, Cheese, Special Sauce",
      },
      {
        id: "creamy-delight",
        name: "Creamy Delight",
        description:
          "Fajita Chicken, Capsicum, Onion, Cheese, Olive, Sausages, Special Sauce",
      },
      {
        id: "thin-crust-brust",
        name: "Thin Crust Brust",
        description:
          "Fajita Chicken, Capsicum, Onion, Sausages, Olive, Tomato, Cheese, Special Sauce",
      },
      {
        id: "malai-boti",
        name: "Malai Boti",
        description:
          "Malai Boti Chicken, Cheese, Capsicum, Jalepino, Onion, Black Olive, Special Sauce",
      },
      {
        id: "half-and-half",
        name: "Half & Half",
        badge: "2-in-1",
        description:
          "Finding the best in two? The half & half option allows you to have half of your pizza of one flavour and half of another flavour.",
      },
    ],
  },
  {
    id: "ultimate-crust",
    title: "Ultimate Crust",
    subtitle: "Loaded gourmet crusts with signature sauces",
    theme: "white",
    sketch: "mascot",
    sizes: [
      { code: "M", inch: '10"', label: "MEDIUM", price: "1600/-" },
      { code: "L", inch: '13"', label: "LARGE", price: "2100/-" },
      { code: "XL", inch: '16"', label: "X-LARGE", price: "2550/-" },
    ],
    flavours: [
      {
        id: "kabab-stuff-crust",
        name: "Kabab Stuff Crust",
        description:
          "Signature Red sauce base, mozzarella cheese, Malai chicken chunks, Sausages, Jalapeno, onions and green peppers topped with peri peri sauce",
      },
      {
        id: "wehshi-crunchy",
        name: "Wehshi Crunchy",
        description:
          "Behari Kabab, Tikka and Fajita Chicken, Sausages, Capsicum, Olive, Tomato, Onion, Cheese, Special Sauce",
      },
      {
        id: "kabab-royal-crust",
        name: "Kabab Royal Crust",
        description:
          "Gola Kabab, Tikka and Fajita Chicken, Sausages, Capsicum, Olive, Tomato, Onion, Cheese, Premium Ranch Sauce",
      },
      {
        id: "turkish",
        name: "Turkish",
        description:
          "Fajita Chicken, Sausages, Capsicum, Olive, Tomato, Special Sauce",
      },
    ],
  },
  {
    id: "premium-crust-house",
    title: "Premium Crust House",
    subtitle: "Rich stuffed-edge & signature crust creations",
    theme: "red",
    sketch: "wheel",
    sizes: [
      { code: "M", inch: '10"', label: "MEDIUM", price: "1400/-" },
      { code: "L", inch: '13"', label: "LARGE", price: "1890/-" },
      { code: "XL", inch: '16"', label: "X-LARGE", price: "2400/-" },
    ],
    flavours: [
      {
        id: "flame9-crust",
        name: "Flame9 Crust",
        description:
          "Fajita Chicken & Cheese Stuffed In Edges, Capsicum, Onion, Olive, Sausages, Tomato, cheese, Special Sauce",
      },
      {
        id: "crown-crust",
        name: "Crown Crust",
        description:
          "Fajita Chicken, Capsicum, Onion, Olive, Sausages, Tomato, Cheese, Special Sauce",
      },
      {
        id: "arabic-crust",
        name: "Arabic Crust",
        description:
          "Fajita Chicken, Kabab Rings, Capsicum, Onion, Olive, Sausages, Tomato, Cheese, Special Sauce",
      },
      {
        id: "cheese-crust",
        name: "Cheese Crust",
        description:
          "Fajita Chicken, Capsicum, Sausages, Onion, Tomato, Cheese, Olive, Special Sauce",
      },
      {
        id: "creamy-melt",
        name: "Creamy Melt",
        description:
          "Malai Chicken, Sausages, Onion, Olive, Jalapeno, Cheese, Special Sauce",
      },
      {
        id: "behari-kabab",
        name: "Behari Kabab",
        description:
          "Fajita Chicken, Kabab, Capsicum, Olive, Onion, Cheese, Special Sauce",
      },
    ],
  },
  {
    id: "its-trending",
    title: "Its Trending",
    subtitle: "Classic crowd-favorite flavours",
    theme: "red",
    sketch: "dripping",
    sizes: [
      { code: "S", inch: '7"', label: "SMALL", price: "550/-" },
      { code: "M", inch: '10"', label: "MEDIUM", price: "1150/-" },
      { code: "L", inch: '13"', label: "LARGE", price: "1550/-" },
      { code: "XL", inch: '16"', label: "X-LARGE", price: "2200/-" },
    ],
    flavours: [
      {
        id: "hot-and-spicy",
        name: "Hot & Spicy",
        description:
          "Signature red pizza sauce base, mozzarella cheese, spicy chicken chunks, onions, green peppers and Jalapeno",
      },
      {
        id: "chicken-tikka",
        name: "Chicken Tikka",
        description: "Tikka Chicken, Onion, Special Sauce & Cheese",
      },
      {
        id: "fajita-sicilian",
        name: "Fajita Sicilian",
        description:
          "Mexican Style Fajita Chicken, Onion, Capsicum, Jalepino, Cheese, Pizza Sauce SP",
      },
      {
        id: "fajita",
        name: "Fajita",
        description:
          "Mexican Style Fajita Chicken, Onion, Capsicum, Tomato, Cheese, Pizza Sauce SP",
      },
      {
        id: "chicken-supreme",
        name: "Chicken Supreme",
        description:
          "Tikka Chicken, Olives, Capsicum, Onion, Tomato, Cheese, Pizza Sauce SP",
      },
      {
        id: "achari",
        name: "Achari",
        description:
          "Achari Tikka Chicken, Capsicum, Onion, Special Sauce & Cheese",
      },
      {
        id: "vegi-lovers",
        name: "Vegi Lovers",
        description: "Pizza Sauce SP, Lots of Cheese & Vegetables",
      },
      {
        id: "cheese-lovers",
        name: "Cheese Lovers",
        description: "Special Sauce, Lots of Cheese",
      },
    ],
  },
];
