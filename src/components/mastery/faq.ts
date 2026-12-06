import { getCollection } from "astro:content";

export type FaqItem = { id: string; question: string; answer: string };

/** The Mastery FAQ in page order, each answer as HTML rendered from Markdown. */
export const getMasteryFaq = async (): Promise<FaqItem[]> =>
  (await getCollection("masteryFaq"))
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({
      id: `faq-${entry.id}`,
      question: entry.data.question,
      answer: entry.rendered?.html ?? "",
    }));
