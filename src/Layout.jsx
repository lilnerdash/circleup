import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Home as HomeIcon,
  LayoutDashboard,
  Building2,
  Users,
  CircleDot,
  Calendar,
  MapPin,
  BarChart3,
  Menu,
  LogOut,
  ChevronRight,
  Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";

const navItems = [
  { name: "Home", icon: HomeIcon, page: "Home" },
  { name: "Dashboard", icon: LayoutDashboard, page: "Dashboard" },
  { name: "Buildings", icon: Building2, page: "Buildings" },
  { name: "Spaces", icon: MapPin, page: "Spaces" },
  { name: "Residents", icon: Users, page: "Residents" },
  { name: "Micro-Circles", icon: CircleDot, page: "MicroCircles" },
  { name: "Events", icon: Calendar, page: "Events" },
  { name: "Analytics", icon: BarChart3, page: "Analytics" },
];

export default function Layout({ children, currentPageName }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <style>{`
        :root {
          --accent-gradient: linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7);
          --glass-bg: rgba(15, 23, 42, 0.7);
          --glass-border: rgba(99, 102, 241, 0.15);
        }
        body { background: #020617; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99, 102, 241, 0.3); border-radius: 3px; }
      `}</style>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 bg-slate-900/80 backdrop-blur-xl border-r border-slate-800/50 z-50 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="CircleUp Logo" className="h-10 w-10 shadow-lg shadow-emerald-500/10 rounded-xl" />
            <div>
              <h1 className="text-lg font-bold tracking-tight">CircleUp</h1>
              <p className="text-[10px] font-medium text-emerald-400 tracking-widest uppercase">Community Engine</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentPageName === item.page;
            return (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                  ? "bg-gradient-to-r from-indigo-500/20 to-violet-500/10 text-white border border-indigo-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                  }`}
              >
                <item.icon className={`h-4.5 w-4.5 ${isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                <span>{item.name}</span>
                {isActive && <ChevronRight className="h-3.5 w-3.5 ml-auto text-indigo-400" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800/50">
          <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500/10 to-violet-500/5 border border-indigo-500/10">
            <p className="text-xs font-medium text-indigo-300">AI Engine Active</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Social matching • Spatial intel</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 flex items-center justify-between px-4 lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-400"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="hidden lg:block">
            <h2 className="text-lg font-semibold">{currentPageName === "MicroCircles" ? "Micro-Circles" : currentPageName}</h2>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white relative">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-indigo-500 rounded-full" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-white"
              onClick={() => base44.auth.logout()}
            >
              <LogOut className="h-4.5 w-4.5" />
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}