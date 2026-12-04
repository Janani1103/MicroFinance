"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const customerBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/customer", icon: "🏠" },
  { label: "Apply Loan", href: "/customer/apply", icon: "📝" },
  { label: "My Loans", href: "/customer/loans", icon: "💳" },
  { label: "Receipts", href: "/customer#payment-history", icon: "📄" },
];

type LoanTab = "All My Loans" | "Active Loans" | "Pending Loans" | "Overdue Loans" | "Completed Loans";

const myLoans = [
  { id: "LN-00045", product: "Personal Loan", amount: "Rs. 50,000", outstanding: "Rs. 25,000", date: "01 Nov 2026", status: "Active" },
  { id: "LN-00032", product: "Small Business Loan", amount: "Rs. 15,000", outstanding: "Rs. 0", date: "15 Oct 2026", status: "Completed" },
  { id: "LN-00020", product: "Emergency Loan", amount: "Rs. 10,000", outstanding: "Rs. 0", date: "20 Aug 2026", status: "Completed" },
];

export default function CustomerMyLoansPage() {
  const [activeTab, setActiveTab] = useState<LoanTab>("All My Loans");

  const filtered = useMemo(() => {
    if (activeTab === "Active Loans") return myLoans.filter((l) => l.status === "Active");
    if (activeTab === "Completed Loans") return myLoans.filter((l) => l.status === "Completed");
    if (activeTab === "Pending Loans") return myLoans.filter((l) => l.status === "Pending Approval");
    if (activeTab === "Overdue Loans") return myLoans.filter((l) => l.status === "Overdue");
    return myLoans;
  }, [activeTab]);

  return (
    <DashboardShell
      title="My Loans"
      subtitle="View and manage your loan information"
      roleLabel="Customer"
      homeHref="/customer"
      bottomNavItems={customerBottomNav}
      showBack
      breadcrumbs={[
        { label: "Customer Portal", href: "/customer" },
        { label: "My Loans" },
      ]}
    >
      {/* 4 Summary Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Loans", value: "03", accent: "bg-sky-50 text-sky-700" },
          { label: "Active Loans", value: "01", accent: "bg-emerald-50 text-primary-green" },
          { label: "Total Borrowed", value: "Rs. 75,000", accent: "bg-indigo-50 text-indigo-700" },
          { label: "Outstanding", value: "Rs. 25,000", accent: "bg-rose-50 text-rose-700" },
        ].map((c) => (
          <div key={c.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-slate-500">{c.label}</p>
            <p className={`text-lg font-extrabold mt-1 inline-block px-2 py-0.5 rounded-lg ${c.accent}`}>{c.value}</p>
          </div>
        ))}
      </section>

      {/* Sub-Navigation Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(["All My Loans", "Active Loans", "Pending Loans", "Overdue Loans", "Completed Loans"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
              activeTab === tab
                ? "bg-deep-green text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:border-primary-green"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Loans Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Loan ID</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Loan Amount</th>
                <th className="py-3 px-4">Outstanding</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No loans found in {activeTab}.
                  </td>
                </tr>
              ) : (
                filtered.map((l) => (
                  <tr key={l.id}>
                    <td className="py-3 px-4 font-bold text-deep-green">
                      <Link href={`/customer/loans/${l.id}`} className="hover:underline">
                        {l.id}
                      </Link>
                    </td>
                    <td className="py-3 px-4">{l.product}</td>
                    <td className="py-3 px-4 font-semibold">{l.amount}</td>
                    <td className="py-3 px-4 font-bold">{l.outstanding}</td>
                    <td className="py-3 px-4 font-semibold text-emerald-700">{l.status}</td>
                    <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                      <Link href={`/customer/loans/${l.id}`} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-deep-green font-semibold">
                        View Details
                      </Link>
                      <Link href="/customer#upcoming-payments" className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        Schedule
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
