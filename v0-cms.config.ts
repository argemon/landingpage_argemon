import { z } from 'zod';
import { defineCollection, defineConfig } from 'v0-cms/config';

const copy = z.object({ role: z.string(), period: z.string(), description: z.string(), results: z.array(z.string()) });
const schema = z.object({ company: z.string(), client: z.string(), technologies: z.array(z.string()), pt: copy, en: copy, es: copy });
export type ExperienceEntry = z.infer<typeof schema>;

const projectCopy = z.object({
  title: z.string(), context: z.string(), problem: z.string(), solution: z.string(),
  results: z.array(z.string()).default([]),
});
const projectSchema = z.object({
  company: z.string(), client: z.string(), stack: z.array(z.string()),
  pt: projectCopy, en: projectCopy, es: projectCopy,
});
export type ProjectEntry = z.infer<typeof projectSchema>;

export default defineConfig({ collections: {
  experience: defineCollection({ label: 'Experiências profissionais', titleField: 'company', body: false, schema }),
  projects: defineCollection({ label: 'Projetos', titleField: 'client', body: false, schema: projectSchema }),
} });
