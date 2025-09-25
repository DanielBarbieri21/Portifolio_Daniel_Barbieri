import { AboutSection } from "@/components/portfolio/about-section";
import { CertificationsSection } from "@/components/portfolio/certifications-section";
import { Chatbot } from "@/components/portfolio/chatbot";
import { EducationSection } from "@/components/portfolio/education-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { ExtraSection } from "@/components/portfolio/extra-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ThemeSwitcher } from "@/components/portfolio/theme-switcher";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <ExtraSection />
      </main>
      <footer className="bg-muted py-8 pb-32 md:pb-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-col items-center justify-center space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
             <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-5 w-5" />
              <span>{profile.email}</span>
            </a>
             <a href={`tel:${profile.phone.replace(/\D/g, '')}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Phone className="h-5 w-5" />
              <span>{profile.phone}</span>
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
          </div>
          <p className="text-muted-foreground text-center text-sm">
            &copy; {new Date().getFullYear()} Adailton Daniel Oliveira Barbieri. All rights reserved.
          </p>
        </div>
      </footer>
      <Chatbot />
      <ThemeSwitcher />
    </div>
  );
}
