import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const samplePosts = [
  {
    slug: "designing-cyber-governance-industrial-zones",
    title: "Designing Cyber Governance for Industrial Zones",
    content:
      "Industrial cyber resilience starts with translation: converting technical control evidence, OT/IT dependencies, and incident readiness into decisions executives can actually fund and operators can actually run.",
  },
  {
    slug: "fhe-zk-regulated-data-collaboration",
    title: "FHE, ZK, and the Future of Regulated Data Collaboration",
    content:
      "Privacy-preserving cryptography is most useful when it is framed as an operating model, not a novelty. FHE and zero-knowledge systems can help institutions compute, verify, and collaborate without exposing sensitive inputs.",
  },
  {
    slug: "web3-institutional-trust",
    title: "What Web3 Needs from Institutional Trust",
    content:
      "For institutions, Web3 adoption depends on credible custody, clear governance, verifiable identity, and legible accountability. The strongest systems make cryptographic assurance understandable outside engineering teams.",
  },
];

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return samplePosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = samplePosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[#07111f] text-[#f8fafc] pt-20 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#f8fafc] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to Blog
        </Link>
        <div className="glass-card rounded-2xl p-8">
          <h1 className="text-3xl font-black text-[#f8fafc] mb-6">{post.title}</h1>
          <p className="text-[#94a3b8] leading-relaxed">{post.content}</p>
          <div className="mt-8 pt-6 border-t border-[rgba(37,99,235,0.12)]">
            <p className="text-sm text-[#64748b]">
              This article page is wired as a production-ready route and can be connected to Markdown or database content through the admin control layer.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
