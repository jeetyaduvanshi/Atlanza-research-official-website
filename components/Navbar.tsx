"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Briefcase,
  Users,
  Layers,
  Waves,
  Globe2,
  Compass,
  Handshake,
  UserPlus,
  Mail,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE } from "@/lib/site";

const AUDIENCE_ITEMS = [
  {
    title: "B2B Panels",
    href: "/b2b",
    desc: "C-suite, ITDMs, healthcare, finance & SMB roles.",
    icon: Briefcase,
  },
  {
    title: "Consumer Panels",
    href: "/consumer",
    desc: "Nat-rep Gen-Pop, parents, shoppers & niche cohorts.",
    icon: Users,
  },
  {
    title: "Capabilities",
    href: "/capabilities",
    desc: "Methodologies, redirects & multi-wave setups.",
    icon: Layers,
  },
  {
    title: "Pilot Waves",
    href: "/feasibility?type=Pilot+Wave",
    desc: "Test n=25–100 with zero minimum spend.",
    icon: Waves,
  },
] as const;

const REGION_SHORTCUTS = ["Americas", "Europe", "APAC", "MEA"] as const;

const COMPANY_ITEMS = [
  { title: "About Atlanza", href: "/about", desc: "Mission, desk model & principles.", icon: Compass },
  { title: "Sample Vendors", href: "/vendors", desc: "4-step supply partner onboarding.", icon: Handshake },
  { title: "Join Our Panel", href: "/join-panel", desc: "Participate in paid global studies.", icon: UserPlus },
  { title: "Contact Desk", href: "/contact", desc: "Direct lanes to our PM team.", icon: Mail },
] as const;

const TOP_LINKS = [
  { label: "Markets", href: "/global-reach" },
  { label: "Integrity", href: "/quality" },
  { label: "Guides", href: "/resources" },
] as const;

type MenuKey = "audiences" | "company" | null;

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isAudiencesActive = ["/b2b", "/consumer", "/capabilities"].includes(pathname);
  const isCompanyActive = ["/about", "/vendors", "/join-panel", "/contact"].includes(pathname);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#7DD3FC]/20 bg-[#02050A]/94 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "border-b border-white/[0.08] bg-[#02050A]/80 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          aria-label={`${SITE.name} Home`}
          className="flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop navigation — distinct horizontal oceanic architecture */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {/* Audiences 2-column mega panel */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("audiences")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === "audiences" ? null : "audiences"))}
              aria-expanded={openMenu === "audiences"}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                isAudiencesActive || openMenu === "audiences"
                  ? "text-[#67E8F9]"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              Audiences
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === "audiences" ? "rotate-180 text-[#22D3EE]" : "text-slate-400"
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "audiences" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  role="menu"
                  aria-label="Audiences menu"
                  className="absolute left-0 top-full w-[640px] pt-3"
                >
                  <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-[#38BDF8]/30 bg-[#061A31]/98 shadow-[0_28px_70px_-18px_rgba(2,132,199,0.5)] backdrop-blur-xl">
                    {/* Left 2x2 grid */}
                    <div className="col-span-8 grid grid-cols-2 gap-1.5 p-3">
                      {AUDIENCE_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            role="menuitem"
                            className={`group rounded-xl border p-3.5 transition-all ${
                              active
                                ? "border-[#38BDF8]/50 bg-[#0284C7]/20"
                                : "border-transparent hover:border-[#38BDF8]/30 hover:bg-white/[0.05]"
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/25 text-[#67E8F9] ring-1 ring-[#38BDF8]/30 group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="text-[13.5px] font-semibold text-white">
                                {item.title}
                              </span>
                            </div>
                            <p className="mt-2 text-[12px] leading-relaxed text-slate-300/85">
                              {item.desc}
                            </p>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Right quick-region oceanic sidebar */}
                    <div className="col-span-4 flex flex-col justify-between border-l border-white/10 bg-gradient-to-b from-[#092746] to-[#05182E] p-4">
                      <div>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC]">
                          <Globe2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                          Quick Region Quote
                        </div>
                        <div className="mt-3 space-y-1.5">
                          {REGION_SHORTCUTS.map((region) => (
                            <Link
                              key={region}
                              href={`/feasibility?region=${encodeURIComponent(region)}`}
                              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-slate-100 transition hover:border-[#67E8F9]/60 hover:bg-[#0284C7]/25 hover:text-white"
                            >
                              <span>{region}</span>
                              <ArrowUpRight className="h-3 w-3 text-[#22D3EE]" />
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-wider text-[#7DD3FC]">
                        &lt; 45m Feasibility SLA
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Direct crisp links */}
          {TOP_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  active ? "text-[#67E8F9]" : "text-slate-200 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute bottom-0.5 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF]"
                  />
                )}
              </Link>
            );
          })}

          {/* Company dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("company")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === "company" ? null : "company"))}
              aria-expanded={openMenu === "company"}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                isCompanyActive || openMenu === "company"
                  ? "text-[#67E8F9]"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              Company
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === "company" ? "rotate-180 text-[#22D3EE]" : "text-slate-400"
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "company" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  role="menu"
                  aria-label="Company menu"
                  className="absolute right-0 top-full w-[320px] pt-3"
                >
                  <div className="space-y-1 rounded-2xl border border-[#38BDF8]/30 bg-[#061A31]/98 p-2 shadow-[0_28px_70px_-18px_rgba(2,132,199,0.5)] backdrop-blur-xl">
                    {COMPANY_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className={`group flex items-start gap-3 rounded-xl p-3 transition ${
                            active
                              ? "bg-[#0284C7]/25 text-white"
                              : "hover:bg-white/[0.06]"
                          }`}
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/20 text-[#67E8F9] ring-1 ring-[#38BDF8]/25 group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="text-[13.5px] font-semibold text-white">
                              {item.title}
                            </div>
                            <div className="mt-0.5 text-[12px] text-slate-300/80">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right actions — crisp oceanic pairing */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="px-2 py-2 text-[13.5px] font-medium text-slate-200 transition hover:text-[#67E8F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-lg"
          >
            Contact
          </Link>
          <Link
            href="/feasibility"
            className="btn-ocean-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13.5px] font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
          >
            Get Feasibility
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-white/[0.05] text-white transition hover:border-[#67E8F9] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile oceanic drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#38BDF8]/20 bg-[#041326] lg:hidden"
          >
            <div className="max-h-[calc(100vh-72px)] overflow-y-auto px-4 pb-6 pt-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
                Audiences &amp; Capabilities
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {AUDIENCE_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[14px] font-medium text-white hover:border-[#38BDF8]/50"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {TOP_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-1 py-3 text-[15px] font-medium ${
                      pathname === link.href ? "text-[#67E8F9]" : "text-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
                Company
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {COMPANY_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[13.5px] font-medium text-slate-200 hover:border-[#38BDF8]/40 hover:text-white"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/feasibility"
                  className="btn-ocean-primary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14.5px] font-bold"
                >
                  Get Feasibility
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
