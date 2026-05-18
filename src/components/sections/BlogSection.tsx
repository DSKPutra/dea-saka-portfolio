"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

const samplePosts = [
  {
    id: "1",
    title: "Designing Cyber Governance for Industrial Zones",
    slug: "designing-cyber-governance-industrial-zones",
    excerpt:
      "A practical view of how industrial environments can translate cyber risk into controls, executive decisions, and incident-ready operating models.",
    tags: ["Industrial Cyber", "Governance", "OT"],
    category: "Leadership",
    readingTime: 12,
    publishedAt: "2025-04-10",
    featured: true,
  },
  {
    id: "2",
    title: "FHE, ZK, and the Future of Regulated Data Collaboration",
    slug: "fhe-zk-regulated-data-collaboration",
    excerpt:
      "How privacy-preserving cryptography can unlock analytics and collaboration without forcing institutions to surrender sensitive data.",
    tags: ["FHE", "ZK", "Privacy"],
    category: "Research",
    readingTime: 18,
    publishedAt: "2025-03-22",
    featured: true,
  },
  {
    id: "3",
    title: "What Web3 Needs from Institutional Trust",
    slug: "web3-institutional-trust",
    excerpt:
      "A builder-facing note on verifiable credentials, multisig governance, secure communication, and asset operations that institutions can understand.",
    tags: ["Web3", "Trust", "Architecture"],
    category: "Architecture",
    readingTime: 10,
    publishedAt: "2025-02-15",
    featured: false,
  },
];

const catColors: Record<string, string> = {
  Engineering: "#2563eb",
  Research: "#10b981",
  Architecture: "#7c3aed",
  Leadership: "#f59e0b",
};

export function BlogSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="blog" className="py-28 relative" ref={ref}>
      <div className="absolute right-0 top-0 w-64 h-64 bg-[rgba(37,99,235,0.04)] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12 flex-wrap gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#ec4899] border border-[rgba(236,72,153,0.2)] mb-4">
              <BookOpen size={12} />
              Blog
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] tracking-tight">
              Thoughts & Insights
            </h2>
          </div>
          <Link
            href="#blog"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#60a5fa] transition-colors"
          >
            Featured notes <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {samplePosts.map((post, i) => {
            const color = catColors[post.category] ?? "#2563eb";
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="glass-card rounded-2xl overflow-hidden card-hover spotlight group"
              >
                {/* Top bar */}
                <div className="h-1" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ background: `${color}15`, color }}
                    >
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-[#475569]">
                      <Clock size={11} />
                      {post.readingTime} min
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-[#f8fafc] mb-2 leading-tight group-hover:text-[#60a5fa] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#64748b] leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="flex items-center gap-1 tech-tag text-[10px]">
                        <Tag size={9} />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[rgba(37,99,235,0.08)]">
                    <span className="text-xs text-[#475569]">{formatDate(post.publishedAt, { month: "short", day: "numeric", year: "numeric" })}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-[#2563eb] hover:text-[#60a5fa] flex items-center gap-1 transition-colors"
                    >
                      Read <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
