"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const empBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Employee Hub", href: "/admin/modules/employee-management", icon: "🧑‍💼" },
  { label: "All Staff", href: "/admin/employees", icon: "📋" },
  { label: "Assignments", href: "/admin/employees/assignments", icon: "🔗" },
  { label: "Performance", href: "/admin/employees/performance", icon: "📈" },
];

const SECTIONS = [
  "Personal Details",
  "Employment Details",
  "Salary Details",
  "Assigned Customers",
  "Collection History",
  "Activity Logs",
] as const;

export default function EmployeeProfilePage() {
  const params = useParams<{ id: string }>();
  const empId = params.id || "EMP-001";
  const [activeTab, setActiveTab] = useState<(typeof SECTIONS)[number]>("Personal Details");

  return (
    <DashboardShell
      title={`${empId} – Employee A`}
      subtitle="Field Collection Officer · Active"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management", href: "/admin/modules/employee-management" },
        { label: "All Employees", href: "/admin/employees" },
        { label: empId },
      ]}
    >
      {/* Profile KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Assigned Customers</p>
          <p className="text-2xl font-extrabold text-deep-green mt-1">45</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Monthly Salary (Basic + Commission)</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">Rs. 30,000</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <p className="text-xs text-slate-500">Today&apos;s Collection</p>
          <p className="text-2xl font-extrabold text-primary-green mt-1">Rs. 40,000</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
        {SECTIONS.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setActiveTab(sec)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${
              activeTab === sec
                ? "bg-deep-green text-white"
                : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs text-xs">
        <h3 className="text-sm font-bold text-deep-green mb-3">{activeTab}</h3>
        {activeTab === "Personal Details" && (
          <div className="space-y-2 max-w-md">
            <div className="flex justify-between"><span className="text-slate-500">Employee ID</span><span className="font-bold">{empId}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Full Name</span><span className="font-semibold">Kasun Silva (Employee A)</span></div>
            <div className="flex justify-between"><span className="text-slate-500">NIC</span><span className="font-semibold">199012345678</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Phone</span><span className="font-semibold">077 111 2233</span></div>
          </div>
        )}
        {activeTab === "Employment Details" && (
          <p className="text-slate-600">Role: Field Collection Officer · Joined: 2024-03-10 · Status: Active</p>
        )}
        {activeTab === "Salary Details" && (
          <p className="text-slate-600">Basic Salary: Rs. 25,000 · Commission: Rs. 5,000 · Total: Rs. 30,000</p>
        )}
        {activeTab === "Assigned Customers" && (
          <p className="text-slate-600">45 active customers assigned (e.g. CUS-1001 Nimal Perera, CUS-1003 Sunil Bandara).</p>
        )}
        {activeTab === "Collection History" && (
          <p className="text-slate-600">Today: Rs. 40,000 collected · Cash Handover: Submitted.</p>
        )}
        {activeTab === "Activity Logs" && (
          <p className="text-slate-600">• 09:42 AM: Recorded payment PAY-9001 (Rs. 1,000) for CUS-1001.</p>
        )}
      </section>
    </DashboardShell>
  );
}
