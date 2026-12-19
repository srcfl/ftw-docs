import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        manufacturer: z.string().optional(),
        protocols: z.array(z.string()).optional(),
        driver_ids: z.array(z.string()).optional(),
        control_supported: z.boolean().optional(),
        der_types: z.array(z.string()).optional(),
      }),
    }),
  }),
};
