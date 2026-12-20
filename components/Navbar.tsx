"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Briefcase,
  Users,
  Globe2,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_LINKS, NAV_SOLUTIONS, SITE } from "@/lib/site";

const SOLUTION_ICONS = [Briefcase, Users, Globe2];

export function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isSolutionActive = NAV_SOLUTIONS.some((item) => pathname === item.href);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E2E8F0] bg-white/92 shadow-[0_6px_28px_-14px_rgba(11,28,48,0.18)] backdrop-blur-xl"
          : "border-b border-[#E2E8F0]/80 bg-white/85 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
          aria-label={`${SITE.name} Home`}
        >
          <BrandLogo variant="default" />
        </Link>

        {/* Desktop inline navigation — no pill capsule */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-medium transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                isSolutionActive || dropdownOpen
                  ? "text-[#0D9488]"
                  : "text-[#0B1C30]/80 hover:text-[#0B1C30]"
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-[#0D9488]" : "text-[#64748B]"
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  role="menu"
                  aria-label="Solutions menu"
                  className="absolute left-0 top-full w-[540px] pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-20px_rgba(11,28,48,0.25)]">
                    <div className="grid grid-cols-1 divide-y divide-[#F1F5F9] p-2">
                      {NAV_SOLUTIONS.map((item, idx) => {
                        const Icon = SOLUTION_ICONS[idx] || Globe2;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            className={`group flex items-start gap-4 rounded-xl p-3.5 transition-colors ${
                              active ? "bg-[#F0FDFA]" : "hover:bg-[#F8FAFC]"
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                active
                                  ? "border-[#0D9488]/30 bg-[#0D9488] text-white"
                                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1C30] group-hover:border-[#0D9488]/40 group-hover:text-[#0D9488]"
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[14px] font-semibold text-[#0B1C30] group-hover:text-[#0D9488]">
                                  {item.title}
                                </span>
                                <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#475569]">
                                  {item.badge}
                                </span>
                              </div>
                              <p className="mt-1 text-[13px] leading-relaxed text-[#475569]">
                                {item.description}
                              </p>
                              <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-[#0D9488]">
                                {item.stats}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#0B1C30] px-5 py-3 text-white">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4FD1C5]">
                          {SITE.slaLabel} Response SLA
                        </span>
                        <p className="text-[12.5px] text-slate-300">
                          Pilot waves welcomed · Zero minimum spend
                        </p>
                      </div>
                      <Link
                        href="/feasibility"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#0F766E]"
                      >
                        Get Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-[14px] font-medium transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  active
                    ? "text-[#0D9488]"
                    : "text-[#0B1C30]/80 hover:text-[#0B1C30]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-[#0D9488]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action buttons */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/vendors"
            className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0B1C30] transition hover:border-[#0B1C30] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
          >
            For Vendors
          </Link>
          <Link
            href="/feasibility"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1C30] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(11,28,48,0.55)] transition hover:bg-[#0D9488] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
          >
            Request Feasibility
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0B1C30] transition hover:bg-[#F1F5F9] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
          >
            <div className="max-h-[calc(100vh-70px)] overflow-y-auto px-4 pb-6 pt-4">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <button
                  type="button"
                  onClick={() => setMobileSolutionsOpen((v) => !v)}
                  aria-expanded={mobileSolutionsOpen}
                  className="flex w-full items-center justify-between px-3 py-2 text-[13px] font-mono font-semibold uppercase tracking-wider text-[#0B1C30]"
                >
                  Solutions
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSolutionsOpen ? "rotate-180 text-[#0D9488]" : ""
                    }`}
                  />
                </button>
                {mobileSolutionsOpen && (
                  <div className="mt-1 space-y-1">
                    {NAV_SOLUTIONS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#0B1C30] hover:bg-white"
                      >
                        <span>{item.title}</span>
                        <span className="font-mono text-[10px] text-[#0D9488]">
                          {item.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-3 divide-y divide-[#F1F5F9]">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-2 py-3 text-[15px] font-medium ${
                      pathname === link.href ? "text-[#0D9488]" : "text-[#0B1C30]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/join-panel"
                  className="block px-2 py-3 text-[15px] font-medium text-[#0B1C30]"
                >
                  Join Panel
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  href="/vendors"
                  className="flex items-center justify-center rounded-lg border border-[#CBD5E1] px-4 py-3 text-[14px] font-semibold text-[#0B1C30]"
                >
                  For Vendors
                </Link>
                <Link
                  href="/feasibility"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#0D9488] px-4 py-3 text-[14px] font-semibold text-white"
                >
                  Request Feasibility
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
