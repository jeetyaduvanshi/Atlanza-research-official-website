"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2, Clock, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

const SAMPLE_TYPES = [
  "B2B Decision-Makers",
  "Consumer Gen-Pop",
  "Multi-Country",
  "Pilot Wave",
  "Healthcare / HCP",
  "Custom Niche Cohort",
];

const METHODOLOGIES = [
  "Online Survey (CAWI)",
  "Mobile-First Survey",
  "Tracking / Multi-Wave",
  "Concept / Ad Test",
  "Pricing / Conjoint",
  "Qualitative Recruitment",
];

const TIMELINES = [
  "Immediate (Within 24 hrs)",
  "This Week (2–5 days)",
  "Next 2 Weeks",
  "Planning / Proposal Stage",
];

interface FormState {
  name: string;
  company: string;
  email: string;
  country: string;
  sampleType: string;
  audience: string;
  completes: string;
  loi: string;
  ir: string;
  methodology: string;
  timeline: string;
  surveyLink: string;
}

const inputCls =
  "mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14.5px] text-[#0B1C30] placeholder:text-[#94A3B8] transition focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20";
const labelCls = "block text-[13px] font-semibold text-[#0B1C30]";

export function FeasibilityForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    country: "",
    sampleType: "B2B Decision-Makers",
    audience: "",
    completes: "300",
    loi: "15",
    ir: "30%",
    methodology: "Online Survey (CAWI)",
    timeline: "This Week (2–5 days)",
    surveyLink: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ message: string; referenceId: string } | null>(null);

  useEffect(() => {
    const typeParam = searchParams.get("type");
    const regionParam = searchParams.get("region");
    const completesParam = searchParams.get("completes");
    const loiParam = searchParams.get("loi");

    setForm((prev) => ({
      ...prev,
      sampleType: typeParam || prev.sampleType,
      country: regionParam || prev.country,
      completes: completesParam || prev.completes,
      loi: loiParam || prev.loi,
    }));
  }, [searchParams]);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/feasibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit request.");
      }
      setSuccess({ message: data.message, referenceId: data.referenceId });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-[#0D9488]/30 bg-[#F0FDFA] p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0D9488] text-white shadow-sm">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <span className="mt-5 inline-block rounded-full border border-[#0D9488]/30 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-[#0F766E]">
          REF: {success.referenceId}
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1C30]">
          Feasibility Request Logged
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-[#475569]">
          {success.message}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-[13px] text-[#0F766E]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Clock className="h-4 w-4" />
            &lt; 45 min SLA response
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <ShieldCheck className="h-4 w-4" />
            Zero minimum spend
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setSuccess(null);
            setError(null);
          }}
          className="mt-7 rounded-xl border border-[#0D9488] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0D9488] transition hover:bg-[#0D9488] hover:text-white"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_18px_50px_-28px_rgba(11,28,48,0.18)] sm:p-8"
      noValidate
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#0B1C30]">Project Specification</h2>
          <p className="mt-0.5 text-[13.5px] text-[#64748B]">
            Fields marked * are required for an accurate quote.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDFA] px-3 py-1 font-mono text-[11px] font-semibold text-[#0F766E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
          SLA: {SITE.slaLabel}
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={labelCls}>
            Your Name *
          </label>
          <input
            id="f-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Alex Morgan"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-company" className={labelCls}>
            Company / Research Agency *
          </label>
          <input
            id="f-company"
            type="text"
            required
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="Northstar Insights"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-email" className={labelCls}>
            Work Email *
          </label>
          <input
            id="f-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="alex@company.com"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-country" className={labelCls}>
            Target Countries / Regions *
          </label>
          <input
            id="f-country"
            type="text"
            required
            value={form.country}
            onChange={(e) => update("country", e.target.value)}
            placeholder="e.g. US, UK, Germany, Singapore"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-sampleType" className={labelCls}>
            Sample Type *
          </label>
          <select
            id="f-sampleType"
            value={form.sampleType}
            onChange={(e) => update("sampleType", e.target.value)}
            className={inputCls}
          >
            {SAMPLE_TYPES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="f-methodology" className={labelCls}>
            Methodology
          </label>
          <select
            id="f-methodology"
            value={form.methodology}
            onChange={(e) => update("methodology", e.target.value)}
            className={inputCls}
          >
            {METHODOLOGIES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="f-completes" className={labelCls}>
              Target Completes (n) *
            </label>
            <input
              id="f-completes"
              type="text"
              required
              value={form.completes}
              onChange={(e) => update("completes", e.target.value)}
              placeholder="e.g. 300 (max 1,000)"
              className={`${inputCls} font-mono tabular-nums`}
            />
          </div>

          <div>
            <label htmlFor="f-loi" className={labelCls}>
              Est. LOI (Minutes)
            </label>
            <input
              id="f-loi"
              type="text"
              value={form.loi}
              onChange={(e) => update("loi", e.target.value)}
              placeholder="e.g. 12–15"
              className={`${inputCls} font-mono tabular-nums`}
            />
          </div>

          <div>
            <label htmlFor="f-ir" className={labelCls}>
              Expected IR (%)
            </label>
            <input
              id="f-ir"
              type="text"
              value={form.ir}
              onChange={(e) => update("ir", e.target.value)}
              placeholder="e.g. 25–35%"
              className={`${inputCls} font-mono tabular-nums`}
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="f-audience" className={labelCls}>
            Audience Definition, Quotas &amp; Screening Notes
          </label>
          <textarea
            id="f-audience"
            rows={4}
            value={form.audience}
            onChange={(e) => update("audience", e.target.value)}
            placeholder="Describe job titles, company sizes, consumer demographics, language needs, hard/soft quotas, or pilot wave goals..."
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-timeline" className={labelCls}>
            Target Fieldwork Timeline
          </label>
          <select
            id="f-timeline"
            value={form.timeline}
            onChange={(e) => update("timeline", e.target.value)}
            className={inputCls}
          >
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="f-surveyLink" className={labelCls}>
            Test Survey Link (Optional)
          </label>
          <input
            id="f-surveyLink"
            type="url"
            value={form.surveyLink}
            onChange={(e) => update("surveyLink", e.target.value)}
            placeholder="https://..."
            className={inputCls}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-[#F1F5F9] pt-6 sm:flex-row sm:items-center">
        <p className="text-[12.5px] text-[#64748B]">
          No minimum spend. Honest feasibility &amp; transparent CPI returned to your inbox.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(13,148,136,0.7)] transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Request...
            </>
          ) : (
            <>
              Request Feasibility &amp; CPI
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
