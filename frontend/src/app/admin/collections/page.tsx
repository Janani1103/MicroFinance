"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Download, FileSpreadsheet, Printer, Receipt, Search } from "lucide-react";
import { toast } from "sonner";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { downloadCsv } from "@/lib/exportCsv";

const collectionBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "home" },
  { label: "Collections Hub", href: "/admin/modules/daily-collections", icon: "collections" },
  { label: "Today", href: "/admin/collections", icon: "list" },
  { label: "Schedule", href: "/admin/collections/schedule", icon: "calendar" },
  { label: "Handovers", href: "/admin/cash", icon: "handshake" },
];

type PaymentStatus = "Paid" | "Partial" | "Pending";

interface CollectionRow {
  paymentId: string;
  customerId: string;
  customerName: string;
  nic: string;
  loanId: string;
  employee: string;
  dueAmount: number;
  paidAmount: number;
  paymentTime: string;
  method: "Cash" | "Bank Transfer";
  status: PaymentStatus;
}

const initialCollections: CollectionRow[] = [
  {
    paymentId: "PAY-9001",
    customerId: "CUS-1001",
    customerName: "Nimal Perera",
    nic: "198812345678",
    loanId: "LN1001",
    employee: "Employee A",
    dueAmount: 1000,
    paidAmount: 1000,
    paymentTime: "09:42 AM",
    method: "Cash",
    status: "Paid",
  },
  {
    paymentId: "PAY-9002",
    customerId: "CUS-1002",
    customerName: "Kamala Jayawardena",
    nic: "199256789012",
    loanId: "LN1002",
    employee: "Employee B",
    dueAmount: 1500,
    paidAmount: 1000,
    paymentTime: "11:15 AM",
    method: "Cash",
    status: "Partial",
  },
  {
    paymentId: "PAY-9003",
    customerId: "CUS-1003",
    customerName: "Sunil Bandara",
    nic: "198534567890",
    loanId: "LN1003",
    employee: "Employee C",
    dueAmount: 1200,
    paidAmount: 0,
    paymentTime: "-",
    method: "Cash",
    status: "Pending",
  },
];

const statusTone: Record<PaymentStatus, BadgeTone> = {
  Paid: "emerald",
  Partial: "amber",
  Pending: "rose",
};

export default function TodaysCollectionsPage() {
  const [customerQuery, setCustomerQuery] = useState("");
  const [loanQuery, setLoanQuery] = useState("");
  const [employeeFilter, setEmployeeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");

  const filtered = useMemo(() => {
    return initialCollections.filter((row) => {
      if (
        customerQuery &&
        !row.customerName.toLowerCase().includes(customerQuery.toLowerCase()) &&
        !row.nic.includes(customerQuery)
      ) {
        return false;
      }
      if (loanQuery && !row.loanId.toLowerCase().includes(loanQuery.toLowerCase())) {
        return false;
      }
      if (employeeFilter !== "All" && row.employee !== employeeFilter) {
        return false;
      }
      if (statusFilter !== "All" && row.status !== statusFilter) {
        return false;
      }
      if (methodFilter !== "All" && row.method !== methodFilter) {
        return false;
      }
      return true;
    });
  }, [customerQuery, loanQuery, employeeFilter, statusFilter, methodFilter]);

  return (
    <DashboardShell
      title="Today's Collections"
      subtitle="Monitor today's payments, receipts & collector activity"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={collectionBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Daily Collections", href: "/admin/modules/daily-collections" },
        { label: "Today's Collections" },
      ]}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Collection Records{" "}
          <span className="text-sm font-semibold text-slate-400 tabular-nums">
            ({filtered.length})
          </span>
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />}
            onClick={() => {
              downloadCsv(
                "todays-collections.csv",
                ["Payment ID", "Customer", "NIC", "Loan ID", "Employee", "Due Amount", "Paid Amount", "Time", "Method", "Status"],
                filtered.map((r) => [
                  r.paymentId,
                  r.customerName,
                  r.nic,
                  r.loanId,
                  r.employee,
                  r.dueAmount,
                  r.paidAmount,
                  r.paymentTime,
                  r.method,
                  r.status,
                ])
              );
              toast.success("Downloaded todays-collections.csv");
            }}
          >
            Export Excel
          </Button>
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-3.5 h-3.5 text-slate-500" />}
            onClick={() => window.print()}
          >
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-5 shadow-2xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={customerQuery}
            onChange={(e) => setCustomerQuery(e.target.value)}
            placeholder="Customer Name or NIC..."
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>
        <input
          type="text"
          value={loanQuery}
          onChange={(e) => setLoanQuery(e.target.value)}
          placeholder="Loan ID (e.g. LN1001)..."
          className="px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
        />
        <select
          value={employeeFilter}
          onChange={(e) => setEmployeeFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
        >
          <option value="All">Employee: All</option>
          <option value="Employee A">Employee A</option>
          <option value="Employee B">Employee B</option>
          <option value="Employee C">Employee C</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
        >
          <option value="All">Status: All</option>
          <option value="Paid">Paid</option>
          <option value="Partial">Partial</option>
          <option value="Pending">Pending</option>
        </select>
        <select
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
        >
          <option value="All">Method: All</option>
          <option value="Cash">Cash</option>
          <option value="Bank Transfer">Bank Transfer</option>
        </select>
      </section>

      {/* Table */}
      <section className="bg-white border border-slate-200/80 rounded-2xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Payment ID</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Loan ID</th>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Due Amount</th>
                <th className="py-3.5 px-4">Paid Amount</th>
                <th className="py-3.5 px-4">Time</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((row) => (
                <tr key={row.paymentId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-emerald-700 tabular-nums">
                    {row.paymentId}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    <Link href={`/admin/customers/${row.customerId}`} className="hover:text-emerald-700 hover:underline">
                      {row.customerName}
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 tabular-nums">{row.loanId}</td>
                  <td className="py-3.5 px-4 text-slate-700">{row.employee}</td>
                  <td className="py-3.5 px-4 tabular-nums">Rs. {row.dueAmount.toLocaleString()}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-700 tabular-nums">
                    Rs. {row.paidAmount.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 tabular-nums">{row.paymentTime}</td>
                  <td className="py-3.5 px-4">
                    <Badge tone={statusTone[row.status]}>{row.status}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        variant="soft"
                        size="xs"
                        leftIcon={<Receipt className="w-3.5 h-3.5" />}
                        onClick={() => window.print()}
                      >
                        Receipt
                      </Button>
                      <Button
                        variant="secondary"
                        size="xs"
                        leftIcon={<Printer className="w-3.5 h-3.5" />}
                        onClick={() => window.print()}
                      >
                        Print
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
}
