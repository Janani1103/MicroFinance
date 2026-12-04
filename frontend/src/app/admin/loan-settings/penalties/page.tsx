"use client";

import React from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const settingsBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Settings Hub", href: "/admin/modules/loan-settings", icon: "📋" },
  { label: "Products", href: "/admin/loan-products", icon: "📦" },
  { label: "Interest", href: "/admin/interest-settings", icon: "📈" },
  { label: "Rules", href: "/admin/loan-settings/calculation-rules", icon: "⚙️" },
];

export default function ArrearsPenaltiesPage() {
  return (
    <DashboardShell
      title="Arrears & Penalties"
      subtitle="Configure grace period, arrears interest & penalty rules"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={settingsBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Settings", href: "/admin/modules/loan-settings" },
        { label: "Arrears & Penalties" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl space-y-4 text-xs">
        <h2 className="text-base font-bold text-deep-green">Overdue & Penalty Configuration</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="block font-semibold text-slate-600 mb-1">Grace Period (Days)</label><input type="number" defaultValue={3} className="w-full px-3 py-2 rounded-xl border border-slate-200" /></div>
          <div><label className="block font-semibold text-slate-600 mb-1">Daily Arrears Rate (%)</label><input type="number" step="0.01" defaultValue={0.1} className="w-full px-3 py-2 rounded-xl border border-slate-200" /></div>
          <div><label className="block font-semibold text-slate-600 mb-1">Penalty Type</label><select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"><option>Fixed Penalty (Rs. 100)</option><option>Percentage</option></select></div>
          <div><label className="block font-semibold text-slate-600 mb-1">Waiver Permission</label><select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"><option>Admin Only</option><option>Manager & Admin</option></select></div>
        </div>
        <p className="text-[11px] text-slate-500">
          Note: Normal loan interest and arrears interest are calculated separately with date-based idempotency to prevent duplicate charges.
        </p>
      </div>
    </DashboardShell>
  );
}
