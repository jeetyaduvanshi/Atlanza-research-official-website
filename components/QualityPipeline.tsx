"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Fingerprint,
  ShieldAlert,
  Gauge,
  FileSearch,
  CheckCheck,
  CheckCircle2,
} from "lucide-react";
import { QUALITY_STAGES } from "@/lib/site";

const STAGE_ICONS = [Fingerprint, ShieldAlert, Gauge, FileSearch, CheckCheck];

export function QualityPipeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = QUALITY_STAGES[activeIndex];
  const ActiveIcon = STAGE_ICONS[activeIndex];

  return (
    <div className="mt-10">
      {/* Horizontal interactive stepper */}
      <div
        role="tablist"
        aria-label="Validation pipeline stages"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {QUALITY_STAGES.map((item, idx) => {
          const Icon = STAGE_ICONS[idx];
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`group relative flex flex-col items-start rounded-xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                active
                  ? "border-[#0D9488] bg-[#0B1C30] text-white shadow-[0_14px_34px_-16px_rgba(11,28,48,0.65)]"
                  : "border-[#E2E8F0] bg-white text-[#0B1C30] hover:border-[#0D9488]/40 hover:bg-[#F8FAFC]"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    active ? "text-[#4FD1C5]" : "text-[#0D9488]"
                  }`}
                >
                  STAGE {item.id}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-[#4FD1C5]" : "text-[#64748B] group-hover:text-[#0D9488]"
                  }`}
                />
              </div>
              <div className="mt-3 text-[14.5px] font-semibold leading-snug">
                {item.short}
              </div>
              <div
                className={`mt-1 text-[12px] ${
                  active ? "text-slate-300" : "text-[#64748B]"
                }`}
              >
                {item.metric}
              </div>
              {active && (
                <motion.div
                  layoutId="quality-stage-bar"
                  className="absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full bg-gradient-to-r from-[#0D9488] to-[#4FD1C5]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Stage detail card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 grid grid-cols-1 gap-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-sm">
              <ActiveIcon className="h-6 w-6" />
            </div>
            <div className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
              Stage {stage.id} of 05 · {stage.metric}
            </div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1C30]">
              {stage.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              {stage.summary}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              Verification Controls Active at This Gate
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {stage.checks.map((check) => (
                <div
                  key={check}
                  className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span className="text-[13.5px] leading-snug text-[#0B1C30]">
                    {check}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
