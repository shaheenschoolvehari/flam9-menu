"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MENU_CATEGORIES } from "@/data/categories";
import { MenuElementIcon, WavyDivider } from "./MenuArtwork";
import { CulinaryMarqueeRibbon } from "./ScrollFoodDecor";

export function CategoryStrip() {
  const [activeId, setActiveId] = useState<string>("fries-chicken");
  const [showStickyRail, setShowStickyRail] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(88);
  const railScrollRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let ticking = false;
    const headerEl = document.querySelector("header");

    const syncHeaderHeight = () => {
      if (headerEl) {
        setHeaderHeight(Math.round(headerEl.getBoundingClientRect().height));
      }
    };

    const updateStickyState = () => {
      const stripEl = document.getElementById("category-strip");
      if (stripEl) {
        const rect = stripEl.getBoundingClientRect();
        setShowStickyRail(rect.bottom < headerHeight + 12);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateStickyState);
      }
    };

    const resizeObserver =
      headerEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncHeaderHeight)
        : null;
    if (resizeObserver && headerEl) {
      resizeObserver.observe(headerEl);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: 0.02 }
    );

    for (const cat of MENU_CATEGORIES) {
      const section = document.getElementById(cat.id);
      if (section) observer.observe(section);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncHeaderHeight, { passive: true });
    syncHeaderHeight();
    updateStickyState();

    return () => {
      resizeObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, [headerHeight]);

  // Keep the active sticky pill centered horizontally on mobile without altering page vertical scroll
  useEffect(() => {
    const container = railScrollRef.current;
    const pill = pillRefs.current[activeId];
    if (!container || !pill || !showStickyRail) return;

    const targetLeft =
      pill.offsetLeft - container.clientWidth / 2 + pill.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeId, showStickyRail]);

  return (
    <>
      {/* Howdy-inspired Horizontal Category Explorer Block right below Hero */}
      <section
        id="category-strip"
        className="relative bg-[#d92027] pt-4 pb-0"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-[#1f1f1f] border border-white/10 shadow-2xl shadow-black/40 p-4 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-5">
              <div>
                <p className="text-xs font-bold tracking-[0.22em] text-[#fde100] uppercase">
                  Browse By Section
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-white uppercase">
                  Flame 9 Menu Categories
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400">
                Tap any category to jump straight down the menu
              </p>
            </div>

            {/* Horizontal scrollable on phones (<640px), 5x2 grid on tablets (sm-lg), 10-col bar on xl+ desktops */}
            <div className="flex sm:grid sm:grid-cols-5 xl:grid-cols-10 gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible no-scrollbar pb-1 snap-x snap-mandatory">
              {MENU_CATEGORIES.map((cat, idx) => {
                const isActive = activeId === cat.id;
                return (
                  <motion.a
                    key={cat.id}
                    href={`#${cat.id}`}
                    onClick={() => setActiveId(cat.id)}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ delay: Math.min(idx * 0.03, 0.2), duration: 0.3 }}
                    whileHover={{ y: -4 }}
                    className={`group shrink-0 snap-start w-[92px] sm:w-auto flex flex-col items-center justify-center text-center p-2.5 sm:p-2.5 xl:p-3 rounded-2xl border transition-all duration-200 ${
                      isActive
                        ? "bg-[#d92027] border-[#fde100] text-white shadow-lg shadow-[#d92027]/35"
                        : "bg-[#2a2a2a] border-white/10 hover:border-[#f5a623]/70 hover:bg-[#323232] text-neutral-100"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-1.5 sm:mb-2 transition-transform duration-200 group-hover:scale-110 ${
                        isActive
                          ? "bg-black/25 text-white"
                          : "bg-[#1b1b1b] text-white"
                      }`}
                    >
                      <MenuElementIcon kind={cat.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold leading-tight tracking-wide">
                      {cat.shortLabel}
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Smooth Culinary Marquee Highlight Strip */}
        <div className="mt-8">
          <CulinaryMarqueeRibbon />
        </div>

        {/* Transition into White Fries & Chicken Section */}
        <WavyDivider fill="#ffffff" bg="#151515" />
      </section>

      {/* Compact Sticky Quick-Jump Pill Bar dynamically docked flush beneath Navbar */}
      <div
        style={{
          top: showStickyRail ? `${headerHeight}px` : `${Math.max(0, headerHeight - 8)}px`,
        }}
        className={`fixed left-0 right-0 z-40 transition-all duration-200 ${
          showStickyRail
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-[#181818]/95 backdrop-blur-md border-b border-white/10 shadow-md">
          <div
            ref={railScrollRef}
            className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeId === cat.id;
              return (
                <a
                  key={cat.id}
                  ref={(el) => {
                    pillRefs.current[cat.id] = el;
                  }}
                  href={`#${cat.id}`}
                  onClick={() => setActiveId(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                    isActive
                      ? "bg-[#d92027] text-white shadow shadow-[#d92027]/40"
                      : "bg-[#2a2a2a] text-neutral-300 hover:text-white hover:bg-[#353535]"
                  }`}
                >
                  <MenuElementIcon kind={cat.icon} className="w-4 h-4" />
                  <span>{cat.shortLabel}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
