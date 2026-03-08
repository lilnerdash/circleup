import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar, Plus, Clock, Users, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/shared/StatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import GlassCard from "@/components/shared/GlassCard";
import moment from "moment";

const catEmojis = {
  workshop: "🔧", fitness: "🏋️", dining: "🍽️", networking: "🤝",
  coworking: "💻", entertainment: "🎭", wellness: "🧘", other: "✨",
};

const eventCategories = ["workshop", "fitness", "dining", "networking", "coworking", "entertainment", "wellness", "other"];

export default function Events() {
  const [showForm, setShowForm] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({
    title: "", description: "", building_id: "", space_id: "", host_name: "",
    host_type: "management", category: "other", date: "", start_time: "", end_time: "",
    max_attendees: "", ticket_price: "0", status: "draft",
  });
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({ queryKey: ["events"], queryFn: () => base44.entities.Event.list("-created_date") });
  const { data: buildings = [] } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });
  const { data: spaces = [] } = useQuery({ queryKey: ["spaces"], queryFn: () => base44.entities.AmenitySpace.list() });

  const buildingMap = Object.fromEntries(buildings.map(b => [b.id, b.name]));
  const spaceMap = Object.fromEntries(spaces.map(s => [s.id, s.name]));

  const filtered = filter === "all" ? events : events.filter(e => e.status === filter);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Event.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["events"] }); setShowForm(false); },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({ ...form, max_attendees: Number(form.max_attendees) || 0, ticket_price: Number(form.ticket_price) || 0 });
  };

  const handleAISuggest = async () => {
    if (spaces.length === 0) return;
    setAiGenerating(true);

    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `Given these amenity spaces: ${JSON.stringify(spaces.map(s => ({ name: s.name, type: s.type, capacity: s.capacity, features: s.features })))}, suggest 3 creative events that would be perfect for these spaces. Include: title, description, category (workshop/fitness/dining/networking/coworking/entertainment/wellness/other), suggested time, max attendees, and ticket price.`,
      response_json_schema: {
        type: "object",
        properties: {
          events: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                description: { type: "string" },
                category: { type: "string" },
                start_time: { type: "string" },
                end_time: { type: "string" },
                max_attendees: { type: "number" },
                ticket_price: { type: "number" },
              },
            },
          },
        },
      },
    });

    if (result.events?.length > 0) {
      const suggestion = result.events[0];
      setForm({
        ...form,
        title: suggestion.title || "",
        description: suggestion.description || "",
        category: suggestion.category || "other",
        start_time: suggestion.start_time || "",
        end_time: suggestion.end_time || "",
        max_attendees: String(suggestion.max_attendees || ""),
        ticket_price: String(suggestion.ticket_price || "0"),
      });
      setShowForm(true);
    }
    setAiGenerating(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Events</h1>
          <p className="text-sm text-slate-500 mt-1">Micro-space programming & experiences</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={handleAISuggest} disabled={aiGenerating || spaces.length === 0} variant="outline" className="border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10">
            {aiGenerating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
            AI Suggest
          </Button>
          <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
            <Plus className="h-4 w-4 mr-2" /> Create Event
          </Button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {["all", "draft", "published", "live", "completed"].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all capitalize ${filter === s ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30" : "text-slate-500 hover:text-slate-300 border border-slate-800"}`}>
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 && !isLoading ? (
        <EmptyState icon={Calendar} title="No events found" description="Create events to activate your amenity spaces" actionLabel="Create Event" onAction={() => setShowForm(true)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((e) => (
            <GlassCard key={e.id} className="p-0 overflow-hidden" hoverable>
              <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center">
                {e.image_url ? (
                  <img src={e.image_url} alt={e.title} className="w-full h-full object-cover opacity-50" />
                ) : (
                  <span className="text-4xl">{catEmojis[e.category] || "✨"}</span>
                )}
                <div className="absolute top-3 right-3"><StatusBadge status={e.status} /></div>
                {e.ticket_price > 0 && (
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-emerald-500/20 backdrop-blur text-emerald-300 text-xs font-semibold">
                    ${e.ticket_price}
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white">{e.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{e.description}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-slate-400 flex-wrap">
                  {e.date && <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {moment(e.date).format("MMM D")}</span>}
                  {e.start_time && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {e.start_time}</span>}
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {e.current_attendees || 0}/{e.max_attendees || "∞"}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/50">
                  <span className="text-xs text-slate-500">{spaceMap[e.space_id] || buildingMap[e.building_id] || ""}</span>
                  <span className="text-[10px] text-slate-600 capitalize">{e.category}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Create Event</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label className="text-slate-400">Title</Label><Input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1" required /></div>
            <div><Label className="text-slate-400">Description</Label><Textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1 h-20" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Building</Label>
                <Select value={form.building_id} onValueChange={(v) => setForm({...form, building_id: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">{buildings.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label className="text-slate-400">Space</Label>
                <Select value={form.space_id} onValueChange={(v) => setForm({...form, space_id: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">{spaces.filter(s => !form.building_id || s.building_id === form.building_id).map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({...form, category: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">{eventCategories.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label className="text-slate-400">Date</Label><Input type="date" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><Label className="text-slate-400">Start</Label><Input value={form.start_time} onChange={(e) => setForm({...form, start_time: e.target.value})} placeholder="10:00 AM" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
              <div><Label className="text-slate-400">End</Label><Input value={form.end_time} onChange={(e) => setForm({...form, end_time: e.target.value})} placeholder="12:00 PM" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
              <div><Label className="text-slate-400">Max Attendees</Label><Input type="number" value={form.max_attendees} onChange={(e) => setForm({...form, max_attendees: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Ticket Price ($)</Label><Input type="number" value={form.ticket_price} onChange={(e) => setForm({...form, ticket_price: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
              <div><Label className="text-slate-400">Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm({...form, status: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="live">Live</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-slate-400">Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
                {createMutation.isPending ? "Creating..." : "Create Event"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}