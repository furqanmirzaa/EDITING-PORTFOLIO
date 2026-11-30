export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  videoUrl?: string;
  client: string;
  year: string;
  tools: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Echoes of Tomorrow",
    category: "Short Film",
    description:
      "A sci-fi short film exploring the boundaries between memory and reality. Full post-production including color grading, VFX compositing, and sound design.",
    thumbnail:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=450&fit=crop",
    client: "Nebula Pictures",
    year: "2024",
    tools: ["DaVinci Resolve", "After Effects", "Pro Tools"],
    featured: true,
  },
  {
    id: "2",
    title: "Nike — Beyond Limits",
    category: "Commercial",
    description:
      "High-energy commercial for Nike's latest running campaign. Dynamic cuts, motion graphics, and seamless transitions that capture the spirit of athleticism.",
    thumbnail:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=450&fit=crop",
    client: "Nike",
    year: "2024",
    tools: ["Premiere Pro", "After Effects", "Cinema 4D"],
    featured: true,
  },
  {
    id: "3",
    title: "Wanderlust Series",
    category: "Documentary",
    description:
      "A 6-part travel documentary series exploring remote cultures around the world. Narrative-driven editing with atmospheric color grading.",
    thumbnail:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=450&fit=crop",
    client: "Discovery+",
    year: "2023",
    tools: ["Premiere Pro", "DaVinci Resolve", "Audition"],
    featured: true,
  },
  {
    id: "4",
    title: "Pulse — Music Video",
    category: "Music Video",
    description:
      "An electrifying music video for indie artist Pulse. Features rapid montage editing, glitch effects, and kaleidoscopic color treatment.",
    thumbnail:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=450&fit=crop",
    client: "Pulse (Artist)",
    year: "2024",
    tools: ["Premiere Pro", "After Effects", "Mocha Pro"],
    featured: true,
  },
  {
    id: "5",
    title: "Tesla — Reimagined",
    category: "Commercial",
    description:
      "A sleek brand film for Tesla showcasing their latest lineup. Cinematic slow-motion shots with precise timing and minimalist aesthetic.",
    thumbnail:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=450&fit=crop",
    client: "Tesla",
    year: "2023",
    tools: ["DaVinci Resolve", "Fusion", "After Effects"],
  },
  {
    id: "6",
    title: "The Last Frame",
    category: "Short Film",
    description:
      "An award-winning drama about a photographer's journey through loss. Intimate editing style with painterly color grading and subtle transitions.",
    thumbnail:
      "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=800&h=450&fit=crop",
    client: "Independent",
    year: "2023",
    tools: ["Premiere Pro", "DaVinci Resolve", "Pro Tools"],
  },
  {
    id: "7",
    title: "Spotify — Wrapped 2024",
    category: "Social Media",
    description:
      "Animated social media content package for Spotify Wrapped campaign. Kinetic typography, data visualizations, and vibrant motion design.",
    thumbnail:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=450&fit=crop",
    client: "Spotify",
    year: "2024",
    tools: ["After Effects", "Illustrator", "Premiere Pro"],
  },
  {
    id: "8",
    title: "Horizon — Wedding Film",
    category: "Wedding",
    description:
      "A cinematic destination wedding film shot in Santorini. Emotional storytelling with dreamy color grades and perfectly timed music sync.",
    thumbnail:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=450&fit=crop",
    client: "Private Client",
    year: "2024",
    tools: ["Premiere Pro", "DaVinci Resolve", "Lightroom"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Director",
    company: "Nebula Pictures",
    quote:
      "An extraordinary editor who understands story at a visceral level. The cut of 'Echoes of Tomorrow' elevated the entire film beyond what I imagined.",
    avatar: "SC",
  },
  {
    id: "2",
    name: "Marcus Rivera",
    role: "Creative Director",
    company: "Nike",
    quote:
      "Fast, creative, and incredibly detail-oriented. Every frame was considered, every transition purposeful. Our best campaign edit to date.",
    avatar: "MR",
  },
  {
    id: "3",
    name: "Emily Tanaka",
    role: "Executive Producer",
    company: "Discovery+",
    quote:
      "Managed a complex 6-part series with multiple storylines flawlessly. The pacing and emotional arc of each episode was masterfully crafted.",
    avatar: "ET",
  },
  {
    id: "4",
    name: "James Okafor",
    role: "Musician / Artist",
    company: "Independent",
    quote:
      "They didn't just edit my music video — they created a visual experience that perfectly captures the energy and emotion of my music.",
    avatar: "JO",
  },
];

export const services: Service[] = [
  {
    id: "1",
    title: "Video Editing",
    description:
      "Expert cutting and assembly for films, commercials, documentaries, and digital content. From rough cut to final delivery.",
    icon: "film",
  },
  {
    id: "2",
    title: "Color Grading",
    description:
      "Professional color correction and creative grading to establish mood, tone, and visual consistency across your project.",
    icon: "palette",
  },
  {
    id: "3",
    title: "Motion Graphics",
    description:
      "Dynamic titles, lower thirds, transitions, and animated graphics that enhance your visual storytelling.",
    icon: "sparkles",
  },
  {
    id: "4",
    title: "Sound Design",
    description:
      "Audio editing, mixing, and sound design to create an immersive auditory experience that complements the visuals.",
    icon: "headphones",
  },
  {
    id: "5",
    title: "VFX Compositing",
    description:
      "Green screen keying, rotoscoping, tracking, and visual effects integration for seamless composite shots.",
    icon: "layers",
  },
  {
    id: "6",
    title: "Social Media Content",
    description:
      "Optimized edits for Instagram, TikTok, YouTube, and other platforms with platform-specific formats and pacing.",
    icon: "share",
  },
];

export const categories = [
  "All",
  "Short Film",
  "Commercial",
  "Documentary",
  "Music Video",
  "Social Media",
  "Wedding",
];

export const stats = [
  { label: "Projects Completed", value: "150+" },
  { label: "Happy Clients", value: "80+" },
  { label: "Years Experience", value: "8+" },
  { label: "Awards Won", value: "12" },
];

export const tools = [
  "Adobe Premiere Pro",
  "DaVinci Resolve",
  "After Effects",
  "Cinema 4D",
  "Pro Tools",
  "Final Cut Pro",
  "Mocha Pro",
  "Nuke",
];
