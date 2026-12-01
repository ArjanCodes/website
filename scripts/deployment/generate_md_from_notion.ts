import { fileURLToPath } from "node:url";
import type { PageObjectResponse } from "@notionhq/client";
import { Client, isFullDatabase, isFullPage } from "@notionhq/client";
import * as yaml from "js-yaml";
import { MongoClient } from "mongodb";
import { NotionToMarkdown } from "notion-to-md";
import type { Image, Post } from "./types.ts";

process.loadEnvFile();

const CONCURRENCY = 5;

type PropertyValue = PageObjectResponse["properties"][string];

function readTitle(property: PropertyValue | undefined): string | undefined {
  if (property?.type !== "title") {
    return undefined;
  }
  const text = property.title.map((item) => item.plain_text).join("");
  return text.length > 0 ? text : undefined;
}

function readRichText(property: PropertyValue | undefined): string | undefined {
  if (property?.type !== "rich_text") {
    return undefined;
  }
  return property.rich_text[0]?.plain_text;
}

function readUrl(property: PropertyValue | undefined): string | undefined {
  if (property?.type !== "url") {
    return undefined;
  }
  return property.url ?? undefined;
}

function readDate(property: PropertyValue | undefined): string | undefined {
  if (property?.type !== "date") {
    return undefined;
  }
  return property.date?.start;
}

function readFiles(
  property: PropertyValue | undefined,
): Array<{ name: string; url: string }> {
  if (property?.type !== "files") {
    return [];
  }
  return property.files.map((file) => ({
    name: file.name,
    url: file.type === "file" ? file.file.url : file.external.url,
  }));
}

function readMultiSelect(property: PropertyValue | undefined): string[] {
  if (property?.type !== "multi_select") {
    return [];
  }
  return property.multi_select.map((option) => option.name);
}

function readFirstPersonName(
  property: PropertyValue | undefined,
): string | undefined {
  if (property?.type !== "people") {
    return undefined;
  }
  const person = property.people[0];
  if (!person || !("name" in person)) {
    return undefined;
  }
  return person.name ?? undefined;
}

function pageLabel(page: PageObjectResponse): string {
  return readTitle(page.properties.Name) ?? page.id;
}

async function fetchPublishedPages(
  client: Client,
  databaseId: string,
): Promise<PageObjectResponse[]> {
  const database = await client.databases.retrieve({ database_id: databaseId });
  if (!isFullDatabase(database)) {
    throw new Error(
      `Database ${databaseId} did not return a full database response`,
    );
  }

  const dataSourceId = database.data_sources[0]?.id;
  if (!dataSourceId) {
    throw new Error(`Database ${databaseId} has no data sources`);
  }

  const pages: PageObjectResponse[] = [];
  let cursor: string | undefined;
  let hasMore = true;

  while (hasMore) {
    const response = await client.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        property: "Status",
        status: {
          equals: "Published",
        },
      },
      start_cursor: cursor,
    });

    for (const result of response.results) {
      if (!isFullPage(result)) {
        throw new Error(
          `Page ${result.id} did not return a full page response`,
        );
      }
      pages.push(result);
    }

    hasMore = response.has_more;
    cursor = response.next_cursor ?? undefined;
  }

  return pages;
}

async function processImage(image: {
  url: string;
  tag: string;
}): Promise<Image> {
  const response = await fetch(image.url);
  if (!response.ok) {
    throw new Error(
      `Image request for ${image.url} failed with status ${response.status}`,
    );
  }

  const contentType = response.headers.get("content-type");
  if (!contentType) {
    throw new Error(
      `Image response for ${image.url} had no content-type header`,
    );
  }

  const extension = contentType.split("/")[1];
  const encoding = Buffer.from(await response.arrayBuffer()).toString("base64");

  return {
    tag: `${image.tag}.${extension}`,
    encoding,
  };
}

