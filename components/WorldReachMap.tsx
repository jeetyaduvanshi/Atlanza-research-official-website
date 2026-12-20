"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, MapPin, Radio } from "lucide-react";
import { geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry, LineString } from "geojson";
import worldData from "world-atlas/countries-110m.json";
import { GLOBAL_MARKETS, REGIONS, type RegionKey } from "@/lib/site";

interface WorldReachMapProps {
  selectedRegion?: RegionKey;
  onSelectRegion?: (region: RegionKey) => void;
  showDirectoryLink?: boolean;
}

const COUNTRY_REGION_MAP: Record<string, RegionKey> = {
  // Americas
  "124": "Americas", "840": "Americas", "484": "Americas", "076": "Americas",
  "032": "Americas", "170": "Americas", "152": "Americas", "604": "Americas",
  "218": "Americas", "188": "Americas", "591": "Americas", "858": "Americas",
  "600": "Americas", "068": "Americas", "862": "Americas", "328": "Americas",
  "740": "Americas", "238": "Americas", "320": "Americas", "340": "Americas",
  "222": "Americas", "558": "Americas", "084": "Americas", "192": "Americas",
  "388": "Americas", "332": "Americas", "214": "Americas", "044": "Americas",
  "630": "Americas", "780": "Americas",
  // Europe
  "826": "Europe", "276": "Europe", "250": "Europe", "380": "Europe",
  "724": "Europe", "528": "Europe", "056": "Europe", "756": "Europe",
  "040": "Europe", "752": "Europe", "578": "Europe", "208": "Europe",
  "246": "Europe", "372": "Europe", "620": "Europe", "616": "Europe",
  "203": "Europe", "348": "Europe", "642": "Europe", "300": "Europe",
  "792": "Europe", "100": "Europe", "191": "Europe", "703": "Europe",
  "705": "Europe", "233": "Europe", "428": "Europe", "440": "Europe",
  "352": "Europe", "804": "Europe", "112": "Europe", "688": "Europe",
  "070": "Europe", "008": "Europe", "807": "Europe", "499": "Europe",
  "498": "Europe", "442": "Europe", "196": "Europe",
  // APAC
  "356": "APAC", "036": "APAC", "702": "APAC", "392": "APAC",
  "410": "APAC", "156": "APAC", "158": "APAC", "554": "APAC",
  "360": "APAC", "458": "APAC", "764": "APAC", "608": "APAC",
  "704": "APAC", "586": "APAC", "050": "APAC", "144": "APAC",
  "524": "APAC", "104": "APAC", "116": "APAC", "418": "APAC",
  "496": "APAC", "398": "APAC", "860": "APAC", "598": "APAC",
  "242": "APAC", "096": "APAC", "626": "APAC", "064": "APAC",
  "408": "APAC",
  // MEA
  "784": "MEA", "682": "MEA", "710": "MEA", "818": "MEA",
  "566": "MEA", "404": "MEA", "504": "MEA", "634": "MEA",
  "414": "MEA", "376": "MEA", "512": "MEA", "400": "MEA",
  "422": "MEA", "368": "MEA", "364": "MEA", "887": "MEA",
  "760": "MEA", "012": "MEA", "788": "MEA", "434": "MEA",
  "231": "MEA", "288": "MEA", "834": "MEA", "800": "MEA",
  "024": "MEA", "516": "MEA", "072": "MEA", "716": "MEA",
  "508": "MEA", "894": "MEA", "120": "MEA", "384": "MEA",
  "686": "MEA", "020": "MEA", "450": "MEA", "736": "MEA",
  "728": "MEA", "180": "MEA", "178": "MEA", "266": "MEA",
  "148": "MEA", "466": "MEA", "562": "MEA", "478": "MEA",
  "706": "MEA", "646": "MEA", "108": "MEA", "454": "MEA",
  "729": "MEA",
};

const ACTIVE_NUMERIC_TO_ALPHA2: Record<string, string> = {
  "840": "US", "124": "CA", "484": "MX", "076": "BR", "032": "AR",
  "170": "CO", "152": "CL", "604": "PE", "218": "EC", "188": "CR", "591": "PA",
  "826": "GB", "276": "DE", "250": "FR", "380": "IT", "724": "ES",
  "528": "NL", "056": "BE", "756": "CH", "040": "AT", "752": "SE",
  "578": "NO", "208": "DK", "246": "FI", "372": "IE", "620": "PT",
  "616": "PL", "203": "CZ", "348": "HU", "642": "RO", "300": "GR", "792": "TR",
  "356": "IN", "036": "AU", "702": "SG", "392": "JP", "410": "KR",
  "156": "CN", "158": "TW", "554": "NZ", "360": "ID", "458": "MY",
  "764": "TH", "608": "PH", "704": "VN",
  "784": "AE", "682": "SA", "710": "ZA", "818": "EG", "566": "NG",
  "404": "KE", "504": "MA", "634": "QA", "414": "KW", "376": "IL",
};

