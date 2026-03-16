"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { Box, Eye, EyeOff, Sun, Moon, AlertCircle } from "lucide-react";

const DEMO_ACCOUNTS = [
  { email: "manager@slooze.com", role: "Manager", avatar: "AM", name: "Alex Morgan" },
  { email: "keeper@slooze.com", role: "Store Keeper", avatar: "JL", name: "Jordan Lee" },
];

export default function LoginPage() {
  const { login, user, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const [email, setEmail] = useState("manager@slooze.com");
  const [password, setPassword] = useState("password123");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(0);

  useEffect(() => {
    if (!isLoading && user) {
      router.replace(user.role === "manager" ? "/dashboard" : "/products");
    }
  }, [user, isLoading, router]);

  const selectAccount = (idx: number) => {
    setSelectedRole(idx);
    setEmail(DEMO_ACCOUNTS[idx].email);
    setPassword("password123");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Email is required"); return; }
    if (!password) { setError("Password is required"); return; }
    setLoading(true);
    const ok = await login(email.trim(), password);
    setLoading(false);
    if (!ok) {
      setError("Invalid credentials. Try manager@slooze.com or keeper@slooze.com with password123.");
      return;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}>

      {/* Background grid texture */}
      <div className="absolute inset-0 grid-texture opacity-40" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,92,252,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(45,212,191,0.04) 0%, transparent 70%)" }} />

      {/* Theme toggle */}
      <button onClick={toggleTheme}
        className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)]"
        style={{ color: "var(--text-secondary)", border: "1px solid var(--border-2)", background: "var(--surface)" }}>
        {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      <div className="w-full max-w-[400px] animate-scale-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "var(--accent)" }}>
            <Box size={28} className="text-white" />
          </div>
          <h1 className="font-display font-bold text-[26px]" style={{ color: "var(--text-primary)" }}>
            Slooze
          </h1>
          <p className="text-[13px] mt-1" style={{ color: "var(--text-secondary)" }}>
            Commodities Management Platform
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-7"
          style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
          <h2 className="font-display font-semibold text-[15px] mb-5" style={{ color: "var(--text-primary)" }}>
            Sign in to your account
          </h2>

          {/* Quick role picker */}
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            {DEMO_ACCOUNTS.map((acct, i) => (
              <button
                key={i}
                onClick={() => selectAccount(i)}
                className="p-3 rounded-xl text-left transition-all duration-150"
                style={{
                  background: selectedRole === i ? "var(--accent-subtle)" : "var(--bg-tertiary)",
                  border: selectedRole === i ? "1.5px solid var(--accent-border)" : "1.5px solid var(--border)",
                }}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold mb-2"
                  style={{
                    background: i === 0 ? "var(--accent-subtle)" : "var(--green-bg)",
                    color: i === 0 ? "var(--accent)" : "var(--green)",
                  }}>
                  {acct.avatar}
                </div>
                <div className="text-[12px] font-semibold" style={{ color: "var(--text-primary)" }}>
                  {acct.role}
                </div>
                <div className="text-[11px] mt-0.5 truncate" style={{ color: "var(--text-muted)" }}>
                  {acct.name}
                </div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 p-3 rounded-xl text-[12px]"
                style={{ background: "var(--red-bg)", border: "1px solid var(--red-border)", color: "var(--red)" }}>
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium tracking-wide" style={{ color: "var(--text-secondary)" }}>
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                className="input-glow w-full px-3.5 py-2.5 rounded-xl text-[14px] transition-all"
                style={{
                  background: "var(--bg-tertiary)",
                  border: "1px solid var(--border-2)",
                  color: "var(--text-primary)",
                }}
                placeholder="your@email.com"
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium tracking-wide" style={{ color: "var(--text-secondary)" }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className="input-glow w-full px-3.5 py-2.5 rounded-xl text-[14px] pr-10 transition-all"
                  style={{
                    background: "var(--bg-tertiary)",
                    border: "1px solid var(--border-2)",
                    color: "var(--text-primary)",
                  }}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-[14px] font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-60 mt-1"
              style={{ background: "var(--accent)" }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[12px] mt-4" style={{ color: "var(--text-muted)" }}>
          Demo · password: <span style={{ color: "var(--text-secondary)" }}>password123</span>
        </p>
      </div>
    </div>
  );
}
