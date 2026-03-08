import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Users, DollarSign, CircleDot, MapPin } from "lucide-react";
import GlassCard from "@/components/shared/GlassCard";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

const chartTooltipStyle = {
  background: "#1e293b",
  border: "1px solid rgba(99,102,241,0.2)",
  borderRadius: "12px",
  color: "#e2e8f0",
  fontSize: 12,
};

export default function Analytics() {
  const { data: buildings = [] } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });
  const { data: spaces = [] } = useQuery({ queryKey: ["spaces"], queryFn: () => base44.entities.AmenitySpace.list() });
  const { data: residents = [] } = useQuery({ queryKey: ["residents"], queryFn: () => base44.entities.Resident.list() });
  const { data: circles = [] } = useQuery({ queryKey: ["circles"], queryFn: () => base44.entities.MicroCircle.list() });
  const { data: events = [] } = useQuery({ queryKey: ["events"], queryFn: () => base44.entities.Event.list() });

  // Space utilization by type
  const spaceByType = spaces.reduce((acc, s) => {
    const type = s.type || "other";
    if (!acc[type]) acc[type] = { type, count: 0, avgUtil: 0, total: 0 };
    acc[type].count++;
    acc[type].total += (s.utilization_rate || 0);
    acc[type].avgUtil = Math.round(acc[type].total / acc[type].count);
    return acc;
  }, {});
  const spaceTypeData = Object.values(spaceByType);

  // Events by category
  const eventsByCategory = events.reduce((acc, e) => {
    const cat = e.category || "other";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const eventCatData = Object.entries(eventsByCategory).map(([name, value]) => ({ name, value }));
  const catColors = ["#6366f1", "#8b5cf6", "#a855f7", "#f59e0b", "#10b981", "#ec4899", "#06b6d4", "#84cc16"];

  // Revenue by event
  const revenueData = events
    .filter(e => e.revenue > 0)
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
    .map(e => ({
      name: e.title?.substring(0, 15) || "Event",
      revenue: e.revenue || 0,
    }));

  // Resident work style distribution
  const workStyles = residents.reduce((acc, r) => {
    const ws = r.work_style || "hybrid";
    acc[ws] = (acc[ws] || 0) + 1;
    return acc;
  }, {});
  const workData = Object.entries(workStyles).map(([name, value]) => ({ name, value }));

  // Social preference radar
  const socialData = [
    { trait: "Introvert", count: residents.filter(r => r.social_preference === "introvert").length },
    { trait: "Ambivert", count: residents.filter(r => r.social_preference === "ambivert").length },
    { trait: "Extrovert", count: residents.filter(r => r.social_preference === "extrovert").length },
  ];

  const totalRevenue = events.reduce((s, e) => s + (e.revenue || 0), 0);
  const avgMatchScore = circles.length > 0 ? Math.round(circles.reduce((s, c) => s + (c.match_score || 0), 0) / circles.length) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">Data-driven insights across your portfolio</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "text-emerald-400" },
          { label: "Avg Match Score", value: `${avgMatchScore}%`, icon: CircleDot, color: "text-violet-400" },
          { label: "Active Spaces", value: spaces.filter(s => s.status === "available").length, icon: MapPin, color: "text-indigo-400" },
          { label: "Event Participation", value: events.reduce((s, e) => s + (e.current_attendees || 0), 0), icon: Users, color: "text-amber-400" },
        ].map((stat, i) => (
          <GlassCard key={i} className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              <span className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </GlassCard>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Space utilization by type */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Space Utilization by Type</h3>
          <div className="h-56">
            {spaceTypeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={spaceTypeData}>
                  <XAxis dataKey="type" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="avgUtil" radius={[6, 6, 0, 0]} fill="#6366f1" name="Avg Utilization" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-500 text-center py-16">No data yet</p>
            )}
          </div>
        </GlassCard>

        {/* Events by category */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Events by Category</h3>
          <div className="h-56">
            {eventCatData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={eventCatData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
                    {eventCatData.map((_, i) => (
                      <Cell key={i} fill={catColors[i % catColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-500 text-center py-16">No events yet</p>
            )}
            <div className="flex flex-wrap gap-3 justify-center">
              {eventCatData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: catColors[i % catColors.length] }} />
                  <span className="text-[11px] text-slate-400 capitalize">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Revenue chart */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Event Revenue</h3>
          <div className="h-56">
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-500 text-center py-16">No revenue data yet</p>
            )}
          </div>
        </GlassCard>

        {/* Social preference radar */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Resident Social Profiles</h3>
          <div className="h-56">
            {residents.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={socialData}>
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis dataKey="trait" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Radar dataKey="count" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-500 text-center py-16">No residents yet</p>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}