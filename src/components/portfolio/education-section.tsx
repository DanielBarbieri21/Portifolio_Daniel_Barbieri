import { education } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section, SectionTitle } from "./section";

export function EducationSection() {
  return (
    <Section id="education">
      <SectionTitle>Educação</SectionTitle>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {education.map((edu, index) => (
          <Card key={index} className="border-l-4 border-primary">
            <CardHeader>
              <CardTitle className="text-xl font-headline">{edu.degree}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-medium">{edu.institution}</p>
              <p className="text-sm text-muted-foreground">{edu.period}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
