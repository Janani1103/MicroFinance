"use client";

import React, { useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const salaryBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Salary Hub", href: "/admin/modules/salary-commission", icon: "🏅" },
  { label: "Salaries", href: "/admin/salary", icon: "💰" },
  { label: "Payroll", href: "/admin/salary/payroll", icon: "🧮" },
  { label: "Payslips", href: "/admin/salary/payslips", icon: "📄" },
];

const salaryRows = [
  { id: "EMP-001", name: "Employee A", basic: 30000, status: "Active", bank: "Commercial Bank · 10023456", effective: "2026-01-01" },
  { id: "EMP-002", name: "Employee B", basic: 35000, status: "Active", bank: "Sampath Bank · 20098765", effective: "2026-01-01" },
  { id: "EMP-003", name: "Employee C", basic: 28000, status: "Active", bank: "BOC · 30045678", effective: "2026-02-01" },
];

export default function SalaryManagementPage() {
  const [selected, setSelected] = useState(salaryRows[0]);

  return (
    <DashboardShell
      title="Salary Management"
      subtitle="Manage basic salaries, bank accounts & revision history"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={salaryBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Salary & Commission", href: "/admin/modules/salary-commission" },
        { label: "Salary Management" },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Basic Salary</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {salaryRows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelected(row)}
                  className={`cursor-pointer ${selected.id === row.id ? "bg-emerald-50/70" : "hover:bg-slate-50"}`}
                >
                  <td className="py-3 px-4 font-bold text-deep-green">{row.id} · {row.name}</td>
                  <td className="py-3 px-4 font-semibold">Rs. {row.basic.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs space-y-2.5">
          <h3 className="text-base font-bold text-deep-green">{selected.id} · Salary Profile</h3>
          <div className="flex justify-between"><span className="text-slate-500">Employee Name</span><span className="font-semibold">{selected.name}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Basic Salary</span><span className="font-bold">Rs. {selected.basic.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Effective Date</span><span className="font-semibold">{selected.effective}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Frequency</span><span className="font-semibold">Monthly</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Payment Method</span><span className="font-semibold">Bank Transfer</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Bank Account</span><span className="font-semibold">{selected.bank}</span></div>
          <div className="border-t border-slate-100 pt-2">
            <p className="font-semibold text-slate-700 mb-1">Revision History</p>
            <p className="text-slate-500">• {selected.effective}: Set to Rs. {selected.basic.toLocaleString()} (Approved by Admin)</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
