import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { SpeakershipSection } from "@/components/sections/SpeakershipSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AdminConsoleSection } from "@/components/sections/AdminConsoleSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-[#f8fafc] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ResearchSection />
      <CertificationsSection />
      <SpeakershipSection />
      <AdminConsoleSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
