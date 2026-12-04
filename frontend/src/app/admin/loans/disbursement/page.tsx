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

export default function LoanDisbursementPage() {
  const [disbursed, setDisbursed] = useState(false);

  return (
    <DashboardShell
      title="Loan Disbursement"
      subtitle="Release funds for Admin-approved loans"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={loanBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Management", href: "/admin/modules/loan-management" },
        { label: "Loan Disbursement" },
      ]}
    >
      {disbursed ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-xs max-w-xl mx-auto">
          <div className="text-4xl mb-3">💸</div>
          <h2 className="text-xl font-extrabold text-deep-green">
            Loan Disbursed & Activated!
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Loan <strong>#LN1005</strong> is now <strong>Active</strong>. Repayment schedule generated, First Payment Date set, and notifications sent to Employee & Customer.
          </p>
          <button
            type="button"
            onClick={() => setDisbursed(false)}
            className="mt-6 px-5 py-2 rounded-xl bg-primary-green text-white text-xs font-semibold"
          >
            Disburse Another Loan
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDisbursed(true);
          }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-3xl"
        >
          <h2 className="text-base font-bold text-deep-green mb-4">
            Confirm Loan Disbursement
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Loan ID</label>
              <input type="text" defaultValue="LN1005" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold" />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Customer ID</label>
              <input type="text" defaultValue="CUS-1001 · Nimal Perera" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200" />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Approved Amount (Rs.)</label>
              <input type="number" defaultValue={50000} readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold" />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Disbursement Amount (Rs.)</label>
              <input type="number" defaultValue={50000} required className="w-full px-3 py-2 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Disbursement Date</label>
              <input type="date" required className="w-full px-3 py-2 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Payment Method</label>
              <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                <option>Cash</option>
                <option>Bank Transfer</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Bank / Cash Account</label>
              <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                <option>Main Cash Vault</option>
                <option>Commercial Bank · 1002345678</option>
                <option>Sampath Bank · 2009876543</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Transaction Reference</label>
              <input type="text" placeholder="TXN-2026-8891" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-600 mb-1">Authorized By</label>
              <input type="text" defaultValue="Admin" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200" />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
            >
              Confirm & Activate Loan
            </button>
          </div>
        </form>
      )}
    </DashboardShell>
  );
}
