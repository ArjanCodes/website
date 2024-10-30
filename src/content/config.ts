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
    authorName: z.string().optional(),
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
    pageData: z.object({
      title: z.string(),
      description: z.string(),
      imageUrl: z.string(),
      imageAlt: z.string(),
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
    prices: z.array(
      z.object({
        name: z.string(),
        heading: z.string(),
        stripeProductId: z.string(),
        price: z.string(),
        features: z.array(
          z.object({
            text: z.string(),
            isNew: z.boolean().optional(),
          }),
        ),
        installmentsLink: z.string().optional(),
        euroLink: z.string().optional(),
        buyLink: z.string(),
        mostPopular: z.boolean().optional(),
      }),
    ),
    suggestedCourses: z.array(
      z.object({
        title: z.string(),
        image: z.string(),
        href: z.string(),
      }),
    ),
  }),
});

export const collections = { blog, courses, legal, landing };
