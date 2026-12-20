import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Cpu, Globe2, Waves, FileCheck2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Capabilities & Methodology",
  description:
    "Full survey sample methodology, targeting capabilities, platform integrations, delivery formats, and pilot wave execution across 50+ global markets.",
};

const METHODS = [
  {
    icon: Layers,
    title: "Online Quantitative Surveys (CAWI)",
    desc: "Desktop and mobile-first fieldwork across B2B and consumer panels with strict redirect & quota controls.",
    specs: ["Single-wave ad hoc", "Multi-wave brand trackers", "Concept & ad pre-testing", "Pricing & conjoint modules"],
  },
  {
    icon: Waves,
    title: "Pilot Waves & Soft Launches",
    desc: "Controlled n=25–100 initial release designed to validate actual incidence rate, LOI, and verbatim quality before full scale.",
    specs: ["Pause-and-review checkpoint", "Zero minimum spend", "Fast 12–36 hr readout", "Seamless scale to n=1,000"],
  },
  {
    icon: Globe2,
    title: "Multi-Country Fieldwork",
    desc: "Synchronized global waves coordinated by one PM desk with native-language localization and unified ID tracking.",
    specs: ["50+ active global markets", "Region-aligned launch timing", "Hard & soft quota interlocks", "Consolidated pacing reports"],
  },
  {
    icon: Cpu,
    title: "Platform-Agnostic Integrations",
    desc: "Works cleanly with your existing survey engine via URL redirects, HMAC signing, or S2S callbacks.",
    specs: ["Qualtrics & Decipher / Forsta", "Confirmit & Alchemer", "Sawtooth & SurveyMonkey", "Custom in-house engines"],
  },
];

const DELIVERY_SPECS = [
  { label: "Standard Project Cap", value: "Up to 1,000 completes / project" },
  { label: "Feasibility Response", value: "< 45 minute SLA" },
  { label: "Redirect Codes", value: "Complete, Term, Over-Quota, Security" },
  { label: "Reconciliation File", value: "Clean ID list + status breakdown (CSV/XLSX)" },
  { label: "Pricing Model", value: "Transparent project-level CPI (no retainers)" },
  { label: "Data Compliance", value: "GDPR, CCPA/CPRA, ESOMAR-aligned consent" },
];

export default function CapabilitiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Capabilities & Methods"
        breadcrumb="Capabilities"
        title="Disciplined sample execution across every study phase."
        description="From rapid n=50 pilot checks to coordinated multi-country tracking waves up to 1,000 completes, we connect cleanly to your existing research stack."
        actions={
          <Link
            href="/feasibility"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            Submit a Spec
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {METHODS.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#0B1C30]">{m.title}</h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{m.desc}</p>
                  <ul className="mt-5 space-y-2 border-t border-[#F1F5F9] pt-5">
                    {m.specs.map((s) => (
                      <li key={s} className="flex items-center gap-2.5 text-[13.5px] text-[#0B1C30]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Delivery & Technical Spec Table */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-[#1A365D] bg-[#0B1C30] p-8 text-white sm:p-10">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#4FD1C5]">
            <FileCheck2 className="h-4 w-4" />
            Delivery &amp; Technical Standards
          </div>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">What every project includes</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERY_SPECS.map((d) => (
              <div key={d.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
                  {d.label}
                </div>
                <div className="mt-2 text-[15px] font-semibold text-white">{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
