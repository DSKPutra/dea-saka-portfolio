"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, ExternalLink, Users, BookOpen } from "lucide-react";
import { research } from "@/data/portfolio";

export function ResearchSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="research" className="py-28 relative" ref={ref}>
      <div className="absolute left-1/4 top-0 w-64 h-64 bg-[rgba(37,99,235,0.04)] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#06b6d4] border border-[rgba(6,182,212,0.2)] mb-4">
            <BookOpen size={12} />
            Cryptographic Research
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Publications & Technical Analysis
          </h2>
          <p className="text-[#64748b] max-w-lg mx-auto">
            Research tracks for industrial cyber maturity, encrypted computation, and institutional Web3 trust
          </p>
        </motion.div>

        <div className="space-y-6">
          {research.map((paper, i) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="glass-card rounded-2xl p-6 card-hover spotlight group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)] flex items-center justify-center">
                  <FileText size={16} className="text-[#06b6d4]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                    <h3 className="text-base font-bold text-[#f8fafc] leading-tight group-hover:text-[#60a5fa] transition-colors">
                      {paper.title}
                    </h3>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[rgba(6,182,212,0.12)] text-[#06b6d4] border border-[rgba(6,182,212,0.2)] capitalize">
                        {paper.venueType}
                      </span>
                      <span className="text-xs text-[#475569]">{paper.year}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#94a3b8] mb-3 leading-relaxed line-clamp-2">
                    {paper.abstract}
                  </p>

                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <Users size={12} className="text-[#475569]" />
                    <span className="text-xs text-[#64748b]">{paper.authors.join(", ")}</span>
                  </div>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-[#94a3b8]">{paper.venue}</span>
                      {paper.citations !== undefined && (
                        <span className="text-xs text-[#475569]">· {paper.citations} citations</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {paper.pdfUrl && (
                        <a
                          href={paper.pdfUrl}
                          className="flex items-center gap-1 text-xs text-[#2563eb] hover:text-[#60a5fa] transition-colors"
                        >
                          <FileText size={12} /> PDF
                        </a>
                      )}
                      {paper.doi && (
                        <a
                          href={`https://doi.org/${paper.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-[#64748b] hover:text-[#10b981] transition-colors"
                        >
                          <ExternalLink size={12} /> DOI
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[rgba(37,99,235,0.08)]">
                    {paper.tags.map((tag) => (
                      <span key={tag} className="tech-tag text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
