import Fuse, { type FuseResult } from "fuse.js";
import { createSignal, createEffect, createMemo, Show } from "solid-js";
import type { CollectionEntry } from "astro:content";
import BlogCard from "./BlogCard";

export type SearchItem = {
  title: string;
  description: string;
  data: CollectionEntry<"blog">["data"];
  slug: string;
};

interface Props {
  showFilter: boolean;
  searchList: SearchItem[];
}

export default function SearchFilter(props: Props) {
  const [inputVal, setInputVal] = createSignal<string>("");
  const [searchResults, setSearchResults] = createSignal<
    FuseResult<SearchItem>[]
  >([]);

  const handleChange = (e: Event) => {
    setInputVal((e.target as HTMLInputElement).value);
  };

  const fuse = createMemo(
    () =>
      new Fuse(props.searchList, {
        keys: ["title", "description"],
        includeMatches: true,
        minMatchCharLength: 3,
        threshold: 0.2,
        shouldSort: false,
      }),
  );

  createEffect(() => {
    const searchUrl = new URLSearchParams(window.location.search);
    const searchStr = searchUrl.get("q");
    if (searchStr) setInputVal(searchStr);
  });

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
      <Show when={props.showFilter}>
        <div class="my-4">
          <label class="relative mx-auto block max-w-3xl">
            <span class="absolute inset-y-0 left-0 flex items-center pl-2 opacity-75">
              <span role="img" aria-label="search">
                <svg
                  fill="#000000"
                  height="200px"
                  width="200px"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-29.42 -29.42 549.24 549.24"
                  stroke="#000000"
                  stroke-width="14.711999999999998"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <g>
                      <path d="M484.1,454.796l-110.5-110.6c29.8-36.3,47.6-82.8,47.6-133.4c0-116.3-94.3-210.6-210.6-210.6S0,94.496,0,210.796 s94.3,210.6,210.6,210.6c50.8,0,97.4-18,133.8-48l110.5,110.5c12.9,11.8,25,4.2,29.2,0C492.5,475.596,492.5,463.096,484.1,454.796z M41.1,210.796c0-93.6,75.9-169.5,169.5-169.5s169.6,75.9,169.6,169.5s-75.9,169.5-169.5,169.5S41.1,304.396,41.1,210.796z"></path>{" "}
                    </g>
                  </g>
                </svg>
              </span>
              <span class="sr-only">Search</span>
            </span>
            <input
              class="block w-full rounded border border-opacity-40 py-3 pl-10 pr-3 placeholder:italic placeholder:text-opacity-75 focus:outline-none"
              placeholder="Search for blog posts..."
              type="text"
              name="search"
              value={inputVal()}
              onInput={handleChange}
              autocomplete="off"
            />
          </label>
          <div class="my-4">
            <Show when={inputVal().length < 3}>
              <div class="text-center sm:text-left">
                Showing all {props.searchList.length} results:
              </div>
            </Show>

            <Show when={inputVal().length > 2}>
              <div class="text-center sm:text-left">
                Found {searchResults().length}
                {searchResults().length && searchResults().length === 1
                  ? " result"
                  : " results"}{" "}
                for '{inputVal()}':
              </div>
            </Show>
          </div>
        </div>

        <Show when={searchResults().length > 0}>
          <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {searchResults().map(({ item }) => (
              <BlogCard href={`/blog/${item.slug}`} data={item.data} />
            ))}
          </ul>
        </Show>
      </Show>

      <Show when={inputVal().length < 3 && !searchResults().length}>
        <ul
          class={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${!props.showFilter && "mt-8"}`}
        >
          {props.searchList.map((item) => (
            <BlogCard href={`/blog/${item.slug}`} data={item.data} />
          ))}
        </ul>
      </Show>
    </>
  );
}
