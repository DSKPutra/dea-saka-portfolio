"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, Check, Code2, Copy, Link2, Mail, Send, Video } from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { toast } from "sonner";

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: <Code2 size={18} />,
  LinkedIn: <Link2 size={18} />,
  Twitter: <Send size={18} />,
  Instagram: <Camera size={18} />,
  YouTube: <Video size={18} />,
  Email: <Mail size={18} />,
};

const socialColors: Record<string, string> = {
  GitHub: "#6e7681",
  LinkedIn: "#0a66c2",
  Twitter: "#1da1f2",
  Instagram: "#e1306c",
  YouTube: "#ff0000",
  Email: "#2563eb",
};

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "deasakakurniaputra.management@gmail.com";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setForm({ name: "", email: "", subject: "", message: "" });
    toast.success("Message sent! I'll get back to you soon.");
  }

  function copyEmail() {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email copied!");
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[rgba(37,99,235,0.04)] rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-[#10b981] border border-[rgba(16,185,129,0.2)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            Available for work
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#f8fafc] mb-4 tracking-tight">
            Let&apos;s Connect
          </h2>
          <p className="text-[#64748b] max-w-lg mx-auto">
            Have an exciting project, collaboration, or opportunity? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Email card */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[#f8fafc] mb-3 flex items-center gap-2">
                <Mail size={14} className="text-[#2563eb]" />
                Direct Email
              </h3>
              <p className="text-xs text-[#94a3b8] mb-3">{email}</p>
              <button
                onClick={copyEmail}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[rgba(37,99,235,0.12)] border border-[rgba(37,99,235,0.25)] text-xs text-[#93c5fd] hover:bg-[rgba(37,99,235,0.2)] transition-all"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? "Copied!" : "Copy address"}
              </button>
            </div>

            {/* Social links */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[#f8fafc] mb-4">Find me online</h3>
              <div className="space-y-2.5">
                {socialLinks.slice(0, 6).map((s) => {
                  const color = socialColors[s.platform] ?? "#2563eb";
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      target={s.platform !== "Email" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[rgba(255,255,255,0.04)] transition-all group"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}18` }}
                      >
                        <span style={{ color }}>{socialIcons[s.platform] ?? <Mail size={16} />}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#cbd5e1] group-hover:text-[#f8fafc] transition-colors">
                          {s.platform}
                        </div>
                        <div className="text-[11px] text-[#475569] truncate">{s.handle}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl glass text-sm text-[#f8fafc] placeholder-[#475569] outline-none focus:border-[rgba(37,99,235,0.5)] border border-[rgba(37,99,235,0.15)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl glass text-sm text-[#f8fafc] placeholder-[#475569] outline-none focus:border-[rgba(37,99,235,0.5)] border border-[rgba(37,99,235,0.15)] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What's this about?"
                  className="w-full px-4 py-2.5 rounded-xl glass text-sm text-[#f8fafc] placeholder-[#475569] outline-none focus:border-[rgba(37,99,235,0.5)] border border-[rgba(37,99,235,0.15)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-2.5 rounded-xl glass text-sm text-[#f8fafc] placeholder-[#475569] outline-none focus:border-[rgba(37,99,235,0.5)] border border-[rgba(37,99,235,0.15)] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:from-[#3b82f6] hover:to-[#2563eb] transition-all shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
