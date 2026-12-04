"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const employeeBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/employee", icon: "🏠" },
  { label: "Customers", href: "/employee/customers", icon: "👥" },
  { label: "Collect", href: "/employee/collections", icon: "💵" },
  { label: "Cash", href: "/employee/cash", icon: "🤝" },
];

const SECTIONS = [
  "Personal Details",
  "Contact & Address",
  "Employment / Business Details",
  "Customer Documents",
  "Loan History",
  "Active Loans",
  "Payment History",
  "Guarantor Details",
  "Field Visit History",
] as const;

export default function EmployeeCustomerProfilePage() {
  const params = useParams<{ id: string }>();
  const customerId = params.id || "CUS-00045";
  const [activeTab, setActiveTab] = useState<(typeof SECTIONS)[number]>("Personal Details");

  return (
    <DashboardShell
      title={`Kamal Perera · ${customerId}`}
      subtitle="07X XXX XXXX · Active Customer"
      roleLabel="Employee"
      homeHref="/employee"
      bottomNavItems={employeeBottomNav}
      showBack
      breadcrumbs={[
        { label: "Employee Dashboard", href: "/employee" },
        { label: "My Customers", href: "/employee/customers" },
        { label: customerId },
      ]}
    >
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Active Loans</p>
          <p className="text-xl font-extrabold text-deep-green mt-1">2</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Outstanding Balance</p>
          <p className="text-xl font-extrabold text-slate-900 mt-1">Rs. 45,000</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Total Repaid</p>
          <p className="text-xl font-extrabold text-emerald-700 mt-1">Rs. 30,000</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Next Payment</p>
          <p className="text-xl font-extrabold text-primary-green mt-1">Rs. 2,500</p>
        </div>
      </div>

      {/* Profile Actions */}
      <div className="flex flex-wrap gap-2 mb-5">
        <Link href="/employee/collections" className="px-3.5 py-2 rounded-xl bg-primary-green text-white text-xs font-semibold">
          💵 Collect Payment
        </Link>
        <button type="button" onClick={() => alert("Field visit recorded!")} className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700">
          🛵 Record Field Visit
        </button>
        <button type="button" onClick={() => alert("Follow-up added!")} className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700">
          📝 Add Follow-up
        </button>
        <a href="tel:0771234567" className="px-3.5 py-2 rounded-xl bg-emerald-50 text-deep-green text-xs font-semibold">
          📞 Contact Customer
        </a>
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

      <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs text-xs">
        <h3 className="text-sm font-bold text-deep-green mb-2">{activeTab}</h3>
        <p className="text-slate-600">
          Showing <strong>{activeTab}</strong> for <strong>Kamal Perera ({customerId})</strong>.
        </p>
      </section>
    </DashboardShell>
  );
}
