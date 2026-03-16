"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ToastProvider } from "@/components/ui/Toast";
import { ConfirmProvider } from "@/components/ui/Confirm";

interface AppShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  requiredRole?: "manager" | "keeper";
}

export function AppShell({ children, title, subtitle, requiredRole }: AppShellProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (requiredRole === "manager" && user.role !== "manager") {
      router.replace("/products");
    }
  }, [user, isLoading, requiredRole, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: "var(--bg-primary)" }}>
        <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) return null;
  if (requiredRole === "manager" && user.role !== "manager") return null;

  return (
    <ToastProvider>
      <ConfirmProvider>
        <div className="flex min-h-screen" style={{ background: "var(--bg-primary)" }}>
          <Sidebar />
          <div className="flex-1 flex flex-col" style={{ marginLeft: "220px" }}>
            <Topbar title={title} subtitle={subtitle} />
            <main className="flex-1 p-6 animate-fade-in">
              {children}
            </main>
          </div>
        </div>
      </ConfirmProvider>
    </ToastProvider>
  );
}
