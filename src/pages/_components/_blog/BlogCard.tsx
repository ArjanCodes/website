import type { CollectionEntry } from "astro:content";

export interface Props {
  href?: string;
  data: CollectionEntry<"blog">["data"];
}

export default function BlogCard({ href, data }: Props) {
  const { title, description, heroImage, heroImageAlt, tags = [] } = data;

  function ellipsis(str: string, maxLength = 20): string {
    if (str.length > maxLength) {
      return str.substring(0, maxLength - 3) + "...";
    } else {
      return str;
    }
  }

  return (
    <li class="group overflow-hidden backdrop-blur-lg transition">
      <div class="flex flex-col overflow-hidden rounded-xl">
        <a href={href} class="h-64 overflow-hidden rounded-t-xl">
          <span class="sr-only">{heroImageAlt}</span>
          <img
            src={heroImage}
            alt={heroImageAlt}
            class="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        </a>
        <div class="flex h-56 flex-col justify-between bg-white p-4">
          <a href={href} class="block">
            <h3 class="text-primary-dark">{title}</h3>
            <p class="mt-2 text-ellipsis text-base text-gray-600">
              {ellipsis(description, 100)}
            </p>
          </a>
          <div class="flex items-center gap-x-3">
            {tags.map((tag) => (
              <a
                href={`/blog/tags/${encodeURIComponent(tag as string)}/`}
                class="z-20 rounded-full bg-secondary-dark px-3 py-1 text-center text-sm font-medium capitalize hover:brightness-110"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
