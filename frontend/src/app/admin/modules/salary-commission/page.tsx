"use client";

import React from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const salaryBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Salary Hub", href: "/admin/modules/salary-commission", icon: "🏅" },
  { label: "Salaries", href: "/admin/salary", icon: "💰" },
  { label: "Payroll", href: "/admin/salary/payroll", icon: "🧮" },
  { label: "Payslips", href: "/admin/salary/payslips", icon: "📄" },
];

const summaryCards = [
  { label: "Total Monthly Payroll", value: "Rs. 850,000", icon: "💰", accent: "bg-emerald-50 text-primary-green" },
  { label: "Employees", value: "25", icon: "🧑‍💼", accent: "bg-sky-50 text-sky-700" },
  { label: "Pending Salaries", value: "Rs. 120,000", icon: "⏳", accent: "bg-amber-50 text-amber-700" },
  { label: "Paid Salaries", value: "Rs. 730,000", icon: "✅", accent: "bg-light-green text-deep-green" },
];

const navButtons = [
  { title: "Salary Management", description: "Basic salary and monthly salary profiles", href: "/admin/salary", icon: "💰", accent: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { title: "Commission Settings", description: "Commission rules, rates & calculator", href: "/admin/salary/commissions", icon: "📈", accent: "bg-sky-50 text-sky-700 border-sky-200" },
  { title: "Payroll Processing", description: "Monthly salary calculations & net payable", href: "/admin/salary/payroll", icon: "🧮", accent: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { title: "Salary Payments", description: "Salary payment records & disbursements", href: "/admin/salary/payments", icon: "💸", accent: "bg-violet-50 text-violet-700 border-violet-200" },
  { title: "Allowances & Bonuses", description: "Extra payments and performance incentives", href: "/admin/salary/payroll?tab=allowances", icon: "🎁", accent: "bg-amber-50 text-amber-700 border-amber-200" },
  { title: "Deductions", description: "No-pay leave, advances & statutory deductions", href: "/admin/salary/payroll?tab=deductions", icon: "➖", accent: "bg-rose-50 text-rose-700 border-rose-200" },
  { title: "Payslips", description: "Employee salary slips & PDF download", href: "/admin/salary/payslips", icon: "📄", accent: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { title: "Payroll History", description: "Historical monthly payroll records", href: "/admin/salary/payments?view=history", icon: "📜", accent: "bg-teal-50 text-teal-700 border-teal-200" },
  { title: "Salary Reports", description: "Payroll analytics & Excel/PDF exports", href: "/admin/reports", icon: "📑", accent: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { title: "Payroll Settings", description: "Pay cycle, dates & slip templates", href: "/admin/salary/commissions?tab=settings", icon: "⚙️", accent: "bg-slate-100 text-slate-700 border-slate-300" },
];

export default function SalaryCommissionHubPage() {
  return (
    <DashboardShell
      title="Salary & Commission Management"
      subtitle="Basic salaries, commissions, payroll processing & payslips"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={salaryBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Salary & Commission" },
      ]}
    >
      <section className="mb-8">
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

      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-4">Payroll & Commission Modules</h2>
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
