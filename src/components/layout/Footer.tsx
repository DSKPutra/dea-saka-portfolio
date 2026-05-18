"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera, Code2, Link2, Mail, Send, Video } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  GitHub: <Code2 size={18} />,
  LinkedIn: <Link2 size={18} />,
  Twitter: <Send size={18} />,
  Instagram: <Camera size={18} />,
  YouTube: <Video size={18} />,
  Email: <Mail size={18} />,
};

const footerLinks = [
  {
    title: "Navigate",
    links: [
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Research", href: "#research" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Skills", href: "#skills" },
      { label: "Certifications", href: "#certifications" },
      { label: "Admin", href: "#admin" },
      { label: "Blog", href: "#blog" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[rgba(37,99,235,0.12)] bg-[#07111f] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[rgba(37,99,235,0.04)] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="group flex items-center gap-2.5 mb-4 w-fit">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#10b981] opacity-80" />
                <div className="absolute inset-[1px] rounded-[7px] bg-[#07111f] flex items-center justify-center">
                  <span className="text-xs font-bold gradient-text">DS</span>
                </div>
              </div>
              <span className="font-bold text-[#f8fafc]">Dea Saka Kurnia Putra</span>
            </Link>
            <p className="text-[#94a3b8] text-sm leading-relaxed max-w-xs mb-6">
              Industrial cybersecurity, cryptography, Web3 architecture, and ecosystem leadership
              presented as one secure digital identity platform.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-2 flex-wrap">
              {socialLinks.slice(0, 6).map((s) => (
                <motion.a
                  key={s.id}
                  href={s.url}
                  target={s.platform !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[#94a3b8] hover:text-[#60a5fa] hover:border-[rgba(37,99,235,0.4)] transition-all duration-200"
                  title={s.platform}
                >
                  {iconMap[s.platform] ?? <Mail size={18} />}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-widest mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#cbd5e1] hover:text-[#60a5fa] transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(37,99,235,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#475569] text-xs">
            © {new Date().getFullYear()} Dea Saka Kurnia Putra. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[#475569]">
            <span>Built with</span>
            <span className="gradient-text font-semibold mx-0.5">Next.js 16</span>
            <span>·</span>
            <span className="gradient-text font-semibold mx-0.5">Three.js</span>
            <span>·</span>
            <span className="gradient-text font-semibold mx-0.5">Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
