"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const employeeBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/employee", icon: "🏠" },
  { label: "Customers", href: "/employee/customers", icon: "👥" },
  { label: "Loans", href: "/employee/loans", icon: "💳" },
  { label: "Collect", href: "/employee/collections", icon: "💵" },
];

const SECTIONS = [
  "Overview",
  "Customer Information",
  "Repayment Schedule",
  "Payment History",
  "Arrears & Penalties",
  "Guarantor Information",
  "Loan Activity Log",
] as const;

const scheduleRows = [
  { no: "01", dueDate: "08 Nov", amount: "Rs. 2,500", status: "Paid" },
  { no: "02", dueDate: "15 Nov", amount: "Rs. 2,500", status: "Paid" },
  { no: "03", dueDate: "22 Nov", amount: "Rs. 2,500", status: "Pending" },
  { no: "04", dueDate: "29 Nov", amount: "Rs. 2,500", status: "Upcoming" },
];

export default function EmployeeLoanDetailsPage() {
  const params = useParams<{ id: string }>();
  const loanId = params.id || "LN-00045";
  const [activeTab, setActiveTab] = useState<(typeof SECTIONS)[number]>("Repayment Schedule");

  return (
    <DashboardShell
      title={`Loan Details · ${loanId}`}
      subtitle="Customer: Kamal Perera · CUS-00045"
      roleLabel="Employee"
      homeHref="/employee"
      bottomNavItems={employeeBottomNav}
      showBack
      breadcrumbs={[
        { label: "Employee Dashboard", href: "/employee" },
        { label: "My Loans", href: "/employee/loans" },
        { label: loanId },
      ]}
    >
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Original Loan</p>
          <p className="text-xl font-extrabold text-slate-900 mt-1">Rs. 50,000</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Outstanding</p>
          <p className="text-xl font-extrabold text-rose-600 mt-1">Rs. 25,000</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Total Repaid</p>
          <p className="text-xl font-extrabold text-emerald-700 mt-1">Rs. 25,000</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Installment</p>
          <p className="text-xl font-extrabold text-deep-green mt-1">Rs. 2,500</p>
        </div>
      </div>

      {/* Repayment Progress */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-5 shadow-xs text-xs">
        <div className="flex justify-between mb-1.5">
          <span className="font-bold text-slate-800">Repayment Progress · 50% completed</span>
          <span className="font-bold text-deep-green">Rs. 25,000 / Rs. 50,000</span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary-green rounded-full" style={{ width: "50%" }} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4">
        {SECTIONS.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setActiveTab(sec)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${
              activeTab === sec
                ? "bg-deep-green text-white"
                : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs">
        {activeTab === "Repayment Schedule" ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                  <th className="py-2.5 px-3">Installment</th>
                  <th className="py-2.5 px-3">Due Date</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scheduleRows.map((r) => (
                  <tr key={r.no}>
                    <td className="py-2.5 px-3 font-bold">{r.no}</td>
                    <td className="py-2.5 px-3">{r.dueDate}</td>
                    <td className="py-2.5 px-3 font-semibold">{r.amount}</td>
                    <td className="py-2.5 px-3 font-semibold text-deep-green">{r.status}</td>
                    <td className="py-2.5 px-3 text-right">
                      {r.status === "Paid" ? (
                        <button type="button" onClick={() => alert("Viewing receipt")} className="text-primary-green font-semibold hover:underline">
                          View Receipt
                        </button>
                      ) : (
                        <Link href="/employee/collections" className="text-primary-green font-semibold hover:underline">
                          Collect Payment
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-slate-600">
            Showing <strong>{activeTab}</strong> for <strong>{loanId}</strong> (Personal Loan · Flat · 90 Days · Weekly).
          </p>
        )}
      </section>
    </DashboardShell>
  );
}
