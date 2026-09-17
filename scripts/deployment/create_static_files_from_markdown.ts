import * as fs from "node:fs/promises";
import * as path from "node:path";
import * as dotenv from "dotenv";
import { MongoClient } from "mongodb";
import type { Image, Post } from "./types.ts";

dotenv.config();

export const getMarkdownFromDatabase = async (): Promise<Post[]> => {
  const url = String(process.env.MONGO_DB_CONNECTION_STRING);
  const client = await MongoClient.connect(url, {});

  try {
    const db = client.db("website-revamp");
    return await db.collection<Post>("posts").find({}).toArray();
  } finally {
    await client.close();
  }
};

const writeImageToFile = async (
  image: Image,
  filepath: string,
): Promise<void> => {
  await fs.writeFile(filepath, Buffer.from(image.encoding, "base64"));
};

export const createImageFiles = async (data: Post[]): Promise<void> => {
  const imageDir = "./src/assets/images/blog";
  await fs.mkdir(imageDir, { recursive: true });

  for (const post of data) {
    for (const image of post.images) {
      const fileName = image.tag.replace("@/assets/images/blog/", "");
      const filePath = path.join(imageDir, fileName);

      console.log(`Writing image file to ${filePath}`);

      await writeImageToFile(image, filePath);
    }
  }
};

export const createMdFiles = async (data: Post[]): Promise<void> => {
  const blogDir = "./src/content/blog";
  await fs.mkdir(blogDir, { recursive: true });

  for (const post of data) {
    const filePath = path.join(blogDir, `${post.slug}.md`);

    console.log(`Writing markdown file to ${filePath}`);

    await fs.writeFile(filePath, post.markdown);
  }
};

export default async (): Promise<void> => {
  const data = await getMarkdownFromDatabase();
  await createImageFiles(data);
  await createMdFiles(data);
};
