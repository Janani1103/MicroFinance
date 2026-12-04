"use client";

import React, { useMemo, useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const customerBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/customer", icon: "🏠" },
  { label: "Apply Loan", href: "/customer/apply", icon: "📝" },
  { label: "My Loans", href: "/customer/loans", icon: "💳" },
  { label: "Payments", href: "/customer/payments", icon: "📄" },
];

const payments = [
  {
    id: "PAY-0012",
    loanId: "LN-00045",
    date: "01 Dec 2026 · 10:15 AM",
    shortDate: "01 Dec",
    amount: 2500,
    status: "Paid",
    principal: 1500,
    normalInterest: 700,
    arrearsInterest: 200,
    penalty: 100,
    docCharge: 0,
    employee: "Kasun Silva (EMP-001)",
  },
  {
    id: "PAY-0010",
    loanId: "LN-00045",
    date: "24 Nov 2026 · 11:05 AM",
    shortDate: "24 Nov",
    amount: 2500,
    status: "Paid",
    principal: 1800,
    normalInterest: 700,
    arrearsInterest: 0,
    penalty: 0,
    docCharge: 0,
    employee: "Kasun Silva (EMP-001)",
  },
  {
    id: "PAY-0008",
    loanId: "LN-00045",
    date: "17 Nov 2026 · 09:40 AM",
    shortDate: "17 Nov",
    amount: 2500,
    status: "Paid",
    principal: 1800,
    normalInterest: 700,
    arrearsInterest: 0,
    penalty: 0,
    docCharge: 0,
    employee: "Kasun Silva (EMP-001)",
  },
];

export default function CustomerPaymentHistoryPage() {
  const [query, setQuery] = useState("");
  const [loanFilter, setLoanFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(payments[0]);

  const filtered = useMemo(() => {
    return payments.filter((p) => {
      if (query && !p.id.toLowerCase().includes(query.toLowerCase())) return false;
      if (loanFilter !== "All" && p.loanId !== loanFilter) return false;
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      return true;
    });
  }, [query, loanFilter, statusFilter]);

  return (
    <DashboardShell
      title="Payment History"
      subtitle="View all your loan payments, breakdowns & receipts"
      roleLabel="Customer"
      homeHref="/customer"
      bottomNavItems={customerBottomNav}
      showBack
      breadcrumbs={[
        { label: "Customer Portal", href: "/customer" },
        { label: "Payment History" },
      ]}
    >
      {/* 4 Summary Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Payments", value: "10", accent: "bg-sky-50 text-sky-700" },
          { label: "Total Amount Paid", value: "Rs. 25,000", accent: "bg-emerald-50 text-primary-green" },
          { label: "This Month's Payments", value: "Rs. 2,500", accent: "bg-indigo-50 text-indigo-700" },
          { label: "Pending Payments", value: "Rs. 2,500", accent: "bg-amber-50 text-amber-700" },
        ].map((c) => (
          <div key={c.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-slate-500">{c.label}</p>
            <p className={`text-lg font-extrabold mt-1 inline-block px-2 py-0.5 rounded-lg ${c.accent}`}>{c.value}</p>
          </div>
        ))}
      </section>

      {/* Filters */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 mb-5 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Payment ID (e.g. PAY-0012)..."
          className="px-3 py-2 rounded-xl border border-slate-200"
        />
        <select
          value={loanFilter}
          onChange={(e) => setLoanFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white"
        >
          <option value="All">Loan ID: All</option>
          <option value="LN-00045">LN-00045</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white"
        >
          <option value="All">Status: All</option>
          <option value="Paid">Paid</option>
        </select>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Payment ID</th>
                <th className="py-3 px-4">Loan ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`cursor-pointer ${selected.id === p.id ? "bg-emerald-50/70" : "hover:bg-slate-50"}`}
                >
                  <td className="py-3 px-4 font-bold text-deep-green">{p.id}</td>
                  <td className="py-3 px-4">{p.loanId}</td>
                  <td className="py-3 px-4">{p.shortDate}</td>
                  <td className="py-3 px-4 font-bold">Rs. {p.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 font-semibold text-emerald-700">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment Details */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs space-y-2.5">
          <h3 className="text-base font-bold text-deep-green">Payment Details · {selected.id}</h3>
          <div className="flex justify-between"><span className="text-slate-500">Customer Name</span><span className="font-semibold">Kamal Perera</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Loan ID</span><span className="font-semibold">{selected.loanId}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Date & Time</span><span className="font-semibold">{selected.date}</span></div>
          <div className="border-t border-slate-100 pt-2 space-y-1.5">
            <div className="flex justify-between"><span className="text-slate-500">Principal Amount</span><span>Rs. {selected.principal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Normal Interest</span><span>Rs. {selected.normalInterest.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Arrears Interest</span><span>Rs. {selected.arrearsInterest.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Penalty</span><span>Rs. {selected.penalty.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Document Charges</span><span>Rs. {selected.docCharge.toLocaleString()}</span></div>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-deep-green">
            <span>Total Paid</span>
            <span>Rs. {selected.amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>Recorded Employee</span>
            <span>{selected.employee}</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 py-2 rounded-xl bg-primary-green text-white font-semibold"
            >
              🖨️ Print / PDF Receipt
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
