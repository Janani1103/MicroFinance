"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const customerBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Customer Hub", href: "/admin/modules/customer-management", icon: "👥" },
  { label: "All Customers", href: "/admin/customers", icon: "📋" },
  { label: "Add Customer", href: "/admin/customers/new", icon: "➕" },
  { label: "Reports", href: "/admin/reports", icon: "📑" },
];

type ProfileTab =
  | "Overview"
  | "Loans"
  | "Payments"
  | "Arrears"
  | "Guarantors"
  | "Documents"
  | "Activity"
  | "Notes";

const TABS: ProfileTab[] = [
  "Overview",
  "Loans",
  "Payments",
  "Arrears",
  "Guarantors",
  "Documents",
  "Activity",
  "Notes",
];

export default function CustomerProfilePage({ customerId }: { customerId: string }) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [status, setStatus] = useState<"Active" | "Inactive" | "Suspended" | "Blacklisted">("Active");
  const [assignedEmployee, setAssignedEmployee] = useState("Kasun Silva");
  const [blacklistReason, setBlacklistReason] = useState("");
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [payments, setPayments] = useState<
    {
      _id: string;
      receiptNumber: string;
      loanId?: { loanId?: string };
      amountPaid: number;
      documentChargeAmount?: number;
      totalReceived?: number;
      paymentMethod?: string;
      status: string;
      collectedAt?: string;
    }[]
  >([]);
  const [paymentsLoading, setPaymentsLoading] = useState(false);

  useEffect(() => {
    if (activeTab !== "Payments") return;
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPaymentsLoading(true);
    fetch(`${apiUrl}/collections`)
      .then((r) => r.json())
      .then((data) => {
        const list = Array.isArray(data.collections) ? data.collections : [];
        const matched = list.filter(
          (c: { customerId?: { customerId?: string; _id?: string } }) =>
            c.customerId?.customerId === customerId ||
            c.customerId?._id === customerId
        );
        setPayments(matched.length > 0 ? matched : list.slice(0, 10));
      })
      .catch(() => {
        setPayments([]);
      })
      .finally(() => setPaymentsLoading(false));
  }, [activeTab, customerId]);

  return (
    <DashboardShell
      title={`Customer Profile · ${customerId}`}
      subtitle="Detailed customer overview, loans, payments & verification"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={customerBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Customer Management", href: "/admin/modules/customer-management" },
        { label: "All Customers", href: "/admin/customers" },
        { label: customerId },
      ]}
    >
      {/* Profile Header & Action Buttons */}
      <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 mb-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-light-green text-deep-green flex items-center justify-center text-2xl font-extrabold shrink-0">
              NP
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900">Nimal Perera</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {status}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {customerId} · NIC: 198812345678 · Registered: 2026-01-12 · Assigned: <strong>{assignedEmployee}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/customers/new`}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
            >
              ✏️ Edit Customer
            </Link>
            <button
              type="button"
              onClick={() => {
                const next = assignedEmployee === "Kasun Silva" ? "Ruwan Fernando" : "Kasun Silva";
                setAssignedEmployee(next);
              }}
              className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-xs font-semibold text-sky-700"
            >
              🧑‍💼 Assign Employee
            </button>
            <button
              type="button"
              onClick={() => setShowStatusModal((v) => !v)}
              className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-xs font-semibold text-amber-800"
            >
              🔄 Change Status
            </button>
            <a
              href="https://wa.me/94771234567?text=Hello%20Nimal%2C%20friendly%20reminder%20regarding%20your%20MicroFinance%20installment."
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700"
            >
              💬 WhatsApp Reminder
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-2 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
            >
              📥 Download Report
            </button>
          </div>
        </div>

        {showStatusModal && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-slate-700">Set Status:</span>
            {(["Active", "Inactive", "Suspended", "Blacklisted"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  status === s
                    ? "bg-deep-green text-white border-deep-green"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
            {status === "Blacklisted" && (
              <input
                type="text"
                value={blacklistReason}
                onChange={(e) => setBlacklistReason(e.target.value)}
                placeholder="Enter blacklist reason (Admin approval)..."
                className="flex-1 min-w-48 px-3 py-1.5 rounded-lg border border-rose-300 text-xs"
              />
            )}
          </div>
        )}
      </section>

      {/* Customer Profile Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab
                ? "bg-deep-green text-white shadow-xs"
                : "bg-white border border-slate-200 text-slate-600 hover:border-primary-green"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
        {activeTab === "Overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div>
              <h3 className="text-sm font-bold text-deep-green mb-3">Personal & Contact Details</h3>
              <dl className="space-y-2">
                <div className="flex justify-between"><dt className="text-slate-500">Customer ID</dt><dd className="font-semibold">{customerId}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Full Name</dt><dd className="font-semibold">Nimal Perera</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">NIC Number</dt><dd className="font-semibold">198812345678</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Mobile / WhatsApp</dt><dd className="font-semibold">077 123 4567</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Address</dt><dd className="font-semibold">No. 12, Galle Road, Dehiwala</dd></div>
              </dl>
            </div>
            <div>
              <h3 className="text-sm font-bold text-deep-green mb-3">Business & Assignment</h3>
              <dl className="space-y-2">
                <div className="flex justify-between"><dt className="text-slate-500">Business Name</dt><dd className="font-semibold">Perera Stores (Retail)</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Monthly Income</dt><dd className="font-semibold">Rs. 85,000</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Assigned Employee</dt><dd className="font-semibold">{assignedEmployee}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Registration Date</dt><dd className="font-semibold">2026-01-12</dd></div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === "Loans" && (
          <div className="text-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-deep-green">Current & Previous Loans</h3>
              <Link href="/admin/loans" className="text-primary-green font-semibold hover:underline">View All Loans →</Link>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">Loan #LN1001 · Business Micro Loan</p>
                <p className="text-slate-500">Principal: Rs. 50,000 · Balance: Rs. 22,500</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">Active</span>
            </div>
          </div>
        )}

        {activeTab === "Payments" && (
          <div className="text-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-deep-green">Full Payment History</h3>
                <p className="text-[11px] text-slate-500">
                  Complete installment, document charge, and receipt records
                </p>
              </div>
              <Link href="/admin/collections" className="text-primary-green font-semibold hover:underline">
                View All Collections →
              </Link>
            </div>

            {paymentsLoading ? (
              <p className="py-6 text-center text-slate-500">Loading payment history...</p>
            ) : payments.length === 0 ? (
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center text-slate-500">
                No payment records found for {customerId}.
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Receipt</th>
                      <th className="py-2.5 px-3">Loan ID</th>
                      <th className="py-2.5 px-3">Amount Paid</th>
                      <th className="py-2.5 px-3">Doc Charge</th>
                      <th className="py-2.5 px-3">Total</th>
                      <th className="py-2.5 px-3">Method</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map((p) => (
                      <tr key={p._id} className="hover:bg-slate-50/80">
                        <td className="py-2.5 px-3 text-slate-600 tabular-nums">
                          {p.collectedAt
                            ? new Date(p.collectedAt).toLocaleDateString()
                            : "-"}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-deep-green tabular-nums">
                          {p.receiptNumber}
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 tabular-nums">
                          {p.loanId?.loanId || "-"}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-700 tabular-nums">
                          Rs. {p.amountPaid.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 tabular-nums">
                          Rs. {(p.documentChargeAmount || 0).toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-slate-900 tabular-nums">
                          Rs. {(p.totalReceived ?? p.amountPaid).toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 capitalize text-slate-600">
                          {p.paymentMethod || "cash"}
                        </td>
                        <td className="py-2.5 px-3 capitalize font-semibold text-emerald-700">
                          {p.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "Arrears" && (
          <div className="text-xs">
            <h3 className="text-sm font-bold text-deep-green mb-2">Missed Payments & Interest</h3>
            <p className="text-slate-500">No overdue arrears currently recorded for {customerId}.</p>
          </div>
        )}

        {activeTab === "Guarantors" && (
          <div className="text-xs">
            <h3 className="text-sm font-bold text-deep-green mb-2">Guarantor Information</h3>
            <p className="text-slate-700 font-semibold">Saman Kumara · NIC: 198745612300 · Phone: 071 445 6677</p>
          </div>
        )}

        {activeTab === "Documents" && (
          <div className="text-xs">
            <h3 className="text-sm font-bold text-deep-green mb-3">NIC, Photos & Signatures</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {["NIC Front", "NIC Back", "Customer Signature", "Business Photo"].map((doc) => (
                <div key={doc} className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center font-semibold text-slate-600">
                  📄 {doc}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Activity" && (
          <div className="text-xs space-y-2">
            <h3 className="text-sm font-bold text-deep-green mb-2">Customer Activity History</h3>
            <p className="text-slate-600">• 2026-01-12: Customer registered by Admin</p>
            <p className="text-slate-600">• 2026-01-15: Loan #LN1001 disbursed (Rs. 50,000)</p>
          </div>
        )}

        {activeTab === "Notes" && (
          <div className="text-xs space-y-3">
            <h3 className="text-sm font-bold text-deep-green">Admin & Employee Notes</h3>
            <textarea
              rows={3}
              placeholder="Add an internal note about this customer..."
              className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-primary-green"
            />
          </div>
        )}
      </section>
    </DashboardShell>
  );
}
