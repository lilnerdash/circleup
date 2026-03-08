import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function KPICard({ title, value, change, changeLabel, icon: Icon, gradient }) {
  const isPositive = change >= 0;
  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6 group hover:border-indigo-500/20 transition-all duration-300">
      <div className={`absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-10 blur-2xl ${gradient || "bg-indigo-500"}`} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-bold mt-2 tracking-tight">{value}</p>
          {change !== undefined && (
            <div className="flex items-center gap-1.5 mt-3">
              {isPositive ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-red-400" />
              )}
              <span className={`text-xs font-medium ${isPositive ? "text-emerald-400" : "text-red-400"}`}>
                {isPositive ? "+" : ""}{change}%
              </span>
              <span className="text-xs text-slate-600">{changeLabel}</span>
            </div>
          )}
        </div>
        <div className="h-11 w-11 rounded-xl bg-slate-800/80 flex items-center justify-center">
          <Icon className="h-5 w-5 text-indigo-400" />
        </div>
      </div>
    </div>
  );
}