"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPulse, Database, Sparkles, Layers } from "lucide-react";

const ROLE_TABS = [
  { id: "dashboard", label: "Dashboard", href: "/" },
  { id: "patient", label: "Patient View", href: "/patients" },
  { id: "admin", label: "Hospital Admin", href: "/admin" },
  { id: "research", label: "Research View", href: "/research" },
  { id: "insurance", label: "Insurance View", href: "/insurance" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("/");

  useEffect(() => {
    setActiveTab(pathname);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center shadow-sm">
              <HeartPulse className="w-5 h-5 text-white" />
            </span>
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-base sm:text-[17px] font-bold tracking-tight text-slate-900">
                MedChain <span className="text-brand-600">Enterprise</span>
              </span>
              <span className="hidden sm:block text-xs text-slate-500 font-mono">DBMS Multi-Store Portal</span>
            </span>
          </Link>

          <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Direct Role Access
          </span>
        </div>

        {/* Center: Direct Role Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1">
          {ROLE_TABS.map((tab) => {
            const isCurrent = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isCurrent
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Architecture Badge */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700">
            <Database className="w-3.5 h-3.5 text-brand-600" />
            <span>BCNF • ACID</span>
          </span>
        </div>
      </div>
    </header>
  );
}
