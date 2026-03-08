import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Building2, Users, CircleDot, Calendar, DollarSign, TrendingUp, MapPin, Sparkles } from "lucide-react";
import KPICard from "@/components/dashboard/KPICard";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import SpaceUtilChart from "@/components/dashboard/SpaceUtilChart";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const circleColors = ["#6366f1", "#8b5cf6", "#a855f7", "#f59e0b", "#10b981", "#ec4899"];

export default function Dashboard() {
  const { data: buildings = [] } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });
  const { data: spaces = [] } = useQuery({ queryKey: ["spaces"], queryFn: () => base44.entities.AmenitySpace.list() });
  const { data: residents = [] } = useQuery({ queryKey: ["residents"], queryFn: () => base44.entities.Resident.list() });
  const { data: circles = [] } = useQuery({ queryKey: ["circles"], queryFn: () => base44.entities.MicroCircle.list() });
  const { data: events = [] } = useQuery({ queryKey: ["events"], queryFn: () => base44.entities.Event.list("-created_date", 20) });

  const totalRevenue = events.reduce((sum, e) => sum + (e.revenue || 0), 0);
  const avgNPS = residents.length > 0
    ? (residents.reduce((sum, r) => sum + (r.nps_score || 0), 0) / residents.filter(r => r.nps_score).length).toFixed(1)
    : "—";

  const circlesByCategory = circles.reduce((acc, c) => {
    const cat = c.category || "social";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const pieData = Object.entries(circlesByCategory).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-8">
      {/* Hero greeting */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-medium text-indigo-400 uppercase tracking-wider">AI-Powered Insights</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Command Center
          </h1>
          <p className="text-slate-500 mt-1">Real-time overview of your urban ecosystem</p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Buildings" value={buildings.length} change={12} changeLabel="vs last month" icon={Building2} gradient="bg-indigo-500" />
        <KPICard title="Active Residents" value={residents.filter(r => r.status === "active").length} change={8} changeLabel="vs last month" icon={Users} gradient="bg-emerald-500" />
        <KPICard title="Micro-Circles" value={circles.filter(c => c.status === "active").length} change={24} changeLabel="this week" icon={CircleDot} gradient="bg-violet-500" />
        <KPICard title="Revenue" value={`$${totalRevenue.toLocaleString()}`} change={18} changeLabel="vs last month" icon={DollarSign} gradient="bg-amber-500" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SpaceUtilChart spaces={spaces} />
        </div>

        {/* Circle categories pie */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Circle Categories</h3>
          {pieData.length > 0 ? (
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={circleColors[i % circleColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "12px", color: "#e2e8f0", fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-3 mt-2 justify-center">
                {pieData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: circleColors[i % circleColors.length] }} />
                    <span className="text-[11px] text-slate-400 capitalize">{d.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500 text-center py-8">No circles yet</p>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ActivityFeed events={events} />
        </div>

        {/* Quick stats */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6 space-y-5">
          <h3 className="text-sm font-semibold text-slate-300">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-400/10 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">Avg NPS</p>
                  <p className="text-xs text-slate-500">Resident satisfaction</p>
                </div>
              </div>
              <p className="text-xl font-bold text-emerald-400">{avgNPS}</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-indigo-400/10 flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">Total Spaces</p>
                  <p className="text-xs text-slate-500">Across all buildings</p>
                </div>
              </div>
              <p className="text-xl font-bold">{spaces.length}</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-violet-400/10 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">Events This Month</p>
                  <p className="text-xs text-slate-500">Active programming</p>
                </div>
              </div>
              <p className="text-xl font-bold">{events.filter(e => e.status !== "cancelled").length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}