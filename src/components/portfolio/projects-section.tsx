import { projects } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Section, SectionTitle } from "./section";
import { Button } from "@/components/ui/button";
import { ExternalLink, Star } from "lucide-react";
import { Badge } from "../ui/badge";

export function ProjectsSection() {
  return (
    <Section id="projects" className="bg-card">
      <SectionTitle>Meus Projetos em Destaque</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <project.icon className="h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-xl font-headline">{project.name}</CardTitle>
                {project.inUse && (
                  <Badge variant="default" className="mt-1 bg-accent text-accent-foreground border-accent/80 hover:bg-accent/90">
                    <Star className="h-3 w-3 mr-1" />
                    Em uso
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
              <CardDescription className="flex-grow">{project.description}</CardDescription>
              <Button asChild variant="outline" className="mt-4 w-full">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  Ver no GitHub <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
