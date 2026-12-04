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

export default function LoanSettlementPage() {
  const [waiver, setWaiver] = useState(500);
  const [closed, setClosed] = useState(false);

  const outstandingPrincipal = 22500;
  const accruedInterest = 1800;
  const arrears = 0;
  const penalties = 0;
  const finalAmount = Math.max(0, outstandingPrincipal + accruedInterest + arrears + penalties - waiver);

  return (
    <DashboardShell
      title="Loan Settlement & Early Settlement"
      subtitle="Calculate final payoff, apply waivers & close loans"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={loanBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Management", href: "/admin/modules/loan-management" },
        { label: "Loan Settlement" },
      ]}
    >
      {closed ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-xs max-w-xl mx-auto">
          <div className="text-4xl mb-3">🏁</div>
          <h2 className="text-xl font-extrabold text-deep-green">
            Loan Settled & Closed!
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Loan <strong>#LN1001</strong> has been reconciled to zero balance and marked <strong>Completed</strong>.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-deep-green">Settlement Request · #LN1001</h2>
              <p className="text-slate-500">Customer: Nimal Perera (CUS-1001)</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-semibold">
              Early Settlement
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between"><span className="text-slate-500">Outstanding Principal</span><span className="font-semibold">Rs. {outstandingPrincipal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Accrued Interest</span><span className="font-semibold">Rs. {accruedInterest.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Arrears & Penalties</span><span className="font-semibold">Rs. 0</span></div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Approved Waiver / Early Adjustment (Rs.)</span>
              <input
                type="number"
                value={waiver}
                onChange={(e) => setWaiver(Number(e.target.value) || 0)}
                className="w-28 px-2.5 py-1 rounded-lg border border-slate-200 text-right font-bold"
              />
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-sm">
              <span className="font-bold text-deep-green">Final Settlement Amount</span>
              <span className="font-extrabold text-deep-green">Rs. {finalAmount.toLocaleString()}</span>
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setClosed(true)}
              className="px-5 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold"
            >
              Approve Settlement & Close Loan
            </button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
