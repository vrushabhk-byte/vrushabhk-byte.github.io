import { ArrowRight, Folder, Github } from "lucide-react"
import type { ProjectContent } from "@/lib/portfolio-content"
import { SectionHeading } from "@/components/section-heading"

export function ProjectsSection({ projects }: { projects: ProjectContent[] }) {
  const featured = projects
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order)

  return (
    <section id="projects" className="border-t border-border px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Selected work"
          title="Projects & experiences"
          description="Cloud-native infrastructure, automation, and security pipelines built for production."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:border-primary/40 hover:shadow-[0_12px_32px_-16px_rgba(13,21,38,0.16)] md:p-7"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-primary">
                  <Folder className="h-5 w-5" aria-hidden="true" />
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {featured.length % 2 === 1 && (
            <a
              href="https://github.com/vrushabhk-byte"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-xl border border-dashed border-border px-6 py-5 transition-colors hover:border-primary/50 hover:bg-card md:col-span-2"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors group-hover:text-primary">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">More on GitHub</span>
                  <span className="block text-sm text-muted-foreground">
                    More infrastructure and automation projects in detail.
                  </span>
                </span>
              </span>
              <span className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-primary sm:inline-flex">
                Browse repositories
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
