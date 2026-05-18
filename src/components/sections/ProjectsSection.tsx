"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Code2, ExternalLink, Search, Star } from "lucide-react";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Industrial Cyber", "Cryptography", "Web3", "Governance", "Architecture"] as const;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const statusColor = {
    completed: "#10b981",
    "in-progress": "#f59e0b",
    archived: "#64748b",
  }[project.status];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" as const }}
      className={cn(
        "group relative glass-card rounded-2xl overflow-hidden card-hover cursor-default spotlight",
        project.featured && "border-[rgba(37,99,235,0.3)]"
      )}
    >
      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[rgba(37,99,235,0.2)] border border-[rgba(37,99,235,0.3)] text-[10px] font-semibold text-[#93c5fd]">
          <Star size={10} className="fill-[#60a5fa] text-[#60a5fa]" />
          Featured
        </div>
      )}

      {/* Gradient header */}
      <div className="h-2 bg-gradient-to-r from-[#2563eb] via-[#10b981] to-[#34d399] opacity-60 group-hover:opacity-100 transition-opacity" />

      <div className="p-6">
        {/* Status + date */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor }} />
            <span className="text-xs capitalize" style={{ color: statusColor }}>
              {project.status.replace("-", " ")}
            </span>
          </div>
          {project.completedAt && (
            <span className="text-xs text-[#475569]">
              {new Date(project.completedAt).getFullYear()}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-[#f8fafc] mb-2 group-hover:gradient-text transition-all line-clamp-2">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#64748b] leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-tag text-[11px]">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tech-tag text-[11px] text-[#475569]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-[rgba(37,99,235,0.08)]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#f8fafc] transition-colors"
            >
              <Code2 size={13} />
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#10b981] transition-colors"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto text-xs font-semibold text-[#2563eb] hover:text-[#60a5fa] transition-colors flex items-center gap-1"
          >
            Case Study →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const filtered = projects.filter((p) => {
    const matchesFilter =
      activeFilter === "All" ||
      p.tags.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase())) ||
      p.technologies.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase()));
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="py-28 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute right-0 top-1/4 w-64 h-64 bg-[rgba(37,99,235,0.04)] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#2563eb] border border-[rgba(37,99,235,0.2)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
            Project Matrix
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Strategic Systems & Trust Blueprints
          </h2>
          <p className="text-[#64748b] max-w-lg mx-auto">
            Filterable work across cyber governance, cryptographic architecture, Web3 ecosystems, and secure operating systems
          </p>
        </motion.div>

        {/* Search + Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass text-sm text-[#f8fafc] placeholder-[#475569] outline-none focus:border-[rgba(37,99,235,0.4)] border border-[rgba(37,99,235,0.15)] transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  activeFilter === filter
                    ? "bg-[#2563eb] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    : "glass text-[#94a3b8] hover:text-[#f8fafc] hover:border-[rgba(37,99,235,0.3)]"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter + search}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#475569]">
            No projects match your search.
          </div>
        )}
      </div>
    </section>
  );
}
