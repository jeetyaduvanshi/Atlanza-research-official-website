import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing use of ${SITE.name} website, feasibility quotes, and market research sample services.`,
};

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing ${SITE.domain} or submitting a feasibility, vendor, or panel registration request, you agree to these Terms of Service and all applicable research ethics and data protection laws.`,
  },
  {
    title: "2. Feasibility Quotes & Estimates",
    body: "Feasibility counts, timelines, and indicative CPI ranges provided via our estimator or email desk are good-faith projections based on stated audience definitions, LOI, and expected incidence rate (IR). Final pricing is confirmed in writing prior to fieldwork launch.",
  },
  {
    title: "3. Fieldwork Quality & Reconciliation",
    body: "Clients agree to review completed participant IDs within the mutually agreed reconciliation window. Verified fraud, bots, duplicates, speeders, or severe straight-liners documented with standard ID codes will be replaced or excluded prior to final billing.",
  },
  {
    title: "4. Prohibited Uses",
    body: "You agree not to misrepresent respondent qualifications, attempt automated or fraudulent survey completions, deploy harmful code, scrape site content without permission, or use our services for unsolicited marketing or deceptive data collection.",
  },
  {
    title: "5. Intellectual Property & Confidentiality",
    body: `All site branding, copy, graphics, and tooling remain the property of ${SITE.name}. Client questionnaires, proprietary targeting criteria, and unpublished research outputs are treated as confidential business information.`,
  },
  {
    title: "6. Limitation of Liability & Contact",
    body: `Services are provided on an "as available" basis to the extent permitted by law. For contract-specific terms, master service agreements, or legal inquiries, please contact ${SITE.email}.`,
  },
];

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        breadcrumb="Terms of Service"
        title="Terms of Service"
        description={`Effective date: January 2025 · Applies to ${SITE.name} (${SITE.domain}).`}
      />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.title} className="border-b border-[#E2E8F0] pb-7 last:border-b-0">
              <h2 className="text-xl font-bold text-[#0B1C30]">{s.title}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
