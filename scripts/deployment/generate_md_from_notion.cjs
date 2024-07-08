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

  const leadingImageAlt =
    properties["Leading image alt-text"]?.rich_text[0]?.plain_text ||
    "Image alt-text.";

  const tags = properties["Category"]["multi_select"]?.map((c) =>
    c.name.toLowerCase(),
  ) || ["programming"];

  const videoUrl = properties["Video URL"].url || "";

  const writer = properties["Writer"]?.people[0] || {
    name: "",
    person: {
      email: "",
    },
  };

  const authorName = writer?.name || "";
  const authorEmail = writer?.person?.email || "";

  const frontMatter = `---\n${yaml.dump({
    title,
    description,
    pubDate,
    heroImage: encodedImage.tag,
    heroImageAlt: leadingImageAlt,
    tags,
    videoUrl,
    authorName,
    authorEmail,
  })}---`;

  return {
    slug,
    frontMatter,
    leadingImage: encodedImage,
  };
};

const processBlog = async (blog) => {
  // passing notion client to the option
  const n2m = new NotionToMarkdown({ notionClient });
  const metadata = await generateMarkdownFrontmatter(blog);
  const mdblocks = await n2m.pageToMarkdown(blog.pageId);

  const images = [];
  // Map through mdblocks and create a promise for each block that needs processing
  const promises = mdblocks.map(async (block, index) => {
    if (block.type === "image") {
      const urlMatch = block.parent.match(/\((.*?)\)/);
      const image = {
        url: urlMatch ? urlMatch[1] : "",
        tag: `/images/blog/${metadata.slug}-${index + 1}`,
      };

      const encodedImage = await processImage(image);

      // Replace the URL in the block with the new tag
      block.parent = block.parent.replace(
        /\(https:\/\/.*?\)/,
        `(${encodedImage.tag})`,
      );

      // Push the processed image to the images array
      images.push(encodedImage);
    }
  });

  // Wait for all the image processing promises to resolve
  await Promise.all(promises);

  const mdString = n2m.toMarkdownString(mdblocks).parent;
  const markdown = metadata.frontMatter + mdString;

  return {
    slug: metadata.slug,
    markdown,
    images: [metadata.leadingImage, ...images],
  };
};

const insertBlogToDB = async (pageId, updateInput) => {
  const db = mongoClient.db("website");
  const collection = db.collection("posts");
  const filter = {
    pageId,
  };
  const update = {
    $set: { ...updateInput },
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
    console.log("Fetched published blogs from Notion.", blogs.length);
    await Promise.all(
      blogs.map(async (blog) => {
        const updateData = await processBlog(blog);
        await insertBlogToDB(blog.pageId, {
          ...updateData,
        });
      }),
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await mongoClient.close();
    console.log("MongoDB connection closed.");
  }
}

main().catch(console.error);
