import { ArrowRight, Send } from "lucide-react"
import type { ProfileContent } from "@/lib/portfolio-content"

export function HeroSection({ profile }: { profile: ProfileContent }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 pb-20 pt-32 md:px-10 md:pb-24 md:pt-40"
    >
      <div className="hero-grid" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          Available for hire
        </p>

        <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-foreground text-balance sm:text-7xl lg:text-[6.25rem]">
          {profile.firstName} <span className="text-primary">{profile.lastName}</span>
        </h1>

        <p className="mt-6 font-mono text-base font-medium tracking-[0.06em] text-primary md:text-lg">
          {profile.role}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          {profile.summary}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            View projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Send a message
          </a>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-border pt-8 md:mt-20 md:grid-cols-4">
          {profile.metrics.map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {value}
              </div>
              <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
