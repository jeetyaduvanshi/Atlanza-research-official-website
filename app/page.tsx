import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Users,
  Globe2,
  Compass,
  Clock,
  ShieldCheck,
  Waves,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { OceanBackground } from "@/components/OceanBackground";
import { AudienceSwitcher } from "@/components/AudienceSwitcher";
import { WorldReachMap } from "@/components/WorldReachMap";
import { QualityPipeline } from "@/components/QualityPipeline";
import { Reveal } from "@/components/Reveal";
import { AGENCY_PILLARS, SITE, TICKER_ITEMS } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. HERO — Rich Obsidian Black + Luminous Light Ocean Blue + Interactive World Map */}
      <section className="ocean-hero-surface relative overflow-hidden pb-16 pt-16 text-white sm:pb-24 sm:pt-20 lg:pt-24">
        <OceanBackground variant="hero" />

        {/* Subtle overhead ocean spotlight arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[#38BDF8]/[0.11] blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/30 bg-[#050C17]/80 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#BAE6FD] shadow-[0_0_28px_-8px_rgba(56,189,248,0.5)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#7DD3FC]" />
              Global Market Research Sample Partner
            </div>

            <h1 className="mt-7 font-display text-4xl font-semibold tracking-[-0.045em] text-white sm:text-6xl sm:leading-[1.03] lg:text-[74px]">
              Global insights,{" "}
              <span className="bg-gradient-to-r from-[#E0F2FE] via-[#7DD3FC] to-[#38BDF8] bg-clip-text text-transparent">
                sourced across every ocean.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-[16.5px] leading-relaxed text-slate-300/90 sm:text-[18.5px]">
              Connect directly with verified{" "}
              <span className="font-semibold text-white">B2B decision-makers</span> and{" "}
              <span className="font-semibold text-white">consumer panels</span> across{" "}
              <span className="font-semibold text-[#BAE6FD]">50+ global markets</span> — backed by
              honest feasibility (<span className="font-mono text-[#7DD3FC]">&lt; 45m SLA</span>),
              transparent project CPI, pilot waves welcomed, and zero minimum spend.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/feasibility"
                className="btn-ocean-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-[15px] font-bold sm:w-auto"
              >
                Request Feasibility
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/capabilities"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:border-[#7DD3FC]/55 hover:bg-[#38BDF8]/10 sm:w-auto"
              >
                Explore Capabilities
              </Link>
            </div>

            {/* Crisp obsidian glass metrics strip */}
            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#040912]/75 p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-5">
              {SITE.metrics.map((metric) => (
                <div key={metric.mono} className="text-center">
                  <div className="bg-gradient-to-b from-white via-[#E0F2FE] to-[#7DD3FC] bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent tabular-nums sm:text-[28px]">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                    {metric.prefix}
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Global Sample Network Map inside the Hero */}
          <div id="global-network" className="mt-12 sm:mt-14">
            <WorldReachMap />
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES TICKER & TRUST STRIP */}
      <section
        aria-label="Capabilities and quality highlights"
        className="overflow-hidden border-y border-[#38BDF8]/20 bg-[#02050A] py-3.5"
      >
        <div className="flex w-max animate-ocean-marquee items-center gap-9">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#BAE6FD]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC] shadow-[0_0_10px_#38BDF8]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT WE DO — Asymmetric Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                What We Do
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#071A30] sm:text-4xl">
                Agile fieldwork engineered for real data depth.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#3E546D]">
              We intentionally right-size every study (up to 1,000 completes) so experienced
              analysts oversee quotas, open-ends, and pacing personally.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Large Bento Card: B2B Recruitment */}
          <Reveal className="md:col-span-7">
            <div className="ocean-card-glow group flex h-full flex-col justify-between rounded-3xl border border-[#0E3859] p-8 text-white shadow-[0_24px_60px_-28px_rgba(2,132,199,0.4)] sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7]/40 to-[#0D9488]/40 text-[#67E8F9] ring-1 ring-[#38BDF8]/40">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                    Core Track · 01
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight sm:text-[28px]">
                  Verified B2B Decision-Maker Recruitment
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-200/90">
                  Reach C-suite leaders, ITDMs, security buyers, finance controllers, healthcare
                  administrators, and SMB operators with firmographic validation and job-role
                  plausibility checks.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["C-Suite", "ITDM / Cloud", "Healthcare", "Finance", "SMB Owners"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#38BDF8]/30 bg-[#0284C7]/15 px-3 py-1 font-mono text-[11px] text-[#BAE6FD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/b2b"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#67E8F9] transition hover:text-white"
                >
                  Explore B2B audiences
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Bento Card: Consumer Panels */}
          <Reveal delay={0.08} className="md:col-span-5">
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-[#C2D4E3] bg-[#F4F9FC] p-8 transition hover:border-[#0284C7]/50">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C2D4E3] bg-white text-[#0284C7] shadow-sm">
                    <Users className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#607790]">
                    Core Track · 02
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#071A30]">
                  Mobile-First Consumer Panels
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3E546D]">
                  Nationally representative Gen-Pop, parents, category shoppers, tech early
                  adopters, and tightly screened lifestyle cohorts across 50+ countries.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/consumer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0284C7] transition hover:text-[#0891B2]"
                >
                  Explore Consumer sample
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Bottom Row: 3 balanced cards */}
          <Reveal delay={0.1} className="md:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#DCE7F0] bg-white p-7 transition hover:border-[#0284C7]/45 hover:shadow-[0_14px_40px_-24px_rgba(2,132,199,0.25)]">
              <div>
                <Waves className="h-6 w-6 text-[#0284C7]" />
                <h3 className="mt-5 text-[19px] font-bold text-[#071A30]">
                  Pilot Waves Welcomed
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#3E546D]">
                  Validate real incidence, median LOI, and open-end quality on a controlled n=25–100
                  pilot wave with zero minimum spend commitment.
                </p>
              </div>
              <Link
                href="/feasibility?type=Pilot+Wave"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0284C7]"
              >
                Plan a pilot wave <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#DCE7F0] bg-white p-7 transition hover:border-[#0284C7]/45 hover:shadow-[0_14px_40px_-24px_rgba(2,132,199,0.25)]">
              <div>
                <Globe2 className="h-6 w-6 text-[#0891B2]" />
                <h3 className="mt-5 text-[19px] font-bold text-[#071A30]">
                  Multi-Country Coordination
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#3E546D]">
                  One dedicated PM desk orchestrating native-language fieldwork, redirect setups,
                  and quota interlocks across Americas, Europe, APAC, and MEA.
                </p>
              </div>
              <Link
                href="/global-reach"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0891B2]"
              >
                Browse 50+ markets <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#38BDF8]/35 bg-gradient-to-br from-[#F0F9FF] to-[#ECFEFF] p-7">
              <div>
                <Clock className="h-6 w-6 text-[#0369A1]" />
                <h3 className="mt-5 text-[19px] font-bold text-[#071A30]">
                  Honest Feasibility (&lt; 45m)
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#3E546D]">
                  No padded counts or surprise mid-field pauses. Transparent project-level CPI and
                  candid counsel when quotas are tight.
                </p>
              </div>
              <Link
                href="/feasibility"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0369A1]"
              >
                Get an honest readout <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. INTERACTIVE AUDIENCE SWITCHER (B2B vs Consumer) */}
      <section className="ocean-light-surface border-y border-[#DCE7F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                Dual-Track Audiences
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#071A30] sm:text-4xl">
                Switch between verified B2B and Consumer segments.
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#3E546D]">
                Inspect targeting layers, typical roles, and common study designs across our core
                cohorts in one interactive explorer.
              </p>
            </div>
          </Reveal>

          <AudienceSwitcher />
        </div>
      </section>

      {/* 6. QUALITY & VALIDATION — Interactive 5-Stage Pipeline */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                Quality &amp; Validation Pipeline
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#071A30] sm:text-4xl">
                Five gates between every click and your dataset.
              </h2>
            </div>
            <Link
              href="/quality"
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[#0284C7] hover:text-[#0891B2]"
            >
              Read full anti-fraud protocol
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <QualityPipeline />
      </section>

      {/* 7. BUILT FOR AGENCIES & RESEARCH TEAMS */}
      <section className="ocean-light-surface border-t border-[#DCE7F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                Why Agencies Partner With Us
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#071A30] sm:text-4xl">
                Calm, accountable execution from RFQ to final IDs.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#3E546D]">
                Research agencies and insights leaders choose Atlanza when they want a responsive
                independent partner — transparent on constraints, strict on quality, and flexible
                on wave sizing.
              </p>

              <ul className="mt-6 space-y-2.5">
                {SITE.heroPillars.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#071A30]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7]" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C2D4E3] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#071A30] transition hover:border-[#0284C7]"
                >
                  <Compass className="h-4 w-4 text-[#0284C7]" />
                  About Atlanza
                </Link>
                <Link
                  href="/vendors"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-[14px] font-semibold text-[#0284C7] hover:text-[#0891B2]"
                >
                  Partner as a vendor
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {AGENCY_PILLARS.map((item, idx) => (
                <Reveal key={item.code} delay={idx * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE7F0] bg-white p-6 transition hover:border-[#0284C7]/45 hover:shadow-[0_14px_38px_-24px_rgba(2,132,199,0.25)]">
                    <span className="font-mono text-[12px] font-semibold text-[#0284C7]">
                      /{item.code}
                    </span>
                    <div className="mt-6">
                      <h3 className="text-[18px] font-bold text-[#071A30]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#3E546D]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL PILOT CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="ocean-card-glow relative overflow-hidden rounded-3xl border border-[#38BDF8]/25 px-6 py-14 text-center text-white shadow-[0_32px_70px_-24px_rgba(2,132,199,0.45)] sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#14B8A6]/25 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/35 bg-[#0284C7]/20 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#BAE6FD]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                Zero Minimum Spend · Pilot Ready
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Ready to test our sample on your next wave?
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-slate-200/90">
                Send your audience spec and target markets. Receive honest feasibility, realistic
                pacing, and transparent project-level CPI within 45 minutes.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/feasibility?type=Pilot+Wave"
                  className="btn-ocean-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-[15px] font-bold sm:w-auto"
                >
                  Start a Pilot Wave
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/feasibility"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#7DD3FC]/30 bg-white/[0.06] px-7 py-3.5 text-[15px] font-semibold text-white transition hover:border-[#67E8F9] hover:bg-white/[0.12] sm:w-auto"
                >
                  Request Feasibility
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
