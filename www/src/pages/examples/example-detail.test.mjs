import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the shared example detail header offers a large primary Copy code link to Contact", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");

  expect(page).toMatch(
    /<h1[^>]*>\{example\.title\}<\/h1>\s*<a\s+class="www-button www-button-large\b[^"]*"\s+href="\/contact\/"\s*>\s*<Copy\b[^>]*aria-hidden="true"[^>]*\/>\s*<span>Copy code<\/span>\s*<\/a>/,
  );
});
