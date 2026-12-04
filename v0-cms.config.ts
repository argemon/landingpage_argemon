import { z } from 'zod';
import { defineCollection, defineConfig } from 'v0-cms/config';

const copy = z.object({ role: z.string(), period: z.string(), description: z.string(), results: z.array(z.string()) });
const schema = z.object({ company: z.string(), client: z.string(), technologies: z.array(z.string()), pt: copy, en: copy, es: copy });
export type ExperienceEntry = z.infer<typeof schema>;

export default defineConfig({ collections: { experience: defineCollection({ label: 'Experiências profissionais', titleField: 'company', body: false, schema }) } });
