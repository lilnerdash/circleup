import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CircleDot, Plus, Sparkles, Users, Zap, Loader2, Briefcase, Heart, Clock, Target, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/shared/StatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import GlassCard from "@/components/shared/GlassCard";

const catColors = {
  social: "from-violet-500 to-purple-600",
  professional: "from-blue-500 to-indigo-600",
  fitness: "from-emerald-500 to-teal-600",
  culinary: "from-amber-500 to-orange-600",
  creative: "from-pink-500 to-rose-600",
  wellness: "from-cyan-500 to-sky-600",
};

const categories = ["social", "professional", "fitness", "culinary", "creative", "wellness"];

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
      photo: "1506794778202-cad84cf45f1d" // Man, professional
    },
    {
      bio: "Artistic soul and weekend hiker. I love bringing people together for meaningful conversations and creative workshops.",
      availability: "Monday/Wednesday Nights, Sundays",
      social_style: "Community Host",
      engagement: "Lead",
      floor: "4th Floor",
      amenity_pref: "Rooftop Garden, Creative Studio",
      photo: "1534528741775-53994a69daeb" // Woman, artistic
    },
    {
      bio: "Freelance designer and yoga enthusiast. I'm all about finding balance in the city and discovering the best local brunch spots.",
      availability: "Flexible; Mornings are best",
      social_style: "Selective Joiner",
      engagement: "Occasional",
      floor: "PH-2",
      amenity_pref: "Yoga Studio, Zen Garden",
      photo: "1517841905240-472988babdf9" // Woman, modern
    },
    {
      bio: "Architect by trade, history buff by heart. I spend my weekends exploring old neighborhoods and practicing architectural photography.",
      availability: "Saturdays & Sunday Afternoons",
      social_style: "Quiet Observer",
      engagement: "Passive",
      floor: "8th Floor",
      amenity_pref: "Library, Rooftop Deck",
      photo: "1539571696357-5a69c17a67c6" // Man, stylish
    },
    {
      bio: "Chef and foodie traveler. I recently moved here and I'm eager to host dinner parties and share my kitchen secrets with neighbors.",
      availability: "Tuesdays/Thursdays & Weekends",
      social_style: "Enthusiastic Host",
      engagement: "Frequent",
      floor: "15th Floor",
      amenity_pref: "Chef's Kitchen, Dining Room",
      photo: "1507003211169-0a1dd7228f2d" // Man, friendly
    },
    {
      bio: "Ph.D. student and amateur astronomer. If the sky is clear, I'm probably on the rooftop with my telescope.",
      availability: "Late Nights, Sunday Mornings",
      social_style: "Deep Conversationalist",
      engagement: "Niche",
      floor: "22nd Floor",
      amenity_pref: "Observation Deck, Quiet Lounge",
      photo: "1494790108377-be9c29b29330" // Woman, academic
    },
    {
      bio: "Marathon runner and project manager. I thrive on structure, early mornings, and a good post-run smoothie.",
      availability: "Every morning 5-7AM, Sundays",
      social_style: "Activity-Focused",
      engagement: "Consistent",
      floor: "6th Floor",
      amenity_pref: "Peloton Studio, Outdoor Track",
      photo: "1500648767791-00dcc994a43e" // Man, athletic
    },
    {
      bio: "Non-profit director and local advocate. I'm passionate about urban planning and building strong, supportive local networks.",
      availability: "Evenings 7PM+, Most Weekends",
      social_style: "Natural Connector",
      engagement: "Highly Active",
      floor: "10th Floor",
      amenity_pref: "Meeting Room, Community Garden",
      photo: "1573496359142-b8d87734a5a2" // Woman, professional
    },
    {
      bio: "Music producer and vinyl collector. I'm always looking for new sounds and people who appreciate an eclectic playlist.",
      availability: "Unpredictable; nights/weekends",
      social_style: "Vibe Curator",
      engagement: "Social",
      floor: "LL-A",
      amenity_pref: "Media Room, Pool Lounge",
      photo: "1527980965255-d3b416303d12" // Man, creative
    },
    {
      bio: "Interior stylist and plant parent. My apartment is a jungle, and I'm the one to ask for plant care tips or home decor advice.",
      availability: "Friday Nights & Saturdays",
      social_style: "Helpful Neighbor",
      engagement: "Friendly",
      floor: "14th Floor",
      amenity_pref: "Atrium, Solarium",
      photo: "1544005313-94ddf0286df2" // Woman, stylish
    },
    {
      bio: "Cybersecurity expert and competitive board gamer. I take my strategy games seriously and my pizza nights even more so.",
      availability: "Thursday/Saturday Evenings",
      social_style: "Strategy Enthusiast",
      engagement: "Event-Specific",
      floor: "19th Floor",
      amenity_pref: "Game Room, Catering Kitchen",
      photo: "1552058544-1271d75d439b" // Man, nerd-chic
    },
    {
      bio: "Sustainability consultant and urban gardener. Catch me in the building garden or at the farmer's market every Sunday.",
      availability: "Sunday Mornings, Weekday Lunch",
      social_style: "Eco-Conscious Participant",
      engagement: "Regular",
      floor: "3rd Floor",
      amenity_pref: "Community Plot, Composting Area",
      photo: "1438761681033-6461ffad8d80" // Woman, natural
    },
    {
      bio: "Retired professor and avid reader. I enjoy good wine, great literature, and telling stories of old San Francisco.",
      availability: "Weekday afternoons, Some evenings",
      social_style: "Sage Neighbor",
      engagement: "Steady",
      floor: "11th Floor",
      amenity_pref: "Library Lounge, Fire Pit",
      photo: "1560250097-0b93528c311a" // Man, senior
    },
    {
      bio: "Marketing lead and dog walker. I spend my off-hours at the park with my Golden Retriever or planning the next building social.",
      availability: "Weekends all day, Weeknights",
      social_style: "Social Butterfly",
      engagement: "Energetic",
      floor: "7th Floor",
      amenity_pref: "Dog Run, BBQ Terrace",
      photo: "1580489944761-15a19d654956" // Woman, energetic
    },
    {
      bio: "Financial analyst and amateur astronomer. I find peace in numbers during the day and in the stars at night.",
      availability: "Wednesday/Friday Nights",
      social_style: "Quietly Enthusiastic",
      engagement: "Occasional",
      floor: "21st Floor",
      amenity_pref: "Sky Lounge, Gym",
      photo: "1519085360753-af0119f7cbe7" // Man, calm
    }
  ];

  // Use simple hash to pick a persona deterministically based on seed string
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

