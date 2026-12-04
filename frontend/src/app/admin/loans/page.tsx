"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";
import { NewLoanApplicationWizard } from "@/components/NewLoanApplicationWizard";

const adminBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/admin", icon: "🏠" },
  { label: "Loans", href: "/admin/loans", icon: "💳" },
  { label: "Collections", href: "/admin/collections", icon: "💰" },
  { label: "Finance", href: "/admin/modules/finance-management", icon: "bank" },
  { label: "Settings", href: "/admin/modules/system-management", icon: "settings" },
];

interface LoanItem {
  _id: string;
  loanId: string;
  principalAmount: number;
  totalPayable?: number;
  dailyInstallment: number;
  remainingBalance: number;
  status: string;
  createdAt?: string;
  customerId?: { _id?: string; fullName: string; customerId: string };
  loanProductId?: { name: string; durationDays: number };
  durationDays: number;
}

const loanModules = [
  { label: "New Loan Application", filter: "new", icon: "📝" },
  { label: "Loan Applications", filter: "all", icon: "📋" },
  { label: "Loan Approvals", filter: "pending", icon: "✅" },
  { label: "Loan Disbursement", filter: "approved", icon: "💸" },
  { label: "Active Loans", filter: "active", icon: "💳" },
  { label: "Repayment Schedules", filter: "active", icon: "📅" },
  { label: "Overdue Loans", filter: "overdue", icon: "⚠️" },
  { label: "Interest Management", href: "/admin/interest-settings", icon: "📈" },
  { label: "Loan Documents", filter: "all", icon: "📄" },
  { label: "Loan Settlements", filter: "completed", icon: "🤝" },
  { label: "Loan Products", href: "/admin/loan-products", icon: "📦" },
  { label: "Loan Settings", href: "/admin/loan-products", icon: "⚙️" },
];

