"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Layers, SlidersHorizontal } from "lucide-react";

const SAMPLE_TYPES = ["B2B Decision-Makers", "Consumer Gen-Pop", "Multi-Country", "Pilot Wave"] as const;
const REGION_OPTIONS = ["Americas", "Europe", "APAC", "MEA", "Global Multi-Region"] as const;
const COMPLETE_OPTIONS = [50, 150, 300, 500, 1000] as const;
const LOI_OPTIONS = [5, 10, 15, 20, 25] as const;

export function QuickFeasibilityBar() {
  const [sampleType, setSampleType] = useState<string>("B2B Decision-Makers");
  const [region, setRegion] = useState<string>("Americas");
  const [completes, setCompletes] = useState<number>(300);
  const [loi, setLoi] = useState<number>(15);

  const estimate = useMemo(() => {
    const isB2B = sampleType === "B2B Decision-Makers";
    const isPilot = sampleType === "Pilot Wave";
    const isMulti = sampleType === "Multi-Country" || region === "Global Multi-Region";

    let quoteSla = "20–35 min";
    if (isB2B || isMulti) quoteSla = "30–45 min";
    if (isPilot) quoteSla = "15–25 min";

    let fieldwork = "24–48 hrs";
    if (isB2B && completes >= 500) fieldwork = "4–7 days";
    else if (isB2B && completes >= 300) fieldwork = "3–5 days";
    else if (isMulti && completes >= 500) fieldwork = "5–8 days";
    else if (isMulti) fieldwork = "3–6 days";
    else if (completes >= 500) fieldwork = "2–4 days";
    else if (completes <= 100) fieldwork = "12–36 hrs";

    if (region === "MEA" && fieldwork === "12–36 hrs") fieldwork = "24–48 hrs";
    if (region === "MEA" && completes >= 300) fieldwork = "4–7 days";

    const readiness =
      isB2B && loi >= 20
        ? "High · Recommend n=30 soft launch"
        : isMulti
        ? "Active · Unified PM pacing"
        : isPilot
        ? "Instant · Fast-track QA wave"
        : "High · Ready for live routing";

    const query = new URLSearchParams({
      type: sampleType,
      region,
      completes: String(completes),
      loi: String(loi),
    }).toString();

    return { quoteSla, fieldwork, readiness, href: `/feasibility?${query}` };
  }, [sampleType, region, completes, loi]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="overflow-hidden rounded-2xl border border-[#4FD1C5]/25 bg-[#0B1C30]/85 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        {/* Top telemetry bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#081526]/90 px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4FD1C5]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Study Blueprint Estimator</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4FD1C5] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4FD1C5]" />
            </span>
            <span>Live Feasibility Desk · &lt; 45m SLA</span>
          </div>
        </div>

        {/* Interactive controls */}
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <label className="block px-5 py-4 transition hover:bg-white/[0.03]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Sample Type
            </span>
            <select
              value={sampleType}
              onChange={(e) => setSampleType(e.target.value)}
              aria-label="Select sample type"
              className="mt-2 w-full cursor-pointer bg-transparent text-[14.5px] font-semibold text-white focus:outline-none"
            >
              {SAMPLE_TYPES.map((t) => (
                <option key={t} value={t} className="bg-[#0B1C30] text-white">
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="block px-5 py-4 transition hover:bg-white/[0.03]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Target Region
            </span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              aria-label="Select target region"
              className="mt-2 w-full cursor-pointer bg-transparent text-[14.5px] font-semibold text-white focus:outline-none"
            >
              {REGION_OPTIONS.map((r) => (
                <option key={r} value={r} className="bg-[#0B1C30] text-white">
                  {r}
                </option>
              ))}
            </select>
          </label>

          <label className="block px-5 py-4 transition hover:bg-white/[0.03]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Target Completes (n)
            </span>
            <select
              value={completes}
              onChange={(e) => setCompletes(Number(e.target.value))}
              aria-label="Select target completes"
              className="mt-2 w-full cursor-pointer bg-transparent font-mono text-[14.5px] font-semibold text-white tabular-nums focus:outline-none"
            >
              {COMPLETE_OPTIONS.map((n) => (
                <option key={n} value={n} className="bg-[#0B1C30] text-white">
                  n = {n} completes
                </option>
              ))}
            </select>
          </label>

          <label className="block px-5 py-4 transition hover:bg-white/[0.03]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Survey Length (LOI)
            </span>
            <select
              value={loi}
              onChange={(e) => setLoi(Number(e.target.value))}
              aria-label="Select survey length of interview"
              className="mt-2 w-full cursor-pointer bg-transparent font-mono text-[14.5px] font-semibold text-white tabular-nums focus:outline-none"
            >
              {LOI_OPTIONS.map((m) => (
                <option key={m} value={m} className="bg-[#0B1C30] text-white">
                  {m} minutes
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Live output dock */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 bg-gradient-to-r from-[#072442] via-[#092E4F] to-[#0A3A4F] px-5 py-4 lg:flex-row lg:items-center">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/25 text-[#67E8F9] ring-1 ring-[#38BDF8]/30">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-300/80">
                  Feasibility Quote
                </div>
                <div className="font-mono text-[13.5px] font-semibold text-white tabular-nums">
                  {estimate.quoteSla}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/25 text-[#67E8F9] ring-1 ring-[#38BDF8]/30">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-300/80">
                  Est. Field Window
                </div>
                <div className="font-mono text-[13.5px] font-semibold text-white tabular-nums">
                  {estimate.fieldwork}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/25 text-[#67E8F9] ring-1 ring-[#38BDF8]/30">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-300/80">
                  Audience Readiness
                </div>
                <div className="text-[12.5px] font-medium text-[#7DD3FC]">
                  {estimate.readiness}
                </div>
              </div>
            </div>
          </div>

          <Link
            href={estimate.href}
            className="btn-ocean-primary inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-[13.5px] font-semibold text-white lg:w-auto"
          >
            Lock This Spec
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
