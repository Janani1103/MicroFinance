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

export default function RepaymentSettingsPage() {
  return (
    <DashboardShell
      title="Repayment Settings"
      subtitle="Configure repayment frequencies, first payment date & grace period"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={settingsBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Settings", href: "/admin/modules/loan-settings" },
        { label: "Repayment Settings" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl space-y-4 text-xs">
        <h2 className="text-base font-bold text-deep-green">Repayment Schedule Rules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Repayment Frequency</label>
            <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Bi-weekly</option>
              <option>Monthly</option>
              <option>Custom Schedule</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">First Payment Date Rule</label>
            <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option>Next Day after Disbursement</option>
              <option>After Grace Period</option>
              <option>Fixed Day of Month</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Default Grace Period (Days)</label>
            <input type="number" defaultValue={3} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Final Installment Adjustment</label>
            <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option>Absorb rounding difference in final installment</option>
              <option>Round up all installments</option>
            </select>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
