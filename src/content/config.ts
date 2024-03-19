import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Transform string to Date object
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    tags: z.array(z.string()).optional(),
    videoUrl: z.string().optional(),
  }),
});

const courses = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    image: z.string(),
    priceText: z.string(),
    series: z.string(),
    href: z.string(),
  }),
});

const legal = defineCollection({
  type: "content",
});

const landing = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    imageUrl: z.string(),
    imageAlt: z.string(),
    metadata: z.object({
      title: z.string(),
      description: z.string(),
    }),
    testimonials: z.array(
      z.object({
        name: z.string(),
        title: z.string().optional(),
        description: z.string(),
      }),
    ),
    prices: z.array(
      z.object({
        type: z.string(),
        price: z.string(),
        description: z.string(),
        features: z.array(z.string()),
        installmentsLink: z.string().optional(),
        buyLink: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { blog, courses, legal, landing };
