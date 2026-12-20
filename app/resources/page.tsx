import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQS, RESOURCES_GUIDES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources, Guides & FAQs",
  description:
    "Practical feasibility checklists, fraud-resistant survey design briefs, multi-country fieldwork guides, and answers to common questions.",
};

export default function ResourcesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Research Resources"
        breadcrumb="Resources"
        title="Guides, checklists, and clear answers before you launch."
        description="Field-tested briefs written by project managers to help agencies scope accurately, cut fraud, and run smoother multi-country waves."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
            Fieldwork Checklists &amp; Briefs
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1C30]">
            Practical playbooks for insights teams
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {RESOURCES_GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-[#0D9488]/25 bg-[#F0FDFA] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {guide.readTime}
                  </span>
                </div>
                <h3 className="mt-5 text-[19px] font-bold leading-snug text-[#0B1C30]">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#475569]">
                  {guide.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#F1F5F9] pt-4">
                  {guide.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[13px] text-[#0B1C30]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/feasibility"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0D9488] hover:text-[#0F766E]"
              >
                Apply to a live quote <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
              FAQ
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1C30]">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Still have a specific requirement around quota locks, S2S tracking, or privacy review?
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-[#0B1C30] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#0D9488]"
            >
              Contact our desk <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
