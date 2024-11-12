// import createStaticFilesFromMarkdown from "./create_static_files_from_markdown";
import createCoursePriceCardData from "./create_course_price_card_data";

(async () => {
  console.log("Creating static files...");
  //   await createStaticFilesFromMarkdown();
  await createCoursePriceCardData();
  console.log("Static files created!");
})();
