"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, BadgeCheck, Mail, ChevronRight, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import { heroData } from "@/data/portfolio";

const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" as const },
  }),
};

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-[1] hero-grid opacity-60" />

      {/* Radial gradient vignette */}
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_30%,#07111f_80%)]" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[3] bg-gradient-to-t from-[#07111f] to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">

        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="flex items-center justify-center mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-[rgba(16,185,129,0.25)] text-sm text-[#34d399]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]" />
            </span>
            <Sparkles size={13} className="text-[#34d399]" />
            Available for exciting opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.9] mb-6"
        >
          <span className="block text-[#f8fafc]">Dea Saka</span>
          <span className="block gradient-text">Kurnia Putra</span>
        </motion.h1>

        {/* Animated roles */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="h-10 overflow-hidden mb-4"
        >
          <div className="role-rotator">
            {heroData.roles.map((role) => (
              <div
                key={role}
                className="flex items-center justify-center gap-2 h-10 text-xl sm:text-2xl font-semibold text-[#93c5fd]"
              >
                <span className="text-[#10b981]">▸</span>
                {role}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="text-base sm:text-lg text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {heroData.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="#projects"
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:from-[#3b82f6] hover:to-[#2563eb] transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.35)] hover:shadow-[0_0_50px_rgba(37,99,235,0.5)] hover:-translate-y-0.5"
          >
            View Projects
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#certifications"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[rgba(37,99,235,0.3)] text-[#93c5fd] font-semibold text-sm hover:bg-[rgba(37,99,235,0.1)] hover:border-[rgba(37,99,235,0.5)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <BadgeCheck size={15} />
            View Validations
          </a>
          <Link
            href="#contact"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass text-[#cbd5e1] font-semibold text-sm hover:text-[#f8fafc] transition-all duration-300 hover:-translate-y-0.5"
          >
            <Mail size={15} />
            Contact Me
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 mb-20"
        >
          {[
            { label: "Yrs Cybersecurity", value: "10+" },
            { label: "Speaking Events", value: "100+" },
            { label: "Certifications", value: "17+" },
            { label: "Communities", value: "50+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black gradient-text-blue">{stat.value}</div>
              <div className="text-xs text-[#64748b] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[#475569] tracking-widest uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={18} className="text-[#475569]" />
          </motion.div>
        </motion.div>
      </div>

      {/* Side tech labels */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-3 z-10"
      >
        {["ICS Security", "Cryptography", "Solidity", "Python", "Blockchain"].map((tech, i) => (
          <div
            key={tech}
            className="text-xs text-[#475569] hover:text-[#60a5fa] transition-colors cursor-default"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            {tech}
          </div>
        ))}
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#2563eb] to-transparent mx-auto mt-2" />
      </motion.div>
    </section>
  );
}
