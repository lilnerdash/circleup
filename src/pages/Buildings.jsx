import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Building2, Plus, MapPin, Users, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/shared/StatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import GlassCard from "@/components/shared/GlassCard";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";

export default function Buildings() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", neighborhood: "", total_units: "", status: "onboarding" });
  const queryClient = useQueryClient();

  const { data: buildings = [], isLoading } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Building.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["buildings"] }); setShowForm(false); setForm({ name: "", address: "", neighborhood: "", total_units: "", status: "onboarding" }); },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({ ...form, total_units: Number(form.total_units) || 0 });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Buildings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your property portfolio</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 border-0">
          <Plus className="h-4 w-4 mr-2" /> Add Building
        </Button>
      </div>

      {buildings.length === 0 && !isLoading ? (
        <EmptyState icon={Building2} title="No buildings yet" description="Add your first property to start programming amenity spaces" actionLabel="Add Building" onAction={() => setShowForm(true)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {buildings.map((b) => (
            <Link key={b.id} to={createPageUrl("Spaces") + `?building=${b.id}`}>
              <GlassCard hoverable className="p-0 overflow-hidden">
                <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 relative">
                  {b.image_url ? (
                    <img src={b.image_url} alt={b.name} className="w-full h-full object-cover opacity-70" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Building2 className="h-12 w-12 text-slate-700" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <StatusBadge status={b.status} />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-white">{b.name}</h3>
                  <div className="flex items-center gap-1.5 mt-1 text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="text-xs">{b.neighborhood || b.address}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-800/50">
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-slate-500" />
                      <span className="text-xs text-slate-400">{b.total_units || 0} units</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-slate-500" />
                      <span className="text-xs text-slate-400">{b.total_amenity_spaces || 0} spaces</span>
                    </div>
                    {b.occupancy_rate && (
                      <span className="text-xs text-emerald-400 ml-auto">{b.occupancy_rate}% occupied</span>
                    )}
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>Add Building</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label className="text-slate-400">Name</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="The Skyline" className="bg-slate-800 border-slate-700 text-white mt-1" required /></div>
            <div><Label className="text-slate-400">Address</Label><Input value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} placeholder="123 Park Ave, NYC" className="bg-slate-800 border-slate-700 text-white mt-1" required /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Neighborhood</Label><Input value={form.neighborhood} onChange={(e) => setForm({...form, neighborhood: e.target.value})} placeholder="Tribeca" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
              <div><Label className="text-slate-400">Total Units</Label><Input type="number" value={form.total_units} onChange={(e) => setForm({...form, total_units: e.target.value})} placeholder="150" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div><Label className="text-slate-400">Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm({...form, status: v})}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="onboarding">Onboarding</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-slate-400">Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
                {createMutation.isPending ? "Adding..." : "Add Building"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}