import { ArrowUpRight } from "lucide-react"
import type { ExperienceContent } from "@/lib/portfolio-content"
import { SectionHeading } from "@/components/section-heading"

export function ExperienceSection({ experiences }: { experiences: ExperienceContent[] }) {
  return (
    <section id="experience" className="border-t border-border px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          description="Driven by infrastructure excellence — automating delivery and hardening cloud platforms."
        />

        <ol className="relative ml-1.5 border-l border-border">
          {experiences.map((exp) => (
            <li key={exp.slug} className="relative pb-12 pl-8 last:pb-0 md:pl-10">
              <span
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary">
                  {exp.period}
                </p>
                <span className="text-muted-foreground/50" aria-hidden="true">
                  •
                </span>
                <p className="font-mono text-xs text-muted-foreground">{exp.location}</p>
              </div>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                {exp.title}
              </h3>

              {exp.companyUrl ? (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {exp.company}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="mt-1 text-sm font-medium text-muted-foreground">{exp.company}</p>
              )}

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
                {exp.summary}
              </p>

              <ul className="mt-5 max-w-3xl space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                {exp.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-primary/50"
                  >
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
