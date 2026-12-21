import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

const profile = defineCollection({
  label: "Profile",
  body: false,
  titleField: "firstName",
  schema: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    role: z.string().min(1),
    summary: fields.textarea(),
    metrics: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(1),
  }),
})

const experience = defineCollection({
  label: "Experience",
  body: false,
  titleField: "title",
  schema: z.object({
    title: z.string().min(1),
    period: z.string().min(1),
    company: z.string().min(1),
    location: z.string().min(1),
    companyUrl: fields.url().optional(),
    summary: fields.textarea(),
    achievements: z.array(z.string().min(1)).min(1),
    skills: fields.tags(),
    order: z.number().int().default(0),
  }),
})

const projects = defineCollection({
  label: "Projects",
  body: false,
  titleField: "title",
  schema: z.object({
    title: z.string().min(1),
    description: fields.textarea(),
    tech: fields.tags(),
    githubUrl: fields.url(),
    featured: z.boolean().default(true),
    order: z.number().int().default(0),
  }),
})

const skills = defineCollection({
  label: "Skill groups",
  body: false,
  titleField: "name",
  schema: z.object({
    name: z.string().min(1),
    icon: z.enum(["cloud", "server", "container", "pipeline", "terminal", "shield", "database", "workflow"]),
    skills: fields.tags(),
    order: z.number().int().default(0),
  }),
})

export default defineConfig({
  collections: { profile, experience, projects, skills },
})
