"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const employeeBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/employee", icon: "🏠" },
  { label: "Customers", href: "/employee/customers", icon: "👥" },
  { label: "Collect", href: "/employee/collections", icon: "💵" },
  { label: "Cash", href: "/employee/cash", icon: "🤝" },
];

type TabFilter = "All My Customers" | "Active Customers" | "Overdue Customers" | "Inactive Customers";

const assignedCustomers = [
  { id: "CUS-00045", name: "Kamal Perera", nic: "198912345678", phone: "0771234567", address: "Dehiwala", activeLoans: 2, outstanding: "Rs. 45,000", nextDue: "05 Dec", status: "Active", regDate: "2026-01-15" },
  { id: "CUS-00046", name: "Customer A", nic: "199156789012", phone: "0712345678", address: "Nugegoda", activeLoans: 1, outstanding: "Rs. 2,000", nextDue: "01 Dec", status: "Overdue", regDate: "2026-02-10" },
  { id: "CUS-00047", name: "Customer B", nic: "198634567890", phone: "0763456789", address: "Maharagama", activeLoans: 1, outstanding: "Rs. 1,500", nextDue: "02 Dec", status: "Overdue", regDate: "2026-03-05" },
  { id: "CUS-00048", name: "Customer C", nic: "199387654321", phone: "0754567890", address: "Mount Lavinia", activeLoans: 1, outstanding: "Rs. 3,000", nextDue: "03 Dec", status: "Overdue", regDate: "2026-03-20" },
  { id: "CUS-00049", name: "Sunil Silva", nic: "198411223344", phone: "0779876543", address: "Ratmalana", activeLoans: 0, outstanding: "Rs. 0", nextDue: "-", status: "Inactive", regDate: "2025-11-12" },
];

export default function EmployeeMyCustomersPage() {
  const [activeTab, setActiveTab] = useState<TabFilter>("All My Customers");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return assignedCustomers.filter((c) => {
      if (activeTab === "Active Customers" && c.status !== "Active") return false;
      if (activeTab === "Overdue Customers" && c.status !== "Overdue") return false;
      if (activeTab === "Inactive Customers" && c.status !== "Inactive") return false;
      if (
        query &&
        !c.name.toLowerCase().includes(query.toLowerCase()) &&
        !c.id.toLowerCase().includes(query.toLowerCase()) &&
        !c.nic.includes(query) &&
        !c.phone.includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [activeTab, query]);

  return (
    <DashboardShell
      title="My Customers"
      subtitle="Customers assigned to you by Admin"
      roleLabel="Employee"
      homeHref="/employee"
      bottomNavItems={employeeBottomNav}
      showBack
      breadcrumbs={[
        { label: "Employee Dashboard", href: "/employee" },
        { label: "My Customers" },
      ]}
    >
      {/* 4 Sub-Navigation Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {(["All My Customers", "Active Customers", "Overdue Customers", "Inactive Customers"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`p-3.5 rounded-2xl border text-left transition-all ${
              activeTab === tab
                ? "bg-deep-green text-white border-deep-green shadow-xs"
                : "bg-white text-slate-800 border-slate-200 hover:border-primary-green"
            }`}
          >
            <p className="text-xs font-bold">{tab}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by Name, Customer ID, NIC, or Phone..."
          className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-primary-green"
        />
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Customer ID</th>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">NIC</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Address</th>
                <th className="py-3 px-4">Active Loans</th>
                <th className="py-3 px-4">Outstanding</th>
                <th className="py-3 px-4">Next Due</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-deep-green">
                    <Link href={`/employee/customers/${c.id}`} className="hover:underline">
                      {c.id}
                    </Link>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{c.name}</td>
                  <td className="py-3 px-4 text-slate-600">{c.nic}</td>
                  <td className="py-3 px-4 text-slate-600">{c.phone}</td>
                  <td className="py-3 px-4 text-slate-600">{c.address}</td>
                  <td className="py-3 px-4 font-semibold">{c.activeLoans}</td>
                  <td className="py-3 px-4 font-bold">{c.outstanding}</td>
                  <td className="py-3 px-4">{c.nextDue}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        c.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : c.status === "Overdue"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    <Link href={`/employee/customers/${c.id}`} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-deep-green font-semibold">
                      View
                    </Link>
                    <Link href="/employee/collections" className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                      Collect
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
