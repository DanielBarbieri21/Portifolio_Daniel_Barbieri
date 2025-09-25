import { experience } from "@/lib/data";
import { Section, SectionTitle } from "./section";

export function ExperienceSection() {
  return (
    <Section id="experience" className="">
      <SectionTitle>Experiência Profissional</SectionTitle>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>
        {experience.map((job, index) => (
          <div key={index} className="relative mb-12">
            <div className="flex items-center mb-1">
              <div className="flex-1 text-right pr-8">
                {index % 2 === 0 && (
                  <div>
                    <h3 className="text-xl font-headline font-semibold text-primary">{job.role}</h3>
                    <p className="font-medium">{job.company}</p>
                    <p className="text-sm text-muted-foreground">{job.period}</p>
                  </div>
                )}
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 bg-background p-1 rounded-full border-2 border-primary">
                <job.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 pl-8">
                {index % 2 !== 0 && (
                  <div>
                    <h3 className="text-xl font-headline font-semibold text-primary">{job.role}</h3>
                    <p className="font-medium">{job.company}</p>
                    <p className="text-sm text-muted-foreground">{job.period}</p>
                  </div>
                )}
              </div>
            </div>
            <div className={`mt-2 ${index % 2 === 0 ? 'text-right pr-[calc(50%+2rem)]' : 'pl-[calc(50%+2rem)]'}`}>
                <ul className="list-disc list-inside text-muted-foreground text-left inline-block">
                    {job.description.map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
