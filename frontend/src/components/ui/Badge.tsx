import React from "react";

export type BadgeTone =
  | "emerald"
  | "sky"
  | "amber"
  | "rose"
  | "slate"
  | "violet";

const toneClasses: Record<BadgeTone, string> = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  sky: "bg-sky-50 text-sky-700 border-sky-200/80",
  amber: "bg-amber-50 text-amber-700 border-amber-200/80",
  rose: "bg-rose-50 text-rose-700 border-rose-200/80",
  slate: "bg-slate-100 text-slate-600 border-slate-200/80",
  violet: "bg-violet-50 text-violet-700 border-violet-200/80",
};

const dotClasses: Record<BadgeTone, string> = {
  emerald: "bg-emerald-500",
  sky: "bg-sky-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  slate: "bg-slate-400",
  violet: "bg-violet-500",
};

interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  tone = "slate",
  dot = true,
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${toneClasses[tone]} ${className}`}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClasses[tone]}`} />
      )}
      {children}
    </span>
  );
}
