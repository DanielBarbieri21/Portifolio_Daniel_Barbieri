import { cn } from "@/lib/utils";
import type { HTMLAttributes } from 'react';

type SectionProps = HTMLAttributes<HTMLElement>;

export const Section = ({ className, children, ...props }: SectionProps) => (
  <section className={cn("py-16 md:py-24", className)} {...props}>
    <div className="container mx-auto px-4 md:px-6">
        {children}
    </div>
  </section>
);

type SectionTitleProps = HTMLAttributes<HTMLHeadingElement>;

export const SectionTitle = ({ className, children, ...props }: SectionTitleProps) => (
  <h2 className={cn("text-3xl md:text-4xl font-bold font-headline mb-10 md:mb-16 text-center text-primary", className)} {...props}>
    {children}
  </h2>
);
