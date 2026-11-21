import { densityThemes } from "density-ui/theme";
import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import {
  getThemeGalleryTheme,
  getThemeRedirectUrl,
  themeHref,
  themeRedirectPaths,
  themeSourceHref,
} from "./themeGallery";

test("each built-in theme has a redirect route using its public ID", () => {
  expect(themeRedirectPaths).toEqual(
    densityThemes.map((theme) => ({
      params: { id: theme.id },
      props: { theme },
    })),
  );
  expect(new Set(themeRedirectPaths.map(({ params }) => params.id)).size).toBe(
    densityThemes.length,
  );
  expect(themeHref("density-acid")).toBe("/themes/?theme=density-acid");
});

test.each(densityThemes)("links $name to its CSS source file", ({ id }) => {
  const path = `src/theme/themes/${id}.css`;
  expect(existsSync(new URL(`../../../${path}`, import.meta.url))).toBe(true);
  expect(themeSourceHref(id)).toBe(
    `https://github.com/sampl/density-ui/blob/main/${path}`,
  );
});

test("theme links carry a non-default example", () => {
  expect(themeHref("density-acid", "ai-chat-app")).toBe(
    "/themes/?theme=density-acid&example=ai-chat-app",
  );
  expect(themeHref("density-acid", "stock-trading-tool")).toBe(
    "/themes/?theme=density-acid",
  );
});

test("missing and invalid theme IDs fall back to Density Modern", () => {
  expect(getThemeGalleryTheme(null).id).toBe("density-modern");
  expect(getThemeGalleryTheme("unknown").id).toBe("density-modern");
  expect(getThemeGalleryTheme("density-nord").id).toBe("density-nord");
});

test("a legacy theme link redirects with its example and fragment", () => {
  const previous = new URL(
    "https://densityui.com/themes/density-acid/?example=ai-chat-app#preview",
  );
  expect(getThemeRedirectUrl(themeHref("density-acid"), previous).href).toBe(
    "https://densityui.com/themes/?theme=density-acid&example=ai-chat-app#preview",
  );
});
