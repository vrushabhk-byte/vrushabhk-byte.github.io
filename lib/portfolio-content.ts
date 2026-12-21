export interface ProfileContent {
  firstName: string
  lastName: string
  role: string
  summary: string
  metrics: { value: string; label: string }[]
}

export interface ExperienceContent {
  slug: string
  title: string
  period: string
  company: string
  location: string
  companyUrl?: string
  summary: string
  achievements: string[]
  skills: string[]
  order: number
}

export interface ProjectContent {
  slug: string
  title: string
  description: string
  tech: string[]
  githubUrl: string
  featured: boolean
  order: number
}

export type SkillIconName =
  | "cloud"
  | "server"
  | "container"
  | "pipeline"
  | "terminal"
  | "shield"
  | "database"
  | "workflow"

export interface SkillGroupContent {
  slug: string
  name: string
  icon: SkillIconName
  skills: string[]
  order: number
}
