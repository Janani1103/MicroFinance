"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const empBottomNav: BottomNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "🏠" },
  { label: "Employee Hub", href: "/admin/modules/employee-management", icon: "🧑‍💼" },
  { label: "All Staff", href: "/admin/employees", icon: "📋" },
  { label: "Assignments", href: "/admin/employees/assignments", icon: "🔗" },
  { label: "Performance", href: "/admin/employees/performance", icon: "📈" },
];

export default function AddEmployeePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <DashboardShell
      title="Add Employee"
      subtitle="Register new staff member, salary, documents & login account"
      roleLabel="Admin"
      homeHref="/admin"
      bottomNavItems={empBottomNav}
      showBack
      isAdmin
      breadcrumbs={[
        { label: "Admin Dashboard", href: "/admin" },
        { label: "Employee Management", href: "/admin/modules/employee-management" },
        { label: "Add Employee" },
      ]}
    >
      {submitted ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-8 text-center shadow-xs max-w-xl mx-auto">
          <div className="text-4xl mb-3">✅</div>
          <h2 className="text-xl font-extrabold text-deep-green">
            Employee Registered Successfully!
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Employee <strong>EMP-005</strong> has been created with a securely hashed temporary password.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/admin/employees" className="px-4 py-2 rounded-xl bg-primary-green text-white text-xs font-semibold">
              View All Employees
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-6 text-xs"
        >
          {/* A. Personal Information */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-base font-bold text-deep-green mb-4">A. Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Employee ID</label>
                <input type="text" value="EMP-005" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Full Name *</label>
                <input type="text" required placeholder="Saman Kumara" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">NIC Number *</label>
                <input type="text" required placeholder="199212345678" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Joining Date *</label>
                <input type="date" required className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Mobile Number *</label>
                <input type="tel" required placeholder="0771234567" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">WhatsApp Number</label>
                <input type="tel" placeholder="0771234567" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Email</label>
                <input type="email" placeholder="saman@microfinance.lk" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Residential Address</label>
                <input type="text" placeholder="Colombo" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
            </div>
          </section>

          {/* C. Salary & D. Documents */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-base font-bold text-deep-green mb-4">Salary Details & Documents</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Basic Salary (Rs.)</label>
                <input type="number" defaultValue={25000} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Commission (%)</label>
                <input type="number" defaultValue={2} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">EPF / ETF Number</label>
                <input type="text" placeholder="Optional" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Bank Account Details</label>
                <input type="text" placeholder="Commercial Bank · 10023456" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
            </div>
          </section>

          {/* E. Login Account */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-base font-bold text-deep-green mb-4">E. Login Account</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Username *</label>
                <input type="text" required placeholder="emp_saman" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Temporary Password (Auto-generated)</label>
                <input type="text" value="MF#92kL!8" readOnly className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-mono" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Account Status</label>
                <select className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-3">
            <Link href="/admin/employees" className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-700">
              Cancel
            </Link>
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold">
              Register Employee
            </button>
          </div>
        </form>
      )}
    </DashboardShell>
  );
}
