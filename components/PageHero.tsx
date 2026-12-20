import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OceanBackground } from "./OceanBackground";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  actions?: React.ReactNode;
  metrics?: Array<{ label: string; value: string }>;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  actions,
  metrics,
}: PageHeroProps) {
  return (
    <section className="ocean-hero-surface relative overflow-hidden border-b border-[#1A365D]/60 py-16 text-white sm:py-20 lg:py-24">
      <OceanBackground variant="section" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
          <Link href="/" className="transition hover:text-[#4FD1C5]">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-500" />
          <span className="text-[#4FD1C5]">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4FD1C5]/25 bg-[#0D9488]/15 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#4FD1C5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4FD1C5]" />
            {eyebrow}
          </div>
          <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-slate-300 sm:text-[17.5px]">
            {description}
          </p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>

        {metrics && metrics.length > 0 && (
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="bg-[#0B1C30]/80 px-5 py-4 backdrop-blur-sm">
                <div className="font-mono text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl">
                  {m.value}
                </div>
                <div className="mt-1 text-[12.5px] text-slate-400">{m.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
