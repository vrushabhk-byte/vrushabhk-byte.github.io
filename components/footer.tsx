import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/vrushabhk-byte",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/vrushabh-kothari-a33119235/",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:rushabhkothari414@gmail.com",
    icon: Mail,
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink px-6 pb-10 text-ink-muted md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-ink-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-ink-foreground">© {currentYear} Vrushabh Kothari</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em]">
            DevOps Engineer · Pune, India
          </p>
        </div>
        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.name !== "Email" ? "_blank" : undefined}
              rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-border text-ink-muted transition-colors hover:border-ink-accent/50 hover:text-ink-foreground"
              aria-label={link.name}
            >
              <link.icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
