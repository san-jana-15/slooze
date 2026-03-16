"use client";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { useProducts } from "@/lib/products";
import { MOCK_ACTIVITY, CHART_DATA } from "@/lib/data";
import {
  Package, TrendingUp, AlertTriangle, DollarSign,
  ShoppingCart, Users
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

const CATEGORY_COLORS = ["#7c5cfc", "#4ade80", "#fbbf24", "#f87171", "#60a5fa", "#2dd4bf", "#f472b6"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-xl text-[12px]"
      style={{ background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text-primary)" }}>
      <div className="font-semibold mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.color }}>
          {p.name}: {p.value}{p.name === "revenue" ? "K" : "K t"}
        </div>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const { products } = useProducts();

  const inStock = products.filter((p) => p.status === "In Stock").length;
  const lowStock = products.filter((p) => p.status === "Low Stock").length;
  const outStock = products.filter((p) => p.status === "Out of Stock").length;
  const totalValue = products.reduce((a, p) => a + p.price * p.stock, 0);

  // Category distribution
  const catMap: Record<string, number> = {};
  products.forEach((p) => { catMap[p.category] = (catMap[p.category] ?? 0) + 1; });
  const catData = Object.entries(catMap).map(([name, value]) => ({ name, value }));

  return (
    <AppShell title="Dashboard" subtitle="Commodities overview & analytics" requiredRole="manager">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Products"
          value={products.length}
          change="+2 this week"
          changeType="up"
          icon={<Package size={18} style={{ color: "var(--accent)" }} />}
          accentColor="var(--accent)"
          iconBg="var(--accent-subtle)"
          delay={0}
        />
        <StatCard
          label="In Stock"
          value={inStock}
          change="Healthy inventory"
          changeType="up"
          icon={<TrendingUp size={18} style={{ color: "var(--green)" }} />}
          accentColor="var(--green)"
          iconBg="var(--green-bg)"
          delay={100}
        />
        <StatCard
          label="Low Stock Alerts"
          value={lowStock}
          change={`${outStock} out of stock`}
          changeType={lowStock > 2 ? "down" : "neutral"}
          icon={<AlertTriangle size={18} style={{ color: "var(--amber)" }} />}
          accentColor="var(--amber)"
          iconBg="var(--amber-bg)"
          delay={200}
        />
        <StatCard
          label="Inventory Value"
          value={`$${(totalValue / 1000).toFixed(0)}K`}
          change="8.4% vs last month"
          changeType="up"
          icon={<DollarSign size={18} style={{ color: "var(--teal)" }} />}
          accentColor="var(--teal)"
          iconBg="rgba(45,212,191,0.1)"
          delay={300}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        {/* Area chart */}
        <div className="lg:col-span-3 animate-slide-up delay-400 rounded-2xl p-5"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="font-display font-semibold text-[14px]" style={{ color: "var(--text-primary)" }}>
                Monthly Volume & Revenue
              </h3>
              <p className="text-[12px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                Metric tons traded · USD thousands
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full inline-block" style={{ background: "var(--accent)" }} />
                <span style={{ color: "var(--text-secondary)" }}>Volume</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full inline-block" style={{ background: "var(--teal)" }} />
                <span style={{ color: "var(--text-secondary)" }}>Revenue</span>
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={CHART_DATA} margin={{ top: 4, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="volume" name="volume" stroke="#7c5cfc" strokeWidth={2} fill="url(#volGrad)" dot={false} />
              <Area type="monotone" dataKey="revenue" name="revenue" stroke="#2dd4bf" strokeWidth={2} fill="url(#revGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="lg:col-span-2 animate-slide-up delay-500 rounded-2xl p-5"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="font-display font-semibold text-[14px] mb-1" style={{ color: "var(--text-primary)" }}>
            Category Mix
          </h3>
          <p className="text-[12px] mb-4" style={{ color: "var(--text-muted)" }}>By product count</p>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={catData} cx="50%" cy="50%" innerRadius={35} outerRadius={55}
                dataKey="value" paddingAngle={2}>
                {catData.map((_, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0];
                  return (
                    <div className="px-3 py-2 rounded-xl text-[12px]"
                      style={{ background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text-primary)" }}>
                      <span style={{ color: d.payload.fill }}>{d.name}</span>: {d.value}
                    </div>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 flex flex-col gap-1.5">
            {catData.slice(0, 5).map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-[11px]">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: CATEGORY_COLORS[i] }} />
                <span className="flex-1 truncate" style={{ color: "var(--text-secondary)" }}>{d.name}</span>
                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="animate-slide-up delay-500 rounded-2xl p-5 mb-6"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="font-display font-semibold text-[14px]" style={{ color: "var(--text-primary)" }}>
              Stock Level by Category
            </h3>
            <p className="text-[12px] mt-0.5" style={{ color: "var(--text-muted)" }}>Units in inventory</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart
            data={Object.entries(catMap).map(([name, count]) => ({
              name: name.split(" ")[0],
              count,
              stock: products.filter(p => p.category === name).reduce((a, p) => a + p.stock, 0),
            }))}
            margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
          >
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="stock" name="stock" fill="var(--accent)" opacity={0.8} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent activity */}
      <div className="animate-slide-up delay-500 rounded-2xl overflow-hidden"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid var(--border)" }}>
          <h3 className="font-display font-semibold text-[14px]" style={{ color: "var(--text-primary)" }}>
            Recent Activity
          </h3>
          <span className="text-[11px] px-2.5 py-1 rounded-full"
            style={{ background: "var(--accent-subtle)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}>
            Last 7 days
          </span>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ background: "var(--bg-secondary)" }}>
              {["Product", "Action", "User", "Time", "Status"].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_ACTIVITY.map((entry, i) => (
              <tr key={entry.id} className="table-row-hover transition-colors"
                style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }}>
                <td className="px-5 py-3.5 text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                  {entry.product}
                </td>
                <td className="px-5 py-3.5 text-[13px]" style={{ color: "var(--text-secondary)" }}>
                  {entry.action}
                </td>
                <td className="px-5 py-3.5 text-[13px]" style={{ color: "var(--text-secondary)" }}>
                  {entry.user}
                </td>
                <td className="px-5 py-3.5 text-[12px]" style={{ color: "var(--text-muted)" }}>
                  {entry.time}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={entry.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
