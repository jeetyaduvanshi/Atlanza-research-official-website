"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";

const SAMPLE_TYPE_OPTIONS = [
  "B2B Decision-Makers",
  "Consumer Gen-Pop",
  "Healthcare / HCP",
  "ITDM / Developers",
  "Niche / Low-IR",
  "Multi-Country River / Panel",
];

interface VendorState {
  companyName: string;
  contactName: string;
  jobTitle: string;
  email: string;
  phone: string;
  website: string;
  geographies: string;
  sampleTypes: string[];
  panelSize: string;
  methodology: string;
  consumerCpi: string;
  b2bCpi: string;
  qualityChecks: string;
  notes: string;
}

const inputCls =
  "mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] text-[#0B1C30] placeholder:text-[#94A3B8] transition focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20";
const labelCls = "block text-[13px] font-semibold text-[#0B1C30]";

export function VendorForm() {
  const [form, setForm] = useState<VendorState>({
    companyName: "",
    contactName: "",
    jobTitle: "",
    email: "",
    phone: "",
    website: "",
    geographies: "",
    sampleTypes: ["B2B Decision-Makers", "Consumer Gen-Pop"],
    panelSize: "",
    methodology: "Double opt-in online panel",
    consumerCpi: "",
    b2bCpi: "",
    qualityChecks: "",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ message: string; referenceId: string } | null>(null);

  const toggleSampleType = (item: string) => {
    setForm((prev) => ({
      ...prev,
      sampleTypes: prev.sampleTypes.includes(item)
        ? prev.sampleTypes.filter((x) => x !== item)
        : [...prev.sampleTypes, item],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/vendor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit application.");
      setSuccess({ message: data.message, referenceId: data.referenceId });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-[#0D9488]/30 bg-[#F0FDFA] p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0D9488] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <span className="mt-5 inline-block rounded-full border border-[#0D9488]/30 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-[#0F766E]">
          REF: {success.referenceId}
        </span>
        <h3 className="mt-3 text-2xl font-bold text-[#0B1C30]">Vendor Application Submitted</h3>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#475569]">
          {success.message}
        </p>
        <button
          type="button"
          onClick={() => setSuccess(null)}
          className="mt-6 rounded-xl border border-[#0D9488] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0D9488] hover:bg-[#0D9488] hover:text-white transition"
        >
          Submit Another Profile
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
      <div className="mb-6 border-b border-[#F1F5F9] pb-4">
        <h2 className="text-xl font-bold text-[#0B1C30]">Vendor Registration</h2>
        <p className="mt-0.5 text-[13.5px] text-[#64748B]">
          Share your sample footprint, quality protocol, and indicative CPI ranges.
        </p>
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
          <label htmlFor="v-company" className={labelCls}>Company Name *</label>
          <input id="v-company" required value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} placeholder="Apex Sample Group" className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-contact" className={labelCls}>Primary Contact Name *</label>
          <input id="v-contact" required value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} placeholder="Jordan Patel" className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-title" className={labelCls}>Job Title</label>
          <input id="v-title" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} placeholder="Head of Partnerships" className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-email" className={labelCls}>Business Email *</label>
          <input id="v-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="partners@company.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-phone" className={labelCls}>Phone / WhatsApp</label>
          <input id="v-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 ..." className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-website" className={labelCls}>Company Website</label>
          <input id="v-website" type="url" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://..." className={inputCls} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="v-geo" className={labelCls}>Geographies Covered *</label>
          <input id="v-geo" required value={form.geographies} onChange={(e) => setForm({ ...form, geographies: e.target.value })} placeholder="e.g. US, CA, UK, DE, FR, IN, AU, UAE..." className={inputCls} />
        </div>

        <div className="sm:col-span-2">
          <span className={labelCls}>Sample Types Offered</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {SAMPLE_TYPE_OPTIONS.map((item) => {
              const active = form.sampleTypes.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleSampleType(item)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition ${
                    active
                      ? "border-[#0D9488] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0D9488]/40"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="v-panel" className={labelCls}>Active Panel Size</label>
          <input id="v-panel" value={form.panelSize} onChange={(e) => setForm({ ...form, panelSize: e.target.value })} placeholder="e.g. 450,000 active monthly" className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-method" className={labelCls}>Recruitment Methodology</label>
          <input id="v-method" value={form.methodology} onChange={(e) => setForm({ ...form, methodology: e.target.value })} placeholder="Double opt-in, LinkedIn verified, API..." className={inputCls} />
        </div>
        <div>
          <label htmlFor="v-ccpi" className={labelCls}>Avg. Consumer CPI Range</label>
          <input id="v-ccpi" value={form.consumerCpi} onChange={(e) => setForm({ ...form, consumerCpi: e.target.value })} placeholder="e.g. $1.50 – $4.00" className={`${inputCls} font-mono`} />
        </div>
        <div>
          <label htmlFor="v-bcpi" className={labelCls}>Avg. B2B CPI Range</label>
          <input id="v-bcpi" value={form.b2bCpi} onChange={(e) => setForm({ ...form, b2bCpi: e.target.value })} placeholder="e.g. $12 – $45" className={`${inputCls} font-mono`} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="v-qa" className={labelCls}>Anti-Fraud &amp; Quality Checks</label>
          <textarea id="v-qa" rows={3} value={form.qualityChecks} onChange={(e) => setForm({ ...form, qualityChecks: e.target.value })} placeholder="Describe deduplication, VPN/proxy blocking, bot defense, and reconciliation policies..." className={inputCls} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="v-notes" className={labelCls}>Additional Notes / Panel Book Link</label>
          <textarea id="v-notes" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any niche strengths, certifications, or API docs..." className={inputCls} />
        </div>
      </div>

      <div className="mt-7 flex justify-end border-t border-[#F1F5F9] pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1C30] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#0D9488] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Vendor Application
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
