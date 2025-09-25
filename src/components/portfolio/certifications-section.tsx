import { certifications } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Section, SectionTitle } from "./section";
import { Award } from "lucide-react";

export function CertificationsSection() {
  return (
    <Section id="certifications">
      <SectionTitle>Cursos e Certificações</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <Card key={index} className="flex flex-col items-center text-center p-6 hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-4">
                <Award className="h-8 w-8" />
              </div>
              <CardTitle className="text-lg font-semibold">{cert.name}</CardTitle>
              <CardDescription>{cert.issuer} - {cert.year}</CardDescription>
            </CardHeader>
            {cert.description && (
              <CardContent>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
