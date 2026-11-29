"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CheckSquare,
  Database,
  FileText,
  FlaskConical,
  KeyRound,
  LayoutDashboard,
  Lock,
  Network,
  Receipt,
  ScrollText,
  ServerCog,
  Share2,
  UserCog,
  Users,
  X,
  Stethoscope,
  DollarSign,
} from "lucide-react";

type NavItem = { label: string; href: string; icon: React.ComponentType<{ className?: string }>; badge?: string };

const SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: "System Overview",
    items: [{ label: "Dashboard", href: "/", icon: LayoutDashboard }],
  },
  {
    title: "Core Role Views",
    items: [
      { label: "Patient View", href: "/patients", icon: Users, badge: "Self-Inspect" },
      { label: "Hospital Admin", href: "/admin", icon: ServerCog, badge: "Full DB" },
      { label: "Research View", href: "/research", icon: FlaskConical, badge: "Cohorts" },
      { label: "Insurance View", href: "/insurance", icon: DollarSign, badge: "Adjudicate" },
    ],
  },
  {
    title: "Clinical & Document Vault",
    items: [
      { label: "Clinical Notes (MongoDB)", href: "/documents", icon: FileText },
      { label: "Consent Center", href: "/consent", icon: KeyRound },
      { label: "Cryptographic Integrity", href: "/integrity", icon: CheckSquare },
      { label: "Audit & Access Log", href: "/audit", icon: ScrollText },
    ],
  },
  {
    title: "Advanced Data Intelligence",
    items: [
      { label: "K-Means Cohorts", href: "/cohorts", icon: Network },
      { label: "Disease-Drug Graph (Neo4j)", href: "/graph", icon: Share2 },
      { label: "DBMS Query Showcase", href: "/admin/dbms", icon: Database },
      { label: "User Management", href: "/admin/users", icon: UserCog },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const toggle = () => setOpen((value) => !value);
    window.addEventListener("medchain-toggle-sidebar", toggle);
    return () => {
      window.removeEventListener("medchain-toggle-sidebar", toggle);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("medchain-sidebar-state", { detail: open }));
    if (open) {
      wasOpen.current = true;
      closeRef.current?.focus();
      const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      document.getElementById("medchain-nav-toggle")?.focus();
    }
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)));

  return (
    <>
      {open && <div aria-hidden="true" className="motion-fade-in fixed inset-0 z-50 bg-slate-900/40 md:hidden" onClick={() => setOpen(false)} />}
      <aside
        id="medchain-sidebar"
        className={`fixed inset-y-0 left-0 z-50 md:sticky md:top-16 md:z-auto md:h-[calc(100vh-4rem)] w-64 shrink-0 bg-white border-r border-slate-200 flex flex-col
          duration-300 ease-drawer md:transform-none md:visible
          ${open
            ? "transition-transform translate-x-0 visible shadow-xl md:shadow-none"
            : "transition-[transform,visibility] -translate-x-full invisible md:translate-x-0"}`}
      >
        <div className="md:hidden h-16 px-4 flex items-center justify-between border-b border-slate-200">
          <span className="text-sm font-semibold text-slate-900">Menu</span>
          <button ref={closeRef} type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="p-2 rounded-md text-slate-500 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Main">
          {SECTIONS.map((section) => (
            <div key={section.title} className="space-y-1">
              <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {section.title}
              </div>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;
                  return (
                    <li key={item.label + item.href}>
                      <Link
                        href={item.href}
                        className={`group flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          active
                            ? "bg-brand-50 text-brand-700 font-semibold border-l-2 border-brand-600 rounded-l-none"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={`w-4 h-4 shrink-0 ${active ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"}`} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${active ? "bg-brand-100 text-brand-800" : "bg-slate-100 text-slate-500"}`}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
