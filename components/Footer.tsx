import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Clock, Globe2, Compass } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { FOOTER_COLUMNS, SITE } from "@/lib/site";

const COVERAGE_TAGS = ["Americas", "Europe", "APAC", "MEA"] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ocean-dark-band relative overflow-hidden border-t border-[#38BDF8]/25 text-slate-300">
      {/* Subtle top oceanic glow line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent opacity-80" />

      {/* Bathymetric horizon arc silhouette in background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-[340px] w-full opacity-[0.16]"
      >
        <path
          d="M0 240C300 165 620 290 960 210C1180 158 1340 190 1440 175V360H0V240Z"
          fill="url(#footerWaveFill)"
        />
        <path
          d="M0 240C300 165 620 290 960 210C1180 158 1340 190 1440 175"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <path
          d="M0 285C340 220 710 330 1060 255C1240 218 1360 238 1440 228"
          stroke="#2DD4BF"
          strokeWidth="0.9"
          strokeDasharray="6 10"
        />
        <defs>
          <linearGradient id="footerWaveFill" x1="0" y1="160" x2="0" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#03101F" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. TOP COMMAND BAR — distinct horizontal CTA band */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-12 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0284C7]/15 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#7DD3FC]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22D3EE]" />
              </span>
              Feasibility Desk Active · {SITE.slaLabel} SLA
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Charting your next B2B or consumer wave?
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
            <Link
              href="/feasibility"
              className="btn-ocean-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-[14px] font-semibold text-white sm:flex-initial"
            >
              Request Feasibility
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/30 bg-[#071F3A]/80 px-5 py-3 text-[13.5px] font-medium text-[#E0F2FE] transition hover:border-[#67E8F9] hover:text-white sm:flex-initial"
            >
              <Mail className="h-4 w-4 text-[#22D3EE]" />
              {SITE.email}
            </a>
          </div>
        </div>

        {/* 2. ARCHITECTURAL 4-COLUMN BORDERED MATRIX */}
        <div className="grid grid-cols-1 divide-y divide-white/10 border-b border-white/10 md:grid-cols-2 md:divide-y-0 lg:grid-cols-12">
          {/* Compact Brand & Footprint Cell */}
          <div className="py-10 md:col-span-2 md:border-b md:border-white/10 md:pr-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:border-white/10">
            <Link
              href="/"
              className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-slate-300/85">
              Independent market research sample desk across 50+ markets — honest counts,
              pilot waves welcomed, and zero minimum spend.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {COVERAGE_TAGS.map((region) => (
                <Link
                  key={region}
                  href={`/feasibility?region=${encodeURIComponent(region)}`}
                  className="rounded-md border border-[#38BDF8]/25 bg-[#05182E]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#BAE6FD] transition hover:border-[#67E8F9] hover:text-white"
                >
                  {region}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Cells */}
          <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 md:col-span-2 lg:col-span-8 lg:pl-10">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
                <Compass className="h-3.5 w-3.5 text-[#22D3EE]" />
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.solutions.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] text-slate-300 transition hover:text-[#67E8F9]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
                <Globe2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                Company
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] text-slate-300 transition hover:text-[#67E8F9]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
                <Clock className="h-3.5 w-3.5 text-[#22D3EE]" />
                Engage
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COLUMNS.workWithUs.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] text-slate-300 transition hover:text-[#67E8F9]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3. SIGNATURE OVERSIZED OCEANIC WORDMARK */}
        <div className="select-none overflow-hidden pb-2 pt-8 text-center" aria-hidden="true">
          <div className="bg-gradient-to-b from-[#7DD3FC]/35 via-[#22D3EE]/18 to-transparent bg-clip-text text-[clamp(3.6rem,13vw,11.2rem)] font-black leading-[0.86] tracking-[0.14em] text-transparent">
            ATLANZA
          </div>
        </div>

        {/* 4. BOTTOM LEGAL & COORDINATE BAR */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-[12.5px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>

          <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC]/60 lg:flex">
            <span>40.71°N</span>
            <span>·</span>
            <span>51.50°N</span>
            <span>·</span>
            <span>01.35°N</span>
            <span>·</span>
            <span>25.20°N</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#7DD3FC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
              50+ Global Markets
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