export default function AdminLoansPage() {
  const [loans, setLoans] = useState<LoanItem[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [approvingLoan, setApprovingLoan] = useState<LoanItem | null>(null);
  const [approvedAmount, setApprovedAmount] = useState("");
  const [approvalNotes, setApprovalNotes] = useState("");
  const [disbursingLoan, setDisbursingLoan] = useState<LoanItem | null>(null);
  const [disburseMethod, setDisburseMethod] = useState("Cash");
  const [bankAccount, setBankAccount] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [settlingLoan, setSettlingLoan] = useState<LoanItem | null>(null);
  const [discountAmount, setDiscountAmount] = useState("0");
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

  async function loadLoans() {
    try {
      const res = await fetch(`${apiUrl}/loans`);
      const data = await res.json();
      setLoans(data.loans || []);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    loadLoans();
  }, []);

  async function updateStatus(
    loanId: string,
    status: string,
    extra?: { approvedAmount?: number; approvalNotes?: string }
  ) {
    await fetch(`${apiUrl}/loans`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ loanId, status, ...extra }),
    });
    setApprovingLoan(null);
    await loadLoans();
  }

  const totalLoanAmount = loans.reduce((s, l) => s + l.principalAmount, 0);
  const activeCount = loans.filter((l) => l.status === "active").length;
  const pendingCount = loans.filter((l) => l.status === "pending").length;
  const overdueCount = loans.filter((l) => l.status === "overdue").length;

  const filteredLoans =
    statusFilter === "all" || statusFilter === "new"
      ? loans
      : loans.filter((l) => l.status === statusFilter);

  return (
    <DashboardShell
      title="Loan Management"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={adminBottomNav}
      showBack
    >
      {/* Breadcrumb */}
      <p className="text-xs text-slate-500 mb-3">
        <Link href="/admin" className="hover:text-primary-green">
          Dashboard
        </Link>{" "}
        / <span className="text-slate-800 font-medium">Loan Management</span>
      </p>

      {/* Top Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-light-green border border-emerald-200 rounded-2xl p-4">
          <p className="text-xs font-medium text-deep-green">Total Loan Amount</p>
          <p className="text-xl font-extrabold text-deep-green mt-1">
            Rs. {totalLoanAmount.toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs font-medium text-slate-500">Active Loans</p>
          <p className="text-xl font-extrabold text-primary-green mt-1">
            {activeCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs font-medium text-slate-500">
            Pending Applications
          </p>
          <p className="text-xl font-extrabold text-amber-600 mt-1">
            {pendingCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs font-medium text-slate-500">Overdue Loans</p>
          <p className="text-xl font-extrabold text-red-600 mt-1">
            {overdueCount}
          </p>
        </div>
      </div>

      {/* 12 Main Loan Management Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {loanModules.map((mod) =>
          mod.href ? (
            <Link
              key={mod.label}
              href={mod.href}
              className="group bg-white border border-slate-200 hover:border-primary-green rounded-2xl p-4 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-light-green text-deep-green flex items-center justify-center text-xl shrink-0">
                  {mod.icon}
                </span>
                <span className="text-sm font-bold text-slate-900 group-hover:text-deep-green">
                  {mod.label}
                </span>
              </div>
              <span className="w-7 h-7 rounded-full bg-primary-green text-white flex items-center justify-center text-xs font-bold shrink-0">
                →
              </span>
            </Link>
          ) : (
            <button
              key={mod.label}
              type="button"
              onClick={() => setStatusFilter(mod.filter || "all")}
              className={`group text-left bg-white border rounded-2xl p-4 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3 ${
                statusFilter === mod.filter
                  ? "border-primary-green ring-1 ring-primary-green"
                  : "border-slate-200 hover:border-primary-green"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-light-green text-deep-green flex items-center justify-center text-xl shrink-0">
                  {mod.icon}
                </span>
                <span className="text-sm font-bold text-slate-900 group-hover:text-deep-green">
                  {mod.label}
                </span>
              </div>
              <span className="w-7 h-7 rounded-full bg-primary-green text-white flex items-center justify-center text-xs font-bold shrink-0">
                →
              </span>
            </button>
          )
        )}
      </div>

      {/* New Loan Application 6-Step Wizard */}
      {statusFilter === "new" && (
        <NewLoanApplicationWizard
          onSuccess={() => {
            setStatusFilter("all");
            loadLoans();
          }}
          onCancel={() => setStatusFilter("all")}
        />
      )}

      {/* Loans List */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-slate-800 capitalize">
          {statusFilter === "all" ? "All Loans" : `${statusFilter} Loans`} (
          {filteredLoans.length})
        </h2>
      </div>

      {/* Loans Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-xs">
        <table className="w-full text-left border-collapse min-w-[950px] text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="p-3.5">Application ID</th>
              <th className="p-3.5">Customer</th>
              <th className="p-3.5">Principal</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Daily</th>
              <th className="p-3.5">Paid</th>
              <th className="p-3.5">Outstanding</th>
              <th className="p-3.5">Start Date</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLoans.map((loan) => {
              const totalPay = loan.totalPayable || loan.principalAmount;
              const paidAmt = Math.max(0, totalPay - loan.remainingBalance);
              return (
              <tr key={loan._id} className="hover:bg-slate-50/70">
                <td className="p-3.5 font-mono font-semibold text-deep-green">
                  {loan.loanId}
                </td>
                <td className="p-3.5">
                  <Link
                    href={`/admin/customers/${loan.customerId?._id || ""}`}
                    className="font-semibold text-slate-900 hover:text-primary-green"
                  >
                    {loan.customerId?.fullName || "Customer"}
                  </Link>
                  <p className="text-[11px] font-mono text-slate-500">
                    {loan.customerId?.customerId || "-"}
                  </p>
                </td>
                <td className="p-3.5 font-semibold">
                  Rs. {loan.principalAmount.toLocaleString()}
                </td>
                <td className="p-3.5">{loan.durationDays} Days</td>
                <td className="p-3.5">Rs. {loan.dailyInstallment}</td>
                <td className="p-3.5 text-primary-green font-semibold">
                  Rs. {paidAmt.toLocaleString()}
                </td>
                <td className="p-3.5 font-semibold">
                  Rs. {loan.remainingBalance.toLocaleString()}
                </td>
                <td className="p-3.5 text-slate-500">
                  {loan.createdAt
                    ? new Date(loan.createdAt).toLocaleDateString()
                    : "-"}
                </td>
                <td className="p-3.5">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-light-green text-deep-green capitalize">
                    {loan.status}
                  </span>
                </td>
                <td className="p-3.5 text-right whitespace-nowrap space-x-1.5">
                  {loan.status === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setApprovingLoan(loan);
                          setApprovedAmount(String(loan.principalAmount));
                          setApprovalNotes("");
                        }}
                        className="px-2.5 py-1 rounded-lg bg-primary-green text-white font-semibold"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStatus(loan._id, "rejected")}
                        className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 font-semibold"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {loan.status === "approved" && (
                    <button
                      type="button"
                      onClick={() => {
                        setDisbursingLoan(loan);
                        setDisburseMethod("Cash");
                        setBankAccount("");
                        setTransactionRef("");
                      }}
                      className="px-2.5 py-1 rounded-lg bg-deep-green text-white font-semibold"
                    >
                      Disburse
                    </button>
                  )}
                  {loan.status === "active" && (
                    <button
                      type="button"
                      onClick={() => {
                        setSettlingLoan(loan);
                        setDiscountAmount("0");
                      }}
                      className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 font-semibold"
                    >
                      Settle
                    </button>
                  )}
                  <Link
                    href={`/admin/loans/${loan._id}/schedule`}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 font-semibold"
                  >
                    Schedule
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-2.5 py-1 rounded-lg bg-light-green text-deep-green font-semibold"
                  >
                    Print
                  </button>
                </td>
              </tr>
              );
            })}
            {filteredLoans.length === 0 && (
              <tr>
                <td colSpan={9} className="p-8 text-center text-sm text-slate-500">
                  No loan applications found for this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* Loan Approval Modal */}
      {approvingLoan && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Approve Loan · {approvingLoan.loanId}
              </h3>
              <button
                type="button"
                onClick={() => setApprovingLoan(null)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <p>
                <strong>Customer:</strong>{" "}
                {approvingLoan.customerId?.fullName || "-"}
              </p>
              <p>
                <strong>Requested Amount:</strong> Rs.{" "}
                {approvingLoan.principalAmount.toLocaleString()}
              </p>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Approved Amount (Full or Reduced)
              </label>
              <input
                type="number"
                value={approvedAmount}
                onChange={(e) => setApprovedAmount(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <textarea
              placeholder="Approval Notes"
              value={approvalNotes}
              onChange={(e) => setApprovalNotes(e.target.value)}
              rows={2}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() =>
                  updateStatus(approvingLoan._id, "approved", {
                    approvedAmount: Number(approvedAmount),
                    approvalNotes,
                  })
                }
                className="flex-1 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
              >
                Confirm Approval
              </button>
              <button
                type="button"
                onClick={() =>
                  updateStatus(approvingLoan._id, "rejected", {
                    approvalNotes,
                  })
                }
                className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 text-xs font-semibold"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Loan Disbursement Modal */}
      {disbursingLoan && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Disburse Loan · {disbursingLoan.loanId}
              </h3>
              <button
                type="button"
                onClick={() => setDisbursingLoan(null)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Amount to Release:{" "}
              <strong>Rs. {disbursingLoan.principalAmount.toLocaleString()}</strong>
            </p>
            <select
              value={disburseMethod}
              onChange={(e) => setDisburseMethod(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="Cash">Cash (Deduct from Cash in Hand)</option>
              <option value="Bank Transfer">
                Bank Transfer (Deduct from Bank Account)
              </option>
            </select>
            {disburseMethod === "Bank Transfer" && (
              <input
                placeholder="Bank Account Name / Number"
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            )}
            <input
              placeholder="Transaction Reference"
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={async () => {
                  await fetch(`${apiUrl}/loans/disburse`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      loanId: disbursingLoan._id,
                      disbursementMethod: disburseMethod,
                      bankAccount,
                      transactionRef,
                    }),
                  });
                  setDisbursingLoan(null);
                  await loadLoans();
                }}
                className="flex-1 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
              >
                Disburse &amp; Activate Loan
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-light-green text-deep-green text-xs font-semibold"
              >
                🖨️ Voucher
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Loan Settlement Modal */}
      {settlingLoan && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Early Settlement · {settlingLoan.loanId}
              </h3>
              <button
                type="button"
                onClick={() => setSettlingLoan(null)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <p>
                <strong>Customer:</strong>{" "}
                {settlingLoan.customerId?.fullName || "-"}
              </p>
              <p>
                <strong>Original Principal:</strong> Rs.{" "}
                {settlingLoan.principalAmount.toLocaleString()}
              </p>
              <p>
                <strong>Remaining Balance:</strong> Rs.{" "}
                {settlingLoan.remainingBalance.toLocaleString()}
              </p>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Approved Discount (Rs.)
              </label>
              <input
                type="number"
                min="0"
                value={discountAmount}
                onChange={(e) => setDiscountAmount(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="p-3 rounded-xl bg-light-green text-deep-green text-xs font-bold flex justify-between">
              <span>Final Settlement Amount:</span>
              <span>
                Rs.{" "}
                {Math.max(
                  0,
                  settlingLoan.remainingBalance - Number(discountAmount || 0)
                ).toLocaleString()}
              </span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={async () => {
                  const finalAmt = Math.max(
                    0,
                    settlingLoan.remainingBalance - Number(discountAmount || 0)
                  );
                  await fetch(`${apiUrl}/loans/settle`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      loanId: settlingLoan._id,
                      discountAmount: Number(discountAmount || 0),
                      finalPaymentAmount: finalAmt,
                    }),
                  });
                  setSettlingLoan(null);
                  await loadLoans();
                }}
                className="flex-1 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
              >
                Approve &amp; Settle Loan
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-light-green text-deep-green text-xs font-semibold"
              >
                🖨️ Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
