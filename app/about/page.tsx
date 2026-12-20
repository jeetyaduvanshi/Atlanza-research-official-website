import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck, Globe2, Clock, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Atlanza Research & Analytics — an independent global sample partner built on honest feasibility, transparent CPI, and hands-on fieldwork execution.",
};

const PRINCIPLES = [
  {
    icon: Target,
    title: "Truth Over Optimism",
    body: "Inflated feasibility wastes proposal cycles and breaks client timelines. We report achievable counts up front — even when that means advising a softer quota or wider geo.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Is Operational",
    body: "Anti-fraud is not a slide deck badge. Our analysts review speeders, straight-liners, and verbatim quality during live soft launch so clean data arrives at delivery.",
  },
  {
    icon: Clock,
    title: "Speed With Accountability",
    body: "Our < 45 minute feasibility SLA exists so research agencies can close bids confidently and move from approved spec to live fieldwork without friction.",
  },
  {
    icon: Globe2,
    title: "Global Reach, Agile Scale",
    body: "We intentionally cap standard projects up to 1,000 completes so every market wave receives personal PM oversight across Americas, Europe, APAC, and MEA.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Atlanza"
        breadcrumb="About"
        title="An independent sample desk built around honesty and precision."
        description={SITE.positioning}
        metrics={[
          { value: "50+", label: "Global Markets" },
          { value: "< 45m", label: "Feasibility SLA" },
          { value: "1,000", label: "Max Completes / Wave" },
          { value: "$0", label: "Minimum Spend" },
        ]}
        actions={
          <Link
            href="/feasibility"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            Request Feasibility
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
              Our Mission
            </span>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0B1C30]">
              Charting cleaner data across complex global markets.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              Modern research teams face an increasingly noisy sample ecosystem — automated bots,
              recycled panel traffic, opaque broker chains, and slow quote desks.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              Atlanza Research &amp; Analytics was built to offer a calmer, sharper alternative: an
              independent sample partner with transparent project-level pricing, vetted multi-region
              supply, and direct human oversight on every wave.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PRINCIPLES.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1C30] text-[#4FD1C5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-[17.5px] font-bold text-[#0B1C30]">{p.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">{p.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Operations Desk */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
              How Our Desk Operates
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1C30]">
              Direct specialists, zero ticket queues.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                desk: "Feasibility & Scoping Desk",
                meta: "SLA < 45 MIN",
                desc: "Reviews targeting rules, incidence rates, LOI realities, and regional quota balance to return accurate CPI quotes quickly.",
              },
              {
                desk: "Fieldwork & PM Operations",
                meta: "LIVE MONITORING",
                desc: "Manages redirect links, soft launches (n=25–50), daily pacing updates, and cross-market coordination across time zones.",
              },
              {
                desk: "Quality & Reconciliation Team",
                meta: "5-STAGE QA",
                desc: "Audits device signatures, speeder curves, matrix variance, and open-end verbatims — replacing bad actors prior to invoicing.",
              },
            ].map((item) => (
              <div
                key={item.desk}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Compass className="h-5 w-5 text-[#0D9488]" />
                  <span className="rounded bg-[#F0FDFA] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0F766E]">
                    {item.meta}
                  </span>
                </div>
                <h3 className="mt-5 text-[18px] font-bold text-[#0B1C30]">{item.desk}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
