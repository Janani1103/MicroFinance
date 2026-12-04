"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const customerBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/customer", icon: "🏠" },
  { label: "Apply Loan", href: "/customer/apply", icon: "📝" },
  { label: "My Loans", href: "/customer/loans", icon: "💳" },
  { label: "Receipts", href: "/customer#payment-history", icon: "📄" },
];

const SECTIONS = [
  "Loan Overview",
  "Loan Terms",
  "Repayment Summary",
  "Repayment Schedule",
  "Payment History",
  "Guarantor Details",
  "Documents",
] as const;

export default function CustomerLoanDetailsPage() {
  const params = useParams<{ id: string }>();
  const loanId = params.id || "LN-00045";
  const [activeTab, setActiveTab] = useState<(typeof SECTIONS)[number]>("Loan Overview");

  return (
    <DashboardShell
      title={`Loan Details · ${loanId}`}
      subtitle="Personal Loan · Active (Read-Only)"
      roleLabel="Customer"
      homeHref="/customer"
      bottomNavItems={customerBottomNav}
      showBack
      breadcrumbs={[
        { label: "Customer Portal", href: "/customer" },
        { label: "My Loans", href: "/customer/loans" },
        { label: loanId },
      ]}
    >
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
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

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs text-xs space-y-3">
        <h3 className="text-base font-bold text-deep-green">{activeTab}</h3>
        {activeTab === "Loan Overview" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
            <div className="flex justify-between"><span className="text-slate-500">Loan ID</span><strong>{loanId}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Product</span><strong>Personal Loan</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Original Amount</span><strong>Rs. 50,000</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Outstanding</span><strong className="text-rose-600">Rs. 25,000</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Disbursement Date</span><strong>01 Nov 2026</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Status</span><strong className="text-emerald-700">Active</strong></div>
          </div>
        )}
        {activeTab !== "Loan Overview" && (
          <p className="text-slate-600">
            Showing <strong>{activeTab}</strong> for <strong>{loanId}</strong> (Read-only customer view).
          </p>
        )}
      </section>
    </DashboardShell>
  );
}
