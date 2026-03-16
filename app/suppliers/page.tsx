"use client";
import { AppShell } from "@/components/layout/AppShell";
import { Truck } from "lucide-react";

export default function SuppliersPage() {
  return (
    <AppShell title="Suppliers" subtitle="Vendor management" requiredRole="manager">
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: "var(--green-bg)" }}>
          <Truck size={32} style={{ color: "var(--green)" }} />
        </div>
        <div>
          <h2 className="font-display font-bold text-[20px] mb-2" style={{ color: "var(--text-primary)" }}>
            Supplier Management
          </h2>
          <p className="text-[14px] max-w-sm" style={{ color: "var(--text-secondary)" }}>
            Manage vendor relationships, track delivery performance, and negotiate contracts — all from one place.
          </p>
        </div>
        <span className="text-[12px] px-3 py-1.5 rounded-full font-semibold"
          style={{ background: "var(--green-bg)", color: "var(--green)", border: "1px solid var(--green-border)" }}>
          Coming Soon
        </span>
      </div>
    </AppShell>
  );
}
