import { profile } from "@/lib/data";
import { Section, SectionTitle } from "./section";
import { ResumeSummarizer } from "./resume-summarizer";

export function AboutSection() {
  return (
    <Section id="about" className="bg-card">
      <SectionTitle>Sobre Mim</SectionTitle>
      <div className="max-w-3xl mx-auto">
        <p className="text-lg text-muted-foreground text-center leading-relaxed whitespace-pre-line">
          {profile.objective}
        </p>
      </div>
      <ResumeSummarizer />
    </Section>
  );
}
