import React from "react";

export default function GlassCard({ children, className = "", onClick = () => {}, hoverable = false }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 ${
        hoverable ? "hover:border-indigo-500/20 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
