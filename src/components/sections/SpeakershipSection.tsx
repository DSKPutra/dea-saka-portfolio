"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mic, MapPin, Users, Calendar, ExternalLink } from "lucide-react";
import { speakerships } from "@/data/portfolio";
import { formatDate } from "@/lib/utils";

const typeColor: Record<string, string> = {
  conference: "#2563eb",
  seminar: "#10b981",
  workshop: "#7c3aed",
  webinar: "#06b6d4",
  podcast: "#f59e0b",
  other: "#64748b",
};

export function SpeakershipSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="speakership" className="py-28 relative section-glow" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#2563eb] border border-[rgba(37,99,235,0.2)] mb-4">
            <Mic size={12} />
            Speakership
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            On Stage
          </h2>
          <p className="text-[#64748b] max-w-md mx-auto">
            100+ national and international events on cybersecurity, blockchain, Islamic finance, and Web3. Curated selection below.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakerships.map((event, i) => {
            const color = typeColor[event.type] ?? "#2563eb";
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="glass-card rounded-2xl overflow-hidden card-hover spotlight group"
              >
                <div className="h-1" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold capitalize"
                      style={{ background: `${color}15`, color }}
                    >
                      {event.type}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-[#475569]">
                      <Calendar size={11} />
                      {formatDate(event.date, { month: "short", year: "numeric", day: "numeric" })}
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-[#f8fafc] mb-1 leading-tight group-hover:text-[#60a5fa] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs font-medium text-[#93c5fd] mb-3">{event.event}</p>

                  <p className="text-xs text-[#64748b] leading-relaxed mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-[#475569] flex-wrap mb-3">
                    {event.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {event.location}
                      </span>
                    )}
                    {event.attendees && (
                      <span className="flex items-center gap-1">
                        <Users size={11} />
                        {event.attendees.toLocaleString()} attendees
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {event.topics.slice(0, 3).map((t) => (
                      <span key={t} className="tech-tag text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>

                  {event.slidesUrl && (
                    <a
                      href={event.slidesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-[11px] text-[#2563eb] hover:text-[#60a5fa]"
                    >
                      <ExternalLink size={11} /> View slides
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
