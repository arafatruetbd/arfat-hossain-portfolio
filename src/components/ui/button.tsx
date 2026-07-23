import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
}

export type ButtonVariant = NonNullable<ButtonProps["variant"]>;
export type ButtonSize = NonNullable<ButtonProps["size"]>;

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

  const variants = {
    primary:
      "bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold shadow-emerald shadow-lg hover:shadow-emerald/80 rounded-lg",
    secondary:
      "bg-navy-800 hover:bg-navy-700 text-slate-100 border border-slate-700/60 rounded-lg",
    outline:
      "border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white bg-transparent rounded-lg",
    ghost:
      "hover:bg-slate-800/50 text-slate-300 hover:text-white rounded-lg",
    link: "text-emerald-400 underline-offset-4 hover:underline p-0 h-auto",
  };

  const sizes = {
    sm: "min-h-11 px-3.5 text-xs",
    md: "min-h-11 px-5 text-sm",
    lg: "min-h-12 px-6 text-base",
  };

  return cn(baseStyles, variants[variant], sizes[size], className);
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        className={buttonStyles({ variant, size, className })}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
