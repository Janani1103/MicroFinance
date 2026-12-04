"use client";

import React from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const empBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Employee Hub", href: "/admin/modules/employee-management", icon: "🧑‍💼" },
  { label: "All Staff", href: "/admin/employees", icon: "📋" },
  { label: "Assignments", href: "/admin/employees/assignments", icon: "🔗" },
  { label: "Performance", href: "/admin/employees/performance", icon: "📈" },
];

const summaryCards = [
  { label: "Total Employees", value: "25", sub: "Registered employees", icon: "🧑‍💼", accent: "bg-sky-50 text-sky-700" },
  { label: "Active Employees", value: "21", sub: "Currently active", icon: "✅", accent: "bg-emerald-50 text-primary-green" },
  { label: "Present Today", value: "18", sub: "Attendance records", icon: "📅", accent: "bg-light-green text-deep-green" },
  { label: "On Leave", value: "2", sub: "Approved leave", icon: "🏖️", accent: "bg-amber-50 text-amber-700" },
];

const navButtons = [
  {
    title: "All Employees",
    description: "View and manage all registered staff",
    href: "/admin/employees",
    icon: "📋",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    title: "Add Employee",
    description: "Register a new staff member & login account",
    href: "/admin/employees/new",
    icon: "➕",
    accent: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    title: "Employee Profiles",
    description: "Personal details, salary & documents",
    href: "/admin/employees/EMP-001",
    icon: "👤",
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    title: "Customer Assignments",
    description: "Assign & transfer customers between officers",
    href: "/admin/employees/assignments",
    icon: "🔗",
    accent: "bg-violet-50 text-violet-700 border-violet-200",
  },
  {
    title: "Attendance",
    description: "Daily staff attendance & leave records",
    href: "/admin/employees/attendance",
    icon: "🕒",
    accent: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  {
    title: "Field Activities",
    description: "Field collection visits & expense records",
    href: "/admin/employees/field-activities",
    icon: "🛵",
    accent: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    title: "Employee Performance",
    description: "Collection efficiency, visits & handovers",
    href: "/admin/employees/performance",
    icon: "📈",
    accent: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    title: "Inactive Employees",
    description: "Resigned & inactive staff records",
    href: "/admin/employees?status=Inactive",
    icon: "⏸️",
    accent: "bg-slate-100 text-slate-700 border-slate-300",
  },
];

export default function EmployeeManagementHubPage() {
  return (
    <DashboardShell
      title="Employee Management"
      subtitle="Staff directory, assignments, field activities & performance"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management" },
      ]}
    >
      {/* Summary Cards */}
      <section className="mb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex items-center gap-3"
            >
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0 ${card.accent}`}
              >
                {card.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 truncate">{card.label}</p>
                <p className="text-lg font-extrabold text-slate-900 leading-tight">
                  {card.value}
                </p>
                <p className="text-[11px] text-slate-400 truncate">{card.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Navigation Buttons */}
      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Employee Operations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {navButtons.map((btn) => (
            <Link
              key={btn.title}
              href={btn.href}
              className="group bg-white border border-slate-200 hover:border-primary-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex items-start gap-4"
            >
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-2xl shrink-0 ${btn.accent}`}
              >
                {btn.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-deep-green truncate">
                    {btn.title}
                  </h3>
                  <span className="text-slate-400 group-hover:text-primary-green text-sm">
                    →
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{btn.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
