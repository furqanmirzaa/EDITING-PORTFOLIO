"use client";

import { motion } from "framer-motion";
import { tools } from "@/lib/data";
import AnimatedCounter from "./AnimatedCounter";
import TextReveal from "./TextReveal";

const statItems = [
  { value: 150, suffix: "+", label: "Projects" },
  { value: 80, suffix: "+", label: "Clients" },
  { value: 8, suffix: "+", label: "Years" },
  { value: 12, suffix: "", label: "Awards" },
];

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/50 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Image with treatment */}
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-border">
              <img
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=800&fit=crop"
                alt="Video editing workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

              {/* Overlay stats */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="glass rounded-2xl p-6">
                  <div className="grid grid-cols-2 gap-6">
                    {statItems.map((stat) => (
                      <div key={stat.label}>
                        <div className="text-2xl md:text-3xl font-bold text-accent">
                          <AnimatedCounter
                            target={stat.value}
                            suffix={stat.suffix}
                          />
                        </div>
                        <div className="text-xs text-muted mt-0.5">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative shapes */}
            <div className="absolute -top-6 -right-6 w-28 h-28 border border-accent/10 rounded-3xl -z-10 rotate-12" />
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-accent/5 rounded-2xl -z-10" />
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <span className="text-accent text-xs font-mono font-medium tracking-[0.3em] uppercase">
              // About Me
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-8 tracking-tight">
              Turning raw footage into{" "}
              <span className="gradient-text">cinematic art</span>
            </h2>

            {/* Scroll-reveal text */}
            <TextReveal
              text="With over 8 years in post-production, I've partnered with brands like Nike, Tesla, Spotify, and Discovery+ to create compelling visual narratives that connect with audiences on an emotional level."
              className="text-xl md:text-2xl leading-relaxed mb-8"
            />

            <div className="space-y-5 text-muted leading-relaxed mb-10">
              <p>
                My approach is meticulous yet intuitive. Every cut serves the
                rhythm. Every grade reinforces the mood. Every transition moves
                the story forward with purpose.
              </p>
              <p>
                Whether it&apos;s a 15-second reel or a feature documentary, I
                bring the same level of craft and creative obsession to every
                frame.
              </p>
            </div>

            {/* Tools */}
            <div className="mb-10">
              <h3 className="text-xs font-mono text-accent tracking-[0.2em] uppercase mb-4">
                Tools & Software
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(180,196,65,0.3)" }}
                    className="bg-card-bg border border-border text-sm text-muted px-4 py-2.5 rounded-xl transition-all"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Process timeline */}
            <div className="border-t border-border pt-8">
              <h3 className="text-xs font-mono text-accent tracking-[0.2em] uppercase mb-6">
                My Process
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { step: "01", label: "Understand", desc: "Brief & Vision" },
                  { step: "02", label: "Rough Cut", desc: "Assembly & Pacing" },
                  { step: "03", label: "Refine", desc: "Grade & Polish" },
                  { step: "04", label: "Deliver", desc: "Final Export" },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-4 rounded-xl border border-border/50 hover:border-accent/20 transition-colors group"
                  >
                    <div className="text-accent font-mono text-xs mb-2">
                      {item.step}
                    </div>
                    <div className="font-semibold text-sm group-hover:text-accent transition-colors">
                      {item.label}
                    </div>
                    <div className="text-xs text-muted mt-1">{item.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
