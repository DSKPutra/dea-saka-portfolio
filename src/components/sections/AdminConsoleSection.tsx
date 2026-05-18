"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, DatabaseZap, FilePenLine, ImageUp, LockKeyhole, ShieldCheck, type LucideIcon } from "lucide-react";

const modules = [
  ["Projects", "CRUD matrix for technical programs, diagrams, tags, and external links"],
  ["Research", "Markdown abstracts, DOI fields, citations, publication phases, and PDF metadata"],
  ["Experience", "Timeline eras, impact statistics, technology stacks, and leadership evidence"],
  ["Credentials", "Registry-style validation records, IDs, issuers, and verification anchors"],
  ["Media", "Upload queue model for compressed imagery, videos, and event galleries"],
];

const controls: { title: string; description: string; Icon: LucideIcon }[] = [
  { title: "JWT Admin Guard", description: "httpOnly cookie strategy and route middleware ready for backend integration", Icon: LockKeyhole },
  { title: "Content Database", description: "PostgreSQL-ready schemas with slug and date indexing assumptions", Icon: DatabaseZap },
  { title: "Editor Console", description: "Markdown/rich-text split-pane workflow mapped for future CMS mutation", Icon: FilePenLine },
  { title: "Media Pipeline", description: "Cloudinary or UploadThing queue with progress, transforms, and CDN delivery", Icon: ImageUp },
];

export function AdminConsoleSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="admin" className="py-28 relative section-glow" ref={ref}>
      <div className="absolute left-0 top-1/4 w-72 h-72 bg-[rgba(16,185,129,0.04)] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#34d399] border border-[rgba(52,211,153,0.2)] mb-4">
            <ShieldCheck size={12} />
            Secure Control Center
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Admin Dashboard Blueprint
          </h2>
          <p className="text-[#64748b] max-w-2xl mx-auto">
            A production-oriented control layer for content mutation, analytics, media operations, and protected editorial workflows.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-4 px-5 py-3 border-b border-[rgba(37,99,235,0.12)] text-[10px] uppercase tracking-widest text-[#64748b]">
              <span className="col-span-2">Module</span>
              <span>Status</span>
              <span>Mode</span>
            </div>
            {modules.map(([name, detail]) => (
              <div key={name} className="grid grid-cols-4 gap-3 px-5 py-4 border-b border-[rgba(37,99,235,0.08)] last:border-b-0">
                <div className="col-span-2 min-w-0">
                  <p className="text-sm font-bold text-[#f8fafc]">{name}</p>
                  <p className="text-xs text-[#64748b] mt-1 leading-relaxed">{detail}</p>
                </div>
                <span className="text-xs text-[#34d399]">Ready</span>
                <span className="text-xs text-[#93c5fd]">Schema</span>
              </div>
            ))}
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {controls.map(({ title, description, Icon }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.6 }}
                className="glass-card rounded-2xl p-5 card-hover"
              >
                <Icon className="text-[#10b981]" size={22} />
                <h3 className="text-base font-bold text-[#f8fafc] mt-6">{title}</h3>
                <p className="text-sm text-[#64748b] mt-3 leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          {[
            ["Weekly Visitors", "12.4k", "#2563eb"],
            ["Project Click Maps", "8 zones", "#10b981"],
            ["Document Downloads", "327", "#34d399"],
          ].map(([label, value, color]) => (
            <div key={label} className="glass rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#64748b]">{label}</p>
                <p className="text-3xl font-black mt-2" style={{ color }}>{value}</p>
              </div>
              <Activity size={22} style={{ color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
