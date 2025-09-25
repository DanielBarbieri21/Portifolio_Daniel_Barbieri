import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="w-full py-20 md:py-32 lg:py-40 bg-card">
      <div className="container mx-auto text-center px-4 md:px-6">
        <Avatar className="w-48 h-48 mx-auto mb-6 border-4 border-primary shadow-lg rounded-xl">
          <AvatarImage src={profile.photo} alt={profile.name} className="rounded-lg" />
          <AvatarFallback className="rounded-lg">{profile.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tighter">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Desenvolvedor Full Stack | Engenheiro de Software Jr | Analista de Sistemas | Data and Cloud Engineering | AWS Certified | AI & ML
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:border-primary transition-colors duration-300 group">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </Button>
          <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:border-primary transition-colors duration-300 group">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
          <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:border-primary transition-colors duration-300 group">
            <a href={`mailto:${profile.email}`}>
              <Mail className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <span className="sr-only">Email</span>
            </a>
          </Button>
          <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:border-primary transition-colors duration-300 group">
            <a href={`tel:${profile.phone.replace(/\D/g, '')}`}>
              <Phone className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <span className="sr-only">Phone</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
