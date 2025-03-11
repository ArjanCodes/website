import type { CollectionEntry } from "astro:content";
import Fuse from "fuse.js";

export type SearchItem = {
  title: string;
  description: string;
  data: CollectionEntry<"blog">["data"];
  slug: string;
};

// Create and configure Fuse instance
export function createSearchIndex(items: SearchItem[]) {
  return new Fuse(items, {
    keys: ["title", "description", "tags"],
    includeMatches: true,
    minMatchCharLength: 3,
    threshold: 0.3,
    shouldSort: false,
    ignoreLocation: true,
  });
}

// Update URL with search query
export function updateSearchParams(query: string) {
  if (query.length > 0) {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.set("q", query);
    const newRelativePathQuery =
      window.location.pathname + "?" + searchParams.toString();
    history.replaceState(history.state, "", newRelativePathQuery);
  } else {
    history.replaceState(history.state, "", window.location.pathname);
  }
}

// Get search query from URL
export function getSearchQueryFromUrl() {
  const searchParams = new URLSearchParams(window.location.search);
  return searchParams.get("q") || "";
}
