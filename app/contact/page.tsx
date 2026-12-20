import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Clock, Waves, Handshake, HelpCircle, FileSpreadsheet } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Desk",
  description:
    "Reach Atlanza Research & Analytics for feasibility requests, pilot waves, vendor partnerships, or general inquiries.",
};

const INQUIRY_CARDS = [
  {
    icon: FileSpreadsheet,
    title: "Feasibility & CPI Quote",
    badge: "< 45 MIN SLA",
    desc: "Submit your target markets, audience profile, completes (n), LOI, and expected IR for an honest quote.",
    href: "/feasibility",
    cta: "Open Feasibility Form",
  },
  {
    icon: Waves,
    title: "Start a Pilot Wave",
    badge: "ZERO MIN SPEND",
    desc: "Validate real incidence, median LOI, and open-end quality on a small n=25–100 soft launch first.",
    href: "/feasibility?type=Pilot+Wave",
    cta: "Scope a Pilot Wave",
  },
  {
    icon: Handshake,
    title: "Vendor & Supply Partnerships",
    badge: "4-STEP VETTING",
    desc: "Panel owners and regional fieldwork partners can apply to join our approved global supply network.",
    href: "/vendors",
    cta: "Vendor Registration",
  },
  {
    icon: HelpCircle,
    title: "General Inquiries",
    badge: "DIRECT EMAIL",
    desc: "Questions on compliance, invoicing, custom integrations, or joining our research panel.",
    href: `mailto:${SITE.email}`,
    cta: SITE.email,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact Atlanza"
        breadcrumb="Contact"
        title="Speak directly with our fieldwork & feasibility desk."
        description="Choose the fastest lane below — every message routes directly to an active desk lead, never an automated queue."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {INQUIRY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition hover:border-[#0D9488]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#0B1C30]">
                      {card.badge}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#0B1C30]">{card.title}</h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{card.desc}</p>
                </div>
                <div className="mt-6">
                  {card.external ? (
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D9488] hover:text-[#0F766E]"
                    >
                      <Mail className="h-4 w-4" />
                      {card.cta}
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0D9488] hover:text-[#0F766E]"
                    >
                      {card.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="ocean-card-glow mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#1A365D] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4FD1C5]">
              <Clock className="h-3.5 w-3.5" />
              Direct Email Desk
            </div>
            <h3 className="mt-2 text-2xl font-bold">Prefer sending an RFQ document directly?</h3>
            <p className="mt-1.5 text-[14.5px] text-slate-300">
              Email your Excel grid, PDF brief, or screener directly and receive feasibility within 45 minutes.
            </p>
          </div>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            <Mail className="h-4 w-4" />
            {SITE.email}
          </a>
        </div>
      </section>
    </div>
  );
}
