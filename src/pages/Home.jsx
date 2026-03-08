// @ts-nocheck
import React, { useState } from "react";
import { Sparkles, CheckCircle2, ChevronRight, MapPin, Calendar, Clock, Users, DollarSign, PenTool, ImagePlus, X, Bot, Building2, Send, Star, Expand, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import GlassCard from "@/components/shared/GlassCard";

const activityTypes = ["Networking", "Workshop", "Fitness", "Social Mixer", "Dining", "Wellness", "Corporate", "Other"];

const mockVenues = [
  {
    id: 1,
    name: "The Glasshouse Hub",
    match: 98,
    preview: "Modern, light-filled space with panoramic views and versatile layout.",
    description: "Located in the heart of downtown, this premium glass-enclosed venue offers an unparalleled 360-degree view of the skyline. Perfect for high-end corporate networking events, the layout is highly versatile with built-in A/V and smart lighting systems.",
    type: "Multipurpose",
    capacity: 150,
    price: "$2,500/day",
    features: ["Built-in A/V", "Catering kitchen", "Valet parking", "Hi-Speed Wi-Fi"],
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400",
    gallery: [
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: 2,
    name: "Neon Loft Space",
    match: 92,
    preview: "Industrial chic loft with exposed brick and ambient neon lighting.",
    description: "A trendy, creative environment featuring exposed brick walls, vibrant neon accents, and polished concrete floors. Ideal for workshops and creative mixers, it provides a raw yet refined atmosphere that sparks innovation.",
    type: "Creative",
    capacity: 80,
    price: "$1,200/day",
    features: ["Breakout rooms", "Stage & Mic", "Lounge seating", "Coffee bar"],
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=600",
    gallery: [
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: 3,
    name: "Skyline Terrace",
    match: 87,
    preview: "Outdoor rooftop terrace perfect for evening mixers.",
    description: "An expansive outdoor terrace offering breathtaking sunset and evening city views. It features comfortable modular seating, fire pits, and an integrated outdoor sound system, creating the ultimate vibrant social setting.",
    type: "Outdoor",
    capacity: 120,
    price: "$1,800/day",
    features: ["Outdoor heating", "DJ Booth", "Wet bar", "Retractable awning"],
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=400",
    gallery: [
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&q=80&w=600"
    ]
  }
];

export default function Home() {
  const [form, setForm] = useState({
    description: "",
    guests: "",
    activity_type: "",
    event_date: "",
    event_time: "",
    budget: "",
    location: "",
    requirements: "",
    inspiration_images: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Wait and show modal
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setShowModal(true); // Trigger the results modal
      setSelectedVenue(null); // Reset detail view

      // Reset form on success
      setForm({
        description: "",
        guests: "",
        activity_type: "",
        event_date: "",
        event_time: "",
        budget: "",
        location: "",
        requirements: "",
        inspiration_images: []
      });
    }, 2000);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Slight delay to allow animationout to clear state
    setTimeout(() => {
      setSelectedVenue(null);
      setSubmitted(false);
    }, 300);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-medium text-indigo-400 uppercase tracking-wider">Plan Your Perfect Experience</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Create an Event Request
          </h1>
          <p className="text-slate-500 mt-2 text-lg">
            Tell us what you're imagining, and we'll help you find the perfect space and curate an unforgettable experience.
          </p>
        </div>
      </div>

      <GlassCard className="p-0 overflow-hidden relative border-slate-800/60">
        {/* Subtle gradient background effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/5 pointer-events-none" />

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8 relative z-10">

          {/* Main Description */}
          <div className="space-y-3">
            <Label className="text-slate-300 text-base font-semibold flex items-center gap-2">
              <PenTool className="w-4 h-4 text-indigo-400" />
              Describe your event
            </Label>
            <Textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="E.g., A casual evening networking mixer with light drinks, background music, and a short presentation..."
              className="bg-slate-900/50 border-slate-700 text-white min-h-[120px] focus-visible:ring-indigo-500 placeholder:text-slate-500 resize-y"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Guests */}
            <div className="space-y-3">
              <Label className="text-slate-300 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                Number of guests
              </Label>
              <Input
                type="number"
                min="1"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                placeholder="50"
                className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-indigo-500 placeholder:text-slate-500"
                required
              />
            </div>

            {/* Activity Type */}
            <div className="space-y-3">
              <Label className="text-slate-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Activity type
              </Label>
              <Select value={form.activity_type} onValueChange={(v) => setForm({ ...form, activity_type: v })} required>
                <SelectTrigger className="bg-slate-900/50 border-slate-700 text-white focus:ring-indigo-500">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {activityTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Budget */}
            <div className="space-y-3">
              <Label className="text-slate-300 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-rose-400" />
                Budget ($)
              </Label>
              <Input
                type="number"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="500"
                className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-indigo-500 placeholder:text-slate-500"
              />
            </div>

            {/* Event Date */}
            <div className="space-y-3">
              <Label className="text-slate-300 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" />
                Event date
              </Label>
              <Input
                type="date"
                value={form.event_date}
                onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-indigo-500 min-h-10 indicator-white"
                required
              />
            </div>

            {/* Event Time */}
            <div className="space-y-3">
              <Label className="text-slate-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                Event time
              </Label>
              <Input
                type="time"
                value={form.event_time}
                onChange={(e) => setForm({ ...form, event_time: e.target.value })}
                className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-indigo-500 indicator-white"
                required
              />
            </div>

            {/* Preferred Location */}
            <div className="space-y-3">
              <Label className="text-slate-300 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-violet-400" />
                Preferred location
              </Label>
              <Input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="E.g., Rooftop, Downtown, Building A"
                className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-indigo-500 placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Inspiration Images */}
          <div className="space-y-3 pt-4 border-t border-slate-800/50">
            <Label className="text-slate-300 text-base font-semibold flex items-center gap-2">
              <ImagePlus className="w-4 h-4 text-pink-400" />
              Inspiration Images (AI Analysis)
            </Label>
            <p className="text-sm text-slate-500">Upload photos of the vibe, decor, or layout you're aiming for. Our AI will use these to match you with the perfect space.</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
              {form.inspiration_images.map((imgUrl, idx) => (
                <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-slate-700 group">
                  <img src={imgUrl} alt="Inspiration preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, inspiration_images: form.inspiration_images.filter((_, i) => i !== idx) })}
                      className="p-1.5 bg-rose-500 rounded-full text-white hover:bg-rose-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <label className="aspect-video rounded-xl border border-dashed border-slate-600 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-500/5 transition-all">
                <ImagePlus className="w-6 h-6 text-slate-400 mb-2" />
                <span className="text-xs text-slate-400 font-medium">Add Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) {
                      const files = Array.from(e.target.files);
                      const newImages = files.map(file => URL.createObjectURL(file));
                      setForm(prev => ({ ...prev, inspiration_images: [...prev.inspiration_images, ...newImages] }));
                    }
                  }}
                />
              </label>
            </div>
          </div>

          {/* Special Requirements */}
          <div className="space-y-3 pt-4 border-t border-slate-800/50">
            <Label className="text-slate-300 text-base font-semibold">Special requirements</Label>
            <Textarea
              value={form.requirements}
              onChange={(e) => setForm({ ...form, requirements: e.target.value })}
              placeholder="Any specific A/V needs, dietary restrictions, accessibility requirements, etc."
              className="bg-slate-900/50 border-slate-700 text-white h-24 focus-visible:ring-indigo-500 placeholder:text-slate-500"
            />
          </div>

          <div className="pt-6 border-t border-slate-800/50 flex items-center justify-between">
            <p className="text-sm text-slate-500 hidden sm:block">
              We'll review your request and get back to you within 24 hours.
            </p>

            <div className="flex w-full sm:w-auto">
              {submitted ? (
                <Button disabled className="w-full sm:w-auto bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Request Submitted!
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white border-0 shadow-lg shadow-indigo-500/25 transition-all"
                >
                  {isSubmitting ? (
                    "Sending Request..."
                  ) : (
                    <>
                      Submit Request <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

        </form>
      </GlassCard>

      {/* Required style overrides for date/time picker icons in dark mode */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .indicator-white::-webkit-calendar-picker-indicator {
            filter: invert(1);
            opacity: 0.6;
            cursor: pointer;
        }
        .indicator-white::-webkit-calendar-picker-indicator:hover {
            opacity: 1;
        }
      `}} />

      {/* AI Results Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={handleCloseModal} />

          <div className="relative z-10 w-full max-w-3xl max-h-[100%] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col hide-scrollbar origin-center animate-in fade-in zoom-in-95 duration-200">

            {/* Modal Header */}
            <div className="sticky top-0 bg-slate-900/90 backdrop-blur border-b border-slate-700 p-5 sm:p-6 z-20">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-white line-clamp-1">
                      {selectedVenue ? selectedVenue.name : "AI Venue Matches"}
                    </h2>
                    <p className="text-sm text-indigo-300 font-medium flex items-center gap-1.5 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" /> Engine Active
                    </p>
                  </div>
                </div>
                <button onClick={handleCloseModal} className="p-2 shrink-0 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Banner (Only visible on list view) */}
              {!selectedVenue && (
                <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 flex items-start gap-3 mt-2 animate-in slide-in-from-top-2">
                  <div className="p-1.5 bg-emerald-500/20 rounded-full text-emerald-400 mt-0.5 shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-emerald-300">Request Sent Successfully!</h3>
                    <p className="text-xs text-emerald-400/80 mt-0.5">We've securely forwarded your event details to the top venue owners.</p>
                  </div>
                </div>
              )}

              {/* Back navigation for detail view */}
              {selectedVenue && (
                <button
                  onClick={() => setSelectedVenue(null)}
                  className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back to matches
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 flex-1">
              {!selectedVenue ? (
                /* List View */
                <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Top 3 Recommendations</h3>

                  {mockVenues.map((venue, i) => (
                    <div
                      key={venue.id}
                      onClick={() => setSelectedVenue(venue)}
                      className="group relative overflow-hidden rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col sm:flex-row items-stretch cursor-pointer"
                    >
                      <div className="w-full sm:w-56 h-40 sm:h-auto shrink-0 relative overflow-hidden">
                        <img src={venue.image} alt={venue.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/20" />
                        <div className="absolute top-3 left-3 px-2 py-1 rounded bg-black/70 backdrop-blur border border-white/15 text-[10px] uppercase font-bold text-white flex items-center gap-1 shadow-lg">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> #{i + 1} Match
                        </div>
                        <div className="absolute bottom-3 right-3 p-1.5 rounded-full bg-black/50 backdrop-blur text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                          <Expand className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-center min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h4 className="text-lg font-semibold text-white truncate group-hover:text-indigo-300 transition-colors">{venue.name}</h4>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1.5 font-medium">
                              <span className="flex items-center gap-1 bg-slate-900/50 px-2 py-1 rounded-md border border-slate-700"><Building2 className="w-3.5 h-3.5 text-indigo-400" /> {venue.type}</span>
                              <span className="flex items-center gap-1 bg-slate-900/50 px-2 py-1 rounded-md border border-slate-700"><Users className="w-3.5 h-3.5 text-emerald-400" /> Up to {venue.capacity}</span>
                            </div>
                          </div>
                          <div className="shrink-0 flex flex-col items-end px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                            <span className="text-xl font-bold text-indigo-400">{venue.match}%</span>
                            <span className="text-[10px] text-indigo-300 uppercase font-bold tracking-wider">Match</span>
                          </div>
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-2 mt-2 leading-relaxed">{venue.preview}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Detail Expanded View */
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
                  {/* Gallery */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                      <ImagePlus className="w-4 h-4 text-indigo-400" /> Gallery & Preview
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedVenue.gallery.map((img, idx) => (
                        <div key={idx} className={`rounded-xl overflow-hidden border border-slate-700 relative ${idx === 0 ? "sm:col-span-3 aspect-video" : "aspect-square"}`}>
                          <img src={img} alt={`${selectedVenue.name} preview ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                          {idx === 0 && (
                            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-indigo-600/90 backdrop-blur border border-indigo-400/50 shadow-lg text-white font-bold flex items-center gap-2">
                              <Sparkles className="w-4 h-4" /> {selectedVenue.match}% AI Match
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-300 mb-2">About the Venue</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{selectedVenue.description}</p>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-slate-300 mb-2 border-t border-slate-800 pt-4">Included Features</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {selectedVenue.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700/50">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Stats Sidebar */}
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-4">
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Capacity</p>
                          <p className="text-lg font-medium text-white flex items-center gap-2"><Users className="w-5 h-5 text-slate-400" /> Up to {selectedVenue.capacity}</p>
                        </div>
                        <div className="border-t border-slate-700 pt-3">
                          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Type</p>
                          <p className="text-lg font-medium text-white flex items-center gap-2"><Building2 className="w-5 h-5 text-slate-400" /> {selectedVenue.type}</p>
                        </div>
                        <div className="border-t border-slate-700 pt-3">
                          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Estimated Pricing</p>
                          <p className="text-lg font-medium text-white flex items-center gap-2"><DollarSign className="w-5 h-5 text-rose-400" /> {selectedVenue.price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-5 sm:p-6 border-t border-slate-800 bg-slate-950/80 backdrop-blur sticky bottom-0 z-20 rounded-b-2xl flex justify-between items-center">
              {selectedVenue ? (
                <>
                  <p className="text-xs text-slate-500">Contact owner to confirm booking</p>
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20">
                    <Send className="w-4 h-4 mr-2" /> Message Venue
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-xs text-slate-500 hidden sm:block">All venues have been sent your requirements.</p>
                  <Button onClick={handleCloseModal} className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white min-w-[140px]">
                    Close
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
