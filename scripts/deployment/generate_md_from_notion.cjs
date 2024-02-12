const { Client } = require("@notionhq/client");
const { NotionToMarkdown } = require("notion-to-md");
const dotenv = require("dotenv");
const axios = require("axios");
const mongodb = require("mongodb");

dotenv.config();

const notionClient = new Client({
  auth: process.env.NOTION_API_KEY || "",
});

const addBlogToMongoDB = async (pageId, updateData, base64Images) => {
  const MongoClient = mongodb.MongoClient;

  const url = process.env.MONGO_DB_CONNECTION_STRING;
  const client = await MongoClient.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  console.log("Successfully connected to DB");

  const db = client.db("website");

  const filter = {
    pageId,
  };
  const update = {
    $set: { updateData, ...base64Images },
  };
  const options = {
    upsert: true,
  };

  try {
    const results = await db
      .collection("posts")
      .updateOne(filter, update, options);
    console.log(
      `Successfully created/updated ${results.modifiedCount} document.`,
    );
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
    console.log("Closed DB connection");
  }
};

const getBlogDatabase = async () => {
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
    const res = database.results;

    if (!res || !res.length) {
      console.error("No blogs found");
      return;
    }

    const blogs = res.map((b) => ({
      pageId: b.id,
      properties: b.properties,
    }));

    return blogs;
  } catch (error) {
    console.error(error);
  }
};

const convertImageToBase64 = async (url) => {
  try {
    const response = await axios({
      url,
      responseType: "arraybuffer",
      method: "get",
    });

    const base64Image = Buffer.from(response.data, "binary").toString("base64");

    return base64Image;
  } catch (error) {
    console.error(error);
  }
};

const generateMarkdownFrontmatter = async (properties) => {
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

  const heroImage = await convertImageToBase64(heroImageUrl);

  const heroImageAlt =
    properties["Leading image alt-text"]?.rich_text[0]?.plain_text ||
    "Image alt-text.";

  const tags = properties["Category"]["multi_select"]?.map((c) => c.name) || [
    "python",
  ];

  const videoUrl = properties["Video URL"].url || "";

  const frontMatter = `---\ntitle: "${title}"\ndescription: "${description}"\npubDate: "${pubDate}"\nheroImage: "${heroImageUrl}"\nheroImageAlt: "${heroImageAlt}"\nvideoUrl: "${videoUrl}"\ntags: ["${tags.join(", ")}"]\n---\n`;

  return {
    slug,
    frontMatter,
  };
};

const blogToMarkdown = async (blog) => {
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
  const metadata = await generateMarkdownFrontmatter(blog.properties);
  const markdown = metadata.frontMatter + mdString;

  return {
    slug: metadata.slug,
    markdown,
    images,
  };
};

(async () => {
  const blogs = await getBlogDatabase();

  for (const blog of blogs) {
    const { images: existingImages, ...rest } = await blogToMarkdown(blog);

    const updatedImages = await Promise.all(
      existingImages.map(async (image) => {
        const response = await axios({
          url: image.url,
          responseType: "arraybuffer",
          method: "get",
        });

        const base64Image = Buffer.from(response.data, "binary").toString(
          "base64",
        );

        // Return a new object without the url property
        const { url, ...restOfImage } = image;
        return {
          ...restOfImage,
          encoding: base64Image,
        };
      }),
    );

    const updateData = {
      images: updatedImages,
      ...rest,
    };

    // await addBlogToMongoDB(blog.pageId, updateData);
  }
})();
