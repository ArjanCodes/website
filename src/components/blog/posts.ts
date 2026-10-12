import { type CollectionEntry, getCollection } from "astro:content";
import { isAfter } from "date-fns";

export type Topic = {
  label: string;
  slug: string;
  tags: string[];
};

export const topics: Topic[] = [
  {
    label: "Design",
    slug: "software-design",
    tags: ["software design", "systems & architecture"],
  },
  { label: "Testing", slug: "software-testing", tags: ["software testing"] },
  { label: "Security", slug: "security", tags: ["security"] },
  {
    label: "Process",
    slug: "development-processes",
    tags: ["development processes", "personal development"],
  },
  {
    label: "Python",
    slug: "python",
    tags: ["python", "programming", "software development"],
  },
];

export type Post = CollectionEntry<"blog"> & {
  href: string;
  topic?: Topic;
  readingTime: number;
};

const wordsPerMinute = 200;

export const tagSlug = (tag: string) =>
  tag.replace(/ /g, "-").replace(/&/g, "and");

export const tagHref = (tag: string) => `/blog/tags/${tagSlug(tag)}/`;

export const topicOf = (tags: string[] = []) =>
  topics.find((topic) => topic.tags.some((tag) => tags.includes(tag)));

export const readingTime = (body = "") =>
  Math.max(1, Math.round(body.trim().split(/\s+/).length / wordsPerMinute));

export const getPublishedPosts = async (): Promise<Post[]> =>
  (await getCollection("blog"))
    .filter((post) => isAfter(new Date(), post.data.pubDate))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .map((post) => ({
      ...post,
      href: `/blog/${post.id}`,
      topic: topicOf(post.data.tags),
      readingTime: readingTime(post.body),
    }));
