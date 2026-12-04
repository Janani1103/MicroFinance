"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const employeeBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/employee", icon: "🏠" },
  { label: "Customers", href: "/employee/customers", icon: "👥" },
  { label: "Loans", href: "/employee/loans", icon: "💳" },
  { label: "Collect", href: "/employee/collections", icon: "💵" },
];

type CollectTab =
  | "New Collection"
  | "Today's Collections"
  | "Collection History"
  | "Payment Receipts"
  | "Pending Collections";

const TABS: CollectTab[] = [
  "New Collection",
  "Today's Collections",
  "Collection History",
  "Payment Receipts",
  "Pending Collections",
];

const todaysRows = [
  { paymentId: "PAY-000145", customer: "Kamal Perera", loanId: "LN-00045", amount: "Rs. 2,500", method: "Cash", time: "10:15 AM", receipt: "REC-000145", status: "Paid" },
  { paymentId: "PAY-000144", customer: "Customer B", loanId: "LN-002", amount: "Rs. 3,000", method: "Cash", time: "09:30 AM", receipt: "REC-000144", status: "Paid" },
  { paymentId: "PAY-000143", customer: "Customer C", loanId: "LN-003", amount: "Rs. 1,500", method: "Cash", time: "08:45 AM", receipt: "REC-000143", status: "Paid" },
];

const pendingRows = [
  { customer: "Customer A", loanId: "LN-001", due: "Rs. 2,000", status: "Pending" },
  { customer: "Customer B", loanId: "LN-002", due: "Rs. 1,500", status: "Overdue" },
  { customer: "Customer C", loanId: "LN-003", due: "Rs. 3,000", status: "Partial" },
];

