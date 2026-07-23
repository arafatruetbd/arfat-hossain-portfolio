import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "emerald" | "blue";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const base =
    "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2";
  const variants = {
    default:
      "bg-slate-900 text-slate-50 dark:bg-slate-800 dark:text-slate-100",
    secondary:
      "bg-slate-100 text-slate-900 dark:bg-navy-800 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60",
    outline: "text-slate-950 dark:text-slate-200 border border-slate-300 dark:border-slate-700",
    emerald:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20",
  };

  return (
    <div className={cn(base, variants[variant], className)} {...props} />
  );
}

export { Badge };
