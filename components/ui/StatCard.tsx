import clsx from "clsx";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: React.ReactNode;
  accentColor?: string;
  iconBg?: string;
  delay?: number;
}

export function StatCard({
  label, value, change, changeType = "neutral",
  icon, accentColor, iconBg, delay = 0,
}: StatCardProps) {
  return (
    <div
      className="animate-slide-up card-hover relative overflow-hidden rounded-2xl p-5"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
        style={{ background: accentColor ?? "var(--accent)" }}
      />

      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
        style={{ background: iconBg ?? "var(--accent-subtle)" }}
      >
        {icon}
      </div>

      <div
        className="font-display font-bold text-[28px] leading-none mb-1"
        style={{ color: "var(--text-primary)" }}
      >
        {value}
      </div>
      <div className="text-[12px]" style={{ color: "var(--text-secondary)" }}>
        {label}
      </div>

      {change && (
        <div
          className={clsx("text-[11px] font-medium mt-2.5")}
          style={{
            color:
              changeType === "up"
                ? "var(--green)"
                : changeType === "down"
                ? "var(--red)"
                : "var(--text-muted)",
          }}
        >
          {changeType === "up" ? "↑ " : changeType === "down" ? "↓ " : ""}{change}
        </div>
      )}
    </div>
  );
}
