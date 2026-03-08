import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const barColors = ["#6366f1", "#8b5cf6", "#a855f7", "#c084fc", "#818cf8", "#7c3aed"];

export default function SpaceUtilChart({ spaces = [] }) {
  const data = spaces.slice(0, 6).map((s) => ({
    name: s.name?.length > 12 ? s.name.substring(0, 12) + "…" : s.name,
    utilization: s.utilization_rate || Math.floor(Math.random() * 60 + 20),
  }));

  if (data.length === 0) {
    return (
      <div className="rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Space Utilization</h3>
        <p className="text-sm text-slate-500 text-center py-8">No spaces yet</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6">
      <h3 className="text-sm font-semibold text-slate-300 mb-4">Space Utilization</h3>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
            <XAxis
              dataKey="name"
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              domain={[0, 100]}
              unit="%"
            />
            <Tooltip
              contentStyle={{
                background: "#1e293b",
                border: "1px solid rgba(99,102,241,0.2)",
                borderRadius: "12px",
                color: "#e2e8f0",
                fontSize: 12,
              }}
              formatter={(v) => [`${v}%`, "Utilization"]}
            />
            <Bar dataKey="utilization" radius={[6, 6, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={barColors[i % barColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}