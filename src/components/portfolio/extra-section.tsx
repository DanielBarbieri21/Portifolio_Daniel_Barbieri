import { languages, hobbies } from "@/lib/data";
import { Section, SectionTitle } from "./section";
import { Card, CardContent } from "@/components/ui/card";

export function ExtraSection() {
  return (
    <Section id="extra">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold font-headline mb-6 text-center">Idiomas</h3>
          <div className="flex justify-center gap-8">
            {languages.map((lang) => (
              <div key={lang.name} className="flex flex-col items-center gap-2">
                <lang.icon className="h-10 w-10 text-primary" />
                <span className="font-semibold">{lang.name}</span>
                <span className="text-sm text-muted-foreground">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold font-headline mb-6 text-center">Hobbies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {hobbies.map((hobby) => (
              <Card key={hobby.name} className="p-4">
                <CardContent className="flex flex-col items-center justify-center gap-2 p-0">
                  <hobby.icon className="h-8 w-8 text-accent" />
                  <span className="text-sm text-center font-medium">{hobby.name}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
