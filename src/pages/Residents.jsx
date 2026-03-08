import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, Briefcase, Heart, Clock, Target, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/shared/StatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import GlassCard from "@/components/shared/GlassCard";

// Helper to generate consistent mock persona data based on resident ID
const getMockPersonaContext = (resident) => {
  const seed = resident?.id || "default";
  
  // High-quality personas for a diverse residential community
  const personaPool = [
    {
      bio: "Tech entrepreneur and early adopter. I'm usually found in the coworking lounge with a triple espresso and a stack of notebooks.",
      availability: "Weekdays 6PM+, Weekends",
      social_style: "Community Participant",
      engagement: "Active",
      floor: "12th Floor",
      amenity_pref: "Coworking Lounge, Gym",
      photo: "1506794778202-cad84cf45f1d"
    },
    {
      bio: "Artistic soul and weekend hiker. I love bringing people together for meaningful conversations and creative workshops.",
      availability: "Monday/Wednesday Nights, Sundays",
      social_style: "Community Host",
      engagement: "Lead",
      floor: "4th Floor",
      amenity_pref: "Rooftop Garden, Creative Studio",
      photo: "1534528741775-53994a69daeb"
    },
    {
      bio: "Freelance designer and yoga enthusiast. I'm all about finding balance in the city and discovering the best local brunch spots.",
      availability: "Flexible; Mornings are best",
      social_style: "Selective Joiner",
      engagement: "Occasional",
      floor: "PH-2",
      amenity_pref: "Yoga Studio, Zen Garden",
      photo: "1517841905240-472988babdf9"
    },
    {
      bio: "Architect by trade, history buff by heart. I spend my weekends exploring old neighborhoods and practicing architectural photography.",
      availability: "Saturdays & Sunday Afternoons",
      social_style: "Quiet Observer",
      engagement: "Passive",
      floor: "8th Floor",
      amenity_pref: "Library, Rooftop Deck",
      photo: "1539571696357-5a69c17a67c6"
    },
    {
      bio: "Chef and foodie traveler. I recently moved here and I'm eager to host dinner parties and share my kitchen secrets with neighbors.",
      availability: "Tuesdays/Thursdays & Weekends",
      social_style: "Enthusiastic Host",
      engagement: "Frequent",
      floor: "15th Floor",
      amenity_pref: "Chef's Kitchen, Dining Room",
      photo: "1507003211169-0a1dd7228f2d"
    },
    {
      bio: "Ph.D. student and amateur astronomer. If the sky is clear, I'm probably on the rooftop with my telescope.",
      availability: "Late Nights, Sunday Mornings",
      social_style: "Deep Conversationalist",
      engagement: "Niche",
      floor: "22nd Floor",
      amenity_pref: "Observation Deck, Quiet Lounge",
      photo: "1494790108377-be9c29b29330"
    },
    {
      bio: "Marathon runner and project manager. I thrive on structure, early mornings, and a good post-run smoothie.",
      availability: "Every morning 5-7AM, Sundays",
      social_style: "Activity-Focused",
      engagement: "Consistent",
      floor: "6th Floor",
      amenity_pref: "Peloton Studio, Outdoor Track",
      photo: "1500648767791-00dcc994a43e"
    },
    {
      bio: "Non-profit director and local advocate. I'm passionate about urban planning and building strong, supportive local networks.",
      availability: "Evenings 7PM+, Most Weekends",
      social_style: "Natural Connector",
      engagement: "Highly Active",
      floor: "10th Floor",
      amenity_pref: "Meeting Room, Community Garden",
      photo: "1573496359142-b8d87734a5a2"
    },
    {
      bio: "Music producer and vinyl collector. I'm always looking for new sounds and people who appreciate an eclectic playlist.",
      availability: "Unpredictable; nights/weekends",
      social_style: "Vibe Curator",
      engagement: "Social",
      floor: "LL-A",
      amenity_pref: "Media Room, Pool Lounge",
      photo: "1527980965255-d3b416303d12"
    },
    {
      bio: "Interior stylist and plant parent. My apartment is a jungle, and I'm the one to ask for plant care tips or home decor advice.",
      availability: "Friday Nights & Saturdays",
      social_style: "Helpful Neighbor",
      engagement: "Friendly",
      floor: "14th Floor",
      amenity_pref: "Atrium, Solarium",
      photo: "1544005313-94ddf0286df2"
    },
    {
      bio: "Cybersecurity expert and competitive board gamer. I take my strategy games seriously and my pizza nights even more so.",
      availability: "Thursday/Saturday Evenings",
      social_style: "Strategy Enthusiast",
      engagement: "Event-Specific",
      floor: "19th Floor",
      amenity_pref: "Game Room, Catering Kitchen",
      photo: "1552058544-1271d75d439b"
    },
    {
      bio: "Sustainability consultant and urban gardener. Catch me in the building garden or at the farmer's market every Sunday.",
      availability: "Sunday Mornings, Weekday Lunch",
      social_style: "Eco-Conscious Participant",
      engagement: "Regular",
      floor: "3rd Floor",
      amenity_pref: "Community Plot, Composting Area",
      photo: "1438761681033-6461ffad8d80"
    },
    {
      bio: "Retired professor and avid reader. I enjoy good wine, great literature, and telling stories of old San Francisco.",
      availability: "Weekday afternoons, Some evenings",
      social_style: "Sage Neighbor",
      engagement: "Steady",
      floor: "11th Floor",
      amenity_pref: "Library Lounge, Fire Pit",
      photo: "1560250097-0b93528c311a"
    },
    {
      bio: "Marketing lead and dog walker. I spend my off-hours at the park with my Golden Retriever or planning the next building social.",
      availability: "Weekends all day, Weeknights",
      social_style: "Social Butterfly",
      engagement: "Energetic",
      floor: "7th Floor",
      amenity_pref: "Dog Run, BBQ Terrace",
      photo: "1580489944761-15a19d654956"
    },
    {
      bio: "Financial analyst and amateur astronomer. I find peace in numbers during the day and in the stars at night.",
      availability: "Wednesday/Friday Nights",
      social_style: "Quietly Enthusiastic",
      engagement: "Occasional",
      floor: "21st Floor",
      amenity_pref: "Sky Lounge, Gym",
      photo: "1519085360753-af0119f7cbe7"
    }
  ];
  
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0; 
  }
  const idx = Math.abs(hash) % personaPool.length;
  const p = personaPool[idx];
  
  return {
    ...p,
    lifestyleTags: [p.social_style, p.engagement, p.floor],
    activities: p.amenity_pref.split(", ").map(a => `Uses ${a}`),
    photo: `https://images.unsplash.com/photo-${p.photo}?auto=format&fit=crop&q=80&w=200&h=200`
  };
};

