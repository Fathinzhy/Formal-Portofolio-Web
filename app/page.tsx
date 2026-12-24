import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import { PROFILE } from "./data/portfolioData";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4ED] text-[#0B0909]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-[#C7D3C0] bg-[#F7F4ED] px-5 py-6 text-center text-xs text-[#5C615A] sm:px-8">
        © 2026 {PROFILE.name} · {PROFILE.education}
      </footer>
    </div>
  );
}