export default function MicroCircles() {
  const [showForm, setShowForm] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [form, setForm] = useState({ name: "", building_id: "", category: "social", shared_interests: "" });
  const [selectedPersona, setSelectedPersona] = useState(null);
  const queryClient = useQueryClient();

  const { data: circles = [], isLoading } = useQuery({ queryKey: ["circles"], queryFn: () => base44.entities.MicroCircle.list() });
  const { data: buildings = [] } = useQuery({ queryKey: ["buildings"], queryFn: () => base44.entities.Building.list() });
  const { data: residents = [] } = useQuery({ queryKey: ["residents"], queryFn: () => base44.entities.Resident.list() });

  const buildingMap = Object.fromEntries(buildings.map(b => [b.id, b.name]));

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.MicroCircle.create(data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["circles"] }); setShowForm(false); },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const interests = form.shared_interests.split(",").map(i => i.trim()).filter(Boolean);
    createMutation.mutate({ ...form, shared_interests: interests, match_score: Math.floor(Math.random() * 30 + 70) });
  };

  const handleAIGenerate = async () => {
    if (residents.length < 4 || buildings.length === 0) return;
    setGenerating(true);

    const prompt = `Given these residents: ${JSON.stringify(residents.map(r => ({
      name: r.name, interests: r.interests, social_preference: r.social_preference, work_style: r.work_style, building_id: r.building_id
    })))}, suggest 3 micro-circles of 4-6 compatible residents each. For each circle, provide a creative name, the category (social/professional/fitness/culinary/creative/wellness), shared interests, and a compatibility score (70-98). Use the building_id from the first member.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          circles: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                category: { type: "string" },
                shared_interests: { type: "array", items: { type: "string" } },
                match_score: { type: "number" },
                building_id: { type: "string" },
                member_names: { type: "array", items: { type: "string" } },
              },
            },
          },
        },
      },
    });

    if (result.circles) {
      for (const c of result.circles) {
        const memberIds = residents.filter(r => c.member_names?.includes(r.name)).map(r => r.id);
        await base44.entities.MicroCircle.create({
          name: c.name,
          building_id: c.building_id || buildings[0].id,
          category: c.category,
          shared_interests: c.shared_interests,
          match_score: c.match_score,
          member_ids: memberIds,
          status: "suggested",
        });
      }
      queryClient.invalidateQueries({ queryKey: ["circles"] });
    }
    setGenerating(false);
  };

  const getMemberCount = (circle) => circle.member_ids?.length || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Micro-Circles</h1>
          <p className="text-sm text-slate-500 mt-1">AI-curated social groups for deeper connections</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
            <Plus className="h-4 w-4 mr-2" /> Create Circle
          </Button>
        </div>
      </div>

      {circles.length === 0 && !isLoading ? (
        <EmptyState icon={CircleDot} title="No micro-circles yet" description="Use AI to generate compatible groups or create circles manually" actionLabel="Create Circle" onAction={() => setShowForm(true)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {circles.map((c) => (
            <GlassCard key={c.id} className="p-0 overflow-hidden" hoverable>
              <div className={`h-2 bg-gradient-to-r ${catColors[c.category] || catColors.social}`} />
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{c.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{buildingMap[c.building_id] || ""}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </div>

                <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {getMemberCount(c)} members</span>
                  <span className="flex items-center gap-1"><Zap className="h-3.5 w-3.5 text-amber-400" /> {c.match_score || 0}% match</span>
                  <span className="capitalize">{c.category}</span>
                </div>

                {c.shared_interests?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {c.shared_interests.map((int, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300">
                        {int}
                      </span>
                    ))}
                  </div>
                )}

                {c.match_score && (
                  <div className="mt-4">
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500" style={{ width: `${c.match_score}%` }} />
                    </div>
                  </div>
                )}

                {/* Interactive Member Cards (Micro View) */}
                {c.member_ids?.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-slate-800/50">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-3">Circle Members</p>
                    <div className="flex flex-col gap-2">
                      {residents
                        .filter(r => c.member_ids.includes(r.id))
                        .map((member) => {
                          const persona = getMockPersonaContext(member);
                          return (
                            <div
                              key={member.id}
                              onClick={() => setSelectedPersona({ member, circle: c, persona })}
                              className="group flex items-center gap-3 p-2 rounded-xl bg-slate-800/20 hover:bg-slate-800/80 border border-transparent hover:border-indigo-500/30 cursor-pointer transition-all duration-300"
                            >
                              <img src={persona.photo} alt={member.name} className="h-8 w-8 rounded-full object-cover ring-2 ring-slate-800 group-hover:ring-indigo-500/50 transition-all" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-200 group-hover:text-indigo-300 transition-colors truncate">{member.name}</p>
                                <p className="text-[10px] text-slate-500 truncate capitalize">{member.profession || "Resident"}</p>
                              </div>
                              <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Member Persona Detail Modal */}
      <Dialog open={!!selectedPersona} onOpenChange={() => setSelectedPersona(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-lg p-0 overflow-hidden hide-scrollbar">
          {selectedPersona && (
            <div className="flex flex-col max-h-[90vh]">
              {/* Header Profile Section */}
              <div className="relative pt-10 pb-6 px-6 bg-slate-800/50 border-b border-slate-700/50 flex flex-col items-center shrink-0">
                <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-br from-indigo-600/20 to-violet-600/5" />

                <div className="relative mb-3">
                  <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full" />
                  <img src={selectedPersona.persona.photo} alt={selectedPersona.member.name} className="h-20 w-20 rounded-full object-cover border-4 border-slate-900 shadow-xl relative z-10" />
                  <div className="absolute -bottom-1 -right-1 bg-slate-900 rounded-full p-1 z-20">
                    <StatusBadge status="active" />
                  </div>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-white mb-1">{selectedPersona.member.name}</h2>
                <div className="flex items-center gap-2 text-sm text-indigo-300/80 font-medium">
                  <Briefcase className="h-4 w-4" /> {selectedPersona.member.profession || "Resident Professional"}
                </div>

                {/* Circle Compatibility Badge */}
                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {selectedPersona.circle.match_score}% Compatible with {selectedPersona.circle.name}
                </div>
              </div>

              {/* Scrollable Details */}
              <div className="p-6 overflow-y-auto space-y-6">

                {/* Short Bio */}
                <div>
                  <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Short Bio</h3>
                  <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
                    "{selectedPersona.persona.bio}"
                  </p>
                </div>

                {/* Attributes Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Social Style */}
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Users className="h-4 w-4" />
                      <span className="text-xs font-semibold">Social Style</span>
                    </div>
                    <p className="text-sm text-white capitalize font-medium">{selectedPersona.persona.social_style}</p>
                  </div>

                  {/* Floor Level */}
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Target className="h-4 w-4" />
                      <span className="text-xs font-semibold">Location</span>
                    </div>
                    <p className="text-sm text-white font-medium">{selectedPersona.persona.floor}</p>
                  </div>

                  {/* Engagement Level */}
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-xs font-semibold">Engagement</span>
                    </div>
                    <p className="text-sm text-white font-medium">{selectedPersona.persona.engagement}</p>
                  </div>

                  {/* Schedule/Availability */}
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-1.5 mb-2 text-slate-400">
                      <Clock className="h-4 w-4" />
                      <span className="text-xs font-semibold">Availability</span>
                    </div>
                    <p className="text-sm text-white font-medium">{selectedPersona.persona.availability}</p>
                  </div>
                </div>

                {/* Tags Section */}
                <div>
                  <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Lifestyle & Vibe</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPersona.persona.lifestyleTags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Core Interests & Activities */}
                <div>
                  <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Interests & Activities</h3>
                  <div className="space-y-2">
                    {/* Primary Interests (From DB) */}
                    {selectedPersona.member.interests?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {selectedPersona.member.interests.map((int, i) => (
                          <span key={`db-${i}`} className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5 bg-slate-800 text-slate-300 border border-slate-700">
                            <Heart className="h-3 w-3 text-rose-400" /> {int}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Activity Preferences (Mocked) */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedPersona.persona.activities.map((act, i) => (
                        <span key={`mock-${i}`} className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5 bg-slate-800 text-slate-300 border border-slate-700">
                          <Target className="h-3 w-3 text-cyan-400" /> {act}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-4 border-t border-slate-700/50 bg-slate-900/90 shrink-0 flex justify-end">
                <Button onClick={() => setSelectedPersona(null)} className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white">
                  Close Persona
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader><DialogTitle>Create Micro-Circle</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label className="text-slate-400">Circle Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Morning Coffee Crew" className="bg-slate-800 border-slate-700 text-white mt-1" required /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-slate-400">Building</Label>
                <Select value={form.building_id} onValueChange={(v) => setForm({ ...form, building_id: v })}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">{buildings.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label className="text-slate-400">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">{categories.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div><Label className="text-slate-400">Shared Interests (comma-separated)</Label><Input value={form.shared_interests} onChange={(e) => setForm({ ...form, shared_interests: e.target.value })} placeholder="yoga, cooking, photography" className="bg-slate-800 border-slate-700 text-white mt-1" /></div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="text-slate-400">Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending} className="bg-gradient-to-r from-indigo-500 to-violet-600 border-0">
                {createMutation.isPending ? "Creating..." : "Create Circle"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}