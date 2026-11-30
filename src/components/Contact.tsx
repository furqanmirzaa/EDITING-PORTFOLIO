"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock, ArrowRight, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import MarqueeText from "./MarqueeText";

export default function Contact() {
  return (
    <section id="contact" className="py-28 lg:py-36 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-surface/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Large marquee text */}
      <div className="relative z-10 mb-16 overflow-hidden">
        <MarqueeText
          text="LET'S WORK TOGETHER"
          separator="  ✦  "
          className="text-6xl md:text-8xl font-bold text-border/20 tracking-tight py-4"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="text-accent text-xs font-mono font-medium tracking-[0.3em] uppercase">
              // Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 tracking-tight">
              Have a project?
              <br />
              <span className="gradient-text">Let&apos;s talk.</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-10">
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to bring your vision to life.
            </p>

            <div className="space-y-5 mb-10">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@furqancuts.com",
                  href: "mailto:hello@furqancuts.com",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Worldwide (Remote)",
                  href: undefined,
                },
                {
                  icon: Clock,
                  label: "Response",
                  value: "Within 24 hours",
                  href: undefined,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted">{label}</div>
                    {href ? (
                      <a
                        href={href}
                        className="font-medium hover:text-accent transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <div className="font-medium">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {[
                { name: "YouTube", href: "#" },
                { name: "Vimeo", href: "#" },
                { name: "Instagram", href: "#" },
                { name: "LinkedIn", href: "#" },
              ].map((social) => (
                <MagneticButton
                  key={social.name}
                  href={social.href}
                  strength={0.2}
                  className="inline-flex items-center gap-1.5 bg-card-bg border border-border text-muted hover:text-accent hover:border-accent/30 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                >
                  {social.name}
                  <ArrowUpRight className="w-3 h-3" />
                </MagneticButton>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <form
              className="bg-card-bg border border-border rounded-3xl p-8 md:p-10 relative overflow-hidden"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-60 h-60 bg-accent/[0.03] rounded-full blur-[80px]" />

              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-8">
                  Send me a message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div className="group">
                    <label className="block text-xs font-mono text-muted tracking-wider uppercase mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_0_3px_rgba(180,196,65,0.1)] transition-all"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-xs font-mono text-muted tracking-wider uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_0_3px_rgba(180,196,65,0.1)] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-mono text-muted tracking-wider uppercase mb-2">
                      Project Type
                    </label>
                    <select className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:border-accent/50 focus:shadow-[0_0_0_3px_rgba(180,196,65,0.1)] transition-all appearance-none">
                      <option value="">Select type</option>
                      <option value="commercial">Commercial / Ad</option>
                      <option value="film">Short Film / Feature</option>
                      <option value="documentary">Documentary</option>
                      <option value="music-video">Music Video</option>
                      <option value="social">Social Content</option>
                      <option value="wedding">Wedding Film</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted tracking-wider uppercase mb-2">
                      Budget
                    </label>
                    <select className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:border-accent/50 focus:shadow-[0_0_0_3px_rgba(180,196,65,0.1)] transition-all appearance-none">
                      <option value="">Select range</option>
                      <option value="1k-3k">$1k – $3k</option>
                      <option value="3k-5k">$3k – $5k</option>
                      <option value="5k-10k">$5k – $10k</option>
                      <option value="10k+">$10k+</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-mono text-muted tracking-wider uppercase mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project, timeline, and creative vision..."
                    className="w-full bg-background border border-border rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-accent/50 focus:shadow-[0_0_0_3px_rgba(180,196,65,0.1)] transition-all resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  strength={0.1}
                  wrapperClassName="w-full"
                  className="w-full bg-accent hover:bg-accent-hover text-background px-8 py-4.5 rounded-xl font-semibold text-base tracking-wide transition-all hover:shadow-[0_0_30px_rgba(180,196,65,0.25)] flex items-center justify-center gap-2.5 group"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
