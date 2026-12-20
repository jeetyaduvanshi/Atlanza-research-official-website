import React from "react";

interface OceanBackgroundProps {
  variant?: "hero" | "section";
  className?: string;
}

/**
 * Decorative oceanic bathymetric contour arcs + subtle lat/long coordinate ticks.
 * Designed to stay crisp, airy, and low-contrast behind dark maritime navy sections.
 */
export function OceanBackground({ variant = "hero", className = "" }: OceanBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle diagonal hatch corner texture */}
      <div className="diag-hatch-subtle absolute inset-0 opacity-60" />

      {/* Bathymetric contour / meridian waves */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.22]"
      >
        <defs>
          <linearGradient id={`wave-grad-${variant}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4FD1C5" stopOpacity="0" />
            <stop offset="30%" stopColor="#0D9488" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#4FD1C5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Subtle orbital meridian rings */}
        <ellipse
          cx="720"
          cy={variant === "hero" ? "760" : "820"}
          rx="980"
          ry="440"
          stroke={`url(#wave-grad-${variant})`}
          strokeWidth="1"
        />
        <ellipse
          cx="720"
          cy={variant === "hero" ? "780" : "850"}
          rx="760"
          ry="340"
          stroke={`url(#wave-grad-${variant})`}
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <ellipse
          cx="720"
          cy={variant === "hero" ? "810" : "880"}
          rx="540"
          ry="240"
          stroke={`url(#wave-grad-${variant})`}
          strokeWidth="0.9"
        />

        {/* Delicate horizon contour curves */}
        <path
          d="M-80 470C220 390 480 540 760 455C1040 370 1240 485 1520 400"
          stroke={`url(#wave-grad-${variant})`}
          strokeWidth="1"
        />
        <path
          d="M-60 520C240 445 500 580 780 500C1060 420 1260 530 1540 450"
          stroke={`url(#wave-grad-${variant})`}
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />

        {/* Coordinate tick marks along top-left & top-right edge */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`l-${i}`}
            x1={48 + i * 28}
            y1="32"
            x2={48 + i * 28}
            y2={i % 3 === 0 ? "44" : "38"}
            stroke="#4FD1C5"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`r-${i}`}
            x1={1084 + i * 28}
            y1="32"
            x2={1084 + i * 28}
            y2={i % 3 === 0 ? "44" : "38"}
            stroke="#4FD1C5"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Soft oceanic latitude telemetry labels — hero only on wide screens so breadcrumbs never collide */}
      {variant === "hero" && (
        <div className="hidden xl:block">
          <span className="absolute left-8 top-24 font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC]/35">
            40.71°N · 74.00°W
          </span>
          <span className="absolute right-8 top-24 font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC]/35">
            01.35°N · 103.82°E
          </span>
          <span className="absolute bottom-8 left-8 font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC]/25">
            51.50°N · 00.12°W
          </span>
          <span className="absolute bottom-8 right-8 font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC]/25">
            GLOBAL SAMPLE NETWORK · 50+ MKTS
          </span>
        </div>
      )}
    </div>
  );
}
