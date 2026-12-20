import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Lock, Eye, RefreshCw } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QualityPipeline } from "@/components/QualityPipeline";

export const metadata: Metadata = {
  title: "Quality & Anti-Fraud Protocol",
  description:
    "Deep dive into Atlanza's 5-stage anti-fraud, device fingerprinting, geo/VPN blocking, speeder detection, and human open-end review pipeline.",
};

const GUARANTEES = [
  {
    icon: ShieldCheck,
    title: "No Charge for Verified Fraud",
    desc: "Any complete failing documented speeder, duplicate, bot, or open-end checks is replaced prior to invoicing at zero additional cost.",
  },
  {
    icon: Eye,
    title: "Human Open-End Oversight",
    desc: "Automated tools catch obvious gibberish; real research analysts catch subtle AI-generated boilerplate and role implausibility.",
  },
  {
    icon: RefreshCw,
    title: "Mandatory Soft-Launch Option",
    desc: "We welcome pausing at n=25–50 completes to share live IR, median LOI, and raw verbatim exports before unlocking full quotas.",
  },
  {
    icon: Lock,
    title: "Consent & Privacy Alignment",
    desc: "Panel sourcing and respondent data handling follow GDPR, CCPA/CPRA, and ESOMAR-aligned opt-in and pseudonymization standards.",
  },
];

export default function QualityPage() {
  return (
    <div>
      <PageHero
        eyebrow="Quality & Data Integrity"
        breadcrumb="Quality"
        title="Five verification gates between every click and your dataset."
        description="Modern panels face constant bot, proxy, and survey-farm pressure. Atlanza layers automated entry defenses with live human QA on every wave."
        metrics={[
          { value: "5 Gates", label: "Validation Pipeline" },
          { value: "35%", label: "Median LOI Floor" },
          { value: "100%", label: "IP / VPN Screened" },
          { value: "Manual", label: "Open-End Review" },
        ]}
        actions={
          <Link
            href="/feasibility?type=Pilot+Wave"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            Test With a Pilot Wave
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
            Interactive Pipeline
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1C30]">
            Inspect each verification stage
          </h2>
        </div>

        <QualityPipeline />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {GUARANTEES.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1C30] text-[#4FD1C5]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[18px] font-bold text-[#0B1C30]">{g.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{g.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
