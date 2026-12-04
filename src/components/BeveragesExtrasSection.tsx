"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  COLD_BEVERAGES,
  EXTRA_SAUCES,
  EXTRA_SIZE_TOPPINGS,
} from "@/data/beveragesExtras";
import {
  BeverageSketchArt,
  ChiliSparkAccent,
  DipSauceBowlAccent,
  IceCubesFizzAccent,
  MenuElementIcon,
  SodaBubblesOverlay,
  WavyDivider,
} from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface BeveragesExtrasSectionProps {
  searchQuery: string;
}

export function BeveragesExtrasSection({
  searchQuery,
}: BeveragesExtrasSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredBeverages = COLD_BEVERAGES.filter(
    (b) =>
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.price.toLowerCase().includes(q) ||
      "cold beverage drinks".includes(q)
  );

  const filteredSauces = EXTRA_SAUCES.filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.price.toLowerCase().includes(q) ||
      "extra topping sauce".includes(q)
  );

  const filteredToppings = EXTRA_SIZE_TOPPINGS.filter(
    (t) =>
      !q ||
      t.name.toLowerCase().includes(q) ||
      Object.values(t.prices).some((p) => p.toLowerCase().includes(q)) ||
      "extra topping".includes(q)
  );

  const showExtras = filteredSauces.length > 0 || filteredToppings.length > 0;

  if (q && filteredBeverages.length === 0 && !showExtras) {
    return null;
  }

  return (
    <section id="beverages-extras" className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-[#1b1b1b] text-white">
      {/* Dark Charcoal wavy transition out of Crimson Red Deal Zone */}
      <WavyDivider fill="#1b1b1b" bg="#c81b22" />

      <ScrollFoodDecor
        kind="drink"
        tone="dark"
        className="absolute top-12 -right-10 sm:-right-6"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44"
        rotateRange={[-10, 12]}
        yRange={[20, -20]}
      />
      <ScrollFoodDecor
        kind="pizza-slice"
        tone="dark"
        className="absolute bottom-4 -left-12 sm:-left-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44"
        rotateRange={[16, -16]}
        yRange={[18, -18]}
      />

      <div className="relative z-10 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* ================= COLD BEVERAGE (Crimson Red Card with Crisp Outline on Dark Charcoal) ================= */}
          {filteredBeverages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-3xl bg-[#c81b22] border-2 border-[#fde100]/80 p-4 sm:p-8 shadow-2xl shadow-black/45"
            >
              <SodaBubblesOverlay />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left Header + Bottle/Can Sketch */}
                <div className="lg:col-span-4 flex items-center gap-4">
                  <div className="rounded-2xl bg-black/20 border border-white/15 p-3 shrink-0 animate-float-slow">
                    <BeverageSketchArt className="w-20 h-20" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fde100]">
                      Chilled Drinks &amp; Water
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide leading-none">
                        Cold Beverage
                      </h2>
                      <IceCubesFizzAccent className="w-8 h-6 shrink-0" />
                    </div>
                  </div>
                </div>

                {/* Right 5 Beverage Tiles */}
                <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
                  {filteredBeverages.map((drink, dIdx) => (
                    <motion.div
                      key={drink.id}
                      whileHover={{ y: -4 }}
                      className={`rounded-2xl bg-white text-[#1b1b1b] p-3.5 sm:p-4 text-center shadow-md border-2 border-transparent hover:border-[#fde100] transition-all flex flex-col justify-between ${
                        filteredBeverages.length === 5 && dIdx === 4
                          ? "col-span-2 md:col-span-1"
                          : filteredBeverages.length % 2 === 1 &&
                            dIdx === filteredBeverages.length - 1
                          ? "col-span-2 sm:col-span-1"
                          : ""
                      }`}
                    >
                      <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#1b1b1b]">
                        {drink.name}
                      </span>
                      <span className="mt-2 inline-block px-2 py-1 rounded-lg bg-[#232323] text-white font-display text-xs sm:text-sm xl:text-base font-bold whitespace-nowrap">
                        {drink.price}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= EXTRA TOPPING (Dark Charcoal Strip) ================= */}
          {showExtras && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-[#242424] text-white border-2 border-white/20 p-4 sm:p-8 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#d92027] flex items-center justify-center text-[#fde100]">
                    <MenuElementIcon kind="beverage" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fde100]">
                      Add More Flavour
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-wide leading-none">
                        Extra Topping
                      </h2>
                      <ChiliSparkAccent className="w-6 h-6 shrink-0" />
                      <DipSauceBowlAccent className="w-7 h-6 shrink-0" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Extra Sauces */}
                {filteredSauces.length > 0 && (
                  <div className="lg:col-span-5 space-y-2.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-neutral-400 mb-3">
                      Dip &amp; Special Sauces
                    </h3>
                    {filteredSauces.map((sauce) => (
                      <div
                        key={sauce.id}
                        className="rounded-xl bg-[#292929] border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                      >
                        <span className="font-bold text-sm sm:text-base text-white">
                          {sauce.name}
                        </span>
                        <span className="px-3 py-0.5 rounded-lg bg-[#d92027] text-white font-display text-base font-bold">
                          {sauce.price}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Chicken & Cheese S / M / L / XL Toppings Table */}
                {filteredToppings.length > 0 && (
                  <div className="lg:col-span-7">
                    <div className="hidden sm:flex items-center justify-between mb-3 px-2">
                      <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-neutral-400">
                        Add-On Topping
                      </span>
                      <div className="grid grid-cols-4 gap-2 text-center text-xs font-extrabold uppercase text-[#fde100] w-64">
                        <span>S</span>
                        <span>M</span>
                        <span>L</span>
                        <span>XL</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {filteredToppings.map((top) => (
                        <div
                          key={top.id}
                          className="rounded-xl bg-[#292929] border border-white/10 px-3.5 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                        >
                          <span className="font-display text-lg font-bold uppercase tracking-wide text-white">
                            {top.name}
                          </span>
                          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 w-full sm:w-64 text-center font-display text-xs sm:text-base font-bold">
                            <div className="py-1.5 sm:py-1 rounded bg-[#181818] text-neutral-200 flex flex-col items-center">
                              <span className="sm:hidden text-[9px] text-[#fde100] leading-none mb-0.5">
                                S
                              </span>
                              <span>{top.prices.S}</span>
                            </div>
                            <div className="py-1.5 sm:py-1 rounded bg-[#181818] text-neutral-200 flex flex-col items-center">
                              <span className="sm:hidden text-[9px] text-[#fde100] leading-none mb-0.5">
                                M
                              </span>
                              <span>{top.prices.M}</span>
                            </div>
                            <div className="py-1.5 sm:py-1 rounded bg-[#181818] text-neutral-200 flex flex-col items-center">
                              <span className="sm:hidden text-[9px] text-[#fde100] leading-none mb-0.5">
                                L
                              </span>
                              <span>{top.prices.L}</span>
                            </div>
                            <div className="py-1.5 sm:py-1 rounded bg-[#d92027] text-white flex flex-col items-center">
                              <span className="sm:hidden text-[9px] text-[#fde100] leading-none mb-0.5">
                                XL
                              </span>
                              <span>{top.prices.XL}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
