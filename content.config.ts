import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    events: defineCollection({
      type: 'data',
      source: 'events/*.yml',
      schema: z.object({
        title: z.string(),
        date: z.string(),
        location: z.string(),
        image: z.string(),
        description: z.string(),
      }),
    }),
    pages: defineCollection({
      type: 'page',
      // strip the "/pages" prefix so content/pages/bylaws.md -> /bylaws
      source: { include: 'pages/*.md', prefix: '/' },
    }),
  },
})
