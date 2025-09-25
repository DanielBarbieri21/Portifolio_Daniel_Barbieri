import { skills } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Section, SectionTitle } from "./section";

export function SkillsSection() {
  return (
    <Section id="skills">
      <SectionTitle>Habilidades Técnicas</SectionTitle>
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
        {skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-base px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-default">
            {skill}
          </Badge>
        ))}
      </div>
    </Section>
  );
}
