import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppIcon } from "@/components/ui/AppIcon";

export interface ActionItem {
  label: string;
  description?: string;
  href: string;
  icon: string;
  badge?: string;
}

export function ActionGrid({ items }: { items: ActionItem[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
      {items.map((item) => (
        <Link
          key={item.href + item.label}
          href={item.href}
          className="group relative bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs hover:border-emerald-300 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-150 flex flex-col justify-between min-h-[118px]"
        >
          <div className="flex items-start justify-between">
            <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <AppIcon name={item.icon} className="w-5 h-5" />
            </span>
            {item.badge ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-600 text-white">
                {item.badge}
              </span>
            ) : (
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
            )}
          </div>
          <div className="mt-3">
            <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
              {item.label}
            </p>
            {item.description && (
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                {item.description}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
