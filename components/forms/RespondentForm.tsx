"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";

const AGE_GROUPS = ["18–24", "25–34", "35–44", "45–54", "55–64", "65+"];
const EMPLOYMENT_OPTIONS = [
  "Full-time employed",
  "Part-time employed",
  "Self-employed / Founder",
  "Student",
  "Homemaker",
  "Retired",
  "Between opportunities",
];
const EDUCATION_OPTIONS = [
  "High school / Secondary",
  "Some college / Diploma",
  "Bachelor's degree",
  "Master's / MBA",
  "Doctorate / Professional",
];
const INTEREST_TAGS = [
  "Technology & AI",
  "Finance & Banking",
  "Healthcare & Wellness",
  "Travel & Hospitality",
  "Automotive & EV",
  "Retail & Fashion",
  "Gaming & Media",
  "B2B Software",
  "Parenting & Family",
  "Sustainability",
];

const inputCls =
  "mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-[14px] text-[#0B1C30] placeholder:text-[#94A3B8] transition focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20";
const labelCls = "block text-[13px] font-semibold text-[#0B1C30]";

export function RespondentForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    languages: "English",
    gender: "",
    ageGroup: "25–34",
    country: "",
    city: "",
    employmentStatus: "Full-time employed",
    education: "Bachelor's degree",
    industry: "",
    jobTitle: "",
    companySize: "",
    householdIncome: "",
    interests: [] as string[],
    referral: "",
    marketingConsent: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ message: string; referenceId: string } | null>(null);

  const toggleInterest = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(tag)
        ? prev.interests.filter((x) => x !== tag)
        : [...prev.interests, tag],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/respondent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to complete registration.");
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
          MEMBER ID: {success.referenceId}
        </span>
        <h3 className="mt-3 text-2xl font-bold text-[#0B1C30]">Welcome to Atlanza Panel</h3>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#475569]">
          {success.message}
        </p>
        <button
          type="button"
          onClick={() => setSuccess(null)}
          className="mt-6 rounded-xl border border-[#0D9488] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0D9488] hover:bg-[#0D9488] hover:text-white transition"
        >
          Register Another Member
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
        <h2 className="text-xl font-bold text-[#0B1C30]">Panel Member Profile</h2>
        <p className="mt-0.5 text-[13.5px] text-[#64748B]">
          Accurate details ensure we invite you only to relevant paid studies.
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
          <label htmlFor="r-name" className={labelCls}>Full Name *</label>
          <input id="r-name" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Samira Khan" className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-email" className={labelCls}>Email Address *</label>
          <input id="r-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-phone" className={labelCls}>Phone (Optional)</label>
          <input id="r-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+..." className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-lang" className={labelCls}>Languages Spoken</label>
          <input id="r-lang" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} placeholder="English, Spanish..." className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-gender" className={labelCls}>Gender</label>
          <select id="r-gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className={inputCls}>
            <option value="">Prefer not to say</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Self-describe">Self-describe</option>
          </select>
        </div>
        <div>
          <label htmlFor="r-age" className={labelCls}>Age Group *</label>
          <select id="r-age" value={form.ageGroup} onChange={(e) => setForm({ ...form, ageGroup: e.target.value })} className={inputCls}>
            {AGE_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="r-country" className={labelCls}>Country *</label>
          <input id="r-country" required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="e.g. United Kingdom" className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-city" className={labelCls}>City / State</label>
          <input id="r-city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Manchester" className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-emp" className={labelCls}>Employment Status</label>
          <select id="r-emp" value={form.employmentStatus} onChange={(e) => setForm({ ...form, employmentStatus: e.target.value })} className={inputCls}>
            {EMPLOYMENT_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="r-edu" className={labelCls}>Education Level</label>
          <select id="r-edu" value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} className={inputCls}>
            {EDUCATION_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="r-ind" className={labelCls}>Industry (if employed)</label>
          <input id="r-ind" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} placeholder="e.g. SaaS, Healthcare, Retail" className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-job" className={labelCls}>Job Title (if employed)</label>
          <input id="r-job" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} placeholder="e.g. Product Manager" className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-size" className={labelCls}>Company Size</label>
          <select id="r-size" value={form.companySize} onChange={(e) => setForm({ ...form, companySize: e.target.value })} className={inputCls}>
            <option value="">Select size</option>
            <option value="1–10">1–10 employees</option>
            <option value="11–50">11–50 employees</option>
            <option value="51–250">51–250 employees</option>
            <option value="251–1,000">251–1,000 employees</option>
            <option value="1,000+">1,000+ employees</option>
          </select>
        </div>
        <div>
          <label htmlFor="r-inc" className={labelCls}>Annual Household Income (Optional)</label>
          <select id="r-inc" value={form.householdIncome} onChange={(e) => setForm({ ...form, householdIncome: e.target.value })} className={inputCls}>
            <option value="">Prefer not to say</option>
            <option value="Under $35k">Under $35,000</option>
            <option value="$35k–$75k">$35,000 – $75,000</option>
            <option value="$75k–$125k">$75,000 – $125,000</option>
            <option value="$125k–$200k">$125,000 – $200,000</option>
            <option value="$200k+">$200,000+</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className={labelCls}>Topics &amp; Interests</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {INTEREST_TAGS.map((tag) => {
              const active = form.interests.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleInterest(tag)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition ${
                    active
                      ? "border-[#0D9488] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0D9488]/40"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="r-ref" className={labelCls}>How did you hear about us? (Optional)</label>
          <input id="r-ref" value={form.referral} onChange={(e) => setForm({ ...form, referral: e.target.value })} placeholder="Search, LinkedIn, colleague referral..." className={inputCls} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <input
              type="checkbox"
              checked={form.marketingConsent}
              onChange={(e) => setForm({ ...form, marketingConsent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#0D9488] focus:ring-[#0D9488]"
            />
            <span className="text-[13px] leading-relaxed text-[#475569]">
              I consent to join the Atlanza Research &amp; Analytics panel and receive occasional paid survey invitations by email. I understand I may unsubscribe or request data removal at any time. *
            </span>
          </label>
        </div>
      </div>

      <div className="mt-7 flex justify-end border-t border-[#F1F5F9] pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Registering...
            </>
          ) : (
            <>
              Join Research Panel
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
