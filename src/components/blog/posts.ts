import { type CollectionEntry, getCollection } from "astro:content";
import { isAfter } from "date-fns";

const labels: Record<string, string> = {
  python: "Python",
  "software design": "Design",
  "systems & architecture": "Architecture",
  "software testing": "Testing",
  security: "Security",
  "software development": "Development",
  programming: "Programming",
  "development processes": "Process",
  "personal development": "Career",
};

export type Topic = {
  tag: string;
  label: string;
  slug: string;
  href: string;
};

export type Post = CollectionEntry<"blog"> & {
  href: string;
  topics: Topic[];
  readingTime: number;
};

const wordsPerMinute = 200;

export const tagSlug = (tag: string) =>
  tag.replace(/ /g, "-").replace(/&/g, "and");

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

export const topicOf = (tag: string): Topic => ({
  tag,
  label: labels[tag] ?? capitalize(tag),
  slug: tagSlug(tag),
  href: `/blog/tags/${tagSlug(tag)}/`,
});

export const topics = Object.keys(labels).map(topicOf);

export const readingTime = (body = "") =>
  Math.max(1, Math.round(body.trim().split(/\s+/).length / wordsPerMinute));

export const getPublishedPosts = async (): Promise<Post[]> =>
  (await getCollection("blog"))
    .filter((post) => isAfter(new Date(), post.data.pubDate))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .map((post) => ({
      ...post,
      href: `/blog/${post.id}`,
      topics: (post.data.tags ?? []).map(topicOf),
      readingTime: readingTime(post.body),
    }));
