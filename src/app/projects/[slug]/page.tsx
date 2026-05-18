import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, GitFork, ExternalLink, Calendar, Tag } from "lucide-react";
import { projects } from "@/data/portfolio";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#07111f] text-[#f8fafc] pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#f8fafc] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="glass-card rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                project.status === "completed"
                  ? "bg-[rgba(16,185,129,0.15)] text-[#10b981]"
                  : "bg-[rgba(245,158,11,0.15)] text-[#f59e0b]"
              }`}
            >
              {project.status}
            </span>
            {project.featured && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[rgba(37,99,235,0.15)] text-[#93c5fd]">
                ★ Featured
              </span>
            )}
            {project.completedAt && (
              <span className="flex items-center gap-1 text-xs text-[#475569]">
                <Calendar size={11} />
                {formatDate(project.completedAt, { month: "long", year: "numeric" })}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#f8fafc] mb-4 leading-tight">
            {project.title}
          </h1>
          <p className="text-[#94a3b8] leading-relaxed text-base mb-6">
            {project.longDescription ?? project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-[rgba(37,99,235,0.25)] text-sm text-[#93c5fd] hover:bg-[rgba(37,99,235,0.1)] transition-all"
              >
                <GitFork size={15} />
                View Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-sm font-semibold hover:from-[#3b82f6] hover:to-[#2563eb] transition-all"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Tech stack */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <h2 className="text-base font-bold text-[#f8fafc] mb-4 flex items-center gap-2">
            <Tag size={15} className="text-[#2563eb]" />
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[#f8fafc] mb-4">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)] text-[#34d399]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
