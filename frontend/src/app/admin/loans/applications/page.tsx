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

export default function LoanApplicationsPage() {
  const [slide, setSlide] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);

  return (
    <DashboardShell
      title="Loan Applications"
      subtitle="Create and process new loan applications"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={loanBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Loan Management", href: "/admin/modules/loan-management" },
        { label: "Loan Applications" },
      ]}
    >
      {submitted ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-xs max-w-xl mx-auto">
          <div className="text-4xl mb-3">✅</div>
          <h2 className="text-xl font-extrabold text-deep-green">
            Loan Application Submitted!
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Application <strong>APP-2026-0321</strong> has been sent to{" "}
            <strong>Pending Approvals</strong> for Admin authorization.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/admin/loans/approvals"
              className="px-4 py-2 rounded-xl bg-primary-green text-white text-sm font-semibold"
            >
              Go to Pending Approvals
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSlide(1);
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
            >
              New Application
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Slide Switcher */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSlide(1)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                slide === 1
                  ? "bg-deep-green text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              Slide 01 · Customer & Loan Details
            </button>
            <button
              type="button"
              onClick={() => setSlide(2)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                slide === 2
                  ? "bg-deep-green text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              Slide 02 · Guarantor & Verification
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            {slide === 1 ? (
              <>
                {/* Customer Information */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-base font-bold text-deep-green mb-4">
                    Customer Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Application ID</label>
                      <input type="text" value="APP-2026-0321" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Customer ID *</label>
                      <input type="text" required placeholder="CUS-1001" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Full Name *</label>
                      <input type="text" required placeholder="Nimal Perera" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">NIC Number *</label>
                      <input type="text" required placeholder="198812345678" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Contact Number *</label>
                      <input type="tel" required placeholder="0771234567" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Address</label>
                      <input type="text" placeholder="No. 12, Galle Road" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Occupation</label>
                      <input type="text" placeholder="Shop Owner" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Monthly Income (Rs.)</label>
                      <input type="number" placeholder="85000" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                  </div>
                </section>

                {/* Loan Information */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-base font-bold text-deep-green mb-4">
                    Loan Information & Attachments
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Loan Product</label>
                      <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                        <option>Small Business Loan (Rs. 50,000)</option>
                        <option>Personal Loan (Rs. 100,000)</option>
                        <option>Emergency Loan (Rs. 30,000)</option>
                        <option>Shop Development Loan (Rs. 150,000)</option>
                        <option>Custom Loan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Requested Amount (Rs.)</label>
                      <input type="number" defaultValue={50000} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Loan Duration</label>
                      <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                        <option>30 Days</option>
                        <option>45 Days</option>
                        <option>60 Days</option>
                        <option>90 Days</option>
                        <option>120 Days</option>
                        <option>180 Days</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Repayment Frequency</label>
                      <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                        <option>Daily</option>
                        <option>Weekly</option>
                        <option>Monthly</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Interest Rate (%)</label>
                      <input type="number" defaultValue={12} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Loan Purpose</label>
                      <input type="text" placeholder="Inventory expansion" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-600 mb-1">Professional Notes</label>
                      <input type="text" placeholder="Field officer assessment..." className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                  </div>
                </section>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSlide(2)}
                    className="px-6 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
                  >
                    Next: Guarantor & Verification →
                  </button>
                </div>
              </>
            ) : (
              <>
                <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                  <h3 className="text-base font-bold text-deep-green mb-4">
                    Slide 02 – Guarantor & Verification
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Guarantor Full Name *</label>
                      <input type="text" required placeholder="Saman Kumara" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Guarantor NIC *</label>
                      <input type="text" required placeholder="198745612300" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Contact Number *</label>
                      <input type="tel" required placeholder="0714456677" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Address</label>
                      <input type="text" placeholder="Dehiwala" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Occupation</label>
                      <input type="text" placeholder="Merchant" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Relationship</label>
                      <input type="text" placeholder="Business Partner" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-600 mb-1">Employee Recommendation</label>
                      <input type="text" placeholder="Recommended for approval based on shop cashflow" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-600 mb-1">Admin Remarks</label>
                      <input type="text" placeholder="Pending final review" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
                    </div>
                  </div>
                </section>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSlide(1)}
                    className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    ← Back to Slide 01
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
                  >
                    Submit Application for Approval
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
