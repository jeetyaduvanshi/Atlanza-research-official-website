import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Users, Smartphone, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { AUDIENCE_DATA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Consumer Sample & Panels",
  description:
    "Mobile-first consumer survey sample across Gen-Pop, parents, active shoppers, tech early adopters, and niche demographics in 50+ markets.",
};

const LIFESTYLE_TAGS = [
  "EV & Automotive Buyers",
  "Homeowners & Renovators",
  "Frequent International Travelers",
  "Pet Owners & Caregivers",
  "Fintech & Crypto Users",
  "Fitness & Nutrition Enthusiasts",
  "Streaming & Gaming Audiences",
  "Eco-Conscious Shoppers",
  "Luxury & Premium Retail",
  "New & Expecting Parents",
  "Gen Z & College Students",
  "Retirees & 55+ Households",
];

export default function ConsumerPage() {
  return (
    <div>
      <PageHero
        eyebrow="Consumer Sample Solutions"
        breadcrumb="Consumer Sample"
        title="Balanced, mobile-first consumer reach in 50+ markets."
        description="From nationally representative census-balanced waves to finely targeted behavioral cohorts — delivered quickly with strict anti-bot and deduplication controls."
        metrics={[
          { value: "50+", label: "Global Markets" },
          { value: "Mobile", label: "First Experience" },
          { value: "Nat-Rep", label: "Quota Interlocks" },
          { value: "15–35m", label: "Typical Quote" },
        ]}
        actions={
          <Link
            href="/feasibility?type=Consumer+Gen-Pop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            Request Consumer Feasibility
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
            Core Consumer Cohorts
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1C30]">
            Broad reach &amp; precision lifestyle profiling
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_DATA.consumer.segments.map((seg, i) => (
            <Reveal key={seg.title} delay={i * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
                      <Users className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-[#0D9488]">B2C-0{i + 1}</span>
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
                  href="/feasibility?type=Consumer+Gen-Pop"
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
                <Smartphone className="h-8 w-8 text-[#4FD1C5]" />
                <h3 className="mt-4 text-[19px] font-bold">Mobile-first global panels</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
                  Optimized for responsive questionnaires across emerging and mature markets so
                  you capture authentic younger and mobile-only households.
                </p>
              </div>
              <Link
                href="/join-panel"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:border-[#4FD1C5]"
              >
                Join Our Panel <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0B1C30]">Popular Niche &amp; Lifestyle Cohorts</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LIFESTYLE_TAGS.map((tag) => (
              <div key={tag} className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-[14px] font-medium text-[#0B1C30]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
