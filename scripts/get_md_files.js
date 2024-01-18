import fs from "fs";
import path from "path";
import axios from "axios";

const fetchFiles = async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};

const downloadImage = async (url, filepath) => {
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

const createImageFiles = async (data) => {
  const imageDir = "./public";
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir);
  }

  for (const [_key, value] of Object.entries(data)) {
    const images = value.images || [];

    for (const image of images) {
      const fileName = image.tag;
      const filePath = path.join(imageDir, fileName);

      console.log(filePath);

      await downloadImage(image.url, filePath);
    }
  }
};

const createMdFiles = (data) => {
  // Data format is a key value store with the following structure:
  // {title - string
  // markdown - string}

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

const main = async () => {
  const data = await fetchFiles("https://eotpzb1dee7nx7t.m.pipedream.net");
  await createImageFiles(data);
  createMdFiles(data);
};

main();
