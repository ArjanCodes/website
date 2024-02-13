require("dotenv").config();
const { Client } = require("@notionhq/client");
const { NotionToMarkdown } = require("notion-to-md");
const axios = require("axios");
const mongodb = require("mongodb");
const yaml = require("js-yaml");

const notionClient = new Client({ auth: process.env.NOTION_API_KEY || "" });
const mongoClient = new mongodb.MongoClient(
  process.env.MONGO_DB_CONNECTION_STRING,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
);

const fetchPublishedBlogs = async () => {
  const params = {
    database_id: process.env.NOTION_DATABASE_ID,
    filter: {
      property: "Status",
      status: {
        equals: "Published",
      },
    },
  };

  try {
    const database = await notionClient.databases.query(params);
    const results = database.results;

    return results.map((page) => ({
      pageId: page.id,
      properties: page.properties,
    }));
  } catch (error) {
    console.error(error);
  }
};

const processImage = async (image) => {
  try {
    const response = await axios({
      url: image.url,
      responseType: "arraybuffer",
      method: "get",
    });

    const imageType = response.headers["content-type"].split("/")[1];

    const encodedImage = Buffer.from(response.data, "binary").toString(
      "base64",
    );

    return {
      url: image.url,
      tag: image.tag + "." + imageType,
      encoding: encodedImage,
    };
  } catch (error) {
    console.error(error);
  }
};

const generateMarkdownFrontmatter = async (blog) => {
  const properties = blog.properties;
  const title = properties["Name"]?.title[0].plain_text;

  const slug =
    properties["Slug"].url || title.replace(/\s/g, "-").toLowerCase();

  const description =
    properties["Description"]?.rich_text[0]?.plain_text ||
    "Some text about the description.";
  const pubDate = properties["Publication Date"]?.date.start;

  const heroImageUrl =
    properties["Leading image"]?.files[0]?.file?.url ||
    properties["Leading image"]?.files[0]?.external?.url ||
    "https://source.unsplash.com/random/1920x1080/";

  const heroImageTag = `/images/blog/${slug}-leading`;

  const leadingImage = {
    url: heroImageUrl,
    tag: heroImageTag,
  };

  const encodedImage = await processImage(leadingImage);
  const { url, ...restOfImage } = encodedImage;

  const leadingImageAlt =
    properties["Leading image alt-text"]?.rich_text[0]?.plain_text ||
    "Image alt-text.";

  const tags = properties["Category"]["multi_select"]?.map((c) => c.name) || [
    "programming",
  ];

  const videoUrl = properties["Video URL"].url || "";

  const frontMatter = `---\n${yaml.dump({
    title,
    description,
    pubDate,
    heroImage: encodedImage.tag,
    heroImageAlt: leadingImageAlt,
    tags,
    videoUrl,
  })}---`;

  return {
    slug,
    frontMatter,
    leadingImage: restOfImage,
  };
};

const processBlog = async (blog) => {
  // passing notion client to the option
  const n2m = new NotionToMarkdown({ notionClient });

  const mdblocks = await n2m.pageToMarkdown(blog.pageId);

  let images = [];
  // Replace image tags with local urls
  try {
    mdblocks.forEach(async (block, index) => {
      if (block.type === "image") {
        const urlMatch = block.parent.match(/\((.*?)\)/);
        const image = {
          url: urlMatch ? urlMatch[1] : "",
          tag: `/images/blog/${blog.properties["Slug"].url}-${index}`,
        };

        const encodedImage = await processImage(image);
        const { url, ...restOfImage } = encodedImage;

        block.parent = block.parent.replace(
          /\(https:\/\/.*?\)/,
          `(${encodedImage.tag})`,
        );

        images.push(restOfImage);
      }
    });
  } catch (error) {
    console.error(error);
  }

  const mdString = n2m.toMarkdownString(mdblocks).parent;
  const metadata = await generateMarkdownFrontmatter(blog);
  const markdown = metadata.frontMatter + mdString;

  return {
    slug: metadata.slug,
    markdown,
    images: [metadata.leadingImage, ...images],
  };
};

const insertBlogToDB = async (pageId, { updateData, images }) => {
  console.log("Successfully connected to DB");

  const db = mongoClient.db("website");
  const collection = db.collection("posts");
  const filter = {
    pageId,
  };
  const update = {
    $set: { ...updateData, images },
  };
  const options = {
    upsert: true,
  };

  try {
    console.log(`Inserting blog with pageId: ${pageId}`);
    const results = await collection.updateOne(filter, update, options);
    console.log(
      `Successfully created/updated ${results.upsertedCount || results.modifiedCount} document.`,
    );
  } catch (e) {
    console.error(e);
  }
};

async function main() {
  try {
    await mongoClient.connect();
    console.log("Successfully connected to MongoDB.");
    const blogs = await fetchPublishedBlogs();
    for (const blog of blogs) {
      const { images, ...rest } = await processBlog(blog);
      await insertBlogToDB(blog.pageId, {
        updateData: { ...rest },
        images,
      });
    }
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await mongoClient.close();
    console.log("MongoDB connection closed.");
  }
}

main().catch(console.error);
