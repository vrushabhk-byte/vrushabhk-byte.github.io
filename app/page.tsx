import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { NetworkCanvas, ReferenceEffects } from "@/components/reference-effects"
import { cms } from "@/lib/cms"

export default async function Home() {
  const [profile, experienceEntries, projectEntries, skillEntries] = await Promise.all([
    cms.getEntry("profile", "vrushabh-kothari"),
    cms.getEntries("experience"),
    cms.getEntries("projects"),
    cms.getEntries("skills"),
  ])

  if (!profile) throw new Error("Portfolio profile content is missing")

  const experiences = experienceEntries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ slug, data }) => ({ slug, ...data }))
  const projects = projectEntries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ slug, data }) => ({ slug, ...data }))
  const skillGroups = skillEntries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ slug, data }) => ({ slug, ...data }))

  return (
    <main className="min-h-screen bg-background">
      <NetworkCanvas />
      <ReferenceEffects />
      <Navbar />
      <HeroSection profile={profile.data} />
      <ProjectsSection projects={projects} />
      <ExperienceSection experiences={experiences} />
      <SkillsSection categories={skillGroups} />
      <ContactSection />
      <Footer />
    </main>
  )
}
