"use client";

import React, { useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const financeBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Finance Hub", href: "/admin/modules/finance-management", icon: "📊" },
  { label: "Cashbook", href: "/admin/finance/cashbook", icon: "💵" },
  { label: "Banks", href: "/admin/finance/bank-accounts", icon: "🏛️" },
  { label: "Transactions", href: "/admin/finance/transactions", icon: "📜" },
];

export default function CashbookPage() {
  const [actualCount, setActualCount] = useState(65000);
  const systemClosing = 65000;
  const difference = actualCount - systemClosing;

  return (
    <DashboardShell
      title="Cashbook"
      subtitle="Physical cash in, cash out & daily closing reconciliation"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={financeBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Finance Management", href: "/admin/modules/finance-management" },
        { label: "Cashbook" },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4 text-right">Cash In</th>
                <th className="py-3 px-4 text-right">Cash Out</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-3 px-4 font-semibold">Opening Balance</td><td className="py-3 px-4 text-right font-bold">Rs. 50,000</td><td className="py-3 px-4 text-right">–</td></tr>
              <tr><td className="py-3 px-4">Customer Collections</td><td className="py-3 px-4 text-right font-bold text-emerald-700">Rs. 40,000</td><td className="py-3 px-4 text-right">–</td></tr>
              <tr><td className="py-3 px-4">Office Expenses</td><td className="py-3 px-4 text-right">–</td><td className="py-3 px-4 text-right font-bold text-rose-600">Rs. 5,000</td></tr>
              <tr><td className="py-3 px-4">Bank Deposit</td><td className="py-3 px-4 text-right">–</td><td className="py-3 px-4 text-right font-bold text-rose-600">Rs. 20,000</td></tr>
              <tr className="bg-emerald-50/70 font-extrabold text-deep-green">
                <td className="py-3 px-4">Closing Balance</td>
                <td className="py-3 px-4 text-right" colSpan={2}>Rs. 65,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs space-y-3">
          <h3 className="text-base font-bold text-deep-green">Daily Cash Closing</h3>
          <div className="flex justify-between"><span className="text-slate-500">System Closing Balance</span><span className="font-bold">Rs. {systemClosing.toLocaleString()}</span></div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Actual Cash Count (Rs.)</label>
            <input
              type="number"
              value={actualCount}
              onChange={(e) => setActualCount(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold"
            />
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-100">
            <span className="text-slate-500">Difference</span>
            <span className={`font-bold ${difference === 0 ? "text-emerald-700" : "text-rose-600"}`}>
              Rs. {difference.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
