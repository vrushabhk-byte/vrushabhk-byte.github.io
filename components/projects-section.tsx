import { ArrowUpRight, Github, Folder } from "lucide-react"
import type { ProjectContent } from "@/lib/portfolio-content"

export function ProjectsSection({ projects }: { projects: ProjectContent[] }) {
  const featured = projects.filter((project) => project.featured).sort((a, b) => a.order - b.order);

  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent -z-10" />
      
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm mb-6">
            <Folder className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">Featured Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Projects & Experiences</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Building cloud-native solutions and infrastructure that powers modern applications
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <div
              key={project.slug}
              className="group glass rounded-2xl p-6 md:p-8 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:bg-primary/5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <Folder className="h-6 w-6 text-primary" />
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-primary/20 rounded-lg transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-5 w-5 text-muted-foreground hover:text-primary" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-primary/20 rounded-lg transition-colors"
                    aria-label={`Open ${project.title}`}
                  >
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground hover:text-primary" />
                  </a>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <div
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/30 rounded-full hover:bg-primary/20 transition-colors"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
