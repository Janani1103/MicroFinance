"use client";

import React, { useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const empBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Employee Hub", href: "/admin/modules/employee-management", icon: "🧑‍💼" },
  { label: "All Staff", href: "/admin/employees", icon: "📋" },
  { label: "Assignments", href: "/admin/employees/assignments", icon: "🔗" },
  { label: "Performance", href: "/admin/employees/performance", icon: "📈" },
];

export default function CustomerAssignmentsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <DashboardShell
      title="Customer Assignments"
      subtitle="Assign or transfer customers between field officers"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management", href: "/admin/modules/employee-management" },
        { label: "Customer Assignments" },
      ]}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl space-y-4 text-xs"
      >
        <h2 className="text-base font-bold text-deep-green">Assign / Transfer Customer</h2>
        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-deep-green font-semibold">
            ✅ Customer assignment updated successfully!
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Employee</label>
            <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option>EMP-001 · Kasun Silva</option>
              <option>EMP-002 · Ruwan Fernando</option>
              <option>EMP-003 · Amali Perera</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Customer</label>
            <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option>CUS-1001 · Nimal Perera</option>
              <option>CUS-1002 · Kamala Jayawardena</option>
              <option>CUS-1003 · Sunil Bandara</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Active Loan</label>
            <input type="text" defaultValue="LN1001" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
          </div>
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Assignment Date</label>
            <input type="date" required className="w-full px-3 py-2 rounded-xl border border-slate-200" />
          </div>
        </div>
        <div className="flex justify-end">
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary-green text-white font-semibold">
            Save Assignment
          </button>
        </div>
      </form>
    </DashboardShell>
  );
}
