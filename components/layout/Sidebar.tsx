"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, BarChart3, Truck, Settings,
  LogOut, Box, ChevronRight
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";
import clsx from "clsx";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  roles: ("manager" | "keeper")[];
  section: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={16} />,
    roles: ["manager"],
    section: "Main",
  },
  {
    href: "/products",
    label: "All Products",
    icon: <Package size={16} />,
    roles: ["manager", "keeper"],
    section: "Main",
  },
  {
    href: "/reports",
    label: "Reports",
    icon: <BarChart3 size={16} />,
    roles: ["manager"],
    section: "Analytics",
    badge: "Soon",
  },
  {
    href: "/suppliers",
    label: "Suppliers",
    icon: <Truck size={16} />,
    roles: ["manager"],
    section: "Analytics",
    badge: "Soon",
  },
  {
    href: "/settings",
    label: "Settings",
    icon: <Settings size={16} />,
    roles: ["manager", "keeper"],
    section: "System",
  },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  if (!user) return null;

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user.role));
  const sections = [...new Set(visibleItems.map((i) => i.section))];

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <aside className="fixed top-0 left-0 h-screen w-[220px] z-50 flex flex-col"
      style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border)" }}>
      {/* Logo */}
      <div className="p-5 pb-4" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "var(--accent)" }}>
            <Box size={16} className="text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-[15px]" style={{ color: "var(--text-primary)" }}>
              Slooze
            </div>
            <div className="text-[10px] tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Commodities
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {sections.map((section) => (
          <div key={section} className="mb-5">
            <div className="text-[10px] font-semibold tracking-widest uppercase px-2 mb-2"
              style={{ color: "var(--text-muted)" }}>
              {section}
            </div>
            {visibleItems
              .filter((item) => item.section === section)
              .map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link key={item.href} href={item.href}
                    className={clsx(
                      "flex items-center gap-2.5 px-2.5 py-2 rounded-lg mb-0.5 text-[13px] transition-all duration-150 group",
                      isActive
                        ? "font-medium"
                        : "hover:opacity-100"
                    )}
                    style={{
                      background: isActive ? "var(--accent-subtle)" : "transparent",
                      color: isActive ? "var(--accent)" : "var(--text-secondary)",
                      border: isActive ? "1px solid var(--accent-border)" : "1px solid transparent",
                    }}
                  >
                    <span className={clsx("transition-colors", isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]")}>
                      {item.icon}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold"
                        style={{ background: "var(--accent-subtle)", color: "var(--accent)" }}>
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight size={12} style={{ color: "var(--accent)" }} />}
                  </Link>
                );
              })}
          </div>
        ))}
      </nav>

      {/* User card */}
      <div className="p-3" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl"
          style={{ background: "var(--bg-tertiary)" }}>
          <div className={clsx(
            "w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0",
          )}
            style={{
              background: user.role === "manager" ? "var(--accent-subtle)" : "var(--green-bg)",
              color: user.role === "manager" ? "var(--accent)" : "var(--green)",
            }}>
            {user.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-semibold truncate" style={{ color: "var(--text-primary)" }}>
              {user.name}
            </div>
            <div className="text-[10px] capitalize" style={{ color: "var(--text-muted)" }}>
              {user.role === "manager" ? "Manager" : "Store Keeper"}
            </div>
          </div>
          <button onClick={handleLogout} title="Sign out"
            className="p-1.5 rounded-lg transition-colors hover:bg-[var(--red-bg)]"
            style={{ color: "var(--text-muted)" }}>
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
