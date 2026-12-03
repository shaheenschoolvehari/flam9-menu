"use client";

import React from "react";
import { motion } from "framer-motion";
import { GENZ_DEALS_ITEMS, type DealItem } from "@/data/deals";
import { DealMiniSketch, MenuElementIcon, WavyDivider } from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface GenZDealsSectionProps {
  searchQuery: string;
}

function matchesDeal(deal: DealItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    deal.title.toLowerCase().includes(q) ||
    deal.price.toLowerCase().includes(q) ||
    deal.items.some((line) => line.toLowerCase().includes(q))
  );
}

export function GenZDealsSection({ searchQuery }: GenZDealsSectionProps) {
  const filtered = GENZ_DEALS_ITEMS.filter((deal) =>
    matchesDeal(deal, searchQuery)
  );

  if (searchQuery.trim() && filtered.length === 0) {
    return null;
  }

  return (
    <section id="genz" className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-[#1b1b1b]">
      {/* Dark wave transition from White Platters into Gen-Z Deals */}
      <WavyDivider fill="#1b1b1b" bg="#ffffff" />

      <ScrollFoodDecor
        kind="burger"
        tone="dark"
        className="absolute top-14 -right-12 sm:-right-8"
        sizeClass="w-36 h-36 sm:w-48 sm:h-48"
        rotateRange={[-14, 14]}
        yRange={[22, -22]}
      />
      <ScrollFoodDecor
        kind="fries"
        tone="dark"
        className="absolute bottom-2 -left-12 sm:-left-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44"
        rotateRange={[14, -14]}
        yRange={[18, -18]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-6 pb-14 sm:pb-16">
        {/* PDF-inspired Red Header Banner for Gen-Z Deals */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl bg-[#d92027] px-5 py-4 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg shadow-black/35"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-black/25 flex items-center justify-center text-[#fde100] shrink-0">
              <MenuElementIcon kind="genz" className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fde100]">
                Youth Special Combos
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white uppercase tracking-wide leading-none">
                Gen-Z Deals
              </h2>
            </div>
          </div>

          <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fde100] text-[#1b1b1b] text-xs font-extrabold uppercase tracking-wider shadow">
            <span>&#9889; Pocket-Friendly Picks</span>
          </span>
        </motion.div>

        {/* Vibrant Gen-Z Yellow Cards Grid (Matching Page 1 bottom-center PDF design) */}
        <div
          className={`grid gap-4 sm:gap-5 ${
            filtered.length === 1
              ? "grid-cols-1"
              : filtered.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
          }`}
        >
          {filtered.map((deal, idx) => (
            <motion.article
              key={deal.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35, delay: idx * 0.07 }}
              whileHover={{
                y: -5,
                rotate: idx % 2 === 0 ? -0.6 : 0.6,
                scale: 1.015,
              }}
              className="card-shimmer group rounded-2xl bg-[#fde100] text-[#1b1b1b] p-5 shadow-xl shadow-black/35 border-2 border-[#f5a623] hover:border-white transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3 pb-2.5 border-b border-black/15">
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#1b1b1b]">
                    {deal.title}
                  </h3>
                  <span className="shrink-0 px-3 py-1 rounded-lg bg-[#1b1b1b] group-hover:bg-[#d92027] text-white font-display text-lg font-bold tracking-wide transition-colors">
                    {deal.price}
                  </span>
                </div>

                <ul className="space-y-1.5 text-sm font-semibold text-neutral-900 mb-4">
                  {deal.items.map((line, i) => (
                    <li key={i} className="flex items-start gap-2 leading-snug">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#d92027] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-black/15 flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-700">
                  Gen-Z Special
                </span>
                <div className="flex items-center gap-1 text-[#1b1b1b]">
                  {deal.icons.map((icon, iIdx) => (
                    <DealMiniSketch
                      key={`${deal.id}-icon-${iIdx}`}
                      kind={icon}
                      className="w-6 h-6 opacity-85 group-hover:scale-110 transition-transform"
                    />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
