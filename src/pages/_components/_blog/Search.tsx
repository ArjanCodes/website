import { createEffect } from "solid-js";

type Props = {
  inputVal: () => string;
  setInputVal: (val: string) => void;
};

const Search = (props: Props) => {
  const { inputVal, setInputVal } = props;

  const handleChange = (e: Event) => {
    setInputVal((e.target as HTMLInputElement).value);
  };

  createEffect(() => {
    const searchUrl = new URLSearchParams(window.location.search);
    const searchStr = searchUrl.get("q");
    if (searchStr) setInputVal(searchStr);
  });
  return (
    <div>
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
    </div>
  );
};

export default Search;
