"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const employeeBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/employee", icon: "🏠" },
  { label: "Customers", href: "/employee/customers", icon: "👥" },
  { label: "Loans", href: "/employee/loans", icon: "💳" },
  { label: "Collect", href: "/employee/collections", icon: "💵" },
];

type LoanTab = "All My Loans" | "Active Loans" | "Overdue Loans" | "Repayment Schedule" | "Completed Loans";

const assignedLoans = [
  { id: "LN-00045", customer: "Kamal Perera", amount: "Rs. 50,000", method: "Flat", duration: "90 Days", installment: "Rs. 2,500", outstanding: "Rs. 25,000", nextDue: "22 Nov", status: "Active", daysOverdue: 0 },
  { id: "LN-001", customer: "Customer A", amount: "Rs. 20,000", method: "Flat", duration: "60 Days", installment: "Rs. 2,000", outstanding: "Rs. 2,000", nextDue: "01 Dec", status: "Overdue", daysOverdue: 5 },
  { id: "LN-002", customer: "Customer B", amount: "Rs. 15,000", method: "Flat", duration: "60 Days", installment: "Rs. 1,500", outstanding: "Rs. 1,500", nextDue: "02 Dec", status: "Overdue", daysOverdue: 3 },
  { id: "LN-003", customer: "Customer C", amount: "Rs. 30,000", method: "Reducing", duration: "90 Days", installment: "Rs. 3,000", outstanding: "Rs. 3,000", nextDue: "03 Dec", status: "Overdue", daysOverdue: 10 },
  { id: "LN-00012", customer: "Sunil Silva", amount: "Rs. 40,000", method: "Flat", duration: "90 Days", installment: "Rs. 2,000", outstanding: "Rs. 0", nextDue: "-", status: "Completed", daysOverdue: 0 },
];

export default function EmployeeMyLoansPage() {
  const [activeTab, setActiveTab] = useState<LoanTab>("All My Loans");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return assignedLoans.filter((l) => {
      if (activeTab === "Active Loans" && l.status !== "Active") return false;
      if (activeTab === "Overdue Loans" && l.status !== "Overdue") return false;
      if (activeTab === "Completed Loans" && l.status !== "Completed") return false;
      if (
        query &&
        !l.id.toLowerCase().includes(query.toLowerCase()) &&
        !l.customer.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [activeTab, query]);

  return (
    <DashboardShell
      title="My Loans"
      subtitle="Assigned loans, repayment schedules & overdue tracking"
      roleLabel="Employee"
      homeHref="/employee"
      bottomNavItems={employeeBottomNav}
      showBack
      breadcrumbs={[
        { label: "Employee Dashboard", href: "/employee" },
        { label: "My Loans" },
      ]}
    >
      {/* 5 Sub-Navigation Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
        {(["All My Loans", "Active Loans", "Overdue Loans", "Repayment Schedule", "Completed Loans"] as const).map((tab) => (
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
          placeholder="Search by Loan ID or Customer Name..."
          className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-primary-green"
        />
      </div>

      {/* Loans Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Loan ID</th>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Loan Amount</th>
                <th className="py-3 px-4">Interest Method</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Installment</th>
                <th className="py-3 px-4">Outstanding</th>
                <th className="py-3 px-4">Next Due</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-deep-green">
                    <Link href={`/employee/loans/${l.id}`} className="hover:underline">
                      {l.id}
                    </Link>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{l.customer}</td>
                  <td className="py-3 px-4">{l.amount}</td>
                  <td className="py-3 px-4">{l.method}</td>
                  <td className="py-3 px-4">{l.duration}</td>
                  <td className="py-3 px-4 font-semibold">{l.installment}</td>
                  <td className="py-3 px-4 font-bold">{l.outstanding}</td>
                  <td className="py-3 px-4">{l.nextDue}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        l.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : l.status === "Overdue"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    <Link href={`/employee/loans/${l.id}`} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-deep-green font-semibold">
                      View
                    </Link>
                    {l.status !== "Completed" && (
                      <Link href="/employee/collections" className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        Collect
                      </Link>
                    )}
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
