import { Cloud, Container, GitBranch, Terminal, Server, Shield, Database, Workflow } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { SkillGroupContent, SkillIconName } from "@/lib/portfolio-content"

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
    <section id="skills" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-primary/5 -z-10" />

      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm mb-6">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">Technical Skills</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Technology Stack</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A practical toolkit for secure cloud infrastructure, automated delivery, and production operations
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...categories].sort((a, b) => a.order - b.order).map((category) => {
            const Icon = skillIcons[category.icon]
            return (
            <div
              key={category.name}
              className="group glass rounded-2xl p-6 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:bg-primary/5"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors flex-shrink-0">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-start gap-3 group/skill">
                    <div className="mt-1.5 h-2 w-2 rounded-full bg-primary/60 group-hover/skill:bg-primary transition-colors flex-shrink-0" />
                    <p className="text-sm text-muted-foreground group-hover/skill:text-foreground transition-colors leading-relaxed">
                      {skill}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
