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

export default function SalaryPaymentsPage() {
  const [paid, setPaid] = useState(false);

  return (
    <DashboardShell
      title="Salary Payments"
      subtitle="Authorize salary disbursements & update finance expenses"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={salaryBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Salary & Commission", href: "/admin/modules/salary-commission" },
        { label: "Salary Payments" },
      ]}
    >
      {paid ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-xs max-w-xl mx-auto">
          <div className="text-4xl mb-3">💸</div>
          <h2 className="text-xl font-extrabold text-deep-green">Salary Paid Successfully!</h2>
          <p className="text-sm text-slate-600 mt-1">
            Payment <strong>PAY-001</strong> (Rs. 36,000) recorded and synced to Finance Management expenses.
          </p>
          <Link href="/admin/salary/payslips" className="inline-block mt-5 px-5 py-2 rounded-xl bg-primary-green text-white text-xs font-semibold">
            View Payslip →
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPaid(true);
          }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"
        >
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Payroll ID</label>
            <input type="text" value="PR-2026-11-001" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold" />
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Employee</label>
            <input type="text" value="EMP-001 · Employee A" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200" />
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Net Salary (Rs.)</label>
            <input type="number" defaultValue={36000} readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold" />
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Payment Date</label>
            <input type="date" required className="w-full px-3 py-2 rounded-xl border border-slate-200" />
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Payment Method</label>
            <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option>Bank Transfer</option>
              <option>Cash</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Transaction Reference</label>
            <input type="text" defaultValue="PAY-001" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
          </div>
          <div className="sm:col-span-2 flex justify-end pt-2">
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold">
              Confirm & Pay Salary
            </button>
          </div>
        </form>
      )}
    </DashboardShell>
  );
}
