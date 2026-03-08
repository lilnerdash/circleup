 
import { appParams } from '@/lib/app-params';

// Mocked data for local demo purposes
const mockBuildings = [
  { id: "b1", name: "The Skyline", address: "123 Park Ave", neighborhood: "Tribeca", total_units: 150, occupancy_rate: 92, total_amenity_spaces: 4, status: "active", image_url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&q=80" },
  { id: "b2", name: "Harbor View", address: "400 Water St", neighborhood: "Dumbo", total_units: 320, occupancy_rate: 85, total_amenity_spaces: 6, status: "active", image_url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80" },
  { id: "b3", name: "Elevate Tower", address: "89 5th Ave", neighborhood: "Flatiron", total_units: 85, occupancy_rate: 40, total_amenity_spaces: 2, status: "onboarding", image_url: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=500&q=80" },
];

const mockSpaces = [
  { id: "s1", building_id: "b1", name: "Sky Lounge", type: "coworking", utilization_rate: 75, status: "available", capacity: 40, features: ["Wi-Fi", "Coffee", "Whiteboard"] },
  { id: "s2", building_id: "b1", name: "Zen Garden", type: "wellness", utilization_rate: 45, status: "available", capacity: 20, features: ["Yoga Mats", "Meditation Cushions"] },
  { id: "s3", building_id: "b2", name: "Rooftop Grill", type: "dining", utilization_rate: 90, status: "available", capacity: 60, features: ["BBQ", "Seating", "Firepit"] },
  { id: "s4", building_id: "b2", name: "Iron Gym", type: "fitness", utilization_rate: 65, status: "maintenance", capacity: 30, features: ["Weights", "Cardio"] },
  { id: "s5", building_id: "b3", name: "Creative Studio", type: "workshop", utilization_rate: 30, status: "available", capacity: 15, features: ["Tools", "3D Printer"] },
];

const mockResidents = [
  { id: "r1", building_id: "b1", name: "Alex Chen", status: "active", nps_score: 9, work_style: "hybrid", social_preference: "ambivert", interests: ["tech", "running"] },
  { id: "r2", building_id: "b1", name: "Sarah Jenkins", status: "active", nps_score: 10, work_style: "remote", social_preference: "introvert", interests: ["reading", "yoga"] },
  { id: "r3", building_id: "b2", name: "Mike Ross", status: "active", nps_score: 7, work_style: "office", social_preference: "extrovert", interests: ["basketball", "networking"] },
  { id: "r4", building_id: "b2", name: "Emily Watson", status: "onboarding", nps_score: 8, work_style: "hybrid", social_preference: "ambivert", interests: ["cooking", "photography"] },
  { id: "r5", building_id: "b1", name: "David Kim", status: "active", nps_score: 6, work_style: "remote", social_preference: "introvert", interests: ["gaming", "coding"] },
  { id: "r6", building_id: "b2", name: "Chloe Smith", status: "active", nps_score: 10, work_style: "hybrid", social_preference: "extrovert", interests: ["design", "wine"] },
  { id: "r7", building_id: "b3", name: "James Holden", status: "active", nps_score: 8, work_style: "office", social_preference: "ambivert", interests: ["startups", "coffee"] },
];

const mockCircles = [
  { id: "c1", building_id: "b1", name: "Early Risers Run", category: "fitness", status: "active", match_score: 92, shared_interests: ["running", "fitness"], member_ids: ["r1"], member_names: ["Alex Chen"] },
  { id: "c2", building_id: "b2", name: "Creative Coders", category: "professional", status: "suggested", match_score: 85, shared_interests: ["tech", "design"], member_ids: ["r5", "r6"], member_names: ["David Kim", "Chloe Smith"] },
  { id: "c3", building_id: "b1", name: "Sunday Book Club", category: "social", status: "active", match_score: 96, shared_interests: ["reading", "coffee"], member_ids: ["r2", "r7"], member_names: ["Sarah Jenkins", "James Holden"] },
];

const mockEvents = [
  { id: "e1", building_id: "b2", space_id: "s3", title: "Rooftop BBQ", description: "Summer kickoff BBQ on the roof.", category: "dining", revenue: 1200, date: "2026-03-15", start_time: "16:00", end_time: "21:00", current_attendees: 60, max_attendees: 60, ticket_price: 20, status: "live", image_url: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80" },
  { id: "e2", building_id: "b1", space_id: "s2", title: "Morning Vinyasa", description: "Start your day with guided yoga.", category: "wellness", revenue: 0, date: "2026-03-10", start_time: "07:00", end_time: "08:00", current_attendees: 12, max_attendees: 20, ticket_price: 0, status: "completed", image_url: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=500&q=80" },
];

export const base44 = {
  auth: {
    logout: () => { window.location.href = '/login'; }
  },
  entities: {
    Building: {
      list: async () => [...mockBuildings],
      create: async (data) => mockBuildings.push({ id: Math.random().toString(), ...data })
    },
    AmenitySpace: {
      list: async () => [...mockSpaces],
      create: async (data) => mockSpaces.push({ id: Math.random().toString(), ...data })
    },
    Resident: {
      list: async () => [...mockResidents],
      create: async (data) => mockResidents.push({ id: Math.random().toString(), ...data })
    },
    MicroCircle: {
      list: async () => [...mockCircles],
      create: async (data) => mockCircles.push({ id: Math.random().toString(), ...data })
    },
    Event: {
      list: async () => [...mockEvents].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      create: async (data) => mockEvents.push({ id: Math.random().toString(), ...data })
    }
  },
  integrations: {
    Core: {
      InvokeLLM: async ({ prompt }) => {
        // Return structured mock response based on prompt context
        if (prompt.includes("events")) {
          return {
            events: [{ title: "AI-Suggested Mixer", description: "A great networking event based on resident interests.", category: "networking", start_time: "19:00", end_time: "21:00", max_attendees: 25, ticket_price: 10 }]
          };
        }
        if (prompt.includes("micro-circles")) {
          return {
            circles: [{ name: "AI Dev Enthusiasts", category: "professional", shared_interests: ["AI", "tech"], match_score: 95, building_id: "b1", member_names: ["Alex Chen", "David Kim"] }]
          };
        }
        return {};
      }
    }
  }
};
