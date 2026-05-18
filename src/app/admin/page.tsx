"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  BookOpen,
  Award,
  Mic,
  Code2,
  FileText,
  BarChart3,
  Settings,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Search,
  TrendingUp,
  Users,
  MessageSquare,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { projects, experiences, research, certifications } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "research", label: "Research", icon: BookOpen },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "speakerships", label: "Speakerships", icon: Mic },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "blog", label: "Blog", icon: FileText },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const STATS = [
  { label: "Total Projects", value: projects.length, icon: FolderKanban, color: "#2563eb", change: "+2 this month" },
  { label: "Experiences", value: experiences.length, icon: Briefcase, color: "#10b981", change: "+1 this month" },
  { label: "Research Tracks", value: research.length, icon: BookOpen, color: "#7c3aed", change: "Cryptography focused" },
  { label: "Certifications", value: certifications.length, icon: Award, color: "#f59e0b", change: "+1 this quarter" },
];

function OverviewPanel() {
  return (
    <div className="space-y-8">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: `${stat.color}18` }}
              >
                <stat.icon size={16} style={{ color: stat.color }} />
              </div>
              <TrendingUp size={14} className="text-[#10b981]" />
            </div>
            <div className="text-2xl font-black text-[#f8fafc] mb-0.5">{stat.value}</div>
            <div className="text-xs text-[#94a3b8]">{stat.label}</div>
            <div className="text-[10px] text-[#10b981] mt-1">{stat.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-sm font-bold text-[#f8fafc] mb-4 flex items-center gap-2">
          <Zap size={15} className="text-[#f59e0b]" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "New Project", color: "#2563eb", icon: FolderKanban },
            { label: "New Blog Post", color: "#10b981", icon: FileText },
            { label: "Add Experience", color: "#7c3aed", icon: Briefcase },
            { label: "Add Certification", color: "#f59e0b", icon: Award },
          ].map((action) => (
            <button
              key={action.label}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-[rgba(255,255,255,0.04)] transition-all group border border-[rgba(37,99,235,0.1)] hover:border-[rgba(37,99,235,0.25)]"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: `${action.color}18` }}
              >
                <action.icon size={18} style={{ color: action.color }} />
              </div>
              <span className="text-xs text-[#94a3b8] group-hover:text-[#f8fafc] transition-colors text-center">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent projects table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[rgba(37,99,235,0.1)] flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#f8fafc]">Recent Projects</h3>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[rgba(37,99,235,0.12)] border border-[rgba(37,99,235,0.25)] text-xs text-[#93c5fd] hover:bg-[rgba(37,99,235,0.2)] transition-all">
            <Plus size={12} />
            Add New
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-[10px] text-[#475569] uppercase tracking-wider">
                <th className="px-6 py-3">Project</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Featured</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(37,99,235,0.06)]">
              {projects.slice(0, 5).map((project) => (
                <tr key={project.id} className="hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                  <td className="px-6 py-3">
                    <div className="text-sm font-medium text-[#f8fafc]">{project.title}</div>
                    <div className="text-xs text-[#475569] mt-0.5">
                      {project.technologies.slice(0, 2).join(", ")}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        project.status === "completed"
                          ? "bg-[rgba(16,185,129,0.15)] text-[#10b981]"
                          : project.status === "in-progress"
                          ? "bg-[rgba(245,158,11,0.15)] text-[#f59e0b]"
                          : "bg-[rgba(100,116,139,0.15)] text-[#64748b]"
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`text-xs ${project.featured ? "text-[#10b981]" : "text-[#475569]"}`}>
                      {project.featured ? "★ Featured" : "—"}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 rounded-lg text-[#475569] hover:text-[#93c5fd] hover:bg-[rgba(37,99,235,0.1)] transition-all">
                        <Eye size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg text-[#475569] hover:text-[#f8fafc] hover:bg-[rgba(255,255,255,0.06)] transition-all">
                        <Edit3 size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg text-[#475569] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.1)] transition-all">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analytics preview */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Page Views", value: "12,847", icon: Eye, color: "#2563eb", trend: "+18%" },
          { label: "Unique Visitors", value: "4,231", icon: Users, color: "#10b981", trend: "+12%" },
          { label: "Messages", value: "47", icon: MessageSquare, color: "#7c3aed", trend: "+8%" },
        ].map((metric) => (
          <div key={metric.label} className="glass-card rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${metric.color}18` }}
              >
                <metric.icon size={14} style={{ color: metric.color }} />
              </div>
              <span className="text-xs text-[#10b981] font-semibold">{metric.trend}</span>
            </div>
            <div className="text-xl font-black text-[#f8fafc]">{metric.value}</div>
            <div className="text-xs text-[#64748b] mt-0.5">{metric.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentPanel({ section }: { section: string }) {
  const [search, setSearch] = useState("");

  const titleMap: Record<string, string> = {
    projects: "Projects",
    experience: "Experience",
    research: "Research",
    certifications: "Certifications",
    speakerships: "Speakerships",
    skills: "Skills",
    blog: "Blog Posts",
    analytics: "Analytics",
    settings: "Settings",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[#f8fafc]">{titleMap[section]}</h2>
          <p className="text-sm text-[#64748b] mt-0.5">Manage your {titleMap[section].toLowerCase()} content</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-sm font-semibold hover:from-[#3b82f6] hover:to-[#2563eb] transition-all">
          <Plus size={14} />
          Add New
        </button>
      </div>

      <div className="relative">
        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
        <input
          type="text"
          placeholder={`Search ${titleMap[section].toLowerCase()}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm pl-10 pr-4 py-2.5 rounded-xl glass text-sm text-[#f8fafc] placeholder-[#475569] outline-none focus:border-[rgba(37,99,235,0.4)] border border-[rgba(37,99,235,0.15)] transition-colors"
        />
      </div>

      <div className="glass-card rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-[rgba(37,99,235,0.1)] flex items-center justify-center mx-auto mb-3">
          <Plus size={20} className="text-[#2563eb]" />
        </div>
        <h3 className="text-base font-bold text-[#f8fafc] mb-1">Content Management</h3>
        <p className="text-sm text-[#64748b] max-w-sm mx-auto mb-4">
          Full CRUD interface for {titleMap[section].toLowerCase()} with rich text editing, media upload, and draft/publish workflow.
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {["Create", "Edit", "Publish", "Archive", "Delete"].map((action) => (
            <span key={action} className="tech-tag">{action}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#07111f] flex">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 transition-all duration-300 ${sidebarOpen ? "w-56" : "w-16"} glass border-r border-[rgba(37,99,235,0.12)]`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-[rgba(37,99,235,0.1)]">
          <div className="relative w-8 h-8 flex-shrink-0">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#10b981]" />
            <div className="absolute inset-[1px] rounded-[7px] bg-[#07111f] flex items-center justify-center">
              <span className="text-[10px] font-bold gradient-text">DS</span>
            </div>
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#f8fafc] truncate">Admin Panel</div>
              <div className="text-[10px] text-[#475569]">Dea Saka Kurnia Putra</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="p-2 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                activeSection === item.id
                  ? "bg-[rgba(37,99,235,0.2)] text-[#60a5fa] border border-[rgba(37,99,235,0.3)]"
                  : "text-[#64748b] hover:text-[#f8fafc] hover:bg-[rgba(255,255,255,0.04)]"
              }`}
            >
              <item.icon size={16} className="flex-shrink-0" />
              {sidebarOpen && <span className="truncate font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute bottom-4 left-0 right-0 mx-auto w-8 h-8 rounded-lg glass flex items-center justify-center text-[#64748b] hover:text-[#f8fafc] transition-all"
        >
          <span className="text-xs">{sidebarOpen ? "◀" : "▶"}</span>
        </button>
      </aside>

      {/* Main content */}
      <main
        className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-56" : "ml-16"}`}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-30 glass border-b border-[rgba(37,99,235,0.1)] px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-sm font-bold text-[#f8fafc] capitalize">{activeSection}</h1>
          <p className="text-[10px] text-[#475569]">Secure portfolio CMS — Dea Saka Kurnia Putra</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-xs text-[#93c5fd] border border-[rgba(37,99,235,0.2)] hover:bg-[rgba(37,99,235,0.1)] transition-all"
            >
              <Eye size={12} />
              View Site
            </Link>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#10b981] flex items-center justify-center text-xs font-bold text-white">
              DS
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === "overview" ? (
                <OverviewPanel />
              ) : (
                <ContentPanel section={activeSection} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
