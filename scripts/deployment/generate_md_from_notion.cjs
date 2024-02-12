require("dotenv").config();
const { Client } = require("@notionhq/client");
const { NotionToMarkdown } = require("notion-to-md");
const axios = require("axios");
const mongodb = require("mongodb");

const notionClient = new Client({ auth: process.env.NOTION_API_KEY || "" });
const mongoClient = new mongodb.MongoClient(
  process.env.MONGO_DB_CONNECTION_STRING,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
);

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
    const results = await collection.updateOne(filter, update, options);
    console.log(
      `Successfully created/updated ${results.upsertedCount || results.modifiedCount} document.`,
    );
  } catch (e) {
    console.error(e);
  } finally {
    await mongoClient.close();
    console.log("Closed DB connection");
  }
};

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

    return results.map((b) => ({ pageId: b.id, properties: b.properties }));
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

    const encodedImage = Buffer.from(response.data, "binary").toString(
      "base64",
    );

    return {
      url: image.url,
      tag: image.tag,
      encoding: encodedImage,
    };
  } catch (error) {
    console.log(image.tag);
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

  const heroImageTag = `/images/blog/${slug}/leading`;

  const leadingImage = await processImage({
    url: heroImageUrl,
    tag: heroImageTag,
  });

  const leadingImageAlt =
    properties["Leading image alt-text"]?.rich_text[0]?.plain_text ||
    "Image alt-text.";

  const tags = properties["Category"]["multi_select"]?.map((c) => c.name) || [
    "programming",
  ];

  const videoUrl = properties["Video URL"].url || "";

  const frontMatter = `---\ntitle: "${title}"\ndescription: "${description}"\npubDate: "${pubDate}"\nheroImage: "${heroImageTag}"\nheroImageAlt: "${leadingImageAlt}"\nvideoUrl: "${videoUrl}"\ntags: ["${tags.join(", ")}"]\n---\n`;

  return {
    slug,
    frontMatter,
    leadingImage,
  };
};

const processBlog = async (blog) => {
  // passing notion client to the option
  const n2m = new NotionToMarkdown({ notionClient });

  const mdblocks = await n2m.pageToMarkdown(blog.pageId);

  const imageElements = mdblocks.filter((block) => block.type === "image");

  const images = imageElements.map((image) => {
    const urlMatch = image.parent.match(/\((.*?)\)/);
    const tagMatch = image.parent.match(/\!\[(.*?)\]\(/);
    return {
      url: urlMatch ? urlMatch[1] : "",
      tag: `/images/blog/${tagMatch ? tagMatch[1] : ""}`,
    };
  });

  // Replace image tags with local urls
  mdblocks.forEach((block) => {
    if (block.type === "image") {
      const tagMatch = block.parent.match(/\!\[(.*?)\]\(/);
      const tag = tagMatch ? tagMatch[1] : "";
      const newUrl = `/images/blog/${tag}`;
      block.parent = block.parent.replace(/\(https:\/\/.*?\)/, `(${newUrl})`);
    }
  });

  const mdString = n2m.toMarkdownString(mdblocks).parent;
  const metadata = await generateMarkdownFrontmatter(blog);
  const markdown = metadata.frontMatter + mdString;

  return {
    slug: metadata.slug,
    markdown,
    images: [metadata.leadingImage, ...images],
  };
};

async function main() {
  try {
    await mongoClient.connect();
    console.log("Successfully connected to MongoDB.");
    const blogs = await fetchPublishedBlogs();
    for (const blog of blogs.slice(0, 1)) {
      const { images, ...rest } = await processBlog(blog);

      const processedImages = await Promise.all(
        images.map(async (image) => {
          const encodedImage = await processImage(image);
          // Return a new object without the url property
          const { url, ...restOfImage } = encodedImage;
          return restOfImage;
        }),
      );

      await insertBlogToDB(blog.pageId, {
        updateData: { ...rest },
        images: processedImages,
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
