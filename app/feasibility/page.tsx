import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, ShieldCheck, CheckCircle2, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FeasibilityForm } from "@/components/forms/FeasibilityForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Feasibility & CPI",
  description:
    "Submit your B2B, consumer, or multi-country survey specs to receive honest feasibility and transparent project-level CPI within 45 minutes.",
};

export default function FeasibilityPage() {
  return (
    <div>
      <PageHero
        eyebrow="Feasibility & Quote Desk"
        breadcrumb="Feasibility"
        title="Honest feasibility & transparent CPI in under 45 minutes."
        description="Share your target markets, audience profile, completes (up to 1,000), LOI, and expected IR. Pilot waves welcomed — zero minimum spend."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-12 text-center text-[#64748B]">
                  Loading feasibility form...
                </div>
              }
            >
              <FeasibilityForm />
            </Suspense>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="ocean-card-glow rounded-2xl border border-[#1A365D] p-6 text-white">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4FD1C5]">
                <Clock className="h-3.5 w-3.5" />
                Response Commitment
              </div>
              <div className="mt-3 font-mono text-3xl font-bold">&lt; 45 min</div>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
                Typical quote turnaround during global desk coverage hours — including pilot wave
                recommendations when incidence is uncertain.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#0B1C30]">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                What you receive
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#475569]">
                {[
                  "Realistic achievable completes per market",
                  "Project-level transparent CPI (no hidden fees)",
                  "Estimated soft-launch & full field pacing",
                  "Honest flags if quotas or LOI need adjustment",
                  "Optional pilot wave option (n=25–100)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <div className="text-[13.5px] font-semibold text-[#0B1C30]">
                Have an Excel bid grid?
              </div>
              <p className="mt-1 text-[13px] text-[#64748B]">
                Email your attachment directly to our feasibility desk:
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-3 inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-[#0D9488] hover:underline"
              >
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
