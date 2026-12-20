import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GlobalMarketsDirectory } from "@/components/GlobalMarketsDirectory";
import { GLOBAL_MARKETS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Global Reach — 50+ Markets",
  description:
    "Search and filter our 50+ active B2B and consumer survey sample markets across Americas, Europe, APAC, and MEA.",
};

export default function GlobalReachPage() {
  return (
    <div>
      <PageHero
        eyebrow="Global Sample Footprint"
        breadcrumb="Global Reach"
        title="50+ active markets connected under one PM desk."
        description="Search supported countries, check typical field windows, inspect B2B and consumer depth tiers, and jump directly to a region-specific feasibility quote."
        metrics={[
          { value: `${GLOBAL_MARKETS.length}`, label: "Listed Active Markets" },
          { value: "4", label: "Global Regions" },
          { value: "Native", label: "Local Languages" },
          { value: "24–96h", label: "Typical Field Window" },
        ]}
        actions={
          <Link
            href="/feasibility?type=Multi-Country"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#14B8A6]"
          >
            Quote Multi-Country Wave
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <GlobalMarketsDirectory />
    </div>
  );
}
