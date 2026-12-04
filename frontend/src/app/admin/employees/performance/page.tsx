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

const performanceRows = [
  { name: "Kasun Silva", efficiency: "94%", totalCollection: "Rs. 850,000", missed: 2, visits: 112, attendance: "22/22", handovers: "22 Verified" },
  { name: "Ruwan Fernando", efficiency: "89%", totalCollection: "Rs. 720,000", missed: 4, visits: 98, attendance: "21/22", handovers: "21 Verified" },
  { name: "Amali Perera", efficiency: "82%", totalCollection: "Rs. 540,000", missed: 6, visits: 85, attendance: "20/22", handovers: "19 Verified" },
];

export default function EmployeePerformancePage() {
  return (
    <DashboardShell
      title="Employee Performance"
      subtitle="Collection efficiency, visits, attendance & verified handovers"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management", href: "/admin/modules/employee-management" },
        { label: "Employee Performance" },
      ]}
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Collection Efficiency</th>
                <th className="py-3 px-4">Total Collection</th>
                <th className="py-3 px-4">Missed Payments</th>
                <th className="py-3 px-4">Customer Visits</th>
                <th className="py-3 px-4">Attendance</th>
                <th className="py-3 px-4">Cash Handovers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {performanceRows.map((row) => (
                <tr key={row.name}>
                  <td className="py-3 px-4 font-bold text-deep-green">{row.name}</td>
                  <td className="py-3 px-4 font-bold text-emerald-700">{row.efficiency}</td>
                  <td className="py-3 px-4 font-semibold">{row.totalCollection}</td>
                  <td className="py-3 px-4 text-rose-600">{row.missed}</td>
                  <td className="py-3 px-4">{row.visits}</td>
                  <td className="py-3 px-4">{row.attendance}</td>
                  <td className="py-3 px-4">{row.handovers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
