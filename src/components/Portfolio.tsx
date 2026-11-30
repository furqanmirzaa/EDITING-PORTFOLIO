"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, categories } from "@/lib/data";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
                // Selected Work
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mt-3 tracking-tight">
                Featured
                <br />
                <span className="gradient-text">Projects</span>
              </h2>
            </div>
            <p className="text-muted max-w-sm text-sm leading-relaxed">
              A curated selection of projects spanning narrative films,
              commercial campaigns, music videos, and digital content.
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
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
