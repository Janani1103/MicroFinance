"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const empBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Employee Hub", href: "/admin/modules/employee-management", icon: "🧑‍💼" },
  { label: "All Staff", href: "/admin/employees", icon: "📋" },
  { label: "Assignments", href: "/admin/employees/assignments", icon: "🔗" },
  { label: "Performance", href: "/admin/employees/performance", icon: "📈" },
];

const initialEmployees = [
  { id: "EMP-001", name: "Kasun Silva", nic: "199012345678", phone: "0771112233", basicSalary: 25000, status: "Active", joiningDate: "2024-03-10" },
  { id: "EMP-002", name: "Ruwan Fernando", nic: "198956781234", phone: "0712223344", basicSalary: 28000, status: "Active", joiningDate: "2024-06-15" },
  { id: "EMP-003", name: "Amali Perera", nic: "199487654321", phone: "0763334455", basicSalary: 24000, status: "Active", joiningDate: "2025-01-20" },
  { id: "EMP-004", name: "Nuwan Bandara", nic: "198711223344", phone: "0754445566", basicSalary: 22000, status: "Inactive", joiningDate: "2023-11-01" },
];

export default function AllEmployeesPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [joiningDate, setJoiningDate] = useState("");

  const filtered = useMemo(() => {
    return initialEmployees.filter((e) => {
      if (
        query &&
        !e.name.toLowerCase().includes(query.toLowerCase()) &&
        !e.id.toLowerCase().includes(query.toLowerCase()) &&
        !e.nic.includes(query)
      ) {
        return false;
      }
      if (statusFilter !== "All" && e.status !== statusFilter) return false;
      if (joiningDate && e.joiningDate < joiningDate) return false;
      return true;
    });
  }, [query, statusFilter, joiningDate]);

  return (
    <DashboardShell
      title="All Employees"
      subtitle="Search, filter & manage staff members"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management", href: "/admin/modules/employee-management" },
        { label: "All Employees" },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="text-lg font-bold text-slate-900">
          Employees ({filtered.length})
        </h2>
        <Link
          href="/admin/employees/new"
          className="px-4 py-2 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
        >
          ➕ Add Employee
        </Link>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-4 mb-5 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by Name, ID, or NIC..."
          className="px-3 py-2 rounded-xl border border-slate-200"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white"
        >
          <option value="All">Status: All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <input
          type="date"
          value={joiningDate}
          onChange={(e) => setJoiningDate(e.target.value)}
          aria-label="Joining Date"
          className="px-3 py-2 rounded-xl border border-slate-200"
        />
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Employee ID</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">NIC</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Basic Salary</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-deep-green">{emp.id}</td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{emp.name}</td>
                  <td className="py-3 px-4 text-slate-600">{emp.nic}</td>
                  <td className="py-3 px-4 text-slate-600">{emp.phone}</td>
                  <td className="py-3 px-4 font-semibold">Rs. {emp.basicSalary.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        emp.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Link
                      href={`/admin/employees/${emp.id}`}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-deep-green font-semibold"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/employees/${emp.id}?edit=1`}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
}
