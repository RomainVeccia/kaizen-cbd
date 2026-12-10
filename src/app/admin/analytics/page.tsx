"use client";

import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import AdminHeader from "@/components/admin/AdminHeader";
import StatCard from "@/components/admin/StatCard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface PageView {
  path: string;
  referrer: string | null;
  device_type: string | null;
  created_at: string;
}

interface DayCount {
  date: string;
  vues: number;
}

interface PathCount {
  path: string;
  count: number;
  pct: number;
}

interface ReferrerCount {
  referrer: string;
  count: number;
  pct: number;
}

// Formater une date ISO en "03 avr."
function formatDay(isoDate: string): string {
  const d = new Date(isoDate);
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
}

export default function AnalyticsPage() {
  const [views, setViews] = useState<PageView[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<7 | 30>(30);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const since = new Date();
      since.setDate(since.getDate() - period);

      const { data, error } = await supabase
        .from("page_views")
        .select("path, referrer, device_type, created_at")
        .gte("created_at", since.toISOString())
        .order("created_at");

      if (!error && data) setViews(data);
      setLoading(false);
    }
    load();
  }, [period]);

  // --- Agrégations ---
  const today = new Date().toISOString().split("T")[0];
  const todayViews = views.filter((v) => v.created_at.startsWith(today)).length;
  const uniquePaths = new Set(views.map((v) => v.path)).size;
  const mobileViews = views.filter((v) => v.device_type === "mobile").length;
  const mobilePct = views.length > 0 ? Math.round((mobileViews / views.length) * 100) : 0;

  // Graphe : vues par jour
  const dayMap: Record<string, number> = {};
  const since = new Date();
  since.setDate(since.getDate() - period + 1);
  for (let i = 0; i < period; i++) {
    const d = new Date(since);
    d.setDate(d.getDate() + i);
    dayMap[d.toISOString().split("T")[0]] = 0;
  }
  views.forEach((v) => {
    const day = v.created_at.split("T")[0];
    if (day in dayMap) dayMap[day]++;
  });
  const chartData: DayCount[] = Object.entries(dayMap).map(([date, vues]) => ({
    date: formatDay(date),
    vues,
  }));

  // Top pages
  const pathMap: Record<string, number> = {};
  views.forEach((v) => {
    pathMap[v.path] = (pathMap[v.path] || 0) + 1;
  });
  const topPages: PathCount[] = Object.entries(pathMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([path, count]) => ({
      path,
      count,
      pct: views.length > 0 ? Math.round((count / views.length) * 100) : 0,
    }));

  // Top referrers
  const refMap: Record<string, number> = {};
  views.forEach((v) => {
    const ref = v.referrer || "direct";
    refMap[ref] = (refMap[ref] || 0) + 1;
  });
  const topReferrers: ReferrerCount[] = Object.entries(refMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([referrer, count]) => ({
      referrer,
      count,
      pct: views.length > 0 ? Math.round((count / views.length) * 100) : 0,
    }));

  // Device split
  const desktopViews = views.filter((v) => v.device_type === "desktop").length;
  const tabletViews = views.filter((v) => v.device_type === "tablet").length;

  return (
    <>
      <AdminHeader
        title="Analytiques"
        description={`Statistiques de visite — ${period} derniers jours`}
        action={
          <div className="flex gap-2">
            <button
              onClick={() => setPeriod(7)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                period === 7
                  ? "bg-terracotta text-white"
                  : "bg-beige text-brown hover:bg-beige-dark"
              }`}
            >
              7 jours
            </button>
            <button
              onClick={() => setPeriod(30)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                period === 30
                  ? "bg-terracotta text-white"
                  : "bg-beige text-brown hover:bg-beige-dark"
              }`}
            >
              30 jours
            </button>
          </div>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-muted">
          Chargement des données…
        </div>
      ) : views.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-beige-dark/30">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-brown font-medium mb-1">Aucune donnée pour cette période</p>
          <p className="text-sm text-muted">
            Les visites apparaîtront ici dès que la table Supabase sera créée et le site visité.
          </p>
        </div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <StatCard label={`Vues (${period}j)`} value={views.length} icon="👁" />
            <StatCard label="Vues aujourd'hui" value={todayViews} icon="📈" />
            <StatCard label="Pages uniques" value={uniquePaths} icon="📄" />
            <StatCard label="Trafic mobile" value={`${mobilePct}%`} icon="📱" />
          </div>

          {/* Graphe */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-dark/30 mb-6">
            <h2 className="text-base font-semibold text-brown mb-4">
              Vues par jour
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#efe3d8" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#555555" }}
                  tickLine={false}
                  interval={period === 30 ? 4 : 0}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "#555555" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #efe3d8",
                    fontSize: "13px",
                  }}
                  labelStyle={{ fontWeight: 600, color: "#3d2c2c" }}
                />
                <Line
                  type="monotone"
                  dataKey="vues"
                  stroke="#a94a30"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "#a94a30" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Top pages + Referrers */}
          <div className="grid gap-6 lg:grid-cols-2 mb-6">
            {/* Top pages */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-dark/30">
              <h2 className="text-base font-semibold text-brown mb-4">Top pages</h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-muted text-left border-b border-beige-dark">
                    <th className="pb-2 font-medium">Page</th>
                    <th className="pb-2 font-medium text-right">Vues</th>
                    <th className="pb-2 font-medium text-right">%</th>
                  </tr>
                </thead>
                <tbody>
                  {topPages.map((p) => (
                    <tr key={p.path} className="border-b border-beige-dark/40 last:border-0">
                      <td className="py-2 text-brown font-mono text-xs truncate max-w-[160px]">
                        {p.path}
                      </td>
                      <td className="py-2 text-right text-brown">{p.count}</td>
                      <td className="py-2 text-right text-muted">{p.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Top referrers */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-dark/30">
              <h2 className="text-base font-semibold text-brown mb-4">Sources de trafic</h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-muted text-left border-b border-beige-dark">
                    <th className="pb-2 font-medium">Source</th>
                    <th className="pb-2 font-medium text-right">Vues</th>
                    <th className="pb-2 font-medium text-right">%</th>
                  </tr>
                </thead>
                <tbody>
                  {topReferrers.map((r) => (
                    <tr key={r.referrer} className="border-b border-beige-dark/40 last:border-0">
                      <td className="py-2 text-brown">{r.referrer}</td>
                      <td className="py-2 text-right text-brown">{r.count}</td>
                      <td className="py-2 text-right text-muted">{r.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Device split */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-dark/30">
            <h2 className="text-base font-semibold text-brown mb-4">Appareils</h2>
            <div className="space-y-3">
              {[
                { label: "Mobile", count: mobileViews, color: "bg-terracotta" },
                { label: "Desktop", count: desktopViews, color: "bg-sage" },
                { label: "Tablette", count: tabletViews, color: "bg-gold" },
              ].map(({ label, count, color }) => {
                const pct = views.length > 0 ? Math.round((count / views.length) * 100) : 0;
                return (
                  <div key={label} className="flex items-center gap-3">
                    <span className="w-20 text-sm text-brown">{label}</span>
                    <div className="flex-1 bg-beige-dark rounded-full h-2 overflow-hidden">
                      <div
                        className={`${color} h-2 rounded-full transition-all`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-16 text-right text-sm text-muted">
                      {count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
}