async function buildPost(
  client: Client,
  page: PageObjectResponse,
): Promise<Post> {
  const properties = page.properties;

  const title = readTitle(properties.Name);
  if (!title) {
    throw new Error(`Page ${pageLabel(page)} is missing a title`);
  }

  const slug = readUrl(properties.Slug);
  if (!slug) {
    throw new Error(`Page ${pageLabel(page)} is missing a slug`);
  }

  const pubDate = readDate(properties["Publication Date"]);
  if (!pubDate) {
    throw new Error(`Page ${pageLabel(page)} is missing a publication date`);
  }

  const description =
    readRichText(properties.Description) ?? "Some text about the description.";

  const heroImageUrl = readFiles(properties["Leading image"])[0]?.url;
  if (!heroImageUrl) {
    throw new Error(`Page ${pageLabel(page)} is missing a leading image`);
  }

  const heroImage = await processImage({
    url: heroImageUrl,
    tag: `@/assets/images/blog/${slug}-leading`,
  });

  const leadingImageAlt =
    readRichText(properties["Leading image alt-text"]) ?? "Image alt-text.";

  const categories = readMultiSelect(properties.Category).map((name) =>
    name.toLowerCase(),
  );
  const tags = categories.length > 0 ? categories : ["programming"];

  const videoUrl = readUrl(properties["Video URL"]) ?? "";

  const authorName = readFirstPersonName(properties.Writer) ?? "";

  const frontMatter = `---\n${yaml.dump({
    title,
    description,
    pubDate,
    image: heroImage.tag,
    alt: leadingImageAlt,
    tags,
    videoUrl,
    authorName,
  })}---`;

  const n2m = new NotionToMarkdown({ notionClient: client });
  const mdblocks = await n2m.pageToMarkdown(page.id);

  const images: Image[] = [];
  for (const [index, block] of mdblocks.entries()) {
    if (block.type !== "image") {
      continue;
    }
    const urlMatch = block.parent.match(/\((.*?)\)/);
    const url = urlMatch?.[1];
    if (!url) {
      continue;
    }
    const image = await processImage({
      url,
      tag: `@/assets/images/blog/${slug}-${index + 1}`,
    });
    block.parent = block.parent.replace(/\(https:\/\/.*?\)/, `(${image.tag})`);
    images.push(image);
  }

  const mdString = n2m.toMarkdownString(mdblocks).parent;
  const markdown = frontMatter + mdString;

  return {
    pageId: page.id,
    slug,
    markdown,
    images: [heroImage, ...images],
  };
}

async function upsertPost(client: MongoClient, post: Post): Promise<void> {
  const db = client.db("website-revamp");
  const collection = db.collection<Post>("posts");

  const result = await collection.updateOne(
    { pageId: post.pageId },
    { $set: post },
    { upsert: true },
  );

  console.log(
    `Upserted page ${post.pageId} (${result.upsertedCount || result.modifiedCount} document changed)`,
  );
}

async function main(): Promise<void> {
  const notionClient = new Client({ auth: process.env.NOTION_API_KEY ?? "" });
  const mongoClient = new MongoClient(
    process.env.MONGO_DB_CONNECTION_STRING ?? "",
  );

  try {
    await mongoClient.connect();
    console.log("Successfully connected to MongoDB.");

    const pages = await fetchPublishedPages(
      notionClient,
      process.env.NOTION_DATABASE_ID ?? "",
    );
    console.log(`Fetched ${pages.length} published pages from Notion.`);

    for (let i = 0; i < pages.length; i += CONCURRENCY) {
      const batch = pages.slice(i, i + CONCURRENCY);
      const posts = await Promise.all(
        batch.map((page) => buildPost(notionClient, page)),
      );
      for (const post of posts) {
        await upsertPost(mongoClient, post);
      }
    }
  } finally {
    await mongoClient.close();
    console.log("MongoDB connection closed.");
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

export { buildPost, fetchPublishedPages, upsertPost };
