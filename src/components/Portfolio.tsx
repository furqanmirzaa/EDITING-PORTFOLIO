"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import ProjectPreview from "./ProjectPreview";

const categories = ["All", "SaaS Animation", "Motion Graphics"] as const;

export interface FeaturedProject {
  id: string;
  category: Exclude<(typeof categories)[number], "All">;
  title: string;
  landscape?: boolean;
}

type Cut = FeaturedProject & { note: string; widePreview?: boolean };

const feature: Cut = {
  id: "fWGZmXFbLf0", title: "A productivity app in motion", category: "SaaS Animation", landscape: true,
  note: "I broke the interface into individual panels to show how the pieces work together.",
};

const projects: Cut[] = [
  {
    id: "CjR-jAxopf8", title: "Dopamine explained", category: "Motion Graphics",
    note: "I cut between the speaker, B-roll and a chart to explain the numbers.",
  },
  {
    id: "d5nhR5kO7VQ", title: "Words in motion", category: "Motion Graphics",
    note: "I used moving type, cutouts and a palette shift to mark a change of idea.",
  },
  {
    id: "eGFSOkq3hII", title: "From prompt to product", category: "SaaS Animation", landscape: true,
    note: "I moved from a wide view of the workspace into the search field to guide the eye through the demo.",
  },
  {
    id: "S1unxRx2jJc", title: "Plugins & presets", category: "Motion Graphics", widePreview: true,
    note: "Talking-head edit with timed captions and icon callouts.",
  },
  {
    id: "IXfRxPlkehU", title: "Fashion in blue", category: "Motion Graphics",
    note: "I framed the subject with animated shapes and photo cutouts.",
  },
  {
    id: "onfSg87omME", title: "The creator scroll", category: "Motion Graphics",
    note: "I mixed textured titles, live footage and social icons in a vertical edit.",
  },
];

function Sample({ cut, lead = false, all = false }: { cut: Cut; lead?: boolean; all?: boolean }) {
  const wide = cut.landscape || (all && cut.widePreview);
  const shape = wide ? "aspect-video" : "aspect-[9/16]";
  return (
    <article className={wide && all ? "col-span-2 md:col-span-3" : "min-w-0"}>
      <div className={`group relative overflow-hidden rounded-xl border border-white/10 bg-black ${shape} ${cut.widePreview ? "[&_video]:object-cover" : ""}`}>
        <ProjectPreview project={cut} fullPreview={lead} />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-accent text-black transition group-hover:scale-110">
          <Play size={15} fill="currentColor" />
        </span>
      </div>
      <a className="mt-4 flex items-center justify-between gap-1 font-semibold tracking-tight hover:text-accent md:text-lg"
        href={`https://www.youtube.com/watch?v=${cut.id}`} target="_blank" rel="noopener noreferrer">
        {cut.title}<ArrowUpRight aria-label="Watch on YouTube" className="shrink-0 text-accent" size={18} />
      </a>
      <p className="mt-1 text-sm leading-relaxed text-zinc-400">{cut.note}</p>
    </article>
  );
}

export function FeaturedVideo() {
  return <Sample cut={feature} lead />;
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Show the hero only once on the landing page, and include it in its category.
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : [...projects, feature].filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-28 lg:py-36 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-accent text-xs font-mono font-medium tracking-[0.3em] uppercase">
                {"// Selected Work"}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mt-3 tracking-tight">
                Featured
                <br />
                <span className="gradient-text">Projects</span>
              </h2>
            </div>
            <p className="text-muted max-w-sm text-sm leading-relaxed">
              Explore my work in SaaS animation and motion graphics.
            </p>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-14"
        >
          {categories.map((category) => (
            <button
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-accent text-background shadow-[0_0_20px_rgba(180,196,65,0.2)]"
                  : "bg-transparent text-muted border border-border hover:border-accent/30 hover:text-foreground"
              }`}
            >
              {category}
              {activeCategory === category && (
                <span className="ml-2 text-xs opacity-70">
                  ({filteredProjects.length})
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={
              activeCategory === "All"
                ? "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-5 md:gap-x-5"
                : activeCategory === "SaaS Animation"
                  ? "grid grid-cols-1 gap-5 md:grid-cols-2"
                  : "grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5"
            }
          >
            {filteredProjects.map((project) => (
              <Sample key={project.id} cut={project} all={activeCategory === "All"} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-muted">
            <p className="text-lg">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
