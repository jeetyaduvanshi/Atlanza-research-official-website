import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name} — how we collect, protect, and respect client, vendor, and respondent data.`,
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: `We collect contact and project specification details voluntarily submitted through our Feasibility Request, Vendor Registration, and Panel Member forms on ${SITE.domain}. This may include your name, company, email address, phone number, target markets, demographic profile, and research preferences.`,
  },
  {
    title: "2. How We Use Information",
    body: "Submitted details are used solely to deliver feasibility estimates and CPI quotes, manage fieldwork and vendor onboarding, match opted-in panel members to relevant survey invitations, communicate essential project updates, and meet legal or anti-fraud verification obligations.",
  },
  {
    title: "3. Consent & Respondent Privacy",
    body: "Survey participation is always voluntary. Panel invitations require explicit opt-in consent. Client datasets are delivered using pseudonymous participant IDs without sharing personally identifiable information unless explicit separate consent has been granted.",
  },
  {
    title: "4. Security & Data Retention",
    body: "We apply reasonable technical and organizational safeguards including encrypted transport (TLS), restricted internal access, input sanitization, and anti-fraud session controls. Personal data is retained only as long as necessary to fulfill the stated purpose or legal requirements.",
  },
  {
    title: "5. Your Rights (GDPR / CCPA Alignment)",
    body: `Depending on your jurisdiction, you may request access to, correction of, export of, or deletion of your personal information, and you may withdraw survey invitation consent at any time by contacting ${SITE.email}.`,
  },
  {
    title: "6. Contact",
    body: `For any privacy questions or data deletion requests, please email our desk directly at ${SITE.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        breadcrumb="Privacy Policy"
        title="Privacy Policy"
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
