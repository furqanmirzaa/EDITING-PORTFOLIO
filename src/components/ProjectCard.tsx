"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import TiltCard from "./TiltCard";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        delay: index * 0.08,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <TiltCard className="group bg-card-bg rounded-2xl overflow-hidden border border-border hover:border-accent/20 transition-all duration-700">
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] overflow-hidden" data-cursor="View">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-card-bg via-transparent to-transparent opacity-80" />

          {/* Play icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={false}
              className="w-14 h-14 rounded-full bg-accent/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500"
            >
              <svg
                className="w-5 h-5 text-background ml-0.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.div>
          </div>

          {/* Category + Year */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="glass text-xs font-medium px-3 py-1.5 rounded-full text-foreground/80">
              {project.category}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-accent/90 text-background text-xs font-bold px-3 py-1.5 rounded-full">
              {project.year}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 relative">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-lg font-bold group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <div className="w-8 h-8 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 flex items-center justify-center transition-all duration-300 flex-shrink-0">
              <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-accent transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
            </div>
          </div>
          <p className="text-muted text-sm leading-relaxed line-clamp-2 mb-4">
            {project.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <span className="text-xs text-muted">
              {project.client}
            </span>
            <div className="flex gap-1.5">
              {project.tools.slice(0, 2).map((tool) => (
                <span
                  key={tool}
                  className="text-[10px] bg-accent/5 text-accent/70 border border-accent/10 px-2.5 py-1 rounded-full font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
