import React from "react";
import type { MenuIconKind } from "@/data/categories";
import type { DealMiniIcon } from "@/data/deals";

export function FlameLogoMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-baseline gap-1 select-none ${
        compact ? "pt-1.5" : "pt-3 sm:pt-4"
      } ${className}`}
    >
      <span
        className={`font-serif-brand font-bold tracking-wider text-white leading-none ${
          compact ? "text-xl sm:text-2xl" : "text-4xl sm:text-5xl"
        }`}
      >
        FLAME
      </span>
      <span className="relative inline-flex items-baseline justify-center">
        {/* Golden Flame rising above the 9 without clipping the digit */}
        <svg
          viewBox="0 0 28 28"
          className={`animate-flame-glow absolute left-1/2 -translate-x-1/2 pointer-events-none ${
            compact
              ? "w-4 h-4 -top-2.5 sm:-top-3"
              : "w-6 h-6 sm:w-7 sm:h-7 -top-4 sm:-top-5"
          }`}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 2C14 2 6 10.5 6 16.5C6 21 9.5 24 13.5 24.5C11.2 21.8 11.6 18 14.4 14.8C14.4 14.8 16.8 18.2 16.2 21.8C18.8 20.2 20.5 17.4 19.8 13.8C22.6 16.8 23.4 21.2 19.6 24.5"
            stroke="#f5a623"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#f5a623"
          />
        </svg>
        <span
          className={`font-serif-brand font-extrabold text-[#f5a623] leading-none drop-shadow-[0_2px_10px_rgba(245,166,35,0.45)] ${
            compact ? "text-2xl sm:text-[1.7rem]" : "text-[2.65rem] sm:text-[3.4rem]"
          }`}
        >
          9
        </span>
      </span>
    </div>
  );
}

export function WavyDivider({
  fill = "#d92027",
  bg = "transparent",
  flip = false,
  accentStroke,
  className = "",
}: {
  fill?: string;
  bg?: string;
  flip?: boolean;
  accentStroke?: string;
  className?: string;
}) {
  const defaultAccent =
    accentStroke ??
    (fill.toLowerCase() === "#ffffff"
      ? "#d92027"
      : "rgba(245, 166, 35, 0.65)");

  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 md:h-14 block"
      >
        <path
          d="M0,32 C180,68 360,0 540,34 C720,68 900,4 1080,36 C1260,68 1360,22 1440,32 L1440,72 L0,72 Z"
          fill={fill}
        />
        <path
          d="M0,32 C180,68 360,0 540,34 C720,68 900,4 1080,36 C1260,68 1360,22 1440,32"
          fill="none"
          stroke={defaultAccent}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function MenuElementIcon({
  kind,
  className = "w-7 h-7",
}: {
  kind: MenuIconKind;
  className?: string;
}) {
  switch (kind) {
    case "pizza":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 6L41 37C30 42 18 42 7 37L24 6Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M10 33C19 37 29 37 38 33"
            stroke="#f5a623"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="21" r="2.6" fill="#d92027" />
          <circle cx="19" cy="29" r="2.4" fill="#d92027" />
          <circle cx="29" cy="28" r="2.4" fill="#d92027" />
        </svg>
      );
    case "burger":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 21C9 13 15.5 9 24 9C32.5 9 39 13 39 21H9Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M7 25C10 23.5 13 26.5 16 25C19 23.5 22 26.5 25 25C28 23.5 31 26.5 34 25C37 23.5 39 25 41 25"
            stroke="#f5a623"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect
            x="9"
            y="29"
            width="30"
            height="4"
            rx="2"
            fill="#d92027"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 36H38C38 39 35 40 31 40H17C13 40 10 39 10 36Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fries":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 21L16.5 9M20 20L21 7M26 20L27 8M32 21L30.5 10"
            stroke="#f5a623"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M11 20H37L34 40H14L11 20Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M18 27H30"
            stroke="#d92027"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "drumstick":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 11C25 7 33 8 36 13C39 18 36 25 30 27L22 30C18 31 15 28 16 24L18 17C18.5 14.5 19 12.2 20 11Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M17 29L11 35C9.5 34.5 8 35.8 8.6 37.3C9.2 38.8 11 38.9 12 37.8C12 39.4 13.7 40.4 15 39.5C16.2 38.6 16.2 36.8 15 35.8L20 31"
            stroke="#f5a623"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "deals":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 22L24 9L39 22V39H9V22Z"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M19 25L23 29L30 20"
            stroke="#fde100"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "genz":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M26 7L12 26H24L22 41L36 22H24L26 7Z"
            stroke="#fde100"
            strokeWidth="2.4"
            strokeLinejoin="round"
            fill="rgba(253, 225, 0, 0.16)"
          />
        </svg>
      );
    case "platter":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="24"
            cy="27"
            rx="16"
            ry="10"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <circle cx="19" cy="25" r="3" stroke="#d92027" strokeWidth="2" />
          <circle cx="29" cy="26" r="3" stroke="#f5a623" strokeWidth="2" />
          <path d="M21 31H27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "pasta":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 27H39C38 35 32 39 24 39C16 39 10 35 9 27Z"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <path
            d="M14 23C17 18 21 25 24 20C27 15 31 24 34 21"
            stroke="#f5a623"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M24 9V17M28 11V17" stroke="#d92027" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "sandwich":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 27L35 13L39 27H9Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M9 32H39" stroke="#f5a623" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M9 36H39" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "wrap":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 14L33 10L30 37L17 39L14 14Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M16 24L31 21" stroke="#d92027" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="22" cy="17" r="2" fill="#f5a623" />
          <circle cx="27" cy="16" r="2" fill="#d92027" />
        </svg>
      );
    case "wings":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 26C11 17 20 12 31 14C36 15 38 19 35 23C31 28 24 34 16 34C12.5 34 11 30.5 11 26Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M18 22C22 19 27 19 30 21"
            stroke="#f5a623"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "beverage":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 10H29L28 16L31 21V39H17V21L20 16L19 10Z"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M18 27H30" stroke="#d92027" strokeWidth="2.4" />
          <path d="M21 7H27" stroke="#f5a623" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function DealMiniSketch({
  kind,
  className = "w-7 h-7",
}: {
  kind: DealMiniIcon;
  className?: string;
}) {
  switch (kind) {
    case "pizza":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="11.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          <path d="M20 5V35M5 20H35M9.5 9.5L30.5 30.5M30.5 9.5L9.5 30.5" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="15" cy="14" r="1.5" fill="#d92027" />
          <circle cx="25" cy="15" r="1.5" fill="#d92027" />
          <circle cx="24" cy="25" r="1.5" fill="#d92027" />
          <circle cx="14" cy="24" r="1.5" fill="#d92027" />
        </svg>
      );
    case "drink":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5H24V8.5L27 14V34C27 35.1 26.1 36 25 36H15C13.9 36 13 35.1 13 34V14L16 8.5V5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M13 18H27M13 26H27" stroke="currentColor" strokeWidth="1.4" />
          <path d="M15 4H25" stroke="#d92027" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "wings":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 23C9 15 16 11 26 13C30 14 32 17 29 21C26 25 20 30 13 30C10.5 30 9 27 9 23Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M15 19C19 17 23 17 26 19" stroke="#d92027" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "pasta":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 22H33C32 29 27 33 20 33C13 33 8 29 7 22Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M11 19C14 14 18 20 21 16C24 12 27 19 30 17" stroke="#d92027" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "wrap":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M12 12L28 8L25 32L14 34L12 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M13 21L26 19" stroke="#d92027" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "burger":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M8 18C8 12 13.5 8.5 20 8.5C26.5 8.5 32 12 32 18H8Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 22H33" stroke="#d92027" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 26H31C31 29.5 28 31 20 31C12 31 9 29.5 9 26Z" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "roll":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect
            x="9"
            y="14"
            width="22"
            height="12"
            rx="6"
            transform="rotate(-25 20 20)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M15 24L25 16" stroke="#d92027" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function RedRibbonWave({ className = "w-full h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 28"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0,12 C110,28 210,0 320,14 C430,28 520,2 600,12 L600,20 C515,10 425,34 315,20 C205,6 110,34 0,18 Z"
        fill="#d92027"
      />
    </svg>
  );
}

export function FriesSketchArt({ className = "w-36 h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      {/* Tilted French Fries Box matching PDF Page 1 */}
      <g transform="rotate(-12 70 74)">
        {/* Individual Fries */}
        <path
          d="M44 58L40 26H47L51 58M54 57L53 20H60L61 57M65 56L67 17H74L72 56M76 57L82 22H89L83 57M86 58L94 29H100L92 58"
          fill="#fde100"
          stroke="#1b1b1b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Fries Carton */}
        <path
          d="M37 56C54 64 84 64 101 56L91 114C78 119 60 119 47 114L37 56Z"
          fill="#ffffff"
          stroke="#1b1b1b"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Red Stripe Band */}
        <path
          d="M43 74C58 80 80 80 95 74L92 92C78 97 60 97 46 92L43 74Z"
          fill="#d92027"
          stroke="#1b1b1b"
          strokeWidth="2.2"
        />
        <text
          x="69"
          y="88"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="1"
        >
          FRIES
        </text>
      </g>
      {/* Extra scattered fries */}
      <rect
        x="24"
        y="94"
        width="26"
        height="6"
        rx="2"
        transform="rotate(24 24 94)"
        fill="#fde100"
        stroke="#1b1b1b"
        strokeWidth="2"
      />
      <rect
        x="94"
        y="98"
        width="24"
        height="6"
        rx="2"
        transform="rotate(-22 94 98)"
        fill="#fde100"
        stroke="#1b1b1b"
        strokeWidth="2"
      />
    </svg>
  );
}

export function DrumsticksSketchArt({
  className = "w-32 h-28",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 140 110" fill="none" className={className} aria-hidden="true">
      {/* Upper Drumstick */}
      <g transform="rotate(-14 70 42)">
        <path
          d="M52 24C67 13 94 17 100 32C105 46 90 58 70 55L46 49C39 47 38 35 45 29L52 24Z"
          fill="#fff5eb"
          stroke="#d9531e"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M43 44L25 50C20 48 16 52 18 57C20 61 25 61 27 57C28 62 34 63 36 58C38 54 35 51 32 51L46 47"
          fill="#ffffff"
          stroke="#d9531e"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M68 27C78 26 86 30 89 35"
          stroke="#f5a623"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
      {/* Lower Drumstick */}
      <g transform="translate(10, 32) rotate(8 70 42)">
        <path
          d="M52 24C67 13 94 17 100 32C105 46 90 58 70 55L46 49C39 47 38 35 45 29L52 24Z"
          fill="#fff5eb"
          stroke="#d92027"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M43 44L25 50C20 48 16 52 18 57C20 61 25 61 27 57C28 62 34 63 36 58C38 54 35 51 32 51L46 47"
          fill="#ffffff"
          stroke="#d92027"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function PlatterSketchArt({
  className = "w-28 h-20",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 150 92" fill="none" className={className} aria-hidden="true">
      {/* French Fries Cup */}
      <g>
        <path
          d="M14 40L16 20H21L20 40M23 40L24 16H29L28 40M31 40L34 21H39L36 40"
          fill="#fde100"
          stroke="#1b1b1b"
          strokeWidth="1.8"
        />
        <path
          d="M11 39H41L37 74H15L11 39Z"
          fill="#ffffff"
          stroke="#1b1b1b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      {/* 4 Stuffed / Spin Rolls */}
      <g transform="translate(52, 16)">
        {[0, 14, 28, 42].map((dx) => (
          <rect
            key={dx}
            x={dx}
            y="0"
            width="11"
            height="34"
            rx="5.5"
            transform={`rotate(18 ${dx + 5} 17)`}
            fill="#fff7ed"
            stroke="#1b1b1b"
            strokeWidth="1.9"
          />
        ))}
      </g>
      {/* Dip Cup */}
      <path
        d="M52 60H74L71 76H55L52 60Z"
        fill="#d92027"
        stroke="#1b1b1b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Wings */}
      <path
        d="M90 66C90 58 98 54 108 56C114 57 116 62 112 67C107 72 99 75 93 74C90 73 90 70 90 66Z"
        fill="#fef3c7"
        stroke="#1b1b1b"
        strokeWidth="1.9"
      />
      <path
        d="M116 64C116 56 124 52 134 54C140 55 142 60 138 65C133 70 125 73 119 72C116 71 116 68 116 64Z"
        fill="#fef3c7"
        stroke="#1b1b1b"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function PizzaDrippingSliceArt({
  className = "w-28 h-28",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Dripping cheesy slice matching Page 2 "Its Trending" */}
      <g transform="rotate(-10 60 60)">
        <path
          d="M22 30C44 18 76 18 98 30L94 40C74 30 46 30 26 40L22 30Z"
          fill="#f5a623"
          stroke="#1b1b1b"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M26 40L60 104L94 40C74 31 46 31 26 40Z"
          fill="#fde100"
          stroke="#1b1b1b"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Cheese drips */}
        <path
          d="M44 74V85M75 68V81"
          stroke="#fde100"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="48" cy="52" r="6" fill="#d92027" stroke="#1b1b1b" strokeWidth="2" />
        <circle cx="71" cy="54" r="5.5" fill="#d92027" stroke="#1b1b1b" strokeWidth="2" />
        <circle cx="60" cy="74" r="5.5" fill="#d92027" stroke="#1b1b1b" strokeWidth="2" />
        <path d="M52 43L57 46M67 64L72 67" stroke="#1b1b1b" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function PizzaWheelArt({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Full top-down pizza illustration matching Page 2 "Premium Crust House" */}
      <circle cx="60" cy="60" r="48" fill="#f5a623" stroke="#1b1b1b" strokeWidth="3" />
      <circle cx="60" cy="60" r="39" fill="#fde100" stroke="#1b1b1b" strokeWidth="2.4" />
      <path
        d="M60 12V108M12 60H108M26 26L94 94M94 26L26 94"
        stroke="#1b1b1b"
        strokeWidth="1.8"
      />
      {[
        [45, 38],
        [75, 39],
        [36, 54],
        [83, 56],
        [42, 76],
        [74, 78],
        [58, 48],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="5"
          fill="#d92027"
          stroke="#1b1b1b"
          strokeWidth="1.8"
        />
      ))}
    </svg>
  );
}

export function PizzaSliceMascotArt({
  className = "w-28 h-28",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Playful slice illustration matching Page 2 "Ultimate Crust" */}
      <g transform="rotate(8 60 60)">
        <path
          d="M25 84L60 18L95 84C74 94 46 94 25 84Z"
          fill="#fff5f5"
          stroke="#d92027"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M22 86C44 98 76 98 98 86L93 76C74 86 46 86 27 76L22 86Z"
          fill="#d92027"
          stroke="#1b1b1b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="51" cy="54" r="3" fill="#1b1b1b" />
        <circle cx="69" cy="54" r="3" fill="#1b1b1b" />
        <path
          d="M54 63C57 67 63 67 66 63"
          stroke="#1b1b1b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="43" cy="68" r="4.5" fill="#f5a623" stroke="#1b1b1b" strokeWidth="1.8" />
        <circle cx="77" cy="66" r="4.5" fill="#f5a623" stroke="#1b1b1b" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

export function PizzaSignatureSliceArt({
  className = "w-28 h-28",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Full 8-slice signature pizza (crust, sauce/cheese, slice cuts, pepperoni & olives) */}
      <circle cx="60" cy="60" r="48" fill="#f5a623" stroke="#1b1b1b" strokeWidth="3" />
      <circle cx="60" cy="60" r="39" fill="#fde100" stroke="#1b1b1b" strokeWidth="2.4" />
      {/* Rich alternating red sauce highlights on slices */}
      <path
        d="M60 60 L60 21 A39 39 0 0 1 87.6 32.4 Z"
        fill="#d92027"
        fillOpacity="0.88"
      />
      <path
        d="M60 60 L99 60 A39 39 0 0 1 87.6 87.6 Z"
        fill="#d92027"
        fillOpacity="0.88"
      />
      <path
        d="M60 60 L60 99 A39 39 0 0 1 32.4 87.6 Z"
        fill="#d92027"
        fillOpacity="0.88"
      />
      <path
        d="M60 60 L21 60 A39 39 0 0 1 32.4 32.4 Z"
        fill="#d92027"
        fillOpacity="0.88"
      />
      {/* 8-slice cut lines */}
      <path
        d="M60 12V108 M12 60H108 M26 26L94 94 M94 26L26 94"
        stroke="#1b1b1b"
        strokeWidth="2"
      />
      {/* Pepperoni & olive toppings across every slice */}
      <circle cx="48" cy="36" r="4.5" fill="#d92027" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="72" cy="36" r="4.2" fill="#fde100" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="84" cy="48" r="4.5" fill="#d92027" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="84" cy="72" r="4.2" fill="#fde100" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="72" cy="84" r="4.5" fill="#d92027" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="48" cy="84" r="4.2" fill="#fde100" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="36" cy="72" r="4.5" fill="#d92027" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="36" cy="48" r="4.2" fill="#fde100" stroke="#1b1b1b" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="4" fill="#1b1b1b" />
    </svg>
  );
}

export function PastaSketchArt({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Swirling spaghetti/pasta bowl in red line-art matching PDF Page 2 */}
      <ellipse cx="60" cy="66" rx="44" ry="26" stroke="#d92027" strokeWidth="2.6" />
      <ellipse cx="60" cy="64" rx="34" ry="18" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="4 4" />
      <path
        d="M28 60C36 44 50 56 60 44C70 34 84 48 92 60"
        stroke="#d92027"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M34 66C44 54 54 68 65 55C75 44 82 59 88 66"
        stroke="#fde100"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Fork lifting strands */}
      <path d="M58 18V46M53 18V30M63 18V30" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M54 34L64 38M52 42L66 44" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BurgerSketchArt({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Red & gold line-art stacked burger matching PDF Page 2 */}
      <path
        d="M20 50C20 27 38 18 60 18C82 18 100 27 100 50H20Z"
        stroke="#d92027"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="33" r="2.2" fill="#fde100" />
      <circle cx="60" cy="29" r="2.2" fill="#fde100" />
      <circle cx="76" cy="35" r="2.2" fill="#fde100" />
      {/* Lettuce wave */}
      <path
        d="M16 58C23 53 31 63 38 58C45 53 53 63 60 58C67 53 75 63 82 58C89 53 97 63 104 58"
        stroke="#f5a623"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Double juicy patty & melted cheese */}
      <rect x="20" y="66" width="80" height="12" rx="6" stroke="#d92027" strokeWidth="2.8" />
      <path d="M36 66L48 79L58 66L70 78L82 66" stroke="#fde100" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Bottom bun */}
      <path
        d="M22 86H98C98 96 89 101 60 101C31 101 22 96 22 86Z"
        stroke="#d92027"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SandwichSketchArt({
  className = "w-24 h-24",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 58L82 24L94 58H16Z"
        stroke="#d92027"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 68H94"
        stroke="#fde100"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M18 78H92L88 88H22L18 78Z"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WrapSketchArt({ className = "w-28 h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 140" fill="none" className={className} aria-hidden="true">
      {/* Stuffed tortilla wrap illustration in red line-art matching PDF Page 2 bottom-right */}
      <path
        d="M28 42C36 22 74 22 82 42L75 116C66 122 44 122 35 116L28 42Z"
        stroke="#d92027"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Top fillings poking out */}
      <path
        d="M32 42C38 28 48 36 55 26C63 36 72 28 78 42"
        stroke="#fde100"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="39" r="4" fill="#d92027" stroke="#ffffff" strokeWidth="1.4" />
      <circle cx="62" cy="38" r="4" fill="#f5a623" stroke="#ffffff" strokeWidth="1.4" />
      {/* Folded wrap creases */}
      <path
        d="M31 66L77 56M33 88L76 78M35 104L74 96"
        stroke="#d92027"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WingsSketchArt({ className = "w-24 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 84" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 46C18 28 36 18 58 23C68 25 72 34 65 44C57 55 41 64 26 62C20 61 18 54 18 46Z"
        stroke="#fde100"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M54 54C54 38 72 29 94 34C104 36 108 45 101 54C93 65 77 72 62 70C56 69 54 62 54 54Z"
        stroke="#d92027"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M30 38C39 33 49 33 54 37" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <path d="M68 46C77 41 87 42 91 46" stroke="#fde100" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BeverageSketchArt({
  className = "w-24 h-24",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      {/* Bottle + Tin Can sketch matching PDF Page 1 Cold Beverage */}
      <path
        d="M34 16H48V24L53 34V90C53 93 51 95 48 95H34C31 95 29 93 29 90V34L34 24V16Z"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M29 49H53M29 67H53" stroke="#fde100" strokeWidth="2" />
      <path d="M35 12H47" stroke="#fde100" strokeWidth="3" strokeLinecap="round" />
      {/* Tin Can */}
      <rect
        x="63"
        y="46"
        width="24"
        height="48"
        rx="4"
        stroke="#ffffff"
        strokeWidth="2.4"
      />
      <path d="M63 55H87M63 85H87" stroke="#fde100" strokeWidth="2" />
      <circle cx="75" cy="70" r="6" stroke="#ffffff" strokeWidth="1.8" />
    </svg>
  );
}

export function FooterPizzaWheelArt({
  className = "w-72 h-36",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 150" fill="none" className={className} aria-hidden="true">
      {/* Half-pizza architectural wheel artwork from bottom-right cover of Flame 9 Menu.pdf */}
      <path
        d="M22 150 A138 138 0 0 1 298 150"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="3"
      />
      <path
        d="M44 150 A116 116 0 0 1 276 150"
        stroke="#f5a623"
        strokeOpacity="0.32"
        strokeWidth="2.2"
        strokeDasharray="6 6"
      />
      <path
        d="M160 150V14 M160 150L62 52 M160 150L258 52 M160 150L28 112 M160 150L292 112"
        stroke="#ffffff"
        strokeOpacity="0.16"
        strokeWidth="2"
      />
      {[
        [120, 74],
        [195, 72],
        [88, 108],
        [232, 110],
        [158, 52],
        [134, 122],
        [188, 124],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="9"
          stroke="#d92027"
          strokeOpacity="0.45"
          strokeWidth="2.4"
        />
      ))}
    </svg>
  );
}

export function HotSteamWisps({
  color = "rgba(245, 166, 35, 0.72)",
  className = "w-16 h-10",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 72 44"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 38C14 30 22 23 18 15C16 11 17 7 20 5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        className="animate-steam-1"
      />
      <path
        d="M36 40C32 31 40 23 36 14C34 10 35 6 38 4"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        className="animate-steam-2"
      />
      <path
        d="M54 38C50 30 58 23 54 15C52 11 53 7 56 5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        className="animate-steam-3"
      />
    </svg>
  );
}

const SODA_BUBBLES = [
  { left: "8%", size: 8, dur: "3.8s", delay: "0s" },
  { left: "18%", size: 5, dur: "4.6s", delay: "1.2s" },
  { left: "31%", size: 10, dur: "4.2s", delay: "0.5s" },
  { left: "48%", size: 6, dur: "5.0s", delay: "1.8s" },
  { left: "63%", size: 9, dur: "4.0s", delay: "0.9s" },
  { left: "77%", size: 6, dur: "4.8s", delay: "1.4s" },
  { left: "90%", size: 8, dur: "3.9s", delay: "0.3s" },
];

export function SodaBubblesOverlay() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {SODA_BUBBLES.map((b, i) => (
        <span
          key={i}
          className="animate-bubble absolute -bottom-3 rounded-full border border-white/50 bg-white/15"
          style={
            {
              left: b.left,
              width: b.size,
              height: b.size,
              animationDelay: b.delay,
              "--bubble-dur": b.dur,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function RestaurantStampSeal({
  className = "w-24 h-24 sm:w-28 sm:h-28",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow" fill="none">
        <defs>
          <path
            id="flame9StampPath"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="54" stroke="#f5a623" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="60" cy="60" r="30" stroke="#d92027" strokeOpacity="0.65" strokeWidth="1.5" />
        <text
          fill="#fde100"
          fontSize="8.8"
          fontWeight="800"
          letterSpacing="2.3"
          fontFamily="sans-serif"
        >
          <textPath href="#flame9StampPath" startOffset="0%">
            • FLAME 9 • VEHARI • CREAVE BITE REPEAT
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 28 28" className="w-6 h-6 animate-flame-glow" fill="none">
          <path
            d="M14 3C14 3 7 10.5 7 16C7 20 10.2 23.5 14 24C11.8 21.4 12.2 17.8 14.6 14.8C14.6 14.8 16.8 18 16.2 21.4C18.6 19.8 20.2 17.2 19.6 13.8C22 16.6 22.8 20.6 19.4 23.8"
            fill="#f5a623"
            stroke="#fde100"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function OreganoLeafAccent({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 28C8 16 17 8 28 8C28 19 20 28 8 28Z"
        fill="rgba(34, 197, 94, 0.22)"
        stroke="#22c55e"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M8 28L23 13" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CheeseDripAccent({
  className = "w-8 h-6",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 44 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 4H41V10C37 10 36 20 32 20C28 20 28 11 23 11C18 11 19 23 14 23C9 23 10 11 3 11V4Z"
        fill="#fde100"
        stroke="#1b1b1b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HalfAndHalfBadgeArt({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3 A13 13 0 0 0 16 29 Z"
        fill="#d92027"
        stroke="#1b1b1b"
        strokeWidth="1.8"
      />
      <path
        d="M16 3 A13 13 0 0 1 16 29 Z"
        fill="#fde100"
        stroke="#1b1b1b"
        strokeWidth="1.8"
      />
      <circle cx="11" cy="13" r="1.8" fill="#fde100" />
      <circle cx="11" cy="20" r="1.5" fill="#fde100" />
      <circle cx="21" cy="13" r="1.8" fill="#d92027" />
      <circle cx="21" cy="20" r="1.5" fill="#d92027" />
    </svg>
  );
}

export function ChiliSparkAccent({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M25 9C24 18 18 26 9 27C11 22 15 16 19 10C21 7 24 7 25 9Z"
        fill="#d92027"
        stroke="#fde100"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M23 7C25 4 28 4 29 6" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M7 11L9 13M12 7L13 10" stroke="#fde100" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DipSauceBowlAccent({
  className = "w-8 h-7",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 14H34C32 23 27 27 20 27C13 27 8 23 6 14Z"
        fill="#242424"
        stroke="#fde100"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 14C13 10 27 10 31 14" fill="#d92027" stroke="#f5a623" strokeWidth="1.8" />
    </svg>
  );
}

export function IceCubesFizzAccent({
  className = "w-9 h-7",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 44 34" fill="none" className={className} aria-hidden="true">
      <rect
        x="4"
        y="10"
        width="15"
        height="15"
        rx="3"
        transform="rotate(-12 11 17)"
        fill="rgba(255,255,255,0.18)"
        stroke="#ffffff"
        strokeWidth="1.8"
      />
      <rect
        x="21"
        y="12"
        width="14"
        height="14"
        rx="3"
        transform="rotate(10 28 19)"
        fill="rgba(253,225,0,0.22)"
        stroke="#fde100"
        strokeWidth="1.8"
      />
      <circle cx="20" cy="6" r="2" fill="#fde100" />
      <circle cx="37" cy="8" r="1.8" fill="#ffffff" />
    </svg>
  );
}

export function ServiceHighlightsMiniCards() {
  const services = [
    {
      title: "Dine In",
      sub: "Warm family seating",
      icon: (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M6 21H30M18 21V30M13 30H23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 18C9 12.5 13 9 18 9C23 9 27 12.5 27 18H9Z" stroke="#fde100" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="18" cy="7" r="1.5" fill="#fde100" />
        </svg>
      ),
    },
    {
      title: "Take Away",
      sub: "Fresh & hot pickup",
      icon: (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6" aria-hidden="true">
          <path d="M9 13H27L29 30H7L9 13Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M13 13V10C13 7.8 15 6 18 6C21 6 23 7.8 23 10V13" stroke="#fde100" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M15 21H21" stroke="#d92027" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Delivery",
      sub: "Fast Vehari delivery",
      icon: (
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="10" cy="25" r="4.5" stroke="#fde100" strokeWidth="2.2" />
          <circle cx="27" cy="25" r="4.5" stroke="#fde100" strokeWidth="2.2" />
          <path d="M10 25L15 16H22L27 25M17 16L19 11H23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 17H11" stroke="#d92027" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
      {services.map((s) => (
        <div
          key={s.title}
          className="group rounded-2xl bg-white/5 hover:bg-[#d92027]/20 border border-white/10 hover:border-[#f5a623]/60 p-2.5 sm:p-3 text-center transition-all hover:-translate-y-1"
        >
          <div className="w-9 h-9 mx-auto mb-1.5 rounded-xl bg-[#1f1f1f] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
            {s.icon}
          </div>
          <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wide text-white">
            {s.title}
          </p>
          <p className="text-[10px] text-neutral-400 leading-tight mt-0.5 hidden sm:block">
            {s.sub}
          </p>
        </div>
      ))}
    </div>
  );
}
