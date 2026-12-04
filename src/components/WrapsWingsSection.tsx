"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ROLL_ITEMS,
  WINGS_ITEMS,
  WRAPS_CALZONE_ITEMS,
} from "@/data/wrapsWings";
import {
  ChiliSparkAccent,
  DipSauceBowlAccent,
  MenuElementIcon,
  RedRibbonWave,
  WingsSketchArt,
  WrapSketchArt,
} from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface WrapsWingsSectionProps {
  searchQuery: string;
}

export function WrapsWingsSection({ searchQuery }: WrapsWingsSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredWraps = WRAPS_CALZONE_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.price.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      "wraps calzone".includes(q)
  );

  const filteredRolls = ROLL_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.price.toLowerCase().includes(q) ||
      "rolls".includes(q)
  );

  const filteredWings = WINGS_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.pcs5.toLowerCase().includes(q) ||
      item.pcs10.toLowerCase().includes(q) ||
      "wings".includes(q)
  );

  if (
    q &&
    filteredWraps.length === 0 &&
    filteredRolls.length === 0 &&
    filteredWings.length === 0
  ) {
    return null;
  }

  return (
    <section
      id="wraps-wings"
      className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-[#1b1b1b] text-white pb-14 sm:pb-16"
    >
      {/* Shawarma / Wrap top-left edge + Wings bottom-right corner */}
      <ScrollFoodDecor
        kind="shawarma"
        tone="dark"
        className="absolute top-12 -left-12 sm:-left-10"
        sizeClass="w-36 h-36 sm:w-48 sm:h-48"
        rotateRange={[-16, 12]}
        yRange={[24, -24]}
      />
      <ScrollFoodDecor
        kind="wings"
        tone="dark"
        className="absolute bottom-2 -right-10 sm:-right-8"
        sizeClass="w-36 h-36 sm:w-52 sm:h-52"
        rotateRange={[14, -14]}
        yRange={[22, -22]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 space-y-12">
        {/* PDF Page 2 Wavy Red Ribbon Divider above WRAPS & Calzone */}
        <RedRibbonWave className="w-full h-6 opacity-90" />

        {/* ================= WRAPS & CALZONE ================= */}
        {filteredWraps.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left 9 cols: Title + 3-col Grid */}
            <div className="lg:col-span-9 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="flex items-center gap-3.5"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#d92027] flex items-center justify-center text-white shadow-lg shadow-[#d92027]/30 shrink-0">
                  <MenuElementIcon
                    kind="wrap"
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fde100]">
                    Stuffed Wraps &amp; Oven Pockets
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide leading-none">
                      Wraps &amp; Calzone
                    </h2>
                    <ChiliSparkAccent className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                    <DipSauceBowlAccent className="w-7 h-6 shrink-0 hidden sm:block" />
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredWraps.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -4, scale: 1.015 }}
                    className={`card-shimmer group rounded-2xl bg-[#242424] border-2 border-white/10 hover:border-[#d92027] p-5 flex items-center justify-between gap-3 shadow-lg transition-all ${
                      filteredWraps.length % 2 === 1 &&
                      idx === filteredWraps.length - 1
                        ? "sm:col-span-2 xl:col-span-1"
                        : ""
                    }`}
                  >
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        {item.category}
                      </span>
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white group-hover:text-[#fde100] transition-colors">
                        {item.name}
                      </h3>
                    </div>

                    <span className="shrink-0 px-3 py-1 rounded-lg bg-[#171717] group-hover:bg-[#d92027] text-[#fde100] group-hover:text-white border border-white/10 font-display text-lg font-bold transition-colors">
                      {item.price}
                    </span>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Right 3 cols: PDF Wrap Vector Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-3 rounded-3xl bg-[#242424] border border-white/10 p-6 flex flex-col items-center justify-center text-center shadow-xl"
            >
              <div className="animate-float-slow mb-2">
                <WrapSketchArt className="w-28 h-36" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#d92027] text-white text-[11px] font-bold uppercase tracking-wider">
                Fresh Tortilla &amp; Dough
              </span>
            </motion.div>
          </div>
        )}

        {/* ================= ROLLS & WINGS ================= */}
        {(filteredRolls.length > 0 || filteredWings.length > 0) && (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#242424] border border-white/15 flex items-center justify-center text-[#fde100] shrink-0">
                  <MenuElementIcon
                    kind="wings"
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fde100]">
                    4-Pcs Rolls &amp; Glazed / Crispy Wings
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide leading-none">
                    Rolls &amp; Wings
                  </h2>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Stuffed Rolls Card */}
              {filteredRolls.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl bg-[#242424] border border-white/10 p-4 sm:p-7 shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3 mb-3">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                      Stuffed Rolls
                    </h3>
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#d92027] text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shrink-0">
                      4-Pcs Per Order
                    </span>
                  </div>

                  <div className="divide-y divide-white/10">
                    {filteredRolls.map((roll) => (
                      <div
                        key={roll.id}
                        className="py-3.5 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-between gap-2 sm:gap-3"
                      >
                        <span className="font-bold text-sm sm:text-lg text-white leading-snug">
                          {roll.name}
                        </span>
                        <span className="shrink-0 px-2.5 sm:px-3 py-1 rounded-lg bg-[#171717] border border-white/15 text-[#fde100] font-display text-base sm:text-lg font-bold">
                          {roll.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Wings Card with PDF Yellow 5-PCS / 10-PCS Header Pill */}
              {filteredWings.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.4, delay: 0.06 }}
                  className="rounded-3xl bg-[#242424] border border-white/10 p-4 sm:p-7 shadow-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-white/15 pb-3 mb-3">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                        Wings
                      </h3>
                      <WingsSketchArt className="w-10 h-8 sm:w-12 sm:h-9" />
                    </div>

                    {/* Signature PDF Yellow 5-PCS / 10-PCS Badge */}
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-lg bg-[#fde100] text-[#1b1b1b] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider shrink-0">
                      <span className="min-w-[42px] sm:min-w-[48px] text-center">5-PCS</span>
                      <span className="text-black/30">|</span>
                      <span className="min-w-[46px] sm:min-w-[52px] text-center">10-PCS</span>
                    </div>
                  </div>

                  <div className="divide-y divide-white/10">
                    {filteredWings.map((wing) => (
                      <div
                        key={wing.id}
                        className="py-3.5 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-between gap-2 sm:gap-3"
                      >
                        <span className="font-bold text-sm sm:text-lg text-white leading-snug">
                          {wing.name}
                        </span>
                        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 font-display text-sm sm:text-lg font-bold">
                          <span className="min-w-[54px] sm:min-w-[64px] text-center px-2 sm:px-3 py-1 rounded-lg bg-[#171717] border border-white/15 text-neutral-100">
                            {wing.pcs5}
                          </span>
                          <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 sm:px-3 py-1 rounded-lg bg-[#d92027] text-white">
                            {wing.pcs10}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
