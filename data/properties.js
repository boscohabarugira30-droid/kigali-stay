// data/properties.js
// ─────────────────────────────────────────────────────────────────
// This is your LOCAL DATABASE.
// Admin can manage this via the /admin page (password: 0798).
// In a real app you'd replace this with a DB call.
// For now we use localStorage to persist admin changes.
// ─────────────────────────────────────────────────────────────────

export const defaultProperties = [
  {
    id: 1,
    title: "The Nyandungu Suite",
    location: "Nyandungu, Kigali",
    price: 480,
    beds: 2,
    baths: 2,
    sqft: 120,
    category: "Suite",
    featured: true,
    description:
      "Overlooking the wetlands where herons glide at dawn. Designed with hand-fired clay tiles, floor-to-ceiling glass, and indigenous botanical accents.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800",
    ],
    amenities: ["City View", "Infinity Pool", "Spa", "Butler"],
  },
  {
    id: 2,
    title: "Mount Kigali Penthouse",
    location: "Kacyiru, Kigali",
    price: 920,
    beds: 3,
    baths: 3,
    sqft: 280,
    category: "Penthouse",
    featured: true,
    description:
      "A full-floor residence with 360° panoramas from Nyamirambo to Remera. Private rooftop terrace with plunge pool and outdoor dining.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800",
    ],
    amenities: ["Rooftop Pool", "Private Bar", "Home Cinema", "Concierge"],
  },
  {
    id: 3,
    title: "The Virunga Garden Villa",
    location: "Kimihurura, Kigali",
    price: 680,
    beds: 2,
    baths: 2,
    sqft: 195,
    category: "Villa",
    featured: false,
    description:
      "Step through a private courtyard of indigenous Rwandan botanicals. Stone floors, teak ceilings, and a garden that blooms year-round.",
    image:
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?q=80&w=800",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800",
    ],
    amenities: ["Private Garden", "Outdoor Shower", "Hammam", "Kitchen"],
  },
];

// ── Helpers for localStorage persistence ─────────────────────────
export function getProperties() {
  if (typeof window === "undefined") return defaultProperties;
  try {
    const saved = localStorage.getItem("kigali_properties");
    return saved ? JSON.parse(saved) : defaultProperties;
  } catch {
    return defaultProperties;
  }
}

export function saveProperties(props) {
  if (typeof window === "undefined") return;
  localStorage.setItem("kigali_properties", JSON.stringify(props));
}

// Named export used by page.js (static fallback)
export const properties = defaultProperties;