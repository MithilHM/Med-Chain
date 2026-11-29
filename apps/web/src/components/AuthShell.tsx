"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

const DEFAULT_USER = {
  id: "admin-system-id",
  email: "admin@medchain.local",
  role: "admin",
  is_active: true,
  demo_mode: true,
};

export default function AuthShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Automatically guarantee an active user session in localStorage if absent
    if (typeof window !== "undefined") {
      try {
        const stored = window.localStorage.getItem("medchain_user");
        if (!stored) {
          window.localStorage.setItem("medchain_user", JSON.stringify(DEFAULT_USER));
          window.dispatchEvent(new Event("medchain-user-context-changed"));
        }
      } catch {
        // Fallback for storage errors
      }
    }
  }, []);

  return (
    <div className="flex flex-1 min-h-0">
      <Sidebar />
      <main className="flex-1 min-w-0 px-4 py-6 md:px-8 md:py-8">
        <div className="max-w-7xl mx-auto space-y-6">{children}</div>
        <footer className="max-w-7xl mx-auto mt-12 pt-4 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap gap-x-4 gap-y-1">
          <span>MedChain Health · Enterprise DBMS Mode</span>
          <span>Role views accessible directly via navigation tabs.</span>
          <span>Every access is auditable across multi-store databases.</span>
        </footer>
      </main>
    </div>
  );
}
