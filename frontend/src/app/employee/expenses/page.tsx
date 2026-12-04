"use client";

import React, { useEffect, useState } from "react";
import { DashboardShell, BottomNavItem } from "@/components/DashboardShell";

const employeeBottomNav: BottomNavItem[] = [
  { label: "Home", href: "/employee", icon: "🏠" },
  { label: "Collect", href: "/employee/collections", icon: "💰" },
  { label: "Customers", href: "/employee/customers", icon: "👥" },
  { label: "Cash", href: "/employee/cash", icon: "🏦" },
  { label: "Salary", href: "/employee/salary", icon: "💵" },
];

interface ExpenseItem {
  _id: string;
  category: string;
  amount: number;
  description: string;
  status: string;
  date: string;
}

export default function EmployeeExpensesPage() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [category, setCategory] = useState("fuel");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

  async function loadExpenses() {
    try {
      const res = await fetch(`${apiUrl}/expenses`);
      const data = await res.json();
      setExpenses(data.expenses || []);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    loadExpenses();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${apiUrl}/expenses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          amount: Number(amount),
          description,
        }),
      });
      if (res.ok) {
        setAmount("");
        setDescription("");
        await loadExpenses();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell
      title="My Expenses"
      roleLabel="Employee"
      homeHref="/employee"
      bottomNavItems={employeeBottomNav}
      showBack
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-4 mb-5 space-y-3"
      >
        <h2 className="text-sm font-semibold text-slate-800">Add Expense</h2>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
        >
          <option value="fuel">Fuel</option>
          <option value="transport">Transport</option>
          <option value="food">Food</option>
          <option value="mobile_internet">Mobile / Internet</option>
          <option value="office">Office</option>
          <option value="other">Other</option>
        </select>
        <input
          type="number"
          required
          min="1"
          placeholder="Amount (Rs.)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        />
        <input
          required
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        />
        <button
          type="submit"
          disabled={saving}
          className="w-full py-2.5 rounded-xl bg-primary-green hover:bg-deep-green text-white font-semibold text-sm"
        >
          {saving ? "Submitting..." : "Submit Expense"}
        </button>
      </form>

      <div className="space-y-3">
        {expenses.map((exp) => (
          <div
            key={exp._id}
            className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-slate-900 capitalize">
                {exp.category.replace("_", " ")} · Rs. {exp.amount}
              </p>
              <p className="text-xs text-slate-500">{exp.description}</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-light-green text-deep-green capitalize">
              {exp.status}
            </span>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
