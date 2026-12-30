"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { FeaturedProject } from "./Portfolio";
import ProjectPreview from "./ProjectPreview";
import TiltCard from "./TiltCard";

interface ProjectCardProps {
  project: FeaturedProject;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      className="project-card"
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
        <div className="relative aspect-[16/10] overflow-hidden">
          <ProjectPreview project={project} />
        </div>

        <a className="block" href={`https://www.youtube.com/watch?v=${project.id}`} target="_blank" rel="noopener noreferrer">
          <div className="p-6 relative">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-lg font-bold group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>
              <div className="w-8 h-8 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 flex items-center justify-center transition-all duration-300 flex-shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-accent transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
              </div>
            </div>
          </div>
        </a>
      </TiltCard>
    </motion.div>
  );
}
