"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#admin", label: "Admin" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [active, setActive] = useState("");
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setAtTop(y < 30);
    if (y < 50) { setHidden(false); lastY.current = y; return; }
    setHidden(y > lastY.current && y > 100);
    lastY.current = y;
  });

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { threshold: 0.4, rootMargin: "-80px 0px -40% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: "easeOut" as const }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          atTop
            ? "bg-transparent"
            : "bg-[#07111f]/85 backdrop-blur-xl border-b border-[rgba(37,99,235,0.15)] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2.5">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#10b981] opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-[1px] rounded-[7px] bg-[#07111f] flex items-center justify-center">
                  <span className="text-xs font-bold gradient-text">DS</span>
                </div>
              </div>
              <span className="font-bold text-sm text-[#f8fafc] group-hover:gradient-text transition-all hidden sm:block">
                Dea Saka
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200",
                    active === link.href.slice(1)
                      ? "text-[#60a5fa]"
                      : "text-[#94a3b8] hover:text-[#f8fafc]"
                  )}
                >
                  {active === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-[rgba(37,99,235,0.12)] border border-[rgba(37,99,235,0.2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              ))}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="#admin"
                className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-[rgba(37,99,235,0.3)] text-[#93c5fd] hover:bg-[rgba(37,99,235,0.1)] hover:border-[rgba(37,99,235,0.5)] transition-all duration-200"
              >
                <ExternalLink size={13} />
                Admin
              </Link>
              <Link
                href="#contact"
                className="hidden md:flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white hover:from-[#3b82f6] hover:to-[#2563eb] transition-all duration-200 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
              >
                Connect
              </Link>
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden p-2 rounded-lg text-[#94a3b8] hover:text-[#f8fafc] hover:bg-[rgba(37,99,235,0.1)] transition-all"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 inset-x-0 z-40 md:hidden glass border-b border-[rgba(37,99,235,0.15)]"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                    active === link.href.slice(1)
                      ? "bg-[rgba(37,99,235,0.15)] text-[#60a5fa]"
                      : "text-[#94a3b8] hover:text-[#f8fafc] hover:bg-[rgba(255,255,255,0.04)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 grid grid-cols-2 gap-2">
                <Link
                  href="#admin"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium border border-[rgba(37,99,235,0.3)] text-[#93c5fd]"
                >
                  Admin
                </Link>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white"
                >
                  Connect
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
