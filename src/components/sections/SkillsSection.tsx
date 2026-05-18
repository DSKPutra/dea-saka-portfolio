"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/data/portfolio";
import type { Skill } from "@/types";

const CATEGORIES: { key: Skill["category"]; label: string; color: string }[] = [
  { key: "language", label: "Languages", color: "#2563eb" },
  { key: "framework", label: "Frameworks", color: "#7c3aed" },
  { key: "tool", label: "Security & Ops", color: "#0891b2" },
  { key: "database", label: "Databases", color: "#10b981" },
  { key: "cloud", label: "Cloud", color: "#f59e0b" },
  { key: "soft", label: "Leadership", color: "#ec4899" },
];

function SkillBar({ skill, delay = 0 }: { skill: Skill; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-[#cbd5e1]">{skill.name}</span>
        <span className="text-xs text-[#475569]">{skill.proficiency}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.05)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.proficiency}%` } : {}}
          transition={{ delay, duration: 0.8, ease: "easeOut" as const }}
          className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#10b981]"
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="skills" className="py-28 relative section-glow" ref={ref}>
      <div className="absolute right-0 bottom-1/4 w-64 h-64 bg-[rgba(16,185,129,0.04)] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#7c3aed] border border-[rgba(124,58,237,0.2)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
            Skills
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Core Competency Clusters
          </h2>
          <p className="text-[#64748b] max-w-md mx-auto">
            Technical and leadership clusters spanning secure systems, cryptography, Web3 architecture, and public ecosystem influence
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, catIdx) => {
            const catSkills = skills.filter((s) => s.category === cat.key);
            if (!catSkills.length) return null;
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: catIdx * 0.1, duration: 0.6 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold"
                    style={{ background: `${cat.color}18`, color: cat.color }}
                  >
                    {cat.label.slice(0, 2).toUpperCase()}
                  </div>
                  <h3 className="font-bold text-[#f8fafc] text-sm">{cat.label}</h3>
                </div>
                {catSkills.map((skill, i) => (
                  <SkillBar key={skill.id} skill={skill} delay={i * 0.06} />
                ))}
              </motion.div>
            );
          })}
        </div>

        {/* Tech cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 glass-card rounded-2xl p-8 text-center"
        >
          <h3 className="text-sm font-semibold text-[#94a3b8] mb-5 uppercase tracking-widest">
            Adjacent implementation stack
          </h3>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {[
              "GraphQL", "WebSockets", "gRPC", "Threat Modeling", "Control Mapping",
              "Terraform", "GitHub Actions", "IPFS", "Hardhat", "Ethers.js",
              "OpenZeppelin", "WebAssembly", "Cloudinary", "UploadThing", "Observability",
            ].map((tech) => (
              <span key={tech} className="tech-tag text-xs">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
