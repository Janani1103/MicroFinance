"use client";

import React, { useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const loanBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Loan Hub", href: "/admin/modules/loan-management", icon: "💳" },
  { label: "Applications", href: "/admin/loans/applications", icon: "📝" },
  { label: "Approvals", href: "/admin/loans/approvals", icon: "✅" },
  { label: "Active Loans", href: "/admin/loans", icon: "📊" },
];

export default function LoanReschedulingPage() {
  const [saved, setSaved] = useState(false);

  return (
    <DashboardShell
      title="Loan Rescheduling"
      subtitle="Extend loan period, adjust installments & log Admin approval"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={loanBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Management", href: "/admin/modules/loan-management" },
        { label: "Loan Rescheduling" },
      ]}
    >
      {saved ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-xs max-w-xl mx-auto">
          <div className="text-4xl mb-3">📅</div>
          <h2 className="text-xl font-extrabold text-deep-green">
            Repayment Schedule Updated!
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Rescheduling for <strong>#LN1001</strong> has been approved and recorded in the audit log.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl space-y-4 text-xs"
        >
          <h2 className="text-base font-bold text-deep-green">
            Reschedule Loan Terms
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Loan ID</label>
              <input type="text" defaultValue="LN1001" className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold" />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">New Duration</label>
              <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                <option>Extend by 15 Days</option>
                <option>Extend by 30 Days</option>
                <option>Extend by 60 Days</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Repayment Frequency</label>
              <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">New Installment (Rs.)</label>
              <input type="number" defaultValue={750} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-600 mb-1">Reason for Rescheduling *</label>
              <textarea required rows={3} placeholder="Customer requested temporary relief due to..." className="w-full p-3 rounded-xl border border-slate-200" />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold"
            >
              Approve & Save Schedule
            </button>
          </div>
        </form>
      )}
    </DashboardShell>
  );
}
