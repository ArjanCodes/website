import { expect, test } from "./fixtures";

const embeds = [
  { path: "/about", videoId: "yatgY4NpZXE" },
  { path: "/teams", videoId: "DgGx5jfbm88" },
  { path: "/mastery", videoId: "H04A-M1xNl4" },
] as const;

const playerApiStub = `
  window.YT = {
    ready: (callback) => callback(),
    Player: class {
      constructor(element, { videoId, playerVars, events }) {
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube.com/embed/" + videoId + "?" + new URLSearchParams(playerVars);
        element.replaceWith(iframe);
        events.onReady({ target: this });
      }
      playVideo() {}
    },
  };
`;

test.beforeEach(async ({ context }) => {
  await context.route("https://www.youtube.com/iframe_api", (route) =>
    route.fulfill({ body: playerApiStub, contentType: "text/javascript" }),
  );
});

for (const { path, videoId } of embeds) {
  test(`${path} plays its YouTube video on click`, async ({ page }) => {
    await page.goto(path);

    const video = page.locator(`lite-youtube[videoid="${videoId}"]`);
    await expect(video.getByRole("button", { name: /play/i })).toBeVisible();

    await video.click();

    await expect(video).toHaveClass(/lyt-activated/);
    await expect(video.locator("iframe")).toHaveAttribute(
      "src",
      new RegExp(
        `^https://www\\.youtube(-nocookie)?\\.com/embed/${videoId}\\?`,
      ),
    );
  });
}

test("/ embeds the latest video", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('iframe[title="Latest Video"]')).toHaveAttribute(
    "src",
    "https://latestvid.arjan.codes/embed",
  );
});
