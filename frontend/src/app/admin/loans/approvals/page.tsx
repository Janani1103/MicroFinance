"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const loanBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Loan Hub", href: "/admin/modules/loan-management", icon: "💳" },
  { label: "Applications", href: "/admin/loans/applications", icon: "📝" },
  { label: "Approvals", href: "/admin/loans/approvals", icon: "✅" },
  { label: "Active Loans", href: "/admin/loans", icon: "📊" },
];

interface PendingApp {
  id: string;
  customerId: string;
  customerName: string;
  product: string;
  requestedAmount: number;
  durationDays: number;
  assignedEmployee: string;
  guarantor: string;
  previousLoans: string;
}

const initialPending: PendingApp[] = [
  {
    id: "APP-2026-0318",
    customerId: "CUS-1001",
    customerName: "Nimal Perera",
    product: "Small Business Loan",
    requestedAmount: 50000,
    durationDays: 60,
    assignedEmployee: "Kasun Silva",
    guarantor: "Saman Kumara (198745612300)",
    previousLoans: "1 Completed (On-Time)",
  },
  {
    id: "APP-2026-0319",
    customerId: "CUS-1002",
    customerName: "Kamala Jayawardena",
    product: "Personal Loan",
    requestedAmount: 100000,
    durationDays: 90,
    assignedEmployee: "Ruwan Fernando",
    guarantor: "Nimali Silva (199011223344)",
    previousLoans: "2 Completed (On-Time)",
  },
];

export default function LoanApprovalsPage() {
  const [apps, setApps] = useState(initialPending);
  const [calcAmount, setCalcAmount] = useState(50000);
  const [calcDuration, setCalcDuration] = useState(60);
  const [calcRate, setCalcRate] = useState(12);
  const [rejectReason, setRejectReason] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const interest = Math.round((calcAmount * calcRate) / 100);
  const totalRepayment = calcAmount + interest;
  const dailyInstallment = (totalRepayment / calcDuration).toFixed(2);

  const handleApprove = (id: string) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
    setStatusMsg(`Application ${id} approved and queued for Disbursement.`);
  };

  const handleReject = (id: string) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
    setStatusMsg(`Application ${id} rejected${rejectReason ? `: ${rejectReason}` : "."}`);
    setRejectReason("");
  };

  return (
    <DashboardShell
      title="Loan Approvals"
      subtitle="Review pending applications, calculate terms & authorize"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={loanBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Management", href: "/admin/modules/loan-management" },
        { label: "Loan Approvals" },
      ]}
    >
      {statusMsg && (
        <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-deep-green flex items-center justify-between">
          <span>✅ {statusMsg}</span>
          <Link href="/admin/loans/disbursement" className="underline">
            Go to Disbursement →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Approvals List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Pending Approvals ({apps.length})
          </h2>
          {apps.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
              All pending applications have been processed.
            </div>
          ) : (
            apps.map((app) => (
              <div
                key={app.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-primary-green">{app.id}</span>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {app.customerName} ({app.customerId})
                    </h3>
                    <p className="text-xs text-slate-500">
                      {app.product} · Assigned: {app.assignedEmployee}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Requested Amount</p>
                    <p className="text-lg font-extrabold text-deep-green">
                      Rs. {app.requestedAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-slate-500">Previous Loans:</span>{" "}
                    <strong className="text-slate-800">{app.previousLoans}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Guarantor:</span>{" "}
                    <strong className="text-slate-800">{app.guarantor}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <Link
                    href={`/admin/customers/${app.customerId}`}
                    className="text-xs font-semibold text-primary-green hover:underline"
                  >
                    View Customer Profile →
                  </Link>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Rejection reason (if rejecting)"
                      className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleReject(app.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApprove(app.id)}
                      className="px-4 py-1.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
                    >
                      Approve Loan
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Loan Calculator */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs h-fit">
          <h3 className="text-base font-bold text-deep-green mb-1">
            Loan Calculation Preview
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Preview repayment before approving
          </p>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                Loan Amount (Rs.)
              </label>
              <input
                type="number"
                value={calcAmount}
                onChange={(e) => setCalcAmount(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                Loan Duration
              </label>
              <select
                value={calcDuration}
                onChange={(e) => setCalcDuration(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value={30}>30 Days</option>
                <option value={60}>60 Days</option>
                <option value={90}>90 Days</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                Flat Interest Rate (%)
              </label>
              <input
                type="number"
                value={calcRate}
                onChange={(e) => setCalcRate(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">Principal</span>
              <span className="font-bold text-slate-900">Rs. {calcAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Interest</span>
              <span className="font-bold text-slate-900">Rs. {interest.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t border-emerald-200 pt-2">
              <span className="font-semibold text-deep-green">Total Repayment</span>
              <span className="font-extrabold text-deep-green">Rs. {totalRepayment.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Illustrative Daily Installment</span>
              <span className="font-bold text-primary-green">Rs. {dailyInstallment}</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            Calculator demo assumes flat interest for the entire term, with equal daily installments and no additional charges.
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
