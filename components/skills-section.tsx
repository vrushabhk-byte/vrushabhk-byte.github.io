import { Cloud, Container, GitBranch, Terminal, Server, Shield, Database, Workflow } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { SkillGroupContent, SkillIconName } from "@/lib/portfolio-content"
import { SectionHeading } from "@/components/section-heading"

const skillIcons: Record<SkillIconName, LucideIcon> = {
  cloud: Cloud,
  server: Server,
  container: Container,
  pipeline: GitBranch,
  terminal: Terminal,
  shield: Shield,
  database: Database,
  workflow: Workflow,
}

export function SkillsSection({ categories }: { categories: SkillGroupContent[] }) {
  return (
    <section id="skills" className="border-t border-border px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Toolkit"
          title="Technology stack"
          description="A practical toolkit for secure cloud infrastructure, automated delivery, and production operations."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...categories]
            .sort((a, b) => a.order - b.order)
            .map((category) => {
              const Icon = skillIcons[category.icon]
              return (
                <div
                  key={category.slug}
                  className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-center gap-3 border-b border-border pb-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold tracking-tight text-foreground">
                      {category.name}
                    </h3>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {category.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
        </div>
      </div>
    </section>
  )
}
