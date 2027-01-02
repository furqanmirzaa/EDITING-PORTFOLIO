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
      className={`project-card min-w-0 ${project.landscape ? "landscape col-span-2" : ""}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        delay: index * 0.08,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <TiltCard className="group">
        <div className={`relative overflow-hidden rounded-xl ring-1 ring-border ${
          project.landscape ? "aspect-video" : "aspect-[9/16]"
        }`}>
          <ProjectPreview project={project} />
        </div>

        <a className="block" href={`https://www.youtube.com/watch?v=${project.id}`} target="_blank" rel="noopener noreferrer">
          <div className="pt-4 relative">
            <div className="flex items-center justify-between gap-1">
              <h3 className="text-sm xl:text-lg font-bold group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>
              <div className="size-5 flex items-center justify-center transition-all duration-300 flex-shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5 text-accent transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
              </div>
            </div>
          </div>
        </a>
      </TiltCard>
    </motion.div>
  );
}
