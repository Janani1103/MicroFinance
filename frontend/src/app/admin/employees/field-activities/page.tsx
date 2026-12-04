"use client";

import React from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const empBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Employee Hub", href: "/admin/modules/employee-management", icon: "🧑‍💼" },
  { label: "All Staff", href: "/admin/employees", icon: "📋" },
  { label: "Assignments", href: "/admin/employees/assignments", icon: "🔗" },
  { label: "Performance", href: "/admin/employees/performance", icon: "📈" },
];

const visits = [
  { customer: "Nimal Perera", loanId: "LN1001", date: "Today", status: "Completed", amount: "Rs. 1,000", notes: "Paid on time" },
  { customer: "Kamala Jayawardena", loanId: "LN1002", date: "Today", status: "Pending", amount: "Rs. 1,500", notes: "Scheduled 3:00 PM" },
  { customer: "Sunil Bandara", loanId: "LN1003", date: "Today", status: "Failed", amount: "Rs. 0", notes: "Shop closed" },
];

export default function FieldActivitiesPage() {
  return (
    <DashboardShell
      title="Field Activities"
      subtitle="Today's field schedule, customer visits & follow-ups"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management", href: "/admin/modules/employee-management" },
        { label: "Field Activities" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Loan ID</th>
                <th className="py-3 px-4">Scheduled Date</th>
                <th className="py-3 px-4">Visit Status</th>
                <th className="py-3 px-4">Collection Amount</th>
                <th className="py-3 px-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visits.map((v) => (
                <tr key={v.loanId}>
                  <td className="py-3 px-4 font-semibold text-slate-900">{v.customer}</td>
                  <td className="py-3 px-4">{v.loanId}</td>
                  <td className="py-3 px-4">{v.date}</td>
                  <td className="py-3 px-4 font-bold text-deep-green">{v.status}</td>
                  <td className="py-3 px-4 font-semibold">{v.amount}</td>
                  <td className="py-3 px-4 text-slate-500">{v.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
