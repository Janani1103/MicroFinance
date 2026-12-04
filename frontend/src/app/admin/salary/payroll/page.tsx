"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const salaryBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Salary Hub", href: "/admin/modules/salary-commission", icon: "🏅" },
  { label: "Salaries", href: "/admin/salary", icon: "💰" },
  { label: "Payroll", href: "/admin/salary/payroll", icon: "🧮" },
  { label: "Payslips", href: "/admin/salary/payslips", icon: "📄" },
];

export default function PayrollProcessingPage() {
  const [basic, setBasic] = useState(30000);
  const [commission, setCommission] = useState(5000);
  const [allowances, setAllowances] = useState(2000);
  const [bonus, setBonus] = useState(1000);
  const [deductions, setDeductions] = useState(2000);

  const gross = basic + commission + allowances + bonus;
  const net = Math.max(0, gross - deductions);

  return (
    <DashboardShell
      title="Payroll Processing"
      subtitle="Calculate monthly salary, allowances, bonuses & deductions"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={salaryBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Salary & Commission", href: "/admin/modules/salary-commission" },
        { label: "Payroll Processing" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl text-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-deep-green">EMP-001 – Monthly Payroll</h2>
            <p className="text-slate-500">Employee A · November 2026</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-deep-green font-bold">
            Net Payable: Rs. {net.toLocaleString()}
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Basic Salary</span>
            <input type="number" value={basic} onChange={(e) => setBasic(Number(e.target.value) || 0)} className="w-32 px-2.5 py-1 rounded-lg border border-slate-200 text-right font-semibold" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Collection Commission</span>
            <input type="number" value={commission} onChange={(e) => setCommission(Number(e.target.value) || 0)} className="w-32 px-2.5 py-1 rounded-lg border border-slate-200 text-right font-semibold" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Allowances (Transport / Fuel / Meal)</span>
            <input type="number" value={allowances} onChange={(e) => setAllowances(Number(e.target.value) || 0)} className="w-32 px-2.5 py-1 rounded-lg border border-slate-200 text-right font-semibold" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Performance Bonus</span>
            <input type="number" value={bonus} onChange={(e) => setBonus(Number(e.target.value) || 0)} className="w-32 px-2.5 py-1 rounded-lg border border-slate-200 text-right font-semibold" />
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-2 font-bold text-slate-800">
            <span>Gross Salary</span>
            <span>Rs. {gross.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-rose-600">Deductions (No-pay / Advance / Statutory)</span>
            <input type="number" value={deductions} onChange={(e) => setDeductions(Number(e.target.value) || 0)} className="w-32 px-2.5 py-1 rounded-lg border border-rose-200 text-right font-semibold text-rose-600" />
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-sm font-extrabold text-deep-green">
            <span>Net Salary</span>
            <span>Rs. {net.toLocaleString()}</span>
          </div>
        </div>

        <div className="pt-3 flex justify-end gap-3">
          <Link href="/admin/salary/payments" className="px-5 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold">
            Proceed to Salary Payment →
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}
