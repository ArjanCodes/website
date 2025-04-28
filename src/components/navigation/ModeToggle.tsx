import { createSignal, createEffect, onMount } from "solid-js";

export default function ModeToggle() {
  const [isDark, setIsDark] = createSignal(false);

  // Initialize the theme on mount
  onMount(() => {
    // Check local storage first
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      setIsDark(storedTheme === "dark");
    } else {
      // Check system preference as fallback
      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      setIsDark(systemPrefersDark);
      localStorage.setItem("theme", systemPrefersDark ? "dark" : "light");
    }
  });

  // Apply the theme whenever the isDark signal changes
  createEffect(() => {
    const theme = isDark() ? "dark" : "light";
    document.documentElement.classList.toggle("dark", isDark());
    localStorage.setItem("theme", theme);
  });

  const handleToggleClick = () => {
    setIsDark(!isDark());
  };

  return (
    <button
      id="theme-toggle"
      type="button"
      class="hover:bg-muted-foreground/10 dark:hover:bg-foreground/10 rounded-md p-2"
      onClick={handleToggleClick}
    >
      <span class="sr-only">Toggle {isDark() ? "light" : "dark"} mode</span>
      <svg
        class={`md:size-5 ${isDark() ? "hidden" : "block"}`}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
      <svg
        class={`md:size-5 ${isDark() ? "block" : "hidden"}`}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    </button>
  );
}
