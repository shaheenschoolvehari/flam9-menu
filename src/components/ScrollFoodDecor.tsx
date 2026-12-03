"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export type DecorFoodKind =
  | "pizza-wheel"
  | "pizza-slice"
  | "burger"
  | "shawarma"
  | "wings"
  | "fries"
  | "drumstick"
  | "pasta"
  | "drink";

export type DecorTone = "dark" | "red" | "light";

interface ScrollFoodDecorProps {
  kind: DecorFoodKind;
  tone?: DecorTone;
  className?: string;
  sizeClass?: string;
  rotateRange?: [number, number];
  yRange?: [number, number];
  scaleRange?: [number, number];
}

function getPalette(tone: DecorTone) {
  switch (tone) {
    case "light":
      return {
        primary: "rgba(27, 27, 27, 0.2)",
        accent: "rgba(217, 32, 39, 0.38)",
        gold: "rgba(217, 130, 12, 0.36)",
      };
    case "red":
      return {
        primary: "rgba(255, 255, 255, 0.25)",
        accent: "rgba(253, 225, 0, 0.45)",
        gold: "rgba(255, 255, 255, 0.36)",
      };
    case "dark":
    default:
      return {
        primary: "rgba(255, 255, 255, 0.22)",
        accent: "rgba(217, 32, 39, 0.52)",
        gold: "rgba(245, 166, 35, 0.42)",
      };
  }
}

function DecorArtworkSvg({
  kind,
  tone,
}: {
  kind: DecorFoodKind;
  tone: DecorTone;
}) {
  const { primary, accent, gold } = getPalette(tone);

  switch (kind) {
    case "pizza-wheel":
      return (
        <svg viewBox="0 0 260 260" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="130" cy="130" r="118" stroke={primary} strokeWidth="3" />
          <circle
            cx="130"
            cy="130"
            r="98"
            stroke={gold}
            strokeWidth="2.4"
            strokeDasharray="6 7"
          />
          <path
            d="M130 12V248 M12 130H248 M46 46L214 214 M214 46L46 214"
            stroke={primary}
            strokeWidth="2"
          />
          {[
            [92, 68],
            [166, 66],
            [64, 112],
            [194, 116],
            [70, 168],
            [190, 168],
            [112, 198],
            [158, 194],
            [130, 96],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="8.5"
              stroke={accent}
              strokeWidth="2.6"
            />
          ))}
        </svg>
      );

    case "pizza-slice":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M42 52C82 28 138 28 178 52L110 192L42 52Z"
            stroke={primary}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M52 72C88 54 132 54 168 72"
            stroke={gold}
            strokeWidth="2.6"
            strokeDasharray="5 5"
          />
          <circle cx="96" cy="96" r="10" stroke={accent} strokeWidth="2.8" />
          <circle cx="128" cy="108" r="9" stroke={accent} strokeWidth="2.8" />
          <circle cx="110" cy="144" r="9" stroke={accent} strokeWidth="2.8" />
          <path d="M84 124L96 130M130 82L140 88" stroke={gold} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case "burger":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M36 92C36 50 68 32 110 32C152 32 184 50 184 92H36Z"
            stroke={primary}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="78" cy="58" rx="4" ry="2.2" transform="rotate(-18 78 58)" stroke={gold} strokeWidth="2.2" />
          <ellipse cx="112" cy="50" rx="4" ry="2.2" stroke={gold} strokeWidth="2.2" />
          <ellipse cx="144" cy="60" rx="4" ry="2.2" transform="rotate(18 144 60)" stroke={gold} strokeWidth="2.2" />
          <path
            d="M28 106C40 97 52 115 64 106C76 97 88 115 100 106C112 97 124 115 136 106C148 97 160 115 172 106C182 99 190 106 194 106"
            stroke={gold}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="34" y="120" width="152" height="22" rx="11" stroke={accent} strokeWidth="3.2" />
          <path d="M62 120L84 143L108 120L132 142L156 120" stroke={gold} strokeWidth="2.6" strokeLinejoin="round" />
          <path
            d="M40 156H180C180 175 162 184 110 184C58 184 40 175 40 156Z"
            stroke={primary}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "shawarma":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <g transform="rotate(-22 110 110)">
            <path
              d="M68 58C80 34 140 34 152 58L138 184C122 194 98 194 82 184L68 58Z"
              stroke={primary}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M74 58C84 40 98 50 110 36C122 50 136 40 146 58"
              stroke={gold}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="96" cy="52" r="7" stroke={accent} strokeWidth="2.6" />
            <circle cx="122" cy="54" r="6" stroke={gold} strokeWidth="2.6" />
            <path
              d="M72 96L146 80M75 130L143 114M78 160L140 146"
              stroke={accent}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case "wings":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M34 116C34 76 74 52 126 62C148 66 156 84 140 106C124 128 88 148 54 144C40 142 34 130 34 116Z"
            stroke={primary}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M84 142C84 106 122 84 170 94C192 98 200 116 184 136C168 158 134 176 102 172C88 170 84 156 84 142Z"
            stroke={accent}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M58 94C78 82 102 82 114 90" stroke={gold} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M108 124C128 112 150 112 162 120" stroke={gold} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case "fries":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <g transform="rotate(-12 110 115)">
            <path
              d="M66 90L60 38H72L78 90M86 88L84 28H96L98 88M106 86L108 24H120L118 86M126 88L134 32H146L138 88M144 90L156 44H166L154 90"
              stroke={gold}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M56 88C86 102 134 102 164 88L148 182C126 190 94 190 72 182L56 88Z"
              stroke={primary}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M66 122C92 132 128 132 154 122L149 150C125 158 95 158 71 150L66 122Z"
              stroke={accent}
              strokeWidth="2.8"
            />
          </g>
        </svg>
      );

    case "drumstick":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <g transform="rotate(-24 110 110)">
            <path
              d="M84 62C112 42 158 50 168 78C178 104 150 128 114 122L72 110C58 106 56 84 70 72L84 62Z"
              stroke={primary}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M66 102L36 112C26 108 18 116 22 124C26 132 36 132 40 124C42 134 54 136 58 126C62 118 56 112 50 112L74 106"
              stroke={accent}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M112 68C130 66 144 74 148 84" stroke={gold} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </svg>
      );

    case "pasta":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <ellipse cx="110" cy="134" rx="82" ry="44" stroke={primary} strokeWidth="3.2" />
          <ellipse cx="110" cy="130" rx="62" ry="30" stroke={gold} strokeWidth="2.4" strokeDasharray="5 5" />
          <path d="M52 122C68 94 92 114 110 92C128 72 152 100 168 122" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M62 134C80 112 98 138 118 114C138 92 150 122 162 134" stroke={gold} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M108 32V90M98 32V56M118 32V56" stroke={primary} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "drink":
      return (
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M68 30H96V46L106 66V178C106 184 102 188 96 188H68C62 188 58 184 58 178V66L68 46V30Z"
            stroke={primary}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M58 96H106M58 134H106" stroke={gold} strokeWidth="2.8" />
          <path d="M70 22H94" stroke={accent} strokeWidth="3.4" strokeLinecap="round" />
          <rect x="122" y="88" width="48" height="98" rx="8" stroke={primary} strokeWidth="3.2" />
          <path d="M122 108H170M122 166H170" stroke={accent} strokeWidth="2.6" />
          <circle cx="146" cy="137" r="12" stroke={gold} strokeWidth="2.6" />
        </svg>
      );
  }
}

