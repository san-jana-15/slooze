"use client";
import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { useRouter } from "next/navigation";
import { Sun, Moon, Shield, Bell, User, LogOut, Palette } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const SectionCard = ({ title, icon, children }: {
    title: string; icon: React.ReactNode; children: React.ReactNode;
  }) => (
    <div className="rounded-2xl overflow-hidden animate-slide-up"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <div className="flex items-center gap-2.5 px-5 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
        <span style={{ color: "var(--accent)" }}>{icon}</span>
        <h3 className="font-display font-semibold text-[14px]" style={{ color: "var(--text-primary)" }}>{title}</h3>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );

  const Row = ({ label, value, action }: { label: string; value?: string; action?: React.ReactNode }) => (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--border)" }}>
      <div>
        <div className="text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>{label}</div>
        {value && <div className="text-[12px] mt-0.5" style={{ color: "var(--text-muted)" }}>{value}</div>}
      </div>
      {action}
    </div>
  );

  const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button onClick={onToggle}
      className="relative w-11 h-6 rounded-full transition-all duration-200"
      style={{ background: enabled ? "var(--accent)" : "var(--border-3)" }}>
      <div className="absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200"
        style={{ left: enabled ? "calc(100% - 20px)" : "4px" }} />
    </button>
  );

  return (
    <AppShell title="Settings" subtitle="Preferences & account">
      <div className="max-w-xl flex flex-col gap-4">
        {/* Account */}
        <SectionCard title="Account" icon={<User size={16} />}>
          <Row label="Full name" value={user?.name} />
          <Row label="Email address" value={user?.email} />
          <Row
            label="Role"
            action={
              <span className="text-[12px] px-2.5 py-1 rounded-lg font-semibold capitalize"
                style={{
                  background: user?.role === "manager" ? "var(--accent-subtle)" : "var(--green-bg)",
                  color: user?.role === "manager" ? "var(--accent)" : "var(--green)",
                  border: `1px solid ${user?.role === "manager" ? "var(--accent-border)" : "var(--green-border)"}`,
                }}>
                {user?.role === "manager" ? "Manager" : "Store Keeper"}
              </span>
            }
          />
          <Row
            label="Member ID"
            value={`#${user?.id?.toUpperCase()}`}
          />
        </SectionCard>

        {/* Appearance */}
        <SectionCard title="Appearance" icon={<Palette size={16} />}>
          <Row
            label="Dark mode"
            value="Toggle between light and dark theme"
            action={<Toggle enabled={theme === "dark"} onToggle={toggleTheme} />}
          />
          <Row
            label="Current theme"
            action={
              <div className="flex items-center gap-2 text-[13px]" style={{ color: "var(--text-secondary)" }}>
                {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
                {theme === "dark" ? "Dark" : "Light"}
              </div>
            }
          />
        </SectionCard>

        {/* Notifications */}
        <SectionCard title="Notifications" icon={<Bell size={16} />}>
          <Row
            label="Low stock alerts"
            value="Notify when items drop below threshold"
            action={<Toggle enabled={true} onToggle={() => {}} />}
          />
          <Row
            label="Reorder reminders"
            value="Weekly digest of items needing reorder"
            action={<Toggle enabled={false} onToggle={() => {}} />}
          />
          <Row
            label="Price change alerts"
            value="Notify on significant commodity price moves"
            action={<Toggle enabled={true} onToggle={() => {}} />}
          />
        </SectionCard>

        {/* Role permissions */}
        <SectionCard title="Role Permissions" icon={<Shield size={16} />}>
          {[
            { label: "View Products", allowed: true },
            { label: "Add / Edit Products", allowed: user?.role === "manager" },
            { label: "Access Dashboard", allowed: user?.role === "manager" },
            { label: "Manage Suppliers", allowed: user?.role === "manager" },
            { label: "View Reports", allowed: user?.role === "manager" },
          ].map(({ label, allowed }) => (
            <div key={label} className="flex items-center justify-between py-3"
              style={{ borderBottom: "1px solid var(--border)" }}>
              <span className="text-[13px]" style={{ color: "var(--text-primary)" }}>{label}</span>
              <span className={`text-[11px] font-semibold px-2 py-1 rounded-md`}
                style={{
                  background: allowed ? "var(--green-bg)" : "var(--red-bg)",
                  color: allowed ? "var(--green)" : "var(--red)",
                  border: `1px solid ${allowed ? "var(--green-border)" : "var(--red-border)"}`,
                }}>
                {allowed ? "Allowed" : "Restricted"}
              </span>
            </div>
          ))}
        </SectionCard>

        {/* Danger zone */}
        <div className="rounded-2xl p-5" style={{ background: "var(--red-bg)", border: "1px solid var(--red-border)" }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[14px] font-semibold" style={{ color: "var(--red)" }}>Sign out</div>
              <div className="text-[12px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                End your current session
              </div>
            </div>
            <Button variant="danger" size="md" onClick={handleLogout}>
              <LogOut size={14} />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
