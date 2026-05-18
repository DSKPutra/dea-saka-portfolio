"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink, Calendar } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { formatDate } from "@/lib/utils";

const typeColor: Record<string, string> = {
  certification: "#f59e0b",
  workshop: "#10b981",
  bootcamp: "#7c3aed",
  course: "#06b6d4",
  training: "#2563eb",
};

export function CertificationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="certifications" className="py-28 relative" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#f59e0b] border border-[rgba(245,158,11,0.2)] mb-4">
            <Award size={12} />
            Certifications
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Credentials & Training
          </h2>
          <p className="text-[#64748b] max-w-md mx-auto">
            Validated expertise through industry-leading certifications and programs
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {certifications.map((cert, i) => {
            const color = typeColor[cert.type] ?? "#2563eb";
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card rounded-2xl p-5 card-hover spotlight group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                  >
                    <Award size={16} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#f8fafc] leading-tight group-hover:text-[#60a5fa] transition-colors">
                        {cert.name}
                      </h3>
                      <span
                        className="flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize"
                        style={{ background: `${color}15`, color }}
                      >
                        {cert.type}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-[#93c5fd] mt-1">{cert.issuer}</p>

                    <div className="flex items-center gap-3 mt-2 text-xs text-[#475569] flex-wrap">
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {formatDate(cert.issuedAt, { month: "short", year: "numeric" })}
                      </span>
                      {cert.expiresAt && (
                        <span>Expires {formatDate(cert.expiresAt, { month: "short", year: "numeric" })}</span>
                      )}
                      {cert.credentialId && (
                        <span className="font-mono text-[#475569]">{cert.credentialId}</span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cert.skills.slice(0, 3).map((s) => (
                        <span key={s} className="tech-tag text-[10px]">
                          {s}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="tech-tag text-[10px] text-[#475569]">
                          +{cert.skills.length - 3}
                        </span>
                      )}
                    </div>

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-3 text-[11px] text-[#2563eb] hover:text-[#60a5fa] transition-colors"
                      >
                        <ExternalLink size={11} /> Verify credential
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
