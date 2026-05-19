import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const posts = [
  {
    slug: "securing-indonesia-critical-infrastructure-ics-ot",
    title: "Securing Indonesia's Critical Infrastructure: The ICS/OT Cybersecurity Imperative",
    content:
      "Industrial Control Systems (ICS) and Operational Technology (OT) are the invisible nervous system of modern civilization — they manage power plants, water treatment facilities, oil pipelines, manufacturing floors, and transportation networks. In Indonesia, most of these systems were designed in an era before connectivity, yet today they are increasingly networked, monitored remotely, and exposed to the same threat landscape as enterprise IT.\n\nThe consequences of an ICS/OT breach are not data loss — they are physical: production shutdowns, infrastructure disruption, and in worst cases, threats to human life. At BSSN, I have seen firsthand how difficult it is to translate these operational risks into frameworks decision-makers can fund and operators can run.\n\nThe core challenge is translation: turning cryptographic control evidence, OT/IT dependency maps, and incident readiness metrics into language that executives understand. A CSIRT framework built for IT environments does not map cleanly onto SCADA systems with 20-year lifecycles and zero-downtime requirements.\n\nIndonesia needs a layered approach: asset visibility as the foundation, network segmentation as the control layer, and continuous monitoring via ICS-specific threat intelligence. Regulatory alignment with international frameworks like IEC 62443 and NIST SP 800-82 must be adapted to Indonesia's industrial landscape — not copy-pasted.\n\nThe path forward is not more tools. It is building human capacity: training plant engineers in cyber hygiene, establishing sector-specific CSIRTs, and creating genuine collaboration channels between BSSN, KADIN's cybersecurity committee, and critical sector operators. That is the work I am committed to.",
  },
  {
    slug: "sharia-crypto-assets-ethical-digital-economy",
    title: "Sharia Crypto Assets: Building an Ethical Digital Economy for Muslims",
    content:
      "The global crypto asset market has grown to trillions of dollars, yet Muslim investors — nearly 2 billion people worldwide — have lacked a clear framework for participating in a way that aligns with their faith. That gap is what drove me to found the Asosiasi Aset Kripto Syariah Indonesia (AKSI) and to dedicate years of work toward building Indonesia's Sharia crypto ecosystem.\n\nSharia compliance in digital assets is not simply about avoiding interest (riba). It requires examining the underlying asset structure, the contractual model (aqad), the use case of the token, the source of yield, and the governance transparency of the issuing entity. A token that is functionally a speculation instrument with no underlying utility fails the maqasid syariah framework regardless of how it is marketed.\n\nIn Indonesia, the Financial Services Authority (OJK) now has jurisdiction over crypto assets, creating an opportunity to establish a formal Sharia Crypto Asset industry cluster — one with its own listing standards, audit requirements, and community oversight mechanisms. This is the proposal AKSI has advanced, working with Islamic financial institutions, scholars (ulama), and regulators.\n\nThe vision is not to ban crypto for Muslims. It is to create a credible pathway for halal participation: transparent tokenomics, asset-backed structures, profit-sharing (mudharabah/musharakah) yield models, and genuine community benefit. HalalFi was built to demonstrate that this is commercially viable, not just theoretically sound.\n\nFor builders in this space: the opportunity is enormous. Hundreds of millions of Muslim investors are waiting for infrastructure they can trust. Build with integrity, engage scholars early, and remember that the goal is genuine benefit — maslahah — not just compliance theater.",
  },
  {
    slug: "idnat-blockchain-indonesia-national-blockchain",
    title: "IDNat-Blockchain: Why Indonesia Needs a Sovereign National Blockchain",
    content:
      "When I first proposed the concept of a National Blockchain for Indonesia — published as IDNat-Blockchain at IC-ICTRuDev 2021 and further developed at IEEE ICoCICs 2023 — the dominant reaction was skepticism. Why would a government need its own blockchain when public chains already exist?\n\nThe answer lies in sovereignty, interoperability, and institutional trust. Indonesia's public services span 17,000 islands, 270 million citizens, hundreds of ministries and local governments, and decades of siloed legacy systems. A permissioned national blockchain — not a public speculative chain — could serve as the shared truth layer connecting land registries, identity verification, procurement records, social welfare distribution, and inter-agency data exchange.\n\nThe architecture I proposed in my IEEE research addresses the core technical challenges: a federated consensus model where nodes are operated by verified government entities, a modular interoperability layer enabling existing systems to connect without full replacement, a public audit interface giving citizens verifiable transparency without exposing sensitive data, and a governance framework that prevents any single ministry from controlling the ledger.\n\nThe comparison point is Estonia's X-Road or Singapore's NDI — but adapted for Indonesia's federal-decentralized governance structure and the cultural context of gotong royong (collective participation). The blockchain is not the goal; trustworthy, efficient public services are the goal. The blockchain is the infrastructure layer that makes trust verifiable.\n\nIndonesia is at an inflection point. The investments in digital government (GovTech) are accelerating. The missing piece is a shared data layer that different agencies can trust and contribute to. IDNat-Blockchain is a blueprint for what that layer could look like.",
  },
];

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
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
          <div className="space-y-4">
            {post.content.split("\n\n").map((para, i) => (
              <p key={i} className="text-[#94a3b8] leading-relaxed">
                {para}
              </p>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-[rgba(37,99,235,0.12)]">
            <p className="text-sm text-[#64748b]">
              Written by Dea Saka Kurnia Putra — Senior Cryptographer at BSSN, Blockchain Architect, and Founder of multiple cybersecurity and Web3 initiatives across Indonesia.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
