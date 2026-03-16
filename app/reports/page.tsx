"use client";
import { AppShell } from "@/components/layout/AppShell";
import { BarChart3 } from "lucide-react";

export default function ReportsPage() {
  return (
    <AppShell title="Reports" subtitle="Analytics & insights" requiredRole="manager">
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "var(--accent-subtle)" }}>
          <BarChart3 size={32} style={{ color: "var(--accent)" }} />
        </div>
        <div>
          <h2 className="font-display font-bold text-[20px] mb-2" style={{ color: "var(--text-primary)" }}>
            Reports & Analytics
          </h2>
          <p className="text-[14px] max-w-sm" style={{ color: "var(--text-secondary)" }}>
            Advanced reporting dashboards are under development. This module will include export capabilities,
            trend analysis, and commodity forecasting.
          </p>
        </div>
        <span className="text-[12px] px-3 py-1.5 rounded-full font-semibold"
          style={{ background: "var(--accent-subtle)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}>
          Coming Soon
        </span>
      </div>
    </AppShell>
  );
}
