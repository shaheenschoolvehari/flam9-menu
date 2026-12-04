"use client";

import React from "react";
import { motion } from "framer-motion";
import { DEAL_ZONE_ITEMS, type DealItem } from "@/data/deals";
import { DealMiniSketch, MenuElementIcon, WavyDivider } from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface DealZoneSectionProps {
  searchQuery: string;
}

function matchesDeal(deal: DealItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    deal.title.toLowerCase().includes(q) ||
    deal.price.toLowerCase().includes(q) ||
    (deal.badge && deal.badge.toLowerCase().includes(q)) ||
    deal.items.some((line) => line.toLowerCase().includes(q))
  );
}

export function DealZoneSection({ searchQuery }: DealZoneSectionProps) {
  const filteredDeals = DEAL_ZONE_ITEMS.filter((deal) =>
    matchesDeal(deal, searchQuery)
  );

  if (searchQuery.trim() && filteredDeals.length === 0) {
    return null;
  }

  return (
    <section id="deals" className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-[#c81b22]">
      {/* Transition wave from dark strip into Crimson Red Deal Zone */}
      <WavyDivider fill="#c81b22" bg="#1b1b1b" />

      {/* Rotating Pizza Wheel top-left, Shawarma mid-right edge, Wings bottom-left */}
      <ScrollFoodDecor
        kind="pizza-wheel"
        tone="red"
        className="absolute top-12 -left-16 sm:-left-12"
        sizeClass="w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64"
        rotateRange={[0, 145]}
        yRange={[20, -24]}
      />
      <ScrollFoodDecor
        kind="shawarma"
        tone="red"
        className="absolute top-[46%] -right-12 sm:-right-8"
        sizeClass="w-36 h-36 sm:w-48 sm:h-48"
        rotateRange={[-16, 12]}
        yRange={[28, -28]}
      />
      <ScrollFoodDecor
        kind="wings"
        tone="red"
        className="absolute bottom-2 -left-12 sm:-left-8"
        sizeClass="w-36 h-36 sm:w-48 sm:h-48"
        rotateRange={[14, -14]}
        yRange={[18, -18]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-6 pb-14 sm:pb-16">
        {/* Section Header matching PDF Page 1 "The Deal Zone" */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black/25 border border-white/20 flex items-center justify-center text-[#fde100] shrink-0">
              <MenuElementIcon kind="deals" className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#fde100]">
                Value Combos &amp; Party Packs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide uppercase leading-none">
                The Deal Zone
              </h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-1.5 rounded-full bg-black/35 border border-[#fde100]/40 text-xs font-bold tracking-wider uppercase text-white shadow">
            <span className="w-2 h-2 rounded-full bg-[#fde100] animate-pulse" />
            <span>{filteredDeals.length} Best-Value Combos</span>
          </div>
        </motion.div>

        {/* Adaptive 4-Column White Cards Grid (Howdy-inspired grid + PDF Deal cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredDeals.map((deal, idx) => (
            <motion.article
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.35,
                delay: Math.min((idx % 4) * 0.06, 0.24),
              }}
              whileHover={{
                y: -5,
                rotate: idx % 2 === 0 ? -0.55 : 0.55,
                scale: 1.012,
              }}
              className="card-shimmer group relative rounded-2xl bg-white text-[#1b1b1b] p-4 sm:p-5 shadow-lg shadow-black/25 border-2 border-transparent hover:border-[#fde100] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Card Header: Deal Title + Dark Price Pill */}
                <div className="flex items-start justify-between gap-2 mb-3 pb-2.5 border-b border-neutral-200">
                  <div>
                    <h3 className="font-display text-base sm:text-xl font-bold uppercase tracking-wide text-[#1b1b1b] group-hover:text-[#c81b22] transition-colors leading-tight">
                      {deal.title}
                    </h3>
                    {deal.badge && (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-[#fde100] text-[#1b1b1b] text-[10px] font-extrabold uppercase tracking-wider">
                        {deal.badge}
                      </span>
                    )}
                  </div>

                  {/* Signature Dark Price Badge matching PDF */}
                  <span className="shrink-0 px-2.5 sm:px-3 py-1 rounded-lg bg-[#232323] group-hover:bg-[#d92027] text-white font-display text-base sm:text-lg font-bold tracking-wide transition-colors shadow-sm whitespace-nowrap">
                    {deal.price}
                  </span>
                </div>

                {/* Included Items & Exact Quantities */}
                <ul className="space-y-1.5 text-sm font-medium text-neutral-700 mb-4">
                  {deal.items.map((line, lineIdx) => (
                    <li key={lineIdx} className="flex items-start gap-2 leading-snug">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#d92027] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PDF-style Line-Art Mini Combo Icons */}
              <div className="pt-2 border-t border-dashed border-neutral-200 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Combo Includes
                </span>
                <div className="flex items-center gap-1 text-neutral-500 group-hover:text-[#1b1b1b] transition-colors">
                  {deal.icons.map((icon, iIdx) => (
                    <DealMiniSketch
                      key={`${deal.id}-icon-${iIdx}`}
                      kind={icon}
                      className="w-6 h-6 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all"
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
