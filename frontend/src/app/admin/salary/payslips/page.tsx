"use client";

import React from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const salaryBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Salary Hub", href: "/admin/modules/salary-commission", icon: "🏅" },
  { label: "Salaries", href: "/admin/salary", icon: "💰" },
  { label: "Payroll", href: "/admin/salary/payroll", icon: "🧮" },
  { label: "Payslips", href: "/admin/salary/payslips", icon: "📄" },
];

export default function PayslipsPage() {
  return (
    <DashboardShell
      title="Payslips"
      subtitle="View, print & download employee salary slips"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={salaryBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Salary & Commission", href: "/admin/modules/salary-commission" },
        { label: "Payslips" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs max-w-xl mx-auto text-xs space-y-5">
        <div className="flex items-start justify-between border-b border-slate-200 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary-green">
              MICROFINANCE MANAGEMENT SYSTEM
            </p>
            <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">SALARY SLIP</h2>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
            Paid · PAY-001
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-slate-600">
          <div>Employee: <strong className="text-slate-900">Employee A</strong></div>
          <div>Employee ID: <strong className="text-slate-900">EMP-001</strong></div>
          <div>Payroll Month: <strong className="text-slate-900">November 2026</strong></div>
        </div>

        <div className="border-t border-b border-slate-200 py-3 space-y-2">
          <div className="flex justify-between"><span>Basic Salary</span><span className="font-semibold">Rs. 30,000</span></div>
          <div className="flex justify-between"><span>Commission</span><span className="font-semibold">Rs. 5,000</span></div>
          <div className="flex justify-between"><span>Allowances</span><span className="font-semibold">Rs. 2,000</span></div>
          <div className="flex justify-between"><span>Bonus</span><span className="font-semibold">Rs. 1,000</span></div>
          <div className="flex justify-between font-bold text-slate-800 pt-1 border-t border-slate-100"><span>Total Earnings</span><span>Rs. 38,000</span></div>
          <div className="flex justify-between text-rose-600"><span>Deductions</span><span>- Rs. 2,000</span></div>
        </div>

        <div className="flex items-center justify-between text-base font-extrabold text-deep-green">
          <span>Net Salary</span>
          <span>Rs. 36,000</span>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold"
          >
            🖨️ Print / Download PDF
          </button>
        </div>
      </div>
    </DashboardShell>
  );
}
