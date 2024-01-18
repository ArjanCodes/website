import fs from 'fs';
import path from 'path';

const fetchFiles = async (url) => {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

const createMdFiles = (data) => {
    // Data format is a key value store with the following structure:
    // {title - string
    // markdown - string}

    // Create a directory to store the markdown files
    const dir = "./src/content/blog"

    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
    }

    for (const [key, value] of Object.entries(data)) {
        console.log(key);
        const fileName = value.title.replace(/\s/g, '-').toLowerCase();
        const filePath = path.join(dir, `${fileName}.md`);
        const fileContent = value.markdown;

        fs.writeFile(filePath, fileContent, (err) => {
            if (err) throw err;
            console.log(`${fileName}.md created`);
        });
    }    
}

const main = async () => {
    const data = await fetchFiles("https://eotpzb1dee7nx7t.m.pipedream.net");
    createMdFiles(data);
}

main();