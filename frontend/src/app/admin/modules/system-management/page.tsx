"use client";

import React from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const sysBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "System Hub", href: "/admin/modules/system-management", icon: "⚙️" },
  { label: "Users", href: "/admin/system/user-accounts", icon: "👤" },
  { label: "Security", href: "/admin/system/security", icon: "🔒" },
  { label: "Audit Logs", href: "/admin/system/audit-logs", icon: "🛡️" },
];

const systemButtons = [
  { num: "01", title: "Company Profile", desc: "Business information, logo & contact", href: "/admin/system/company-profile", icon: "🏢" },
  { num: "02", title: "User Accounts", desc: "Admin and Employee login accounts", href: "/admin/system/user-accounts", icon: "👤" },
  { num: "03", title: "Roles & Permissions", desc: "User access control & matrix", href: "/admin/system/roles-permissions", icon: "🔑" },
  { num: "04", title: "Security Settings", desc: "Password policy, 2FA & session timeout", href: "/admin/system/security", icon: "🔒" },
  { num: "05", title: "Notifications", desc: "SMS, Email and system alerts", href: "/admin/system/notifications", icon: "🔔" },
  { num: "06", title: "General Settings", desc: "Currency (LKR), Asia/Colombo & hours", href: "/admin/system/general", icon: "🌐" },
  { num: "07", title: "Document & Receipt Settings", desc: "Receipt and document templates", href: "/admin/system/documents", icon: "📄" },
  { num: "08", title: "Numbering Settings", desc: "ID generation rules (CUS, LN, EMP, PAY)", href: "/admin/system/numbering", icon: "🔢" },
  { num: "09", title: "Backup & Restore", desc: "Database backup and recovery", href: "/admin/system/backup", icon: "💾" },
  { num: "10", title: "Audit Logs", desc: "Immutable system activity history", href: "/admin/system/audit-logs", icon: "🛡️" },
  { num: "11", title: "System Maintenance", desc: "Maintenance mode, DB & API status", href: "/admin/system/maintenance", icon: "🛠️" },
];

export default function SystemManagementHubPage() {
  return (
    <DashboardShell
      title="System Management"
      subtitle="System-wide users, permissions, security, backups & audit logs"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={sysBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "System Management" },
      ]}
    >
      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">System Configurations</h2>
            <p className="text-xs text-slate-500">
              Admin-only system-wide settings (specialized loan, finance & payroll rules remain in their own modules)
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-violet-50 text-violet-800 border border-violet-200 text-xs font-semibold">
            11 Modules
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {systemButtons.map((btn) => (
            <Link
              key={btn.num}
              href={btn.href}
              className="group bg-white border border-slate-200 hover:border-violet-500 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-violet-950 text-violet-100 flex items-center justify-center text-2xl shrink-0">
                {btn.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-violet-900 truncate">
                    {btn.num} · {btn.title}
                  </h3>
                  <span className="text-slate-400 group-hover:text-violet-700 text-sm">→</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{btn.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