const socialColors = {
  introvert: "bg-blue-400/10 text-blue-400",
  ambivert: "bg-violet-400/10 text-violet-400",
  extrovert: "bg-amber-400/10 text-amber-400",
};

export default function Residents() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", building_id: "", unit_number: "", profession: "", work_style: "hybrid", social_preference: "ambivert", interests: "" });
  const queryClient = useQueryClient();

  const { data: residents = [], isLoading } = useQuery({ queryKey: ["residents"], queryFn: () => base44.entities.Resident.list() });
  const { data: buildings = [] } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });

  const buildingMap = Object.fromEntries(buildings.map(b => [b.id, b.name]));
  const filtered = residents.filter(r => r.name?.toLowerCase().includes(search.toLowerCase()) || r.email?.toLowerCase().includes(search.toLowerCase()));

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Resident.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["residents"] }); setShowForm(false); },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const interests = form.interests.split(",").map(i => i.trim()).filter(Boolean);
    createMutation.mutate({ ...form, interests });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Residents</h1>
          <p className="text-sm text-slate-500 mt-1">{residents.length} residents across your portfolio</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search residents..." className="pl-10 bg-slate-900/60 border-slate-800 text-white w-60" />
          </div>
          <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
            <Plus className="h-4 w-4 mr-2" /> Add Resident
          </Button>
        </div>
      </div>

      {filtered.length === 0 && !isLoading ? (
        <EmptyState icon={Users} title={search ? "No residents found" : "No residents yet"} description="Add residents to start building micro-circles" actionLabel={!search ? "Add Resident" : undefined} onAction={() => setShowForm(true)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((r) => {
            const persona = getMockPersonaContext(r);
            return (
              <GlassCard 
                key={r.id} 
                className="p-5 cursor-pointer" 
                hoverable 
                onClick={() => setSelectedPersona({ member: r, persona })}
              >
                <div className="flex items-start gap-3">
                  <img src={persona.photo} alt={r.name} className="h-12 w-12 rounded-full object-cover border-2 border-slate-800 shadow-md flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white truncate group-hover:text-indigo-300 transition-colors">{r.name}</h3>
                      <StatusBadge status={r.status} />
                    </div>
                  <p className="text-xs text-slate-500 truncate">{r.email}</p>
                  <p className="text-xs text-slate-400 font-medium">{persona.floor} • {buildingMap[r.building_id] || ""}</p>
                  </div>
              </div>

              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300">
                  <Briefcase className="h-3 w-3" /> {r.profession || "Professional"}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${socialColors[r.social_preference] || "bg-slate-800 text-slate-300"}`}>
                  {persona.social_style}
                </span>
              </div>

              {r.interests?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-800/50">
                  <div className="flex flex-wrap gap-1.5">
                    {r.interests.slice(0, 3).map((int, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {int}
                      </span>
                    ))}
                    {r.interests.length > 3 && <span className="text-[10px] text-slate-500">+{r.interests.length - 3}</span>}
                  </div>
                </div>
              )}
            </GlassCard>
            );
          })}
        </div>
      )}

      <Dialog open={!!selectedPersona} onOpenChange={() => setSelectedPersona(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-lg p-0 overflow-hidden hide-scrollbar">
          {selectedPersona && (
            <div className="flex flex-col max-h-[90vh]">
              <div className="relative pt-10 pb-6 px-6 bg-slate-800/50 border-b border-slate-700/50 flex flex-col items-center shrink-0">
                <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-br from-indigo-600/20 to-violet-600/5" />
                <div className="relative mb-3">
                  <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full" />
                  <img src={selectedPersona.persona.photo} alt={selectedPersona.member.name} className="h-20 w-20 rounded-full object-cover border-4 border-slate-900 shadow-xl relative z-10" />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-white mb-1">{selectedPersona.member.name}</h2>
                <div className="flex items-center gap-2 text-sm text-indigo-300/80 font-medium">
                  <Briefcase className="h-4 w-4" /> {selectedPersona.member.profession || "Resident Professional"}
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-6">
                <div>
                  <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Short Bio</h3>
                  <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
                    "{selectedPersona.persona.bio}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Users className="h-4 w-4" />
                      <span className="text-xs font-semibold">Social Style</span>
                    </div>
                    <p className="text-sm text-white capitalize font-medium">{selectedPersona.persona.social_style}</p>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Target className="h-4 w-4" />
                      <span className="text-xs font-semibold">Location</span>
                    </div>
                    <p className="text-sm text-white font-medium">{selectedPersona.persona.floor}</p>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-xs font-semibold">Engagement</span>
                    </div>
                    <p className="text-sm text-white font-medium">{selectedPersona.persona.engagement}</p>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Clock className="h-4 w-4" />
                      <span className="text-xs font-semibold">Availability</span>
                    </div>
                    <p className="text-sm text-white font-medium">{selectedPersona.persona.availability}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Interests & Hobbies</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPersona.member.interests?.map((int, i) => (
                      <span key={i} className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5 bg-slate-800 text-slate-300 border border-slate-700">
                        <Heart className="h-3 w-3 text-rose-400" /> {int}
                      </span>
                    ))}
                    {selectedPersona.persona.activities.map((act, i) => (
                      <span key={`act-${i}`} className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5 bg-slate-800 text-slate-300 border border-slate-700">
                        <Target className="h-3 w-3 text-cyan-400" /> {act}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t border-slate-700/50 bg-slate-900/90 shrink-0 flex justify-end">
                <Button onClick={() => setSelectedPersona(null)} className="w-full bg-slate-800 hover:bg-slate-700 text-white">
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader><DialogTitle>Add Resident</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Name</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1" required /></div>
              <div><Label className="text-slate-400">Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Building</Label>
                <Select value={form.building_id} onValueChange={(v) => setForm({...form, building_id: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">{buildings.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label className="text-slate-400">Unit</Label><Input value={form.unit_number} onChange={(e) => setForm({...form, unit_number: e.target.value})} placeholder="12A" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            </div>
            <div><Label className="text-slate-400">Profession</Label><Input value={form.profession} onChange={(e) => setForm({...form, profession: e.target.value})} placeholder="Software Engineer" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Work Style</Label>
                <Select value={form.work_style} onValueChange={(v) => setForm({...form, work_style: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                    <SelectItem value="in_office">In-Office</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-slate-400">Social Style</Label>
                <Select value={form.social_preference} onValueChange={(v) => setForm({...form, social_preference: v})}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="introvert">Introvert</SelectItem>
                    <SelectItem value="ambivert">Ambivert</SelectItem>
                    <SelectItem value="extrovert">Extrovert</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div><Label className="text-slate-400">Interests (comma-separated)</Label><Input value={form.interests} onChange={(e) => setForm({...form, interests: e.target.value})} placeholder="yoga, cooking, photography" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-slate-400">Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
                {createMutation.isPending ? "Adding..." : "Add Resident"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
