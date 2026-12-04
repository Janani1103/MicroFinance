"use client";

import React from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const financeBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Finance Hub", href: "/admin/modules/finance-management", icon: "📊" },
  { label: "Cashbook", href: "/admin/finance/cashbook", icon: "💵" },
  { label: "Banks", href: "/admin/finance/bank-accounts", icon: "🏛️" },
  { label: "Transactions", href: "/admin/finance/transactions", icon: "📜" },
];

const summaryCards = [
  { label: "Total Cash Balance", value: "Rs. 450,000", icon: "💵", accent: "bg-emerald-50 text-primary-green" },
  { label: "Total Bank Balance", value: "Rs. 1,250,000", icon: "🏛️", accent: "bg-sky-50 text-sky-700" },
  { label: "Monthly Income", value: "Rs. 320,000", icon: "📈", accent: "bg-light-green text-deep-green" },
  { label: "Monthly Expenses", value: "Rs. 145,000", icon: "📉", accent: "bg-rose-50 text-rose-700" },
];

const navButtons = [
  { title: "Income Management", description: "Interest, document charges & penalty income", href: "/admin/finance/income", icon: "📈", accent: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { title: "Expense Management", description: "Business expenses & approval workflow", href: "/admin/finance/expenses", icon: "🧾", accent: "bg-rose-50 text-rose-700 border-rose-200" },
  { title: "Cashbook", description: "Daily physical cash in, out & closing", href: "/admin/finance/cashbook", icon: "💵", accent: "bg-green-50 text-green-700 border-green-200" },
  { title: "Bank Accounts", description: "Bank balances, deposits & transfers", href: "/admin/finance/bank-accounts", icon: "🏛️", accent: "bg-sky-50 text-sky-700 border-sky-200" },
  { title: "Transactions", description: "Central financial transactions ledger", href: "/admin/finance/transactions", icon: "📜", accent: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { title: "Loan Financials", description: "Disbursements & principal/interest recoveries", href: "/admin/finance/loan-financials", icon: "💳", accent: "bg-violet-50 text-violet-700 border-violet-200" },
  { title: "Payroll Expenses", description: "Employee salary & commission payments", href: "/admin/salary/payments", icon: "🏅", accent: "bg-amber-50 text-amber-700 border-amber-200" },
  { title: "Accounts & Ledger", description: "Chart of accounts, journal & trial balance", href: "/admin/finance/transactions?view=ledger", icon: "📒", accent: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { title: "Financial Reports", description: "P&L, balance sheet & cash flow", href: "/admin/reports", icon: "📑", accent: "bg-teal-50 text-teal-700 border-teal-200" },
  { title: "Finance Settings", description: "Currency (LKR), categories & limits", href: "/admin/finance/transactions?view=settings", icon: "⚙️", accent: "bg-slate-100 text-slate-700 border-slate-300" },
];

export default function FinanceManagementHubPage() {
  return (
    <DashboardShell
      title="Finance Management"
      subtitle="Cash, bank accounts, income, expenses, ledger & P&L"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={financeBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Finance Management" },
      ]}
    >
      {/* Summary Cards */}
      <section className="mb-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {summaryCards.map((card) => (
            <div key={card.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex items-center gap-3">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0 ${card.accent}`}>
                {card.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 truncate">{card.label}</p>
                <p className="text-lg font-extrabold text-slate-900 leading-tight">{card.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Monthly Financial Summary */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 mb-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-deep-green">Monthly Financial Summary</h2>
          <p className="text-xs text-slate-500">Illustrative Operating Surplus (Income − Expenses)</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs">
          <div><span className="text-slate-500">Income:</span> <strong className="text-emerald-700">Rs. 320,000</strong></div>
          <div><span className="text-slate-500">Expenses:</span> <strong className="text-rose-600">Rs. 145,000</strong></div>
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <span className="text-slate-600">Operating Surplus:</span> <strong className="text-deep-green">Rs. 175,000</strong>
          </div>
        </div>
      </section>

      {/* 10 Main Navigation Buttons */}
      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-4">Finance Operations (10 Modules)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {navButtons.map((btn) => (
            <Link
              key={btn.title}
              href={btn.href}
              className="group bg-white border border-slate-200 hover:border-primary-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex items-start gap-4"
            >
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-2xl shrink-0 ${btn.accent}`}>
                {btn.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-deep-green truncate">{btn.title}</h3>
                  <span className="text-slate-400 group-hover:text-primary-green text-sm">→</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{btn.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
