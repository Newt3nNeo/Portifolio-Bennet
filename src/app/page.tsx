import ScrollyCanvas from "@/components/ScrollyCanvas";
import SiteNavbar from "@/components/portfolio/SiteNavbar";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import EducationSection from "@/components/portfolio/EducationSection";
import Certifications from "@/components/portfolio/CertificationsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import FooterBar from "@/components/portfolio/FooterBar";
import HashRedirect from "@/components/portfolio/HashRedirect";

export default function Home() {
  return (
    <>
      <SiteNavbar />
      <main className="w-full bg-[#080910] text-white">
        <ScrollyCanvas />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <Certifications />
        <ContactSection />
        <FooterBar />
      </main>
      <HashRedirect />
    </>
  );
}
