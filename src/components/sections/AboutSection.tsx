"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { aboutData } from "@/data/portfolio";
import { Target, Eye, Zap } from "lucide-react";

function CounterStat({
  value,
  suffix = "",
  label,
  delay = 0,
}: {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay, duration: 0.6, ease: "easeOut" as const }}
        className="text-4xl sm:text-5xl font-black gradient-text mb-1"
      >
        {inView ? value : 0}
        {suffix}
      </motion.div>
      <div className="text-xs text-[#64748b] uppercase tracking-widest">{label}</div>
    </div>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = (i: number) => ({
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.7, ease: "easeOut" as const },
    },
  });

  return (
    <section id="about" className="py-28 relative section-glow" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#10b981] border border-[rgba(16,185,129,0.2)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            Strategic Profile
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Governance, Cryptography, and Ecosystem Trust
          </h2>
          <p className="text-[#64748b] max-w-xl mx-auto">
            A personal operating model for secure infrastructure, programmable assets, and leadership signal
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp(1)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-20"
        >
          {aboutData.stats.map((stat, i) => (
            <CounterStat key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} delay={i * 0.12} />
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div>
            <motion.div
              variants={fadeUp(2)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass-card rounded-2xl p-8 mb-6"
            >
              <h3 className="text-lg font-bold text-[#f8fafc] mb-4 flex items-center gap-2">
                <Zap size={18} className="text-[#10b981]" />
                Operating Context
              </h3>
              <p className="text-[#94a3b8] leading-relaxed text-sm">{aboutData.bio}</p>
            </motion.div>

            <motion.div
              variants={fadeUp(3)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass-card rounded-2xl p-8"
            >
              <h3 className="text-lg font-bold text-[#f8fafc] mb-4 flex items-center gap-2">
                <Target size={18} className="text-[#2563eb]" />
                Mission
              </h3>
              <p className="text-[#94a3b8] leading-relaxed text-sm">{aboutData.mission}</p>
            </motion.div>
          </div>

          {/* Vision + Interests */}
          <div>
            <motion.div
              variants={fadeUp(2)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass-card rounded-2xl p-8 mb-6"
            >
              <h3 className="text-lg font-bold text-[#f8fafc] mb-4 flex items-center gap-2">
                <Eye size={18} className="text-[#34d399]" />
                Vision
              </h3>
              <p className="text-[#94a3b8] leading-relaxed text-sm">{aboutData.vision}</p>
            </motion.div>

            <motion.div
              variants={fadeUp(3)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass-card rounded-2xl p-8"
            >
              <h3 className="text-lg font-bold text-[#f8fafc] mb-4">Domain Focus</h3>
              <div className="flex flex-wrap gap-2">
                {aboutData.interests.map((interest) => (
                  <span key={interest} className="tech-tag">
                    {interest}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-[rgba(37,99,235,0.1)] pt-5">
                <h4 className="text-sm font-semibold text-[#cbd5e1] mb-3">Core Values</h4>
                <div className="space-y-2">
                  {aboutData.values.map((value) => (
                    <div key={value} className="flex items-center gap-2 text-sm text-[#94a3b8]">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#10b981]" />
                      {value}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
