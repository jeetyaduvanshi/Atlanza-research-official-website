import type { Metadata } from "next";
import { ShieldCheck, Globe2, Gift, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RespondentForm } from "@/components/forms/RespondentForm";

export const metadata: Metadata = {
  title: "Join Our Research Panel",
  description:
    "Share your professional or consumer perspective on global products and services. Opt-in, confidential, and flexible paid surveys.",
};

const BENEFITS = [
  { icon: Gift, title: "Rewarded Opinions", desc: "Earn transparent incentives shown clearly before each survey begins." },
  { icon: Clock, title: "On Your Schedule", desc: "Participate voluntarily on desktop or mobile whenever a study fits." },
  { icon: ShieldCheck, title: "Privacy Protected", desc: "Pseudonymous IDs, explicit opt-in consent, and easy unsubscribe anytime." },
  { icon: Globe2, title: "Real Global Impact", desc: "Shape upcoming software, healthcare, retail, and consumer products." },
];

export default function JoinPanelPage() {
  return (
    <div>
      <PageHero
        eyebrow="Global Respondent Panel"
        breadcrumb="Join Panel"
        title="Share honest insights. Help shape what launches next."
        description="Register to receive relevant B2B or consumer survey invitations matched to your background, industry, and location."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="text-xl font-bold text-[#0B1C30]">Why join Atlanza?</h2>
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-[15px] font-bold text-[#0B1C30]">{b.title}</h3>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">{b.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <RespondentForm />
          </div>
        </div>
      </section>
    </div>
  );
}