const HUB_NODES: Array<{
  id: string;
  label: string;
  region: RegionKey;
  lon: number;
  lat: number;
  primary?: boolean;
}> = [
  { id: "nyc", label: "New York", region: "Americas", lon: -74.0, lat: 40.71, primary: true },
  { id: "lax", label: "Los Angeles", region: "Americas", lon: -118.24, lat: 34.05 },
  { id: "tor", label: "Toronto", region: "Americas", lon: -79.38, lat: 43.65 },
  { id: "mex", label: "Mexico City", region: "Americas", lon: -99.13, lat: 19.43 },
  { id: "sao", label: "São Paulo", region: "Americas", lon: -46.63, lat: -23.55, primary: true },
  { id: "lon", label: "London", region: "Europe", lon: -0.12, lat: 51.5, primary: true },
  { id: "fra", label: "Frankfurt", region: "Europe", lon: 8.68, lat: 50.11 },
  { id: "mad", label: "Madrid", region: "Europe", lon: -3.7, lat: 40.42 },
  { id: "sto", label: "Stockholm", region: "Europe", lon: 18.07, lat: 59.33 },
  { id: "ist", label: "Istanbul", region: "Europe", lon: 28.98, lat: 41.01 },
  { id: "dxb", label: "Dubai", region: "MEA", lon: 55.27, lat: 25.2, primary: true },
  { id: "cai", label: "Cairo", region: "MEA", lon: 31.24, lat: 30.04 },
  { id: "lag", label: "Lagos", region: "MEA", lon: 3.38, lat: 6.52 },
  { id: "jnb", label: "Johannesburg", region: "MEA", lon: 28.05, lat: -26.2, primary: true },
  { id: "bom", label: "Mumbai", region: "APAC", lon: 72.88, lat: 19.08, primary: true },
  { id: "sin", label: "Singapore", region: "APAC", lon: 103.82, lat: 1.35, primary: true },
  { id: "tyo", label: "Tokyo", region: "APAC", lon: 139.69, lat: 35.69, primary: true },
  { id: "sel", label: "Seoul", region: "APAC", lon: 126.98, lat: 37.57 },
  { id: "syd", label: "Sydney", region: "APAC", lon: 151.21, lat: -33.87, primary: true },
];

const HUB_ARCS: Array<{
  from: string;
  to: string;
  regions: RegionKey[];
}> = [
  { from: "nyc", to: "lon", regions: ["Americas", "Europe"] },
  { from: "nyc", to: "sao", regions: ["Americas"] },
  { from: "lax", to: "nyc", regions: ["Americas"] },
  { from: "lax", to: "mex", regions: ["Americas"] },
  { from: "mex", to: "sao", regions: ["Americas"] },
  { from: "sao", to: "lag", regions: ["Americas", "MEA"] },
  { from: "lon", to: "fra", regions: ["Europe"] },
  { from: "lon", to: "mad", regions: ["Europe"] },
  { from: "fra", to: "sto", regions: ["Europe"] },
  { from: "fra", to: "ist", regions: ["Europe"] },
  { from: "fra", to: "dxb", regions: ["Europe", "MEA"] },
  { from: "lon", to: "bom", regions: ["Europe", "APAC"] },
  { from: "dxb", to: "cai", regions: ["MEA"] },
  { from: "cai", to: "jnb", regions: ["MEA"] },
  { from: "lag", to: "jnb", regions: ["MEA"] },
  { from: "dxb", to: "bom", regions: ["MEA", "APAC"] },
  { from: "bom", to: "sin", regions: ["APAC"] },
  { from: "sin", to: "tyo", regions: ["APAC"] },
  { from: "sin", to: "syd", regions: ["APAC"] },
  { from: "sel", to: "tyo", regions: ["APAC"] },
];

const WIDTH = 1000;
const HEIGHT = 480;

