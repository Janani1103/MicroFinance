"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Receipt } from "lucide-react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";
import { AppIcon } from "@/components/ui/AppIcon";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

const customerBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/customer", icon: "home" },
  { label: "Apply Loan", href: "/customer/apply", icon: "edit" },
  { label: "Schedule", href: "/customer#upcoming-payments", icon: "calendar" },
  { label: "Receipts", href: "/customer#payment-history", icon: "file" },
];

const quickActions = [
  {
    title: "Apply for Loan",
    desc: "Submit a new loan application",
    href: "/customer/apply",
    icon: "edit",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  },
  {
    title: "My Loans",
    desc: "View active & completed loans",
    href: "/customer/loans",
    icon: "loans",
    accent: "bg-sky-50 text-sky-700 border-sky-200/70",
  },
  {
    title: "Payment History",
    desc: "Past payments & receipts",
    href: "/customer/payments",
    icon: "file",
    accent: "bg-violet-50 text-violet-700 border-violet-200/70",
  },
];

const upcomingPayments = [
  { no: "01", dueDate: "08 Dec", amount: "Rs. 2,500", status: "Upcoming" },
  { no: "02", dueDate: "15 Dec", amount: "Rs. 2,500", status: "Upcoming" },
  { no: "03", dueDate: "22 Dec", amount: "Rs. 2,500", status: "Upcoming" },
];

const recentPayments = [
  { date: "01 Dec", id: "PAY-0012", amount: "Rs. 2,500" },
  { date: "24 Nov", id: "PAY-0010", amount: "Rs. 2,500" },
  { date: "17 Nov", id: "PAY-0008", amount: "Rs. 2,500" },
];

export default function CustomerDashboardPage() {
  return (
    <DashboardShell
      title="Customer Portal"
      subtitle="Welcome, Kamal! · CUS-00045"
      roleLabel="Customer"
      homeHref="/customer"
      bottomNavItems={customerBottomNav}
    >
      {/* Hero Balance Card */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-700 text-white p-6 mb-6 shadow-md shadow-emerald-950/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              CUSTOMER PORTAL · CUS-00045
            </p>
            <h2 className="text-2xl font-extrabold mt-1 tracking-tight">
              Welcome, Kamal
            </h2>
            <p className="text-xs text-emerald-100/80 mt-2">
              TOTAL OUTSTANDING BALANCE
            </p>
            <p className="text-3xl font-extrabold mt-0.5 tabular-nums">
              Rs. 25,000.00
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <p className="text-emerald-100/80">Active Loans</p>
              <p className="text-lg font-extrabold tabular-nums">01</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <p className="text-emerald-100/80">Next Installment</p>
              <p className="text-lg font-extrabold tabular-nums">Rs. 2,500</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <p className="text-emerald-100/80">Next Payment</p>
              <p className="text-lg font-extrabold tabular-nums">08 Dec</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3">
              <p className="text-emerald-100/80">Total Repaid</p>
              <p className="text-lg font-extrabold tabular-nums">Rs. 25,000</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Buttons */}
      <section className="mb-8">
        <h3 className="text-base font-bold text-slate-900 mb-3 tracking-tight">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {quickActions.map((act) => (
            <Link
              key={act.title}
              href={act.href}
              className="group bg-white border border-slate-200/80 hover:border-emerald-300 rounded-2xl p-4 shadow-2xs hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-150 flex items-center gap-3.5"
            >
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${act.accent}`}
              >
                <AppIcon name={act.icon} className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {act.title}
                </h4>
                <p className="text-xs text-slate-500 truncate">{act.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* My Active Loan Summary */}
      <section
        id="active-loan"
        className="bg-white border border-slate-200/80 rounded-2xl p-5 mb-6 shadow-2xs text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              My Active Loan Summary ·{" "}
              <span className="text-emerald-700 tabular-nums">LN-00045</span>
            </h3>
            <p className="text-slate-500 tabular-nums">
              Weekly Installment: Rs. 2,500
            </p>
          </div>
          <Badge tone="emerald">Active</Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          <div>
            <span className="text-slate-500 block">Original Loan</span>
            <strong className="text-sm tabular-nums">Rs. 50,000</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Outstanding</span>
            <strong className="text-sm text-rose-600 tabular-nums">
              Rs. 25,000
            </strong>
          </div>
          <div>
            <span className="text-slate-500 block">Total Repaid</span>
            <strong className="text-sm text-emerald-700 tabular-nums">
              Rs. 25,000
            </strong>
          </div>
          <div>
            <span className="text-slate-500 block">Frequency</span>
            <strong className="text-sm">Weekly</strong>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-1.5">
            <span className="font-semibold text-slate-700">
              Repayment Progress
            </span>
            <span className="font-bold text-emerald-700 tabular-nums">50%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
              style={{ width: "50%" }}
            />
          </div>
        </div>
      </section>

      {/* Upcoming Payments & Recent Payment History */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div
          id="upcoming-payments"
          className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs text-xs"
        >
          <h3 className="text-base font-bold text-slate-900 mb-3">
            Upcoming Payments
          </h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-2">#</th>
                <th className="py-2">Due Date</th>
                <th className="py-2">Amount</th>
                <th className="py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {upcomingPayments.map((p) => (
                <tr key={p.no}>
                  <td className="py-2.5 font-bold tabular-nums">{p.no}</td>
                  <td className="py-2.5 tabular-nums">{p.dueDate}</td>
                  <td className="py-2.5 font-semibold tabular-nums">
                    {p.amount}
                  </td>
                  <td className="py-2.5 text-right">
                    <Badge tone="sky">{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          id="payment-history"
          className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs text-xs"
        >
          <h3 className="text-base font-bold text-slate-900 mb-3">
            Recent Payment History
          </h3>
          <div className="divide-y divide-slate-100">
            {recentPayments.map((p) => (
              <div
                key={p.id}
                className="py-2.5 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-bold text-slate-900 tabular-nums">{p.id}</p>
                  <p className="text-slate-500 tabular-nums">{p.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-emerald-700 tabular-nums">
                    {p.amount}
                  </span>
                  <ButtonLink
                    href="/customer/payments"
                    variant="soft"
                    size="xs"
                    leftIcon={<Receipt className="w-3.5 h-3.5" />}
                  >
                    Receipt
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notifications & Profile */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs space-y-2.5">
          <h3 className="text-base font-bold text-slate-900 mb-2">
            Notifications & Reminders
          </h3>
          <p className="text-slate-600">
            • Upcoming payment reminder: Rs. 2,500 due on 08 Dec
          </p>
          <p className="text-slate-600">
            • Payment PAY-0012 (Rs. 2,500) confirmed on 01 Dec
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs space-y-2.5">
          <h3 className="text-base font-bold text-slate-900 mb-2">
            My Profile & Support
          </h3>
          <p className="text-slate-600">
            Assigned Loan Officer: <strong>Kasun Silva</strong>
          </p>
          <p className="text-slate-600">
            Need help? Contact MicroFinance Support:{" "}
            <strong className="tabular-nums">011 234 5678</strong>
          </p>
        </div>
      </section>
    </DashboardShell>
  );
}
