import React from "react";
import { CircleDot, Calendar, Users, MapPin } from "lucide-react";
import moment from "moment";

const icons = {
  circle: CircleDot,
  event: Calendar,
  resident: Users,
  space: MapPin,
};

const colors = {
  circle: "text-violet-400 bg-violet-400/10",
  event: "text-amber-400 bg-amber-400/10",
  resident: "text-emerald-400 bg-emerald-400/10",
  space: "text-blue-400 bg-blue-400/10",
};

export default function ActivityFeed({ events = [] }) {
  const feedItems = events.slice(0, 6).map((e, i) => ({
    id: e.id || i,
    type: "event",
    title: e.title,
    subtitle: `${e.current_attendees || 0}/${e.max_attendees || "∞"} attendees`,
    time: e.created_date,
  }));

  if (feedItems.length === 0) {
    return (
      <div className="rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Recent Activity</h3>
        <p className="text-sm text-slate-500 text-center py-8">No recent activity</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800/50 p-6">
      <h3 className="text-sm font-semibold text-slate-300 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {feedItems.map((item) => {
          const Icon = icons[item.type] || Calendar;
          const color = colors[item.type] || colors.event;
          return (
            <div key={item.id} className="flex items-start gap-3">
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{item.title}</p>
                <p className="text-xs text-slate-500">{item.subtitle}</p>
              </div>
              <span className="text-[10px] text-slate-600 flex-shrink-0">
                {item.time ? moment(item.time).fromNow() : ""}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}