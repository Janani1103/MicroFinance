"use client";

import React, { useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const collectionBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Collections Hub", href: "/admin/modules/daily-collections", icon: "💵" },
  { label: "Today", href: "/admin/collections", icon: "📋" },
  { label: "Schedule", href: "/admin/collections/schedule", icon: "📅" },
  { label: "Handovers", href: "/admin/cash", icon: "🤝" },
];

type ScheduleTab = "Today's Due Payments" | "Overdue Payments" | "Employee-wise Schedule";

export default function CollectionSchedulePage() {
  const [tab, setTab] = useState<ScheduleTab>("Today's Due Payments");

  const rows = [
    { customer: "Nimal Perera", loanId: "LN1001", amount: "Rs. 1,000", dueDate: "Today", employee: "Employee A", status: "Paid" },
    { customer: "Kamala Jayawardena", loanId: "LN1002", amount: "Rs. 1,500", dueDate: "Today", employee: "Employee B", status: "Partial" },
    { customer: "Sunil Bandara", loanId: "LN1003", amount: "Rs. 1,200", dueDate: "Yesterday", employee: "Employee C", status: "Overdue" },
  ];

  return (
    <DashboardShell
      title="Collection Schedule"
      subtitle="Upcoming due payments, overdue & employee schedules"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={collectionBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Daily Collections", href: "/admin/modules/daily-collections" },
        { label: "Collection Schedule" },
      ]}
    >
      <div className="flex flex-wrap gap-2 mb-5">
        {(["Today's Due Payments", "Overdue Payments", "Employee-wise Schedule"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${
              tab === t
                ? "bg-deep-green text-white"
                : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Loan ID</th>
                <th className="py-3 px-4">Installment Amount</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Assigned Employee</th>
                <th className="py-3 px-4">Collection Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.loanId}>
                  <td className="py-3 px-4 font-semibold text-slate-900">{r.customer}</td>
                  <td className="py-3 px-4">{r.loanId}</td>
                  <td className="py-3 px-4 font-bold">{r.amount}</td>
                  <td className="py-3 px-4">{r.dueDate}</td>
                  <td className="py-3 px-4">{r.employee}</td>
                  <td className="py-3 px-4 font-semibold text-deep-green">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
