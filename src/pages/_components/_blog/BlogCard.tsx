import type { CollectionEntry } from "astro:content";

export interface Props {
  index: number;
  href?: string;
  data: CollectionEntry<"blog">["data"];
}

export default function BlogCard({ index, href, data }: Props) {
  const { title, description, heroImage, heroImageAlt, tags = [] } = data;

  return (
    <li class="group backdrop-blur-lg transition">
      <div class="flex flex-col overflow-hidden rounded-xl sm:flex-row">
        <a
          href={href}
          class="block h-64 rounded-t-xl sm:w-64 sm:rounded-tr-none sm:rounded-bl-xl lg:w-96"
        >
          <span class="sr-only">{heroImageAlt}</span>
          <div class="h-64 sm:h-80 sm:w-64 lg:w-96">
            <img
              src={heroImage}
              alt={heroImageAlt}
              class="h-full w-full object-cover transition-transform duration-500 ease-in-out"
              loading={index < 3 ? "eager" : "lazy"}
            />
          </div>
        </a>
        <div class="bg-card flex flex-col justify-around space-y-4 overflow-hidden p-6 sm:rounded-r-xl">
          <a href={href} class="block">
            <h3 class="font-bold lg:text-3xl">{title}</h3>
            <p class="text-muted-foreground mt-2 text-base text-ellipsis lg:text-xl lg:font-light">
              {description}
            </p>
          </a>
          <a
            href={href}
            class="text-base font-semibold underline-offset-2 hover:underline lg:text-lg lg:underline-offset-[6px]"
          >
            Continue Reading...
          </a>
          <div class="bg-card hidden flex-wrap items-center gap-2 rounded-b-xl sm:flex sm:flex-nowrap">
            {tags.map((tag) => (
              <a
                href={`/blog/tags/${tag.replace(/ /g, "-").replace(/&/g, "and")}/`}
                class="bg-primary text-primary-foreground z-20 rounded-full px-3 py-1 text-center text-xs font-medium capitalize hover:brightness-110 sm:text-sm"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>
        <div class="bg-card flex flex-wrap items-center gap-2 overflow-hidden rounded-b-xl p-6 pt-0 sm:hidden">
          {tags.map((tag) => (
            <a
              href={`/blog/tags/${tag.replace(/ /g, "-").replace(/&/g, "and")}/`}
              class="bg-primary text-primary-foreground z-20 rounded-full px-3 py-1 text-center text-xs font-medium capitalize hover:brightness-110 sm:text-sm"
            >
              {tag}
            </a>
          ))}
        </div>
      </div>
    </li>
  );
}
