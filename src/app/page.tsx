"use client";

import React, { useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CategoryStrip } from "@/components/CategoryStrip";
import {
  FriesDrumsticksSection,
  PlattersSection,
} from "@/components/FriesPlattersSection";
import { PastaBurgersSection } from "@/components/PastaBurgersSection";
import { WrapsWingsSection } from "@/components/WrapsWingsSection";
import { PizzaHouseSection } from "@/components/PizzaHouseSection";
import { GenZDealsSection } from "@/components/GenZDealsSection";
import { DealZoneSection } from "@/components/DealZoneSection";
import { BeveragesExtrasSection } from "@/components/BeveragesExtrasSection";
import { Footer } from "@/components/Footer";

import { DEAL_ZONE_ITEMS, GENZ_DEALS_ITEMS } from "@/data/deals";
import {
  DRUMSTICK_TIERS,
  FRIES_ITEMS,
  NUGGET_ITEMS,
  PLATTER_ITEMS,
} from "@/data/friesPlatters";
import { PIZZA_TIERS } from "@/data/pizzas";
import {
  BURGER_ITEMS,
  PASTA_ITEMS,
  SANDWICH_ITEMS,
} from "@/data/pastaBurgers";
import {
  ROLL_ITEMS,
  WINGS_ITEMS,
  WRAPS_CALZONE_ITEMS,
} from "@/data/wrapsWings";
import {
  COLD_BEVERAGES,
  EXTRA_SAUCES,
  EXTRA_SIZE_TOPPINGS,
} from "@/data/beveragesExtras";

// Pre-computed lowercased search index once at module load for O(1) allocation per keystroke
const SEARCH_INDEX: string[] = [
  "deals",
  "gen-z",
  "fries",
  "chicken nuggets",
  "crispy drumsticks dip sauce",
  "platters",
  "pizza",
  "pasta",
  "burger",
  "sandwich fries dip sauce",
  "wraps calzone",
  "rolls",
  "wings",
  "cold beverage drinks",
  "extra topping sauce",
  ...DEAL_ZONE_ITEMS.flatMap((d) => [
    d.title,
    d.price,
    d.badge ?? "",
    ...d.items,
  ]),
  ...GENZ_DEALS_ITEMS.flatMap((d) => [d.title, d.price, ...d.items]),
  ...FRIES_ITEMS.flatMap((f) => [f.name, ...f.prices]),
  ...NUGGET_ITEMS.flatMap((n) => [n.name, n.pcs5, n.pcs10]),
  ...DRUMSTICK_TIERS.flatMap((t) => [t.qty, t.price]),
  ...PLATTER_ITEMS.flatMap((p) => [p.name, p.price, ...p.items]),
  ...PIZZA_TIERS.flatMap((t) => [
    t.title,
    t.subtitle,
    ...t.sizes.flatMap((s) => [s.label, s.price]),
    ...t.flavours.flatMap((f) => [f.name, f.description, f.badge ?? ""]),
  ]),
  ...PASTA_ITEMS.flatMap((p) => [p.name, p.halfPrice, p.fullPrice]),
  ...BURGER_ITEMS.flatMap((b) => [b.name, b.price, b.subtitle ?? ""]),
  ...SANDWICH_ITEMS.flatMap((s) => [s.name, s.price]),
  ...WRAPS_CALZONE_ITEMS.flatMap((w) => [w.name, w.price, w.category]),
  ...ROLL_ITEMS.flatMap((r) => [r.name, r.price]),
  ...WINGS_ITEMS.flatMap((w) => [w.name, w.pcs5, w.pcs10]),
  ...COLD_BEVERAGES.flatMap((c) => [c.name, c.price]),
  ...EXTRA_SAUCES.flatMap((s) => [s.name, s.price]),
  ...EXTRA_SIZE_TOPPINGS.flatMap((e) => [
    e.name,
    ...Object.values(e.prices),
  ]),
].map((s) => s.toLowerCase());

function hasMenuMatch(query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return SEARCH_INDEX.some((str) => str.includes(q));
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const anyMatch = useMemo(() => hasMenuMatch(searchQuery), [searchQuery]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#1b1b1b] text-white">
        <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <main className="flex-1">
          <HeroSection />
          <CategoryStrip />

          {/* Active Search Pill Bar */}
          {searchQuery.trim() && (
            <div className="bg-[#1b1b1b] border-b border-white/10">
              <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm text-neutral-300">
                  Showing menu items matching{" "}
                  <span className="font-bold text-[#fde100]">
                    &ldquo;{searchQuery}&rdquo;
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-3.5 py-1 rounded-full bg-[#d92027] hover:bg-[#b8181f] text-xs font-bold text-white transition-colors"
                >
                  Show Full Menu
                </button>
              </div>
            </div>
          )}

          {/* Empty Search State */}
          {!anyMatch ? (
            <section className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
              <h2 className="font-display text-3xl font-bold uppercase text-white">
                No menu item found for &ldquo;{searchQuery}&rdquo;
              </h2>
              <p className="text-sm text-neutral-400">
                Try searching for Pizza, Zinger, Deal, Wings, Pasta, Wrap, or
                Platter.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-6 py-2.5 rounded-full bg-[#d92027] hover:bg-[#b8181f] text-sm font-bold text-white transition-colors"
              >
                Reset Search
              </button>
            </section>
          ) : (
            <>
              {/* 1. Fries & Chicken, 2. Crispy Drumsticks */}
              <FriesDrumsticksSection searchQuery={searchQuery} />

              {/* 3. PASTA, 4. BURGER, 5. SANDWICH */}
              <PastaBurgersSection searchQuery={searchQuery} />

              {/* 6. WRAPS & Calzone, 7. ROLLS & WINGS */}
              <WrapsWingsSection searchQuery={searchQuery} />

              {/* 8. Signature Flavours, 9. Ultimate Crust, 10. Premium Crust House, 11. Its Trending */}
              <PizzaHouseSection searchQuery={searchQuery} />

              {/* 12. Platters */}
              <PlattersSection searchQuery={searchQuery} />

              {/* 13. Gen-Z Deals */}
              <GenZDealsSection searchQuery={searchQuery} />

              {/* 14. The Deal Zone */}
              <DealZoneSection searchQuery={searchQuery} />

              {/* 15. Cold Beverage, 16. Extra Topping */}
              <BeveragesExtrasSection searchQuery={searchQuery} />
            </>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
