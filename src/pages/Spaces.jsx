import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MapPin, Plus, Sparkles, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/shared/StatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import GlassCard from "@/components/shared/GlassCard";

const spaceTypes = ["lounge", "rooftop", "coworking", "gym", "studio", "kitchen", "theater", "garden", "pool", "other"];

const typeIcons = {
  lounge: "🛋️", rooftop: "🌇", coworking: "💻", gym: "🏋️", studio: "🎨",
  kitchen: "👨‍🍳", theater: "🎬", garden: "🌿", pool: "🏊", other: "📍",
};

export default function Spaces() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", building_id: "", type: "lounge", capacity: "", floor: "", hourly_rate: "" });
  const queryClient = useQueryClient();

  const urlParams = new URLSearchParams(window.location.search);
  const buildingFilter = urlParams.get("building");

  const { data: spaces = [], isLoading } = useQuery({ queryKey: ["spaces"], queryFn: () => base44.entities.AmenitySpace.list() });
  const { data: buildings = [] } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });

  const filtered = buildingFilter ? spaces.filter(s => s.building_id === buildingFilter) : spaces;
  const buildingMap = Object.fromEntries(buildings.map(b => [b.id, b.name]));

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.AmenitySpace.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["spaces"] }); setShowForm(false); },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({ ...form, capacity: Number(form.capacity) || 0, hourly_rate: Number(form.hourly_rate) || 0 });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Amenity Spaces</h1>
          <p className="text-sm text-slate-500 mt-1">
            {buildingFilter ? `Showing spaces for ${buildingMap[buildingFilter] || "selected building"}` : "All spaces across your portfolio"}
          </p>
        </div>
        <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
          <Plus className="h-4 w-4 mr-2" /> Add Space
        </Button>
      </div>

      {filtered.length === 0 && !isLoading ? (
        <EmptyState icon={MapPin} title="No spaces yet" description="Add amenity spaces to start optimizing utilization" actionLabel="Add Space" onAction={() => setShowForm(true)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((s) => (
            <GlassCard key={s.id} className="p-5" hoverable>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-slate-800 flex items-center justify-center text-xl">
                    {typeIcons[s.type] || "📍"}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{s.name}</h3>
                    <p className="text-xs text-slate-500">{buildingMap[s.building_id] || "Unassigned"} • Floor {s.floor || "—"}</p>
                  </div>
                </div>
                <StatusBadge status={s.status} />
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {s.utilization_rate || 0}% utilized</span>
                <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" /> ${s.hourly_rate || 0}/hr</span>
                <span>Cap: {s.capacity || "—"}</span>
              </div>

              {s.optimal_uses?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-800/50">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Sparkles className="h-3 w-3 text-indigo-400" />
                    <span className="text-[10px] font-medium text-indigo-400 uppercase tracking-wider">AI Recommendations</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.optimal_uses.map((use, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader><DialogTitle>Add Space</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label className="text-slate-400">Name</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Sky Lounge" className="bg-slate-800 border-slate-700 text-white mt-1" required /></div>
            <div><Label className="text-slate-400">Building</Label>
              <Select value={form.building_id} onValueChange={(v) => setForm({...form, building_id: v})}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue placeholder="Select building" /></SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {buildings.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Type</Label>
                <Select value={form.type} onValueChange={(v) => setForm({...form, type: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    {spaceTypes.map(t => <SelectItem key={t} value={t} className="capitalize">{t.replace(/_/g, " ")}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-slate-400">Capacity</Label><Input type="number" value={form.capacity} onChange={(e) => setForm({...form, capacity: e.target.value})} placeholder="20" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Floor</Label><Input value={form.floor} onChange={(e) => setForm({...form, floor: e.target.value})} placeholder="42" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
              <div><Label className="text-slate-400">Hourly Rate ($)</Label><Input type="number" value={form.hourly_rate} onChange={(e) => setForm({...form, hourly_rate: e.target.value})} placeholder="50" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-slate-400">Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
                {createMutation.isPending ? "Adding..." : "Add Space"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}