import type { Metadata } from "next";
import { ShieldCheck, FileSearch, DollarSign, Rocket } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { VendorForm } from "@/components/forms/VendorForm";

export const metadata: Metadata = {
  title: "For Sample Vendors & Partners",
  description:
    "Partner with Atlanza Research & Analytics as a vetted B2B or consumer sample supplier. 4-step quality onboarding.",
};

const ONBOARDING_STEPS = [
  {
    num: "01",
    icon: FileSearch,
    title: "Profile Review",
    desc: "We verify company background, panel ownership, and recruitment channels (1–2 business days).",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Quality Alignment",
    desc: "Confirm fingerprinting, VPN/bot blocks, redirect security codes, and GDPR/ESOMAR compliance.",
  },
  {
    num: "03",
    icon: DollarSign,
    title: "Rate Card Setup",
    desc: "Align on transparent B2B/consumer CPI tiers, reconciliation windows, and invoicing terms.",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Pilot & Go-Live",
    desc: "Validate quality on an initial pilot wave before unlocking steady multi-market RFQ routing.",
  },
];

export default function VendorsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Vendor & Supply Network"
        breadcrumb="For Vendors"
        title="Supply partners who care about data integrity."
        description="We partner with double opt-in panel owners, regional specialists, and B2B recruitment networks across 50+ markets through a clear 4-step onboarding process."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* 4-step onboarding */}
        <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ONBOARDING_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#0D9488]">
                    STEP {s.num}
                  </span>
                  <Icon className="h-4 w-4 text-[#0B1C30]" />
                </div>
                <h2 className="mt-4 text-[17px] font-bold text-[#0B1C30]">{s.title}</h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto max-w-4xl">
          <VendorForm />
        </div>
      </section>
    </div>
  );
}
