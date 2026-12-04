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

export default function BankAccountsPage() {
  return (
    <DashboardShell
      title="Bank Accounts"
      subtitle="Manage business bank accounts, deposits & transfers"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={financeBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Finance Management", href: "/admin/modules/finance-management" },
        { label: "Bank Accounts" },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-deep-green">Business Savings Account</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">Active</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">Rs. 750,000</p>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div><span className="text-slate-500">Today&apos;s Deposits</span><p className="font-bold text-emerald-700">Rs. 50,000</p></div>
            <div><span className="text-slate-500">Today&apos;s Withdrawals</span><p className="font-bold text-rose-600">Rs. 15,000</p></div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-deep-green">Current Operations Account</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">Active</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">Rs. 500,000</p>
          <p className="text-slate-500">Commercial Bank · Main Branch · ****5678</p>
        </div>
      </div>
    </DashboardShell>
  );
}
