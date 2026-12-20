"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Globe2 } from "lucide-react";
import { GLOBAL_MARKETS, REGIONS, type RegionKey } from "@/lib/site";
import { WorldReachMap } from "./WorldReachMap";

const TIER_STYLES: Record<string, string> = {
  Core: "border-[#0D9488]/30 bg-[#F0FDFA] text-[#0F766E]",
  High: "border-[#1A365D]/20 bg-[#F1F5F9] text-[#1A365D]",
  Targeted: "border-[#CBD5E1] bg-white text-[#475569]",
};

export function GlobalMarketsDirectory() {
  const [regionFilter, setRegionFilter] = useState<"All" | RegionKey>("All");
  const [search, setSearch] = useState("");
  const [mapRegion, setMapRegion] = useState<RegionKey>("Europe");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOBAL_MARKETS.filter((m) => {
      const matchRegion = regionFilter === "All" || m.region === regionFilter;
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.languages.toLowerCase().includes(q) ||
        m.region.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [regionFilter, search]);

  const handleMapSelect = (r: RegionKey) => {
    setMapRegion(r);
    setRegionFilter(r);
  };

  return (
    <div className="space-y-16">
      {/* Interactive dark oceanic map band */}
      <section className="ocean-dark-band relative overflow-hidden py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4FD1C5]">
                Interactive Network Map
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {GLOBAL_MARKETS.length} Active Markets Across 4 Regions
              </h2>
            </div>
            <p className="max-w-md text-[14px] text-slate-300">
              Select a region on the map to filter the directory table below automatically.
            </p>
          </div>
          <WorldReachMap
            selectedRegion={mapRegion}
            onSelectRegion={handleMapSelect}
            showDirectoryLink={false}
          />
        </div>
      </section>

      {/* Searchable directory table */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1C30]">
              Market Feasibility Directory
            </h2>
            <p className="mt-1 text-[14.5px] text-[#475569]">
              Showing <span className="font-mono font-semibold text-[#0B1C30]">{filtered.length}</span> of{" "}
              <span className="font-mono">{GLOBAL_MARKETS.length}</span> supported markets. Need a niche country not listed? Ask our desk.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country, code, or language..."
              aria-label="Search markets"
              className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#0B1C30] placeholder:text-[#64748B] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
            />
          </div>
        </div>

        {/* Region filter pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setRegionFilter("All")}
            className={`rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition ${
              regionFilter === "All"
                ? "border-[#0B1C30] bg-[#0B1C30] text-white"
                : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1]"
            }`}
          >
            All Regions ({GLOBAL_MARKETS.length})
          </button>
          {REGIONS.map((r) => {
            const count = GLOBAL_MARKETS.filter((m) => m.region === r.key).length;
            const active = regionFilter === r.key;
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => {
                  setRegionFilter(r.key);
                  setMapRegion(r.key);
                }}
                className={`rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "border-[#0D9488] bg-[#0D9488] text-white"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0D9488]/40"
                }`}
              >
                {r.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="ocean-scroll mt-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569]">
                <th className="px-5 py-3.5 font-semibold">Market</th>
                <th className="px-4 py-3.5 font-semibold">Region</th>
                <th className="px-4 py-3.5 font-semibold">Languages</th>
                <th className="px-4 py-3.5 font-semibold">B2B Depth</th>
                <th className="px-4 py-3.5 font-semibold">Consumer Depth</th>
                <th className="px-4 py-3.5 font-semibold">Typical Field</th>
                <th className="px-5 py-3.5 text-right font-semibold">Quote</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-[14px]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-[#64748B]">
                    <Globe2 className="mx-auto mb-2 h-6 w-6 text-[#94A3B8]" />
                    No markets match &ldquo;{search}&rdquo;.{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setRegionFilter("All");
                      }}
                      className="font-semibold text-[#0D9488] underline"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filtered.map((m) => (
                  <tr key={m.code} className="transition hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5 font-semibold text-[#0B1C30]">
                      <span className="mr-2.5 inline-flex w-8 justify-center rounded border border-[#E2E8F0] bg-[#F8FAFC] py-0.5 font-mono text-[10.5px] font-semibold text-[#0D9488]">
                        {m.code}
                      </span>
                      {m.name}
                    </td>
                    <td className="px-4 py-3.5 text-[#475569]">{m.region}</td>
                    <td className="px-4 py-3.5 font-mono text-[12px] text-[#475569]">
                      {m.languages}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium ${TIER_STYLES[m.b2bTier]}`}
                      >
                        {m.b2bTier}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium ${TIER_STYLES[m.consumerTier]}`}
                      >
                        {m.consumerTier}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[12.5px] text-[#0B1C30] tabular-nums">
                      {m.turnaround}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/feasibility?region=${encodeURIComponent(m.name)}`}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0D9488] hover:text-[#0F766E]"
                      >
                        Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
