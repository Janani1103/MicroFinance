"use client";

import React, { useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const salaryBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Salary Hub", href: "/admin/modules/salary-commission", icon: "🏅" },
  { label: "Salaries", href: "/admin/salary", icon: "💰" },
  { label: "Payroll", href: "/admin/salary/payroll", icon: "🧮" },
  { label: "Payslips", href: "/admin/salary/payslips", icon: "📄" },
];

export default function CommissionSettingsPage() {
  const [eligibleAmount, setEligibleAmount] = useState(100000);
  const [rate, setRate] = useState(2);

  const calculatedCommission = Math.round((eligibleAmount * rate) / 100);

  return (
    <DashboardShell
      title="Commission Settings & Calculator"
      subtitle="Configure commission methods & preview calculations"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={salaryBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Salary & Commission", href: "/admin/modules/salary-commission" },
        { label: "Commission Settings" },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Commission Methods */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Method 1 – Percentage Based", value: "2%", desc: "Percentage of eligible collected amount (e.g. Rs. 100,000 × 2% = Rs. 2,000)" },
            { title: "Method 2 – Fixed Per Collection", value: "Rs. 50", desc: "Fixed commission per eligible collection receipt" },
            { title: "Method 3 – Target Based", value: "Rs. 5,000", desc: "Bonus upon achieving monthly collection target" },
            { title: "Method 4 – Performance Based", value: "Tiered", desc: "Based on collection efficiency & verified handovers" },
          ].map((m) => (
            <div key={m.title} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-deep-green">{m.title}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">{m.value}</span>
              </div>
              <p className="text-xs text-slate-500">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Commission Calculator */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs space-y-4">
          <h3 className="text-base font-bold text-deep-green">Commission Calculator</h3>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">
              Eligible Collection Amount (Rs.)
            </label>
            <input
              type="number"
              value={eligibleAmount}
              onChange={(e) => setEligibleAmount(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold"
            />
          </div>
          <div>
            <div className="flex justify-between font-semibold text-slate-600 mb-1">
              <span>Commission Rate</span>
              <span className="text-deep-green font-bold">{rate}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-primary-green"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>0%</span>
              <span>10%</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <span className="font-semibold text-deep-green">Calculated Commission</span>
            <span className="text-lg font-extrabold text-deep-green">
              Rs. {calculatedCommission.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
