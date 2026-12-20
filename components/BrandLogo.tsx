import React from "react";

interface BrandLogoProps {
  variant?: "default" | "light" | "badge";
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "default",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light" || variant === "badge";
  const gradId = `atl-bg-${variant}`;
  const arcId = `atl-arc-${variant}`;

  const mark = (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={compact ? "h-8 w-8 shrink-0" : "h-9 w-9 shrink-0"}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A365D" />
          <stop offset="100%" stopColor="#0B1C30" />
        </linearGradient>
        <linearGradient id={arcId} x1="8" y1="34" x2="40" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#4FD1C5" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="12"
        fill={`url(#${gradId})`}
        stroke={isLight ? "rgba(79, 209, 197, 0.35)" : "rgba(11, 28, 48, 0.14)"}
        strokeWidth="1.2"
      />
      {/* Stylized sharp apex A */}
      <path
        d="M24 10.5L12.5 36.5H17.6L24 21.8L30.4 36.5H35.5L24 10.5Z"
        fill="#FFFFFF"
      />
      {/* Teal-to-aqua curved horizon / meridian arc */}
      <path
        d="M8.5 31.2C16.2 26 31.8 26 39.5 31.2"
        stroke={`url(#${arcId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Cyan apex dot */}
      <circle cx="24" cy="8.2" r="2.2" fill="#4FD1C5" />
    </svg>
  );

  const wordmark = (
    <span className="flex flex-col leading-none">
      <span
        className={`text-[15px] font-bold tracking-[0.16em] ${
          isLight ? "text-white" : "text-[#0B1C30]"
        }`}
      >
        ATLANZA
      </span>
      <span
        className={`mt-1 font-mono text-[8.5px] font-medium tracking-[0.22em] uppercase ${
          isLight ? "text-[#4FD1C5]" : "text-[#0D9488]"
        }`}
      >
        Research &amp; Analytics
      </span>
    </span>
  );

  if (variant === "badge") {
    return (
      <span
        className={`inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-sm ${className}`}
      >
        {mark}
        {wordmark}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      {wordmark}
    </span>
  );
}