export function ScrollFoodDecor({
  kind,
  tone = "dark",
  className = "",
  sizeClass = "w-36 h-36 sm:w-52 sm:h-52 lg:w-64 lg:h-64",
  rotateRange = [-12, 12],
  yRange = [24, -24],
  scaleRange = [0.96, 1.04],
}: ScrollFoodDecorProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none z-0 ${sizeClass} ${className}`}
    >
      <motion.div
        style={{ rotate, y, scale }}
        className="w-full h-full will-change-transform"
      >
        <DecorArtworkSvg kind={kind} tone={tone} />
      </motion.div>
    </div>
  );
}

export function FlameScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="origin-left h-[3px] w-full bg-gradient-to-r from-[#d92027] via-[#f5a623] to-[#fde100]"
    />
  );
}

const MARQUEE_HIGHLIGHTS = [
  "SIGNATURE PIZZAS",
  "CRISPY DRUMSTICKS",
  "LOADED FRIES",
  "WEHSHI & ZINGER BURGERS",
  "MONSTER & TURKISH WRAPS",
  "STUFFED ROLLS & WINGS",
  "GEN-Z DEALS",
  "BIRTHDAY PARTY PACKS",
  "DINE IN • TAKE AWAY • DELIVERY",
];

export function CulinaryMarqueeRibbon() {
  return (
    <div
      className="relative overflow-hidden bg-[#151515] border-y border-white/10 py-2.5 select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_HIGHLIGHTS.map((label, idx) => (
              <div
                key={`${dup}-${idx}`}
                className="flex items-center gap-3 px-4 sm:px-6 text-xs sm:text-sm font-display font-bold tracking-[0.2em] uppercase text-neutral-200 whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-[#d92027] shadow-[0_0_8px_#d92027]" />
                <span>{label}</span>
                <span className="text-[#fde100] text-[10px]">&#9733;</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
