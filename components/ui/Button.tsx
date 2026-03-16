import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary: "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white border-transparent",
  secondary: "bg-[var(--bg-tertiary)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] border-[var(--border-2)]",
  danger: "bg-[var(--red-bg)] hover:bg-[rgba(248,113,113,0.15)] text-[var(--red)] border-[var(--red-border)]",
  ghost: "bg-transparent hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] border-transparent",
};

const sizes = {
  sm: "px-3 py-1.5 text-[12px] rounded-lg gap-1.5",
  md: "px-4 py-2.5 text-[13px] rounded-xl gap-2",
  lg: "px-6 py-3 text-[14px] rounded-xl gap-2",
};

export function Button({ variant = "secondary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center font-semibold border transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
