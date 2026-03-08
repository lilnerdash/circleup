import React from "react";

const statusStyles = {
  active: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  onboarding: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  inactive: "bg-slate-400/10 text-slate-400 border-slate-400/20",
  available: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  booked: "bg-indigo-400/10 text-indigo-400 border-indigo-400/20",
  maintenance: "bg-red-400/10 text-red-400 border-red-400/20",
  suggested: "bg-violet-400/10 text-violet-400 border-violet-400/20",
  disbanded: "bg-slate-400/10 text-slate-400 border-slate-400/20",
  draft: "bg-slate-400/10 text-slate-400 border-slate-400/20",
  published: "bg-blue-400/10 text-blue-400 border-blue-400/20",
  live: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  completed: "bg-indigo-400/10 text-indigo-400 border-indigo-400/20",
  cancelled: "bg-red-400/10 text-red-400 border-red-400/20",
};

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || statusStyles.inactive;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${style} capitalize`}>
      {status?.replace(/_/g, " ")}
    </span>
  );
}