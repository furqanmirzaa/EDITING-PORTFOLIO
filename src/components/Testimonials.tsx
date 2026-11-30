"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { testimonials } from "@/lib/data";
import { Star } from "lucide-react";

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="py-28 lg:py-36 relative overflow-hidden"
    >
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-accent text-xs font-mono font-medium tracking-[0.3em] uppercase">
            // Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-3 tracking-tight">
            Kind Words from{" "}
            <span className="gradient-text">Collaborators</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scrolling cards */}
      <motion.div style={{ x }} className="flex gap-6 px-6 lg:px-8">
        {/* Spacer for alignment */}
        <div className="flex-shrink-0 w-[calc((100vw-80rem)/2+1rem)] hidden xl:block" />

        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              delay: index * 0.1,
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex-shrink-0 w-[380px] md:w-[440px]"
          >
            <div className="h-full bg-card-bg border border-border rounded-2xl p-8 hover:border-accent/20 transition-all duration-500 group relative overflow-hidden">
              {/* Accent glow on hover */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-accent fill-accent"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/90 leading-relaxed mb-8 text-[15px]">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-bold text-xs">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted">
                      {testimonial.role} · {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-shrink-0 w-[380px] md:w-[440px]"
        >
          <a
            href="#contact"
            className="h-full bg-accent/5 border border-accent/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-accent/10 transition-all duration-500 group min-h-[280px]"
          >
            <div className="text-5xl mb-4">✦</div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
              Your Story Next?
            </h3>
            <p className="text-muted text-sm">
              Let&apos;s create something remarkable together.
            </p>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
