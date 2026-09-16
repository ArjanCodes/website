import createStaticFilesFromMarkdown from "./create_static_files_from_markdown";

(async () => {
  console.log("Creating static files...");
  await createStaticFilesFromMarkdown();
  console.log("Static files created!");
})();
