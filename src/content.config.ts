import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: process.env.BLOG_DIR ?? "./src/content/blog",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      image: image(),
      alt: z.string().optional(),
      tags: z.array(z.string()).optional(),
      videoUrl: z.string().optional(),
      authorName: z.string().optional(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/legal" }),
});

const pricing = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/pricing" }),
  schema: ({ image }) =>
    z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        description: z.string(),
        image: image().optional(),
        interval: z.string().optional(),
        features: z.array(
          z.union([
            z.string(),
            z.object({
              text: z.string(),
              items: z.array(z.string()),
            }),
          ]),
        ),
        highlight: z.boolean().default(false),
        payment_link: z.string(),
        unavailable: z.boolean().default(false),
        prices: z.array(
          z.object({
            currency: z.string(),
            amount: z.number(),
          }),
        ),
      }),
    ),
});

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const campaigns = defineCollection({
  loader: glob({
    pattern: "**/*.json",
    base: process.env.CAMPAIGNS_DIR ?? "./src/content/campaigns",
  }),
  schema: z.object({
    start: isoDate.optional(),
    end: isoDate.optional(),
    banner: z.string(),
    cta: z.string(),
    href: z.string(),
    label: z.string().optional(),
    countdown: z.boolean().default(false),
    confetti: z.boolean().default(false),
    salePrices: z.record(z.string(), z.number()).default({}),
  }),
});

export const collections = {
  blog,
  legal,
  pricing,
  campaigns,
};
