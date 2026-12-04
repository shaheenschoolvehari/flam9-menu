"use client";

import React, { useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { PIZZA_TIERS, type PizzaTier } from "@/data/pizzas";
import {
  CheeseDripAccent,
  HalfAndHalfBadgeArt,
  OreganoLeafAccent,
  PizzaDrippingSliceArt,
  PizzaSignatureSliceArt,
  PizzaSliceMascotArt,
  PizzaWheelArt,
  RedRibbonWave,
  WavyDivider,
} from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface PizzaHouseSectionProps {
  searchQuery: string;
}

function TierSketch({ kind }: { kind: PizzaTier["sketch"] }) {
  switch (kind) {
    case "dripping":
      return <PizzaDrippingSliceArt className="w-24 h-24 sm:w-28 sm:h-28" />;
    case "slice":
      return <PizzaSignatureSliceArt className="w-24 h-24 sm:w-28 sm:h-28" />;
    case "wheel":
      return <PizzaWheelArt className="w-24 h-24 sm:w-28 sm:h-28" />;
    case "mascot":
      return <PizzaSliceMascotArt className="w-24 h-24 sm:w-28 sm:h-28" />;
  }
}

export function PizzaHouseSection({ searchQuery }: PizzaHouseSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  // Track highlighted size code per tier (pure visual comparison toggle, no cart)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    "its-trending": "L",
    "signature-flavours": "L",
    "premium-crust-house": "L",
    "ultimate-crust": "L",
  });

  const visibleTiers = PIZZA_TIERS.map((tier) => {
    const tierMatches =
      !q ||
      tier.title.toLowerCase().includes(q) ||
      tier.subtitle.toLowerCase().includes(q) ||
      "pizza".includes(q) ||
      tier.sizes.some(
        (s) =>
          s.label.toLowerCase().includes(q) ||
          s.price.toLowerCase().includes(q)
      );

    const flavours = tierMatches
      ? tier.flavours.filter(
          (f) =>
            !q ||
            tier.title.toLowerCase().includes(q) ||
            "pizza".includes(q) ||
            f.name.toLowerCase().includes(q) ||
            f.description.toLowerCase().includes(q) ||
            (f.badge && f.badge.toLowerCase().includes(q))
        )
      : tier.flavours.filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.description.toLowerCase().includes(q) ||
            (f.badge && f.badge.toLowerCase().includes(q))
        );

    return { ...tier, flavours };
  }).filter((tier) => tier.flavours.length > 0);

  if (q && visibleTiers.length === 0) {
    return null;
  }

  return (
    <section id="pizzas" className="scroll-mt-36 sm:scroll-mt-40 relative">
      {visibleTiers.map((tier, tierIdx) => {
        const isRed = tier.theme === "red";
        const activeCode = selectedSizes[tier.id] ?? tier.sizes[0].code;
        const activeSizeObj =
          tier.sizes.find((s) => s.code === activeCode) ?? tier.sizes[0];

        // Determine previous background color for seamless wavy divider transition
        const prevBg =
          tierIdx === 0
            ? "#1b1b1b" // Transitions cleanly from dark Charcoal ROLLS & WINGS
            : visibleTiers[tierIdx - 1].theme === "red"
            ? "#c81b22"
            : "#ffffff";

        const currentBg = isRed ? "#c81b22" : "#ffffff";

        const tone = isRed ? "red" : "light";

        return (
          <div
            key={tier.id}
            id={tier.id}
            className={`relative overflow-hidden ${
              isRed ? "bg-[#c81b22] text-white" : "bg-white text-[#1b1b1b]"
            }`}
          >
            {/* Wavy transition when color theme switches, clean divider when consecutive tiers share a theme */}
            {prevBg !== currentBg ? (
              <WavyDivider fill={currentBg} bg={prevBg} />
            ) : (
              <div
                className={`max-w-7xl mx-auto px-4 ${
                  isRed ? "border-t border-white/15" : "border-t border-neutral-200"
                }`}
              />
            )}

            {/* Rotating & floating pizza/food elements per tier */}
            {tierIdx % 2 === 0 ? (
              <>
                <ScrollFoodDecor
                  kind="pizza-wheel"
                  tone={tone}
                  className="absolute top-10 -right-14 sm:-right-12"
                  sizeClass="w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64"
                  rotateRange={[0, 140]}
                  yRange={[20, -20]}
                />
                <ScrollFoodDecor
                  kind="pizza-slice"
                  tone={tone}
                  className="absolute bottom-4 -left-10 sm:-left-8"
                  sizeClass="w-32 h-32 sm:w-44 sm:h-44"
                  rotateRange={[-16, 16]}
                  yRange={[18, -18]}
                />
              </>
            ) : (
              <>
                <ScrollFoodDecor
                  kind="pizza-slice"
                  tone={tone}
                  className="absolute top-1/2 -translate-y-1/2 -left-12 sm:-left-10"
                  sizeClass="w-36 h-36 sm:w-48 sm:h-48"
                  rotateRange={[18, -18]}
                  yRange={[26, -26]}
                />
                <ScrollFoodDecor
                  kind="pizza-wheel"
                  tone={tone}
                  className="absolute -bottom-10 -right-14 sm:-right-12"
                  sizeClass="w-40 h-40 sm:w-52 sm:h-52"
                  rotateRange={[-120, 45]}
                  yRange={[16, -20]}
                />
              </>
            )}

            <div className="relative z-10 max-w-7xl mx-auto px-4 pt-6 pb-14 sm:pb-16">
              {/* Top Tier Header + PDF Size Pills + Vector Sketch */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className={`rounded-3xl p-5 sm:p-7 mb-8 shadow-xl ${
                  isRed
                    ? "bg-[#1b1b1b] text-white border border-white/10"
                    : "bg-[#fafafa] text-[#1b1b1b] border-2 border-neutral-200"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left: Tier Title + Interactive Size Selector Pills */}
                  <div className="lg:col-span-9 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#d92027] text-white text-[11px] font-extrabold uppercase tracking-[0.2em]">
                        Pizza House • Freshly Baked
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isRed ? "text-neutral-300" : "text-neutral-600"
                        }`}
                      >
                        {tier.subtitle}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                      <OreganoLeafAccent className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide leading-none">
                        {tier.title}
                      </h2>
                      <CheeseDripAccent className="w-7 h-5 sm:w-8 sm:h-6 shrink-0" />
                    </div>
                    {!isRed && <RedRibbonWave className="w-48 sm:w-64 h-4 mt-2" />}

                    {/* Interactive PDF Size & Price Pills with layoutId Spring Sliding Pill */}
                    <div className="space-y-2">
                      <p
                        className={`text-[11px] font-bold uppercase tracking-widest ${
                          isRed ? "text-[#fde100]" : "text-[#d92027]"
                        }`}
                      >
                        Tap a size to highlight price across flavours:
                      </p>
                      <LayoutGroup id={`sizes-${tier.id}`}>
                        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
                          {tier.sizes.map((sz, szIdx) => {
                            const isSelected = sz.code === activeSizeObj.code;
                            const spanFullLast =
                              tier.sizes.length % 2 === 1 &&
                              szIdx === tier.sizes.length - 1;
                            return (
                              <button
                                key={sz.code}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [tier.id]: sz.code,
                                  }))
                                }
                                className={`relative inline-flex items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-3.5 py-2 rounded-full border-2 font-display tracking-wide transition-colors cursor-pointer ${
                                  spanFullLast ? "col-span-2 sm:col-span-1" : ""
                                } ${
                                  isSelected
                                    ? "border-[#fde100] text-white"
                                    : isRed
                                    ? "bg-[#2a2a2a] border-white/15 text-neutral-200 hover:border-[#f5a623]"
                                    : "bg-white border-neutral-300 text-[#1b1b1b] hover:border-[#d92027]"
                                }`}
                              >
                                {isSelected && (
                                  <motion.span
                                    layoutId={`pizza-size-pill-${tier.id}`}
                                    transition={{
                                      type: "spring",
                                      stiffness: 380,
                                      damping: 28,
                                    }}
                                    className="absolute inset-0 rounded-full bg-[#d92027] shadow-md"
                                    aria-hidden="true"
                                  />
                                )}
                                <span
                                  className={`relative z-10 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold shrink-0 ${
                                    isSelected
                                      ? "bg-[#fde100] text-[#1b1b1b]"
                                      : "bg-black/15 text-inherit"
                                  }`}
                                >
                                  {sz.inch}
                                </span>
                                <span className="relative z-10 text-[11px] sm:text-sm xl:text-base font-bold uppercase whitespace-nowrap">
                                  {sz.label}
                                </span>
                                <span className="relative z-10 text-[11px] sm:text-sm xl:text-base font-extrabold whitespace-nowrap">
                                  {sz.price}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </LayoutGroup>
                    </div>
                  </div>

                  {/* Right: PDF Pizza Vector Illustration (No Product Photos) */}
                  <div className="lg:col-span-3 flex items-center justify-center lg:justify-end">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.07 }}
                      transition={{ type: "spring", stiffness: 220, damping: 14 }}
                      className={`rounded-3xl p-4 animate-float-slow cursor-pointer ${
                        isRed
                          ? "bg-[#262626] border-2 border-[#fde100]/35 shadow-lg shadow-black/40"
                          : "bg-white border-2 border-[#d92027]/20 shadow-md"
                      }`}
                    >
                      <TierSketch kind={tier.sketch} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Adaptive Flavour Cards Grid */}
              <div
                className={`grid gap-4 sm:gap-5 ${
                  tier.flavours.length <= 4
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
                    : tier.flavours.length <= 6
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {tier.flavours.map((flavour, fIdx) => (
                  <motion.article
                    key={flavour.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min((fIdx % 4) * 0.05, 0.2),
                    }}
                    whileHover={{ y: -4 }}
                    className={`group rounded-2xl p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between shadow-md ${
                      tier.flavours.length === 7 && fIdx === 6
                        ? "sm:col-span-2 lg:col-span-2"
                        : ""
                    } ${
                      isRed
                        ? "bg-white text-[#1b1b1b] border-2 border-transparent hover:border-[#fde100]"
                        : "bg-[#fafafa] text-[#1b1b1b] border-2 border-neutral-200 hover:border-[#d92027]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#1b1b1b] group-hover:text-[#d92027] transition-colors leading-tight">
                            {flavour.name}
                          </h3>
                          {flavour.id === "half-and-half" && (
                            <HalfAndHalfBadgeArt className="w-6 h-6 shrink-0" />
                          )}
                          {flavour.badge && (
                            <span className="px-2 py-0.5 rounded bg-[#1b1b1b] text-[#fde100] text-[10px] font-extrabold uppercase tracking-wider">
                              {flavour.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                        {flavour.description}
                      </p>
                    </div>

                    {/* Highlighted Selected Size Price Footer with Spring Price Pop */}
                    <div className="pt-2.5 border-t border-dashed border-neutral-200 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                        {activeSizeObj.inch} {activeSizeObj.label}
                      </span>
                      <motion.span
                        key={`${flavour.id}-${activeSizeObj.code}`}
                        initial={{ scale: 0.78, y: 5, opacity: 0.3 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 20,
                        }}
                        className="inline-block px-3 py-0.5 rounded-lg bg-[#232323] group-hover:bg-[#d92027] text-white font-display text-base font-bold transition-colors"
                      >
                        {activeSizeObj.price}
                      </motion.span>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
