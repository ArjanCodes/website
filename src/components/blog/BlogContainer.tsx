import Fuse, { type FuseResult } from "fuse.js";
import { createSignal, createEffect, createMemo, Show } from "solid-js";
import type { CollectionEntry } from "astro:content";
import BlogCard from "./BlogCard";
import Search from "./Search";

export type SearchItem = {
  title: string;
  description: string;
  data: CollectionEntry<"blog">["data"];
  slug: string;
};

interface Props {
  showFilter: boolean;
  searchList: SearchItem[];
  children?: any;
}

export default function BlogContainer(props: Props) {
  const [inputVal, setInputVal] = createSignal<string>("");
  const [searchResults, setSearchResults] = createSignal<
    FuseResult<SearchItem>[]
  >([]);

  const fuse = createMemo(
    () =>
      new Fuse(props.searchList, {
        keys: ["title", "description", "tags"],
        includeMatches: true,
        minMatchCharLength: 3,
        threshold: 0.3,
        shouldSort: false,
        ignoreLocation: true,
      }),
  );

  createEffect(() => {
    const inputResult = inputVal().length > 1 ? fuse().search(inputVal()) : [];
    setSearchResults(inputResult);

    if (inputVal().length > 0) {
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.set("q", inputVal());
      const newRelativePathQuery =
        window.location.pathname + "?" + searchParams.toString();
      history.replaceState(history.state, "", newRelativePathQuery);
    } else {
      history.replaceState(history.state, "", window.location.pathname);
    }
  });

  return (
    <>
      <div class="my-1 sm:my-2">
        <Show when={props.showFilter}>
          <Search inputVal={inputVal} setInputVal={setInputVal} />
        </Show>
        {props.children}
      </div>
      <div class="my-1 sm:my-2">
        <Show when={inputVal().length > 2}>
          <div class="text-center sm:text-left">
            Found {searchResults().length ? searchResults().length : "no"}{" "}
            {searchResults().length && searchResults().length === 1
              ? " result"
              : " results"}{" "}
            for '{inputVal()}'{searchResults().length ? ":" : "."}
          </div>
        </Show>
      </div>
      <Show when={props.showFilter && searchResults().length > 0}>
        <ul class="mt-4 flex flex-col gap-4">
          {searchResults().map(({ item }, index) => (
            <BlogCard
              index={index}
              href={`/blog/${item.slug}`}
              data={item.data}
            />
          ))}
        </ul>
      </Show>

      <Show when={inputVal().length < 3 && !searchResults().length}>
        <ul class={`flex flex-col gap-4 ${!props.showFilter && "mt-8"}`}>
          {props.searchList.map((item, index) => (
            <BlogCard
              href={`/blog/${item.slug}`}
              data={item.data}
              index={index}
            />
          ))}
        </ul>
      </Show>
    </>
  );
}
