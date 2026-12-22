import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const linkSchema = z.object({ label: z.string(), url: z.string() })

export const portfolioSchema = z.object({
  name: z.string(),
  nickname: z.string(),
  role: z.string(),
  summary: fields.textarea(),
  about: fields.textarea(),
  stats: z.array(z.object({ value: z.string(), label: z.string() })),
  projects: z.array(z.object({
    title: z.string(),
    subtitle: z.string(),
    period: z.string(),
    tools: z.array(z.string()),
    bullets: z.array(z.string()),
    liveUrl: z.string(),
    githubUrl: z.string(),
  })),
  experience: z.array(z.object({
    role: z.string(),
    company: z.string(),
    type: z.string(),
    period: z.string(),
    bullets: z.array(z.string()),
  })),
  skillGroups: z.array(z.object({ name: z.string(), skills: z.array(z.string()) })),
  education: z.array(z.object({
    institution: z.string(),
    location: z.string(),
    program: z.string(),
    period: z.string().optional(),
    result: z.string().optional(),
  })),
  certifications: z.array(z.object({ name: z.string(), issuer: z.string(), date: z.string() })),
  activities: z.array(z.object({ title: z.string(), detail: z.string(), period: z.string() })),
  email: z.string(),
  links: z.array(linkSchema),
})

export type PortfolioData = z.infer<typeof portfolioSchema>

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio',
      body: false,
      titleField: 'name',
      schema: portfolioSchema,
    }),
  },
})
