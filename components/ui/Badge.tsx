import clsx from "clsx";

type Variant = "green" | "amber" | "red" | "blue" | "purple" | "gray";

interface BadgeProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

const styles: Record<Variant, string> = {
  green: "bg-[var(--green-bg)] text-[var(--green)] border-[var(--green-border)]",
  amber: "bg-[var(--amber-bg)] text-[var(--amber)] border-[var(--amber-border)]",
  red: "bg-[var(--red-bg)] text-[var(--red)] border-[var(--red-border)]",
  blue: "bg-[var(--blue-bg)] text-[var(--blue)] border-[rgba(96,165,250,0.2)]",
  purple: "bg-[var(--accent-subtle)] text-[var(--accent)] border-[var(--accent-border)]",
  gray: "bg-[var(--bg-hover)] text-[var(--text-secondary)] border-[var(--border-2)]",
};

export function Badge({ children, variant = "gray", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border tracking-wide",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, Variant> = {
    "In Stock": "green",
    "Low Stock": "amber",
    "Out of Stock": "red",
  };
  return <Badge variant={map[status] ?? "gray"}>{status}</Badge>;
}