export default function EmployeeCollectPaymentPage() {
  const [activeTab, setActiveTab] = useState<CollectTab>("New Collection");
  const [amount, setAmount] = useState(2500);
  const [savedReceipt, setSavedReceipt] = useState(false);

  return (
    <DashboardShell
      title="Collect Payment"
      subtitle="Daily collections, payment breakdown, receipts & pending dues"
      roleLabel="Employee"
      homeHref="/employee"
      bottomNavItems={employeeBottomNav}
      showBack
      breadcrumbs={[
        { label: "Employee Dashboard", href: "/employee" },
        { label: "Collect Payment" },
      ]}
    >
      {/* Main Navigation Buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeTab === tab
                ? "bg-deep-green text-white shadow-xs"
                : "bg-white border border-slate-200 text-slate-700 hover:border-primary-green"
            }`}
          >
            {tab}
          </button>
        ))}
        <Link
          href="/employee/cash"
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-violet-50 border border-violet-200 text-violet-800 hover:bg-violet-100"
        >
          🤝 Cash Handover
        </Link>
      </div>

      {/* 1. New Collection */}
      {activeTab === "New Collection" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSavedReceipt(true);
              setActiveTab("Payment Receipts");
            }}
            className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-deep-green">New Payment Collection</h2>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                🕒 Collection Entry Available: 7 AM – 7 PM
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">01. Customer Selection</label>
                <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold">
                  <option>Kamal Perera – CUS-00045 (LN-00045)</option>
                  <option>Customer A – CUS-00046 (LN-001)</option>
                  <option>Customer B – CUS-00047 (LN-002)</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">02. Payment Amount (LKR) *</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold text-deep-green"
                />
              </div>
            </div>

            {/* Selected Loan Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div><span className="text-slate-500 block">Customer</span><strong>Kamal Perera</strong></div>
              <div><span className="text-slate-500 block">Outstanding</span><strong>Rs. 25,000</strong></div>
              <div><span className="text-slate-500 block">Installment Due</span><strong className="text-primary-green">Rs. 2,500</strong></div>
              <div><span className="text-slate-500 block">Loan Status</span><strong className="text-emerald-700">Active</strong></div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold"
              >
                Save Payment & Generate Receipt
              </button>
            </div>
          </form>

          {/* Read-Only Payment Breakdown */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs space-y-3 h-fit">
            <h3 className="text-base font-bold text-deep-green">Payment Breakdown</h3>
            <p className="text-[11px] text-slate-500">
              System-calculated allocation (read-only)
            </p>
            <div className="divide-y divide-slate-100">
              <div className="py-2 flex justify-between"><span>Principal</span><span className="font-semibold">Rs. 1,500</span></div>
              <div className="py-2 flex justify-between"><span>Normal Interest</span><span className="font-semibold">Rs. 700</span></div>
              <div className="py-2 flex justify-between"><span>Arrears Interest</span><span className="font-semibold">Rs. 200</span></div>
              <div className="py-2 flex justify-between"><span>Penalty</span><span className="font-semibold">Rs. 100</span></div>
              <div className="py-2 flex justify-between"><span>Document Charges</span><span className="font-semibold">Rs. 0</span></div>
              <div className="py-2.5 flex justify-between text-sm font-extrabold text-deep-green">
                <span>Total</span>
                <span>Rs. {amount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Today's Collections & 3. Collection History */}
      {(activeTab === "Today's Collections" || activeTab === "Collection History") && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 max-w-md">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <p className="text-xs text-slate-500">Collected Today</p>
              <p className="text-xl font-extrabold text-deep-green">Rs. 35,000</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <p className="text-xs text-slate-500">Payments Received</p>
              <p className="text-xl font-extrabold text-slate-900">14</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                    <th className="py-3 px-4">Payment ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Loan ID</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">Method</th>
                    <th className="py-3 px-4">Time</th>
                    <th className="py-3 px-4">Receipt No</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {todaysRows.map((r) => (
                    <tr key={r.paymentId}>
                      <td className="py-3 px-4 font-bold text-deep-green">{r.paymentId}</td>
                      <td className="py-3 px-4 font-semibold">{r.customer}</td>
                      <td className="py-3 px-4">{r.loanId}</td>
                      <td className="py-3 px-4 font-bold">{r.amount}</td>
                      <td className="py-3 px-4">{r.method}</td>
                      <td className="py-3 px-4">{r.time}</td>
                      <td className="py-3 px-4">{r.receipt}</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700">{r.status}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setActiveTab("Payment Receipts")}
                          className="text-primary-green font-semibold hover:underline"
                        >
                          View Receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. Payment Receipts */}
      {activeTab === "Payment Receipts" && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs max-w-md mx-auto text-xs space-y-4">
          {savedReceipt && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-deep-green font-semibold text-center">
              ✅ Payment Recorded & Receipt Issued
            </div>
          )}
          <div className="text-center border-b border-slate-200 pb-3">
            <p className="text-[11px] font-bold uppercase text-primary-green">MICROFINANCE COMPANY</p>
            <h3 className="text-lg font-extrabold text-slate-900">PAYMENT RECEIPT</h3>
            <p className="text-slate-500">Official Payment Confirmation</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between"><span className="text-slate-500">Receipt No</span><strong>REC-000145</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Payment ID</span><strong>PAY-000145</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Customer</span><strong>Kamal Perera</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Loan ID</span><strong>LN-00045</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Date</span><strong>03 Dec 2026</strong></div>
          </div>
          <div className="border-t border-b border-slate-200 py-2.5 space-y-1.5">
            <div className="flex justify-between"><span>Principal</span><span>Rs. 1,500</span></div>
            <div className="flex justify-between"><span>Interest</span><span>Rs. 700</span></div>
            <div className="flex justify-between"><span>Arrears & Penalty</span><span>Rs. 300</span></div>
          </div>
          <div className="flex justify-between text-base font-extrabold text-deep-green">
            <span>Total Paid</span>
            <span>Rs. 2,500</span>
          </div>
          <p className="text-[11px] text-center text-slate-400">
            Payment Confirmed – Sample · Employee: EMP-00012
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 rounded-xl bg-primary-green text-white font-semibold"
          >
            🖨️ Print / Download Receipt
          </button>
        </div>
      )}

      {/* 5. Pending Collections */}
      {activeTab === "Pending Collections" && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Loan ID</th>
                <th className="py-3 px-4">Due Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pendingRows.map((p) => (
                <tr key={p.loanId}>
                  <td className="py-3 px-4 font-semibold">{p.customer}</td>
                  <td className="py-3 px-4">{p.loanId}</td>
                  <td className="py-3 px-4 font-bold">{p.due}</td>
                  <td className="py-3 px-4 font-semibold text-rose-600">{p.status}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setActiveTab("New Collection")}
                      className="text-primary-green font-semibold hover:underline"
                    >
                      Collect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}
