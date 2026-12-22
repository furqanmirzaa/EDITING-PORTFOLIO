"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { FeaturedProject } from "./Portfolio";
import TiltCard from "./TiltCard";

interface ProjectCardProps {
  project: FeaturedProject;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const origin = "https://www.youtube.com";
    const player = frame.current;
    if (!player) return;

    const send = (message: object) =>
      player.contentWindow?.postMessage(JSON.stringify(message), origin);
    const listen = () => send({ event: "listening", id: project.id });
    const disableCaptions = () =>
      send({ event: "command", func: "unloadModule", args: ["captions"] });
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== player.contentWindow ||
          typeof event.data !== "string") return;
      try {
        const { event: type, info } = JSON.parse(event.data);
        if (type === "onReady" || info?.playerState === 1 ||
            info?.captions?.track?.languageCode) disableCaptions();
      } catch {
        // Ignore non-JSON player messages.
      }
    };
    window.addEventListener("message", handleMessage);
    player.addEventListener("load", listen);
    listen();
    return () => {
      player.removeEventListener("load", listen);
      window.removeEventListener("message", handleMessage);
    };
  }, [project.id]);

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
          <iframe
            ref={frame}
            className="absolute inset-0 h-full w-full"
            title={project.title}
            src={`https://www.youtube.com/embed/${project.id}?autoplay=1&mute=1&loop=1&playlist=${project.id}&playsinline=1&controls=1&cc_load_policy=0&enablejsapi=1`}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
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
