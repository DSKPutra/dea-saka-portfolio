"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, Users, Heart, ChevronDown } from "lucide-react";
import { experiences } from "@/data/portfolio";
import type { Experience } from "@/types";
import { cn, formatDate, calculateDuration } from "@/lib/utils";

const typeIcon: Record<Experience["type"], React.ReactNode> = {
  "full-time": <Briefcase size={14} />,
  freelance: <Briefcase size={14} />,
  internship: <GraduationCap size={14} />,
  leadership: <Users size={14} />,
  volunteer: <Heart size={14} />,
  organizational: <Users size={14} />,
};

const typeColor: Record<Experience["type"], string> = {
  "full-time": "#2563eb",
  freelance: "#7c3aed",
  internship: "#f59e0b",
  leadership: "#10b981",
  volunteer: "#ef4444",
  organizational: "#06b6d4",
};

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const color = typeColor[exp.type];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" as const }}
      className="relative pl-8"
    >
      {/* Timeline connector */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px"
        style={{ background: `linear-gradient(180deg, ${color}40, transparent)` }}
      />

      {/* Timeline dot */}
      <div
        className="absolute left-[-5px] top-6 w-[10px] h-[10px] rounded-full border-2 border-[#07111f]"
        style={{ background: color }}
      />

      <div
        className={cn(
          "glass-card rounded-2xl overflow-hidden mb-6 transition-all duration-300",
          expanded ? "shadow-[0_8px_40px_rgba(37,99,235,0.1)]" : "hover:shadow-[0_4px_20px_rgba(37,99,235,0.08)]"
        )}
      >
        {/* Colored top bar */}
        <div className="h-0.5" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize"
                  style={{ background: `${color}18`, color }}
                >
                  {typeIcon[exp.type]}
                  {exp.type.replace("-", " ")}
                </span>
                {exp.current && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[rgba(16,185,129,0.15)] text-[#10b981]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                    Present
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-[#f8fafc] truncate">{exp.position}</h3>
              <p className="text-sm font-semibold text-[#93c5fd] mb-1">{exp.organization}</p>
              <div className="flex items-center gap-3 text-xs text-[#475569] flex-wrap">
                <span>
                  {formatDate(exp.startDate, { month: "short", year: "numeric" })} —{" "}
                  {exp.current ? "Present" : formatDate(exp.endDate!, { month: "short", year: "numeric" })}
                </span>
                <span>·</span>
                <span>{calculateDuration(exp.startDate, exp.endDate)}</span>
                {exp.location && (
                  <>
                    <span>·</span>
                    <span>{exp.location}</span>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex-shrink-0 w-8 h-8 rounded-lg glass flex items-center justify-center text-[#64748b] hover:text-[#f8fafc] transition-all"
            >
              <ChevronDown
                size={16}
                className={cn("transition-transform duration-300", expanded && "rotate-180")}
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-[rgba(37,99,235,0.08)]">
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-4">{exp.description}</p>

                  {exp.achievements.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-[#cbd5e1] uppercase tracking-wider mb-2">
                        Key Achievements
                      </h4>
                      <ul className="space-y-1.5">
                        {exp.achievements.map((a) => (
                          <li key={a} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                            <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tech-tag text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="experience" className="py-28 relative" ref={ref}>
      <div className="absolute left-0 top-1/3 w-48 h-48 bg-[rgba(16,185,129,0.04)] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#34d399] border border-[rgba(52,211,153,0.2)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
            Experience
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            My Journey
          </h2>
          <p className="text-[#64748b] max-w-md mx-auto">
            Professional experiences that have shaped my engineering philosophy
          </p>
        </motion.div>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
