import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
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

const courseCards = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/courses/cards" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      series: z.string(),
      href: z.string(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/legal" }),
});

const courseLanding = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/courses/landing" }),
  schema: ({ image }) =>
    z.object({
      pageData: z.object({
        title: z.string(),
        description: z.string(),
        image: image(),
        alt: z.string(),
        primaryLink: z.string(),
        secondaryLink: z.string().optional(),
      }),
      metadata: z.object({
        title: z.string(),
        description: z.string(),
      }),
      curriculum: z.array(
        z.object({
          title: z.string(),
          package: z.array(z.string()).optional(),
          description: z.string().optional(),
          isNew: z.boolean().optional(),
          sections: z
            .array(
              z.object({
                title: z.string(),
                content: z.string(),
              }),
            )
            .optional(),
        }),
      ),
      testimonials: z.array(
        z.object({
          name: z.string(),
          title: z.string().optional(),
          description: z.string(),
        }),
      ),
      suggestedCourses: z.array(
        z.object({
          title: z.string(),
          image: image(),
          href: z.string(),
        }),
      ),
    }),
});

const coursePrices = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/courses/prices" }),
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

export const collections = {
  blog,
  courseCards,
  legal,
  courseLanding,
  coursePrices,
};
