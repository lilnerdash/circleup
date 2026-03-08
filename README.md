# CircleUp: The AI-Powered Community Engine

CircleUp is an intelligent community orchestration platform designed to foster deep, meaningful connections within residential environments. By leveraging the **Google Cloud Ecosystem** and **Gemini AI**, CircleUp transforms modern buildings from luxury spaces into vibrant, self-sustaining communities.

---

## 🚀 Vision: Orchestrating Urban Connectivity

In an era of increasing urban isolation, CircleUp serves as the digital connective tissue for high-density residential life. We use advanced spatial and social intelligence to bridge the gap between residents, amenities, and local experiences.

Our platform doesn't just manage data—it understands **people**, **places**, and **vibes**.

---

## 🛠️ Technical Architecture & Ecosystem

CircleUp is built on a modern, high-performance stack optimized for the **Google Cloud Platform (GCP)**:

### **AI & Intelligence Layer**
- **Gemini Multi-modal Models**: Powering the interpretrative engine that matches user event requests (text + images) with physical venues and social circles.
- **Contextual Persona Generation**: Real-time synthesis of diverse resident identities, balancing social style, professional background, and building-specific amenity preferences.

### **Frontend & UX**
- **React + Vite**: For a lightning-fast developer experience and highly responsive user interface.
- **Tailwind CSS + Glassmorphism**: A premium, "vibrant-dark" design system reflecting the modern urban aesthetic.
- **Framer Motion**: Delivering smooth micro-interactions and transitions that make the digital experience feel alive.

### **Cloud & Deployment**
- **Firebase Hosting**: Delivering a globally distributed, low-latency frontend experience.
- **Cloud Run (Optional Backend Integration)**: Scalable compute for the AI matching engine and community analytics.
- **Google Cloud Storage**: Secure and high-performance hosting for resident assets and event inspiration media.

---

## ✨ Core Features

### **1. AI-Powered Venue Matching**
Users can describe their event needs—incorporating both text requirements and visual inspiration images. Our **Gemini-driven engine** ranks the top venues by match percentage, providing a curated selection that aligns perfectly with the event's vision.

### **2. Micro-Circles (Social Intelligence)**
Rather than generic slack channels, CircleUp utilizes AI to curate **Micro-Circles**—highly focused social groups (e.g., "Early Risers Run", "Creative Coders") based on resident proximity, interest alignment, and social style compatibility.

### **3. Living Personas**
Resident profiles are enriched with rich metadata:
- **Social Style**: Community Participant, Sage Neighbor, Host, etc.
- **Building Context**: Floor levels and shared amenity preferences (Dog Run, Rooftop Garden, Coworking Lounge).
- **Availability Patterns**: Time-aware social matching for realistic community engagement.

---

## 📦 Getting Started

### **Prerequisites**
- Node.js (v18+)
- GCP/Firebase CLI for deployment
- A Gemini API Key (for intelligence features)

### **Local Development**
1. **Clone & Install**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Create a `.env.local` file with your specific application IDs and API endpoints.

3. **Run Dev Server**:
   ```bash
   npm run dev
   ```

### **Build & Preview**
To simulate the production environment:
```bash
npm run build && npm run preview
```

---

## 🌐 Deployment

CircleUp is optimized for **Firebase Hosting**. Deploy your latest community engine updates with:
```bash
firebase deploy
```

---

## 💡 Future Roadmap
- **Hyper-Local Integration**: Real-time integration with local commerce and neighborhood service providers.
- **Spatial Analytics**: Visualizing amenity usage patterns to optimize building management.
- **Predictive Programming**: AI-suggested events based on the shifting social landscape of the building.

---

*Built with ❤️ for the future of urban living.*
