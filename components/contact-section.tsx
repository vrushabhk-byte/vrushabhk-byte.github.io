import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react"

const contactLinks = [
  {
    name: "Email",
    value: "rushabhkothari414@gmail.com",
    href: "mailto:rushabhkothari414@gmail.com",
    icon: Mail,
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/vrushabh-kothari-a33119235",
    href: "https://www.linkedin.com/in/vrushabh-kothari-a33119235/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    value: "github.com/vrushabhk-byte",
    href: "https://github.com/vrushabhk-byte",
    icon: Github,
  },
]

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink px-6 py-20 text-ink-foreground md:px-10 md:py-28"
    >
      <div className="contact-grid" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink-accent">
              <span className="h-px w-6 bg-ink-accent/60" aria-hidden="true" />
              Get in touch
            </p>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.03em] text-ink-foreground text-balance md:text-5xl">
              Let&apos;s build reliable infrastructure together
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              Have a project in mind or want to discuss DevOps solutions? I&apos;m always open to
              collaborating on cloud infrastructure, automation, and deployment strategy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:rushabhkothari414@gmail.com"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send an email
              </a>
              <a
                href="https://www.linkedin.com/in/vrushabh-kothari-a33119235/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-border px-5 text-sm font-semibold text-ink-foreground transition-colors hover:border-ink-accent/50 hover:bg-white/5"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                Message on LinkedIn
              </a>
            </div>
          </div>

          <ul className="divide-y divide-ink-border overflow-hidden rounded-xl border border-ink-border bg-white/[0.03]">
            {contactLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target={link.name !== "Email" ? "_blank" : undefined}
                  rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-border bg-ink text-ink-muted transition-colors group-hover:text-ink-accent">
                    <link.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      {link.name}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-ink-foreground">
                      {link.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-ink-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
