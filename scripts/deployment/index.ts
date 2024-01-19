import createStaticFiles from "./create_static_files";

(async () => {
  console.log("Creating static files...");
  await createStaticFiles();
  console.log("Static files created!");
})();
