import * as fs from "fs";
import * as path from "path";
import axios from "axios";
import * as mongodb from "mongodb";
import * as dotenv from "dotenv";

dotenv.config();

type Image = {
  tag: string;
  encoding: string;
};

type Metadata = {
  slug: string;
  markdown: string;
  images: Image[];
};

export const getMarkdownFromDatabase = async (): Promise<Metadata[]> => {
  const MongoClient = mongodb.MongoClient;

  const url = String(process.env.MONGO_DB_CONNECTION_STRING);
  const client = await MongoClient.connect(url, {});

  const db = client.db("website");

  try {
    const posts = (await db.collection("posts").find({}).toArray()) as unknown;
    return posts as Metadata[];
  } catch (err) {
    console.log(err);
    return [];
  } finally {
    await client.close();
  }
};

const writeImageToFile = async (image: Image, filepath: string) => {
  try {
    const { encoding } = image;

    const writer = fs.createWriteStream(filepath);

    writer.write(Buffer.from(encoding, "base64"));
    writer.end();

    return new Promise((resolve, reject) => {
      writer.on("finish", resolve);
      writer.on("error", reject);
    });
  } catch (err) {
    console.log(err);
  }
};

// TODO: Remove if not needed
const downloadImage = async (url: string, filepath: string) => {
  try {
    const response = await axios({
      url,
      method: "GET",
      responseType: "stream",
    });

    const writer = fs.createWriteStream(filepath);

    response.data.pipe(writer);

    return new Promise((resolve, reject) => {
      writer.on("finish", resolve);
      writer.on("error", reject);
    });
  } catch (err) {
    console.log(err);
  }
};

export const createImageFiles = async (data: Metadata[]) => {
  const imageDir = "./public";
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir);
  }

  for (const [_key, value] of Object.entries(data)) {
    const images = value.images || [];

    for (const image of images) {
      const fileName = image.tag;
      const filePath = path.join(imageDir, fileName);

      console.log("Writing file to" + filePath);

      //   await downloadImage(image.url, filePath);
      await writeImageToFile(image, filePath);
    }
  }
};

export const createMdFiles = (data: Metadata[]) => {
  // Create a directory to store the markdown files
  const blogDir = "./src/content/blog";

  if (!fs.existsSync(blogDir)) {
    fs.mkdirSync(blogDir);
  }

  for (const [_key, value] of Object.entries(data)) {
    const fileName = value.slug;
    const filePath = path.join(blogDir, `${fileName}.md`);
    const fileContent = value.markdown;

    fs.writeFile(filePath, fileContent, (err) => {
      if (err) throw err;
      console.log(`${fileName}.md created`);
    });
  }
};

export default async () => {
  const data = await getMarkdownFromDatabase();
  await createImageFiles(data);
  createMdFiles(data);
};
