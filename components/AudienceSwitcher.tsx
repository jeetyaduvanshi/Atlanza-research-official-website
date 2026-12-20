"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, Users, CheckCircle2, Clock } from "lucide-react";
import { AUDIENCE_DATA } from "@/lib/site";

type TabKey = "b2b" | "consumer";

export function AudienceSwitcher() {
  const [activeTab, setActiveTab] = useState<TabKey>("b2b");
  const [activeSegIdx, setActiveSegIdx] = useState<number>(0);

  const data = AUDIENCE_DATA[activeTab];
  const segment = data.segments[activeSegIdx] || data.segments[0];

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setActiveSegIdx(0);
  };

  return (
    <div className="mt-10">
      {/* Tab switcher header */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Audience type"
          className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-1"
        >
          {(["b2b", "consumer"] as TabKey[]).map((key) => {
            const isActive = activeTab === key;
            const Icon = key === "b2b" ? Briefcase : Users;
            return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleTabChange(key)}
                className={`relative inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  isActive ? "text-white" : "text-[#475569] hover:text-[#0B1C30]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="audience-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0B1C30] shadow-sm"
                  />
                )}
                <Icon className={`relative z-10 h-4 w-4 ${isActive ? "text-[#4FD1C5]" : ""}`} />
                <span className="relative z-10">
                  {key === "b2b" ? "B2B Audiences" : "Consumer Audiences"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 font-mono text-[11.5px] text-[#0D9488]">
          <Clock className="h-3.5 w-3.5" />
          <span>{data.sla}</span>
        </div>
      </div>

      {/* Animated tab panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left selector list */}
          <div className="space-y-2 lg:col-span-5">
            {data.segments.map((seg, idx) => {
              const selected = idx === activeSegIdx;
              return (
                <button
                  key={seg.title}
                  type="button"
                  onClick={() => setActiveSegIdx(idx)}
                  className={`group flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                    selected
                      ? "border-[#0D9488] bg-[#F0FDFA] shadow-[0_10px_28px_-18px_rgba(13,148,136,0.55)]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          selected ? "text-[#0D9488]" : "text-[#64748B]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] font-semibold text-[#0B1C30]">
                        {seg.title}
                      </span>
                    </div>
                    <p className="mt-1 pl-7 text-[13px] text-[#475569]">{seg.role}</p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      selected
                        ? "translate-x-0.5 text-[#0D9488]"
                        : "text-[#94A3B8] group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right detail panel */}
          <div className="ocean-card-glow flex flex-col justify-between rounded-2xl border border-[#1A365D] p-7 text-white lg:col-span-7 sm:p-9">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[#4FD1C5]/30 bg-[#0D9488]/20 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#4FD1C5]">
                  {activeTab === "b2b" ? "B2B Precision Cohort" : "Consumer Panel Cohort"}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  SEG-0{activeSegIdx + 1} / 05
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {segment.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                {data.description}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4FD1C5]">
                    Roles &amp; Profiles
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-200">
                    {segment.role}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4FD1C5]">
                    Targeting Layers
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-200">
                    {segment.targeting}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#4FD1C5]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Common Research Use Cases</span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-200">
                  {segment.useCases}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <Link
                href={`/feasibility?type=${encodeURIComponent(
                  activeTab === "b2b" ? "B2B Decision-Makers" : "Consumer Gen-Pop"
                )}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
              >
                Check {segment.title} Feasibility
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={data.href}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-[13.5px] font-medium text-slate-200 transition hover:border-[#4FD1C5]/50 hover:text-white"
              >
                Explore All {activeTab === "b2b" ? "B2B" : "Consumer"} Specs
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
