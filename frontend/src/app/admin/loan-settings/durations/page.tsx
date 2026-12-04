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

const durations = [
  { name: "30 Days", days: 30, frequency: "Daily", range: "Rs. 5,000 – 50,000", status: "Active" },
  { name: "45 Days", days: 45, frequency: "Daily", range: "Rs. 10,000 – 75,000", status: "Active" },
  { name: "60 Days", days: 60, frequency: "Daily / Weekly", range: "Rs. 10,000 – 100,000", status: "Active" },
  { name: "90 Days", days: 90, frequency: "Daily / Weekly / Monthly", range: "Rs. 25,000 – 250,000", status: "Active" },
  { name: "120 Days", days: 120, frequency: "Weekly / Monthly", range: "Rs. 50,000 – 300,000", status: "Active" },
  { name: "180 Days", days: 180, frequency: "Monthly", range: "Rs. 50,000 – 500,000", status: "Active" },
  { name: "365 Days", days: 365, frequency: "Monthly", range: "Rs. 100,000 – 500,000", status: "Active" },
];

export default function LoanDurationsPage() {
  return (
    <DashboardShell
      title="Loan Duration Settings"
      subtitle="Configure standard and custom loan durations"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={settingsBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Settings", href: "/admin/modules/loan-settings" },
        { label: "Loan Duration" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
              <th className="py-3 px-4">Duration Name</th>
              <th className="py-3 px-4">Days</th>
              <th className="py-3 px-4">Repayment Frequency</th>
              <th className="py-3 px-4">Amount Range</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {durations.map((d) => (
              <tr key={d.name}>
                <td className="py-3 px-4 font-bold text-deep-green">{d.name}</td>
                <td className="py-3 px-4">{d.days}</td>
                <td className="py-3 px-4">{d.frequency}</td>
                <td className="py-3 px-4">{d.range}</td>
                <td className="py-3 px-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">{d.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
