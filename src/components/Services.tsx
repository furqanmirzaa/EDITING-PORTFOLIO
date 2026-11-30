"use client";

import { motion } from "framer-motion";
import {
  Film,
  Palette,
  Sparkles,
  Headphones,
  Layers,
  Share2,
} from "lucide-react";
import { services } from "@/lib/data";
import TiltCard from "./TiltCard";

const iconMap: Record<string, React.ElementType> = {
  film: Film,
  palette: Palette,
  sparkles: Sparkles,
  headphones: Headphones,
  layers: Layers,
  share: Share2,
};

export default function Services() {
  return (
    <section id="services" className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-accent text-xs font-mono font-medium tracking-[0.3em] uppercase">
            // What I Do
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-3 mb-5 tracking-tight">
            End-to-End{" "}
            <span className="gradient-text">Post-Production</span>
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            From the first cut to final delivery — every service you need to
            bring your vision to screen.
          </p>
        </motion.div>

        {/* Services Grid — Bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Film;
            const isWide = index === 0 || index === 3;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={isWide ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <TiltCard
                  className="group h-full bg-card-bg border border-border rounded-2xl p-8 hover:border-accent/20 transition-all duration-700 relative overflow-hidden"
                  glare
                >
                  {/* Hover shimmer */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 animate-shimmer transition-opacity duration-500" />

                  <div className="relative z-10">
                    {/* Number */}
                    <div className="absolute top-0 right-0 text-7xl font-bold text-border/30 select-none leading-none">
                      0{index + 1}
                    </div>

                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-500">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
