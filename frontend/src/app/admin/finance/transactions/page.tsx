"use client";

import React from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const financeBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Finance Hub", href: "/admin/modules/finance-management", icon: "📊" },
  { label: "Cashbook", href: "/admin/finance/cashbook", icon: "💵" },
  { label: "Banks", href: "/admin/finance/bank-accounts", icon: "🏛️" },
  { label: "Transactions", href: "/admin/finance/transactions", icon: "📜" },
];

const txRows = [
  { id: "TXN-5001", date: "2026-12-03", type: "Principal Recovery", ref: "LN1001", desc: "Installment principal", debit: "–", credit: "Rs. 7,000", account: "Main Cash", status: "Posted" },
  { id: "TXN-5002", date: "2026-12-03", type: "Interest Collection", ref: "LN1001", desc: "Normal interest", debit: "–", credit: "Rs. 2,000", account: "Main Cash", status: "Posted" },
  { id: "TXN-5003", date: "2026-12-03", type: "Loan Disbursement", ref: "LN1002", desc: "Approved loan release", debit: "Rs. 25,000", credit: "–", account: "Commercial Bank", status: "Posted" },
  { id: "TXN-5004", date: "2026-12-02", type: "Salary Payment", ref: "PAY-001", desc: "Employee A Nov Salary", debit: "Rs. 36,000", credit: "–", account: "Commercial Bank", status: "Posted" },
];

export default function TransactionsPage() {
  return (
    <DashboardShell
      title="Financial Transactions"
      subtitle="Central ledger of all posted financial transactions"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={financeBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Finance Management", href: "/admin/modules/finance-management" },
        { label: "Transactions" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Debit</th>
                <th className="py-3 px-4">Credit</th>
                <th className="py-3 px-4">Account</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {txRows.map((tx) => (
                <tr key={tx.id}>
                  <td className="py-3 px-4 font-bold text-deep-green">{tx.id}</td>
                  <td className="py-3 px-4">{tx.date}</td>
                  <td className="py-3 px-4 font-semibold">{tx.type}</td>
                  <td className="py-3 px-4">{tx.ref}</td>
                  <td className="py-3 px-4 text-rose-600 font-semibold">{tx.debit}</td>
                  <td className="py-3 px-4 text-emerald-700 font-semibold">{tx.credit}</td>
                  <td className="py-3 px-4">{tx.account}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
