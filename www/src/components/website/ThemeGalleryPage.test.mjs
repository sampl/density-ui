import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the theme gallery opens directly on the picker and preview", () => {
  const page = readFileSync(
    new URL("./ThemeGalleryPage.astro", import.meta.url),
    "utf8",
  );
  expect(page).not.toContain("<h1");
  expect(page).toContain('<SiteLayout title="Themes"');
  expect(page).toContain("<ThemeGallerySelection client:load>");
  expect(page).toContain(
    "<ThemeExamplePicker options={exampleOptions} client:load />",
  );
});