export function WorldReachMap({
  selectedRegion,
  onSelectRegion,
  showDirectoryLink = true,
}: WorldReachMapProps) {
  const [internalRegion, setInternalRegion] = useState<RegionKey>("Americas");
  const [hoveredCountry, setHoveredCountry] = useState<{
    name: string;
    region?: RegionKey;
    alpha2?: string;
    turnaround?: string;
  } | null>(null);

  const activeRegion = selectedRegion ?? internalRegion;

  const setRegion = (r: RegionKey) => {
    setInternalRegion(r);
    onSelectRegion?.(r);
  };

  const regionInfo = REGIONS.find((r) => r.key === activeRegion) || REGIONS[0];
  const markets = useMemo(
    () => GLOBAL_MARKETS.filter((m) => m.region === activeRegion),
    [activeRegion]
  );

  const geo = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;

    const allCountries = feature(
      topology,
      topology.objects.countries
    ) as unknown as FeatureCollection<Geometry, { name?: string }>;

    const filteredFeatures = allCountries.features.filter((f) => String(f.id) !== "010");
    const countriesCollection: FeatureCollection<Geometry, { name?: string }> = {
      type: "FeatureCollection",
      features: filteredFeatures,
    };

    const projection = geoNaturalEarth1().fitExtent(
      [
        [14, 14],
        [WIDTH - 14, HEIGHT - 14],
      ],
      countriesCollection
    );

    const pathGen = geoPath(projection);
    const graticulePath = pathGen(geoGraticule10()) || "";
    const spherePath = pathGen({ type: "Sphere" }) || "";

    const countryPaths = filteredFeatures.map((f) => {
      const id = String(f.id).padStart(3, "0");
      const region = COUNTRY_REGION_MAP[id];
      const alpha2 = ACTIVE_NUMERIC_TO_ALPHA2[id];
      const marketMeta = alpha2
        ? GLOBAL_MARKETS.find((m) => m.code === alpha2)
        : undefined;
      return {
        id,
        name: f.properties?.name || marketMeta?.name || "Market",
        region,
        alpha2,
        turnaround: marketMeta?.turnaround,
        d: pathGen(f) || "",
      };
    });

    const nodePositions = HUB_NODES.map((node) => {
      const coords = projection([node.lon, node.lat]);
      return {
        ...node,
        x: coords ? coords[0] : 0,
        y: coords ? coords[1] : 0,
      };
    });

    const nodeMap = new Map(nodePositions.map((n) => [n.id, n]));

    const arcPaths = HUB_ARCS.map((arc) => {
      const from = nodeMap.get(arc.from);
      const to = nodeMap.get(arc.to);
      if (!from || !to) return null;
      const line: LineString = {
        type: "LineString",
        coordinates: [
          [from.lon, from.lat],
          [to.lon, to.lat],
        ],
      };
      return {
        ...arc,
        d: pathGen(line) || "",
      };
    }).filter((x): x is NonNullable<typeof x> => Boolean(x));

    return { graticulePath, spherePath, countryPaths, nodePositions, arcPaths };
  }, []);

  return (
    <div className="space-y-5">
      {/* Region selector strip */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Global regions"
          className="inline-flex flex-wrap gap-2"
        >
          {REGIONS.map((r) => {
            const active = r.key === activeRegion;
            return (
              <button
                key={r.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRegion(r.key)}
                className={`relative rounded-xl border px-4 py-2 text-[13.5px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  active
                    ? "border-[#67E8F9]/80 bg-gradient-to-r from-[#0284C7] via-[#0891B2] to-[#0D9488] text-white shadow-[0_8px_28px_-6px_rgba(34,211,238,0.65)]"
                    : "border-[#1E3F63] bg-[#0B2340]/80 text-slate-200 hover:border-[#38BDF8]/60 hover:bg-[#103055] hover:text-white"
                }`}
              >
                {r.label}
                <span
                  className={`ml-2 rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-white/[0.06] text-[#7DD3FC]"
                  }`}
                >
                  {r.marketCount.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0284C7]/15 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-[#7DD3FC]">
          <Radio className="h-3.5 w-3.5 text-[#22D3EE]" />
          {regionInfo.coordinates}
        </span>
      </div>

      {/* Main map + region card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#041428]/95 p-3 shadow-[0_28px_70px_-24px_rgba(2,132,199,0.45)] sm:p-5 lg:col-span-8">
          {/* Top-left subtle glowing corner highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#0EA5E9]/20 blur-3xl"
          />

          {/* Dynamic hover badge */}
          <div className="pointer-events-none absolute left-5 top-5 z-10 min-h-[26px]">
            <AnimatePresence>
              {hoveredCountry && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/50 bg-[#071D36]/95 px-3 py-1.5 shadow-xl backdrop-blur-md"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      hoveredCountry.alpha2 ? "bg-[#22D3EE]" : "bg-slate-400"
                    }`}
                  />
                  <span className="text-[12.5px] font-semibold text-white">
                    {hoveredCountry.name}
                  </span>
                  {hoveredCountry.alpha2 && hoveredCountry.turnaround && (
                    <span className="font-mono text-[10.5px] text-[#7DD3FC]">
                      · {hoveredCountry.alpha2} · {hoveredCountry.turnaround}
                    </span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label="Accurate Natural Earth world map highlighting Atlanza active markets across Americas, Europe, APAC, and MEA"
          >
            <defs>
              <radialGradient id="oceanSphereGrad" cx="50%" cy="46%" r="58%">
                <stop offset="0%" stopColor="#0E3860" stopOpacity="0.95" />
                <stop offset="58%" stopColor="#072240" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#041326" stopOpacity="1" />
              </radialGradient>
              <linearGradient id="activeCountryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="55%" stopColor="#0891B2" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
              <linearGradient id="geodesicArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#67E8F9" stopOpacity="1" />
                <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.4" />
              </linearGradient>
              <filter id="nodeGlow" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="2.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Luminous sapphire ocean sphere */}
            <path
              d={geo.spherePath}
              fill="url(#oceanSphereGrad)"
              stroke="#38BDF8"
              strokeOpacity="0.32"
              strokeWidth="1.1"
            />

            {/* Curved oceanic latitude/longitude graticules */}
            <path
              d={geo.graticulePath}
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.11"
              strokeWidth="0.65"
            />

            {/* Real Natural Earth countries */}
            <g>
              {geo.countryPaths.map((c) => {
                const isSelectedRegion = c.region === activeRegion;
                const isActiveMarket = Boolean(c.alpha2);
                const isHovered = hoveredCountry?.name === c.name;

                let fill = "#0F2B4A";
                let stroke = "#25507D";
                let strokeOpacity = 0.72;

                if (isSelectedRegion && isActiveMarket) {
                  fill = isHovered ? "#22D3EE" : "url(#activeCountryGrad)";
                  stroke = "#7DD3FC";
                  strokeOpacity = isHovered ? 1 : 0.85;
                } else if (isSelectedRegion) {
                  fill = isHovered ? "#175E82" : "#124268";
                  stroke = "#38BDF8";
                  strokeOpacity = 0.6;
                } else if (isActiveMarket) {
                  fill = isHovered ? "#1C4F7A" : "#163B61";
                  stroke = "#3A6FA1";
                  strokeOpacity = 0.65;
                } else if (isHovered) {
                  fill = "#183D63";
                }

                return (
                  <path
                    key={c.id + c.name}
                    d={c.d}
                    fill={fill}
                    stroke={stroke}
                    strokeOpacity={strokeOpacity}
                    strokeWidth={isSelectedRegion && isActiveMarket ? 0.9 : 0.5}
                    className={`transition-all duration-200 ${
                      c.region ? "cursor-pointer" : ""
                    }`}
                    onMouseEnter={() =>
                      setHoveredCountry({
                        name: c.name,
                        region: c.region,
                        alpha2: c.alpha2,
                        turnaround: c.turnaround,
                      })
                    }
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={() => {
                      if (c.region) setRegion(c.region);
                    }}
                  />
                );
              })}
            </g>

            {/* Real Great-Circle geodesic arcs */}
            <g className="pointer-events-none">
              {geo.arcPaths.map((arc, idx) => {
                const isHighlighted = arc.regions.includes(activeRegion);
                return (
                  <g key={idx}>
                    <path
                      d={arc.d}
                      fill="none"
                      stroke={isHighlighted ? "url(#geodesicArc)" : "#38BDF8"}
                      strokeOpacity={isHighlighted ? 0.9 : 0.18}
                      strokeWidth={isHighlighted ? 1.8 : 0.75}
                    />
                    {isHighlighted && (
                      <path
                        d={arc.d}
                        fill="none"
                        stroke="#E0F2FE"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeDasharray="11 54"
                        className="animate-dash-flow"
                      />
                    )}
                  </g>
                );
              })}
            </g>

            {/* Global hub markers */}
            <g>
              {geo.nodePositions.map((node) => {
                const isRegionActive = node.region === activeRegion;
                return (
                  <g
                    key={node.id}
                    onClick={() => setRegion(node.region)}
                    onMouseEnter={() =>
                      setHoveredCountry({
                        name: `${node.label} Hub`,
                        region: node.region,
                      })
                    }
                    onMouseLeave={() => setHoveredCountry(null)}
                    className="cursor-pointer"
                  >
                    {isRegionActive && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.primary ? 13 : 8}
                        fill="#22D3EE"
                        fillOpacity="0.24"
                      >
                        <animate
                          attributeName="r"
                          values={node.primary ? "6;15;6" : "4;10;4"}
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="fill-opacity"
                          values="0.45;0.06;0.45"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isRegionActive ? (node.primary ? 4.5 : 3.3) : 2.3}
                      fill={isRegionActive ? "#67E8F9" : "#4E82B4"}
                      stroke="#041326"
                      strokeWidth="1.1"
                      filter={isRegionActive ? "url(#nodeGlow)" : undefined}
                    />
                    {isRegionActive && node.primary && (
                      <text
                        x={node.id === "lax" ? node.x - 8 : node.x + 9}
                        y={node.y + 3.5}
                        textAnchor={node.id === "lax" ? "end" : "start"}
                        fill="#FFFFFF"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="var(--font-geist-mono), monospace"
                        style={{
                          paintOrder: "stroke",
                          stroke: "#041326",
                          strokeWidth: "3.2px",
                          strokeLinejoin: "round",
                        }}
                      >
                        {node.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Bottom legend inside map */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 font-mono text-[10.5px] uppercase tracking-wider text-slate-300">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 text-[#7DD3FC]">
                <span className="h-2.5 w-2.5 rounded-sm border border-[#7DD3FC] bg-gradient-to-br from-[#0284C7] to-[#0D9488]" />
                Active {activeRegion} Markets
              </span>
              <span className="inline-flex items-center gap-2 text-slate-400">
                <span className="h-2.5 w-2.5 rounded-sm border border-[#3A6FA1] bg-[#163B61]" />
                Connected Regions
              </span>
            </div>
            <span className="text-slate-400">Hover or click any country to inspect</span>
          </div>
        </div>

        {/* Upgraded region detail card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-b from-[#0A2542]/90 to-[#06182D]/95 p-6 shadow-[0_24px_60px_-24px_rgba(2,132,199,0.35)] backdrop-blur-md lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
                  <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC]">
                    {regionInfo.label}
                  </span>
                </div>
                <span className="rounded-full border border-[#38BDF8]/35 bg-[#0284C7]/25 px-3 py-0.5 font-mono text-[10.5px] font-semibold text-[#BAE6FD]">
                  {regionInfo.marketCount}
                </span>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-slate-200">
                {regionInfo.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 border-y border-white/10 py-4 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-[#22D3EE]" />
                    Typical Turnaround
                  </span>
                  <span className="font-mono font-semibold text-[#67E8F9]">
                    {regionInfo.typicalTurnaround}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
                    Anchor Hubs
                  </span>
                  <span className="text-right text-[12.5px] text-slate-100">
                    {regionInfo.hubs}
                  </span>
                </div>
              </div>

              {/* Market chips */}
              <div className="mt-5">
                <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  Live Sample Markets
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {markets.slice(0, 14).map((m) => (
                    <span
                      key={m.code}
                      className="rounded-lg border border-[#38BDF8]/20 bg-[#051629]/85 px-2.5 py-1 text-[12px] text-slate-100"
                    >
                      <span className="mr-1.5 font-mono text-[10px] font-semibold text-[#22D3EE]">
                        {m.code}
                      </span>
                      {m.name}
                    </span>
                  ))}
                  {markets.length > 14 && (
                    <span className="rounded-lg border border-[#22D3EE]/35 bg-[#0891B2]/20 px-2.5 py-1 font-mono text-[11px] text-[#BAE6FD]">
                      +{markets.length - 14} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
            <Link
              href={`/feasibility?region=${encodeURIComponent(activeRegion)}`}
              className="btn-ocean-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-semibold text-white"
            >
              Quote {activeRegion}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {showDirectoryLink && (
              <Link
                href="/global-reach"
                className="inline-flex items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-white/[0.04] px-4 py-2.5 text-[13px] font-medium text-slate-100 transition hover:border-[#67E8F9] hover:bg-white/[0.09] hover:text-white"
              >
                All 50+ Markets
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
