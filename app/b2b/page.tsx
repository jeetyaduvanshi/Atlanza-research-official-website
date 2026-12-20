import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Briefcase, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { AUDIENCE_DATA } from "@/lib/site";

export const metadata: Metadata = {
  title: "B2B Sample & Decision-Makers",
  description:
    "Verified B2B survey respondents across C-Suite, ITDMs, Finance, Healthcare, Procurement, and SMB operators with firmographic validation.",
};

const VERTICALS = [
  "SaaS & Enterprise Software",
  "Cloud, Data & Cybersecurity",
  "Financial Services & Fintech",
  "Healthcare, MedTech & Pharma",
  "Manufacturing & Supply Chain",
  "Retail, E-Commerce & CPG",
  "Energy, Utilities & Infrastructure",
  "Logistics & Maritime Trade",
  "Professional Services & Legal",
  "Telecom & Connectivity",
  "Education & EdTech",
  "Hospitality & Travel",
];

export default function B2BPage() {
  return (
    <div>
      <PageHero
        eyebrow="B2B Sample Solutions"
        breadcrumb="B2B Sample"
        title="Verified decision-makers with real budget authority."
        description="Connect directly with executives, technical buyers, clinicians, and SMB operators — screened with firmographic plausibility and human open-end checks."
        metrics={[
          { value: "C-Suite–Mgr", label: "Seniority Reach" },
          { value: "12+", label: "Core Verticals" },
          { value: "50+", label: "Global Markets" },
          { value: "< 45m", label: "Feasibility SLA" },
        ]}
        actions={
          <Link
            href="/feasibility?type=B2B+Decision-Makers"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            Request B2B Feasibility
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
            Core B2B Cohorts
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1C30]">
            Seniority &amp; functional targeting layers
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_DATA.b2b.segments.map((seg, i) => (
            <Reveal key={seg.title} delay={i * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1C30] text-[#4FD1C5]">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-[#0D9488]">B2B-0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-bold text-[#0B1C30]">{seg.title}</h3>
                  <p className="mt-2 text-[13.5px] font-medium text-[#0F766E]">{seg.role}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">
                    <strong className="text-[#0B1C30]">Targeting:</strong> {seg.targeting}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                    <strong className="text-[#0B1C30]">Use cases:</strong> {seg.useCases}
                  </p>
                </div>
                <Link
                  href={`/feasibility?type=B2B+Decision-Makers`}
                  className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D9488]"
                >
                  Quote this cohort <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <div className="ocean-card-glow flex h-full flex-col justify-between rounded-2xl border border-[#1A365D] p-6 text-white">
              <div>
                <ShieldCheck className="h-8 w-8 text-[#4FD1C5]" />
                <h3 className="mt-4 text-[19px] font-bold">Need a hyper-niche B2B role?</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
                  Send us your exact screener criteria (revenue band, software stack, or
                  procurement authority). We return an honest count — never guesswork.
                </p>
              </div>
              <Link
                href="/feasibility?type=B2B+Decision-Makers"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#14B8A6]"
              >
                Check Custom Feasibility <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Verticals grid */}
        <div className="mt-16 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0B1C30]">Industry Verticals Covered</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((v) => (
              <div key={v} className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-[14px] font-medium text-[#0B1C30]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                {v}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
