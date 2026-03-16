"use client";
import { Sun, Moon, Bell } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export function Topbar({ title, subtitle }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header
      className="sticky top-0 z-40 h-14 flex items-center px-6 gap-4"
      style={{
        background: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="flex-1">
        <h1 className="font-display font-bold text-[17px] leading-none" style={{ color: "var(--text-primary)" }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        {/* Live indicator */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: "var(--green-bg)", border: "1px solid var(--green-border)" }}>
          <div className="pulse-dot w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)" }} />
          <span className="text-[11px] font-medium" style={{ color: "var(--green)" }}>Live</span>
        </div>

        {/* Notification bell */}
        <button className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)]"
          style={{ color: "var(--text-secondary)" }}>
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-[var(--bg-hover)]"
          style={{
            color: "var(--text-secondary)",
            border: "1px solid var(--border-2)",
          }}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Role badge */}
        <div className="px-2.5 py-1 rounded-lg text-[11px] font-semibold"
          style={{
            background: user?.role === "manager" ? "var(--accent-subtle)" : "var(--green-bg)",
            color: user?.role === "manager" ? "var(--accent)" : "var(--green)",
            border: `1px solid ${user?.role === "manager" ? "var(--accent-border)" : "var(--green-border)"}`,
          }}>
          {user?.role === "manager" ? "Manager" : "Store Keeper"}
        </div>
      </div>
    </header>
  );
}
