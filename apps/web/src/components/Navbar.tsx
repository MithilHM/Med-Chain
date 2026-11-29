"use client";

import React from "react";
import Link from "next/link";
import { HeartPulse, Database, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Drawer Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button
            id="medchain-nav-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => window.dispatchEvent(new Event("medchain-toggle-sidebar"))}
            className="md:hidden p-2 -ml-2 rounded-md text-slate-600 hover:bg-slate-100"
          >
            <Menu className="w-5 h-5" />
          </button>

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
            Live Multi-Store Engine
          </span>
        </div>

        {/* Right: Architecture Badge */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700">
            <Database className="w-3.5 h-3.5 text-brand-600" />
            <span>BCNF • ACID</span>
          </span>
        </div>
      </div>
    </header>
  );
}
