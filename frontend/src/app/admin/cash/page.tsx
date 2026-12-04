"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const adminBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/admin", icon: "🏠" },
  { label: "Loans", href: "/admin/loans", icon: "💳" },
  { label: "Collections", href: "/admin/collections", icon: "💰" },
  { label: "Finance", href: "/admin/finance", icon: "📊" },
  { label: "Settings", href: "/admin/settings", icon: "⚙️" },
];

export default function AdminCashPage() {
  const [handovers, setHandovers] = useState<any[]>([]);
  const [verifying, setVerifying] = useState<any>(null);
  const [actualCash, setActualCash] = useState("");
  const [remarks, setRemarks] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

  async function loadHandovers() {
    try {
      const res = await fetch(`${apiUrl}/cash-handovers`);
      const data = await res.json();
      setHandovers(data.handovers || []);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    loadHandovers();
  }, []);

  return (
    <DashboardShell
      title="Cash Management"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={adminBottomNav}
      showBack
    >
      <p className="text-xs text-slate-500 mb-3">
        <Link href="/admin" className="hover:text-primary-green">
          Dashboard
        </Link>{" "}
        / <span className="text-slate-800 font-medium">Cash Management</span>
      </p>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-xs">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            Employee Cash Handovers ({handovers.length})
          </h2>
        </div>

        <table className="w-full text-left border-collapse text-xs min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="p-3.5">Handover ID</th>
              <th className="p-3.5">Submitted Amount</th>
              <th className="p-3.5">Actual Received</th>
              <th className="p-3.5">Difference</th>
              <th className="p-3.5">Date</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {handovers.map((h) => (
              <tr key={h._id}>
                <td className="p-3.5 font-mono font-semibold text-deep-green">
                  {h.handoverId}
                </td>
                <td className="p-3.5 font-semibold">
                  Rs. {h.cashHandedOver.toLocaleString()}
                </td>
                <td className="p-3.5">
                  {h.cashActuallyReceived !== undefined
                    ? `Rs. ${h.cashActuallyReceived.toLocaleString()}`
                    : "-"}
                </td>
                <td className="p-3.5 font-semibold text-red-600">
                  {h.differenceAmount ? `Rs. ${h.differenceAmount}` : "0"}
                </td>
                <td className="p-3.5 text-slate-500">
                  {new Date(h.handoverDate).toLocaleDateString()}
                </td>
                <td className="p-3.5">
                  <span className="px-2.5 py-1 rounded-full bg-light-green text-deep-green capitalize font-semibold">
                    {h.status.replace("_", " ")}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  {h.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => {
                        setVerifying(h);
                        setActualCash(String(h.cashHandedOver));
                        setRemarks("");
                      }}
                      className="px-3 py-1 rounded-lg bg-primary-green text-white font-semibold"
                    >
                      Verify Cash
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {handovers.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-sm text-slate-500">
                  No cash handovers submitted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {verifying && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Verify Handover · {verifying.handoverId}
              </h3>
              <button
                type="button"
                onClick={() => setVerifying(null)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Submitted Amount:{" "}
              <strong>Rs. {verifying.cashHandedOver.toLocaleString()}</strong>
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Cash Actually Received (Rs.)
              </label>
              <input
                type="number"
                value={actualCash}
                onChange={(e) => setActualCash(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <textarea
              placeholder="Admin Remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows={2}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <button
              type="button"
              onClick={async () => {
                await fetch(`${apiUrl}/cash-handovers`, {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    handoverId: verifying._id,
                    status: "verified",
                    cashActuallyReceived: Number(actualCash),
                    remarks,
                  }),
                });
                setVerifying(null);
                await loadHandovers();
              }}
              className="w-full py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white text-xs font-semibold"
            >
              Confirm Verification
            </button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
